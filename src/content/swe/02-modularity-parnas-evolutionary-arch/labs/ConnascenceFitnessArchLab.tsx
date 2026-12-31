import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, Cpu, Layers, Network, RotateCcw, ShieldAlert } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type DecompositionMode = 'flowchart' | 'parnas';
type BoundaryStyle = 'monolith_modular' | 'premature_microservices';

interface ConnascenceEdge {
  id: string;
  label: string;
  kind: string;
  strengthRank: number; // 1 (Name) .. 9 (Identity)
  locality: 'within_module' | 'cross_module';
  degree: number;
  fixLabel: string;
  fixedKind: string;
  fixedStrength: number;
}

const INITIAL_EDGES: ConnascenceEdge[] = [
  {
    id: 'pos',
    label: 'Order -> Billing: createInvoice(a, b, c, d) positional args',
    kind: 'Static: Position (CoP)',
    strengthRank: 4,
    locality: 'cross_module',
    degree: 14,
    fixLabel: 'Refactor to named DTO / struct fields',
    fixedKind: 'Static: Name (CoN)',
    fixedStrength: 1,
  },
  {
    id: 'meaning',
    label: 'Inventory -> Order: status == 2 means "Backordered"',
    kind: 'Static: Meaning (CoM)',
    strengthRank: 3,
    locality: 'cross_module',
    degree: 9,
    fixLabel: 'Replace magic int with tagged Enum type',
    fixedKind: 'Static: Type (CoT)',
    fixedStrength: 2,
  },
  {
    id: 'exec',
    label: 'Billing -> Tax: must call setRegion() before compute()',
    kind: 'Dynamic: Execution (CoE)',
    strengthRank: 6,
    locality: 'cross_module',
    degree: 6,
    fixLabel: 'Pass region as required value into compute(region)',
    fixedKind: 'Static: Type (CoT)',
    fixedStrength: 2,
  },
  {
    id: 'identity',
    label: 'Checkout <-> Fraud: both mutate shared singleton CacheKey',
    kind: 'Dynamic: Identity (CoI)',
    strengthRank: 9,
    locality: 'cross_module',
    degree: 4,
    fixLabel: 'Encapsulate inside Fraud module secret (Parnas)',
    fixedKind: 'Static: Name (CoN)',
    fixedStrength: 1,
  },
];

export function ConnascenceFitnessArchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [decomp, setDecomp] = useState<DecompositionMode>('flowchart');
  const [boundary, setBoundary] = useState<BoundaryStyle>('monolith_modular');
  const [fixedIds, setFixedIds] = useState<string[]>([]);
  const [enforceFitnessGate, setEnforceFitnessGate] = useState<boolean>(true);
  const [allowCyclicImport, setAllowCyclicImport] = useState<boolean>(true);

  const metricsRef = useRef<HTMLDivElement>(null);

  const toggleFix = (id: string) => {
    setFixedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Compute Connascence Risk = sum(strength * degree * localityWeight)
  const localityWeight = decomp === 'parnas' ? 0.55 : 1.0;
  const totalConnascenceRisk = Math.round(
    INITIAL_EDGES.reduce((acc, edge) => {
      const isFixed = fixedIds.includes(edge.id);
      const s = isFixed ? edge.fixedStrength : edge.strengthRank;
      const w = edge.locality === 'cross_module' ? 2.0 * localityWeight : 1.0;
      return acc + s * edge.degree * w;
    }, 0)
  );

  // Latency & operational tax from premature microservices
  const crossCallLatencyNs = boundary === 'monolith_modular' ? 120 : 4_200_000; // 120ns vs 4.2ms
  const schemaCouplingPenalty =
    boundary === 'premature_microservices' && fixedIds.length < 3 ? 'Distributed Monolith (CoV/CoM over wire)' : 'Isolated';

  // Fitness Function CI Gate
  const cycleViolation = allowCyclicImport && decomp === 'flowchart';
  const fitnessViolations =
    (cycleViolation ? 1 : 0) +
    (fixedIds.includes('exec') ? 0 : 1) +
    (fixedIds.includes('identity') ? 0 : 1);
  const ciPassed = !enforceFitnessGate ? true : fitnessViolations === 0;

  useEffect(() => {
    if (reducedMotion || !metricsRef.current) return;
    gsap.fromTo(
      metricsRef.current,
      { opacity: 0.78, scale: 0.99 },
      { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [decomp, boundary, fixedIds, enforceFitnessGate, allowCyclicImport, reducedMotion]);

  const handleReset = () => {
    setDecomp('flowchart');
    setBoundary('monolith_modular');
    setFixedIds([]);
    setEnforceFitnessGate(true);
    setAllowCyclicImport(true);
  };

  return (
    <CustomLab
      title="Parnas Decomposition, Connascence Refactoring & CI Fitness Gate"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={handleReset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Architecture Toggles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0.75rem',
          }}
        >
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">1. Decomposition Criterion</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${decomp === 'flowchart' ? 'danger-active' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setDecomp('flowchart')}
              >
                <Layers size={13} /> Chronological Flowchart
              </button>
              <button
                type="button"
                className={`step-btn ${decomp === 'parnas' ? 'primary' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setDecomp('parnas')}
              >
                <Cpu size={13} /> Parnas Information Hiding
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">2. Deployment Topology</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${boundary === 'monolith_modular' ? 'primary' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setBoundary('monolith_modular')}
              >
                <Layers size={13} /> Modular Monolith (In-Proc)
              </button>
              <button
                type="button"
                className={`step-btn ${boundary === 'premature_microservices' ? 'danger-active' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setBoundary('premature_microservices')}
              >
                <Network size={13} /> Premature Microservices
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">3. Fitness Function CI Gate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${enforceFitnessGate ? 'active' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setEnforceFitnessGate((v) => !v)}
              >
                ArchUnit / dep-cruiser: {enforceFitnessGate ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${allowCyclicImport ? 'danger-active' : 'active'}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setAllowCyclicImport((v) => !v)}
              >
                Order ↔ Billing Cycle: {allowCyclicImport ? 'Present' : 'Broken via Event'}
              </button>
            </div>
          </div>
        </div>

        {/* Connascence Refactoring List + Fitness Telemetry */}
        <div
          ref={metricsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.75rem',
          }}
        >
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Cross-Boundary Connascence Edges (Click to Weaken)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {INITIAL_EDGES.map((edge) => {
                const fixed = fixedIds.includes(edge.id);
                return (
                  <button
                    key={edge.id}
                    type="button"
                    onClick={() => toggleFix(edge.id)}
                    style={{
                      textAlign: 'left',
                      padding: '0.5rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${fixed ? 'var(--ok-border)' : 'var(--border-strong)'}`,
                      background: fixed ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.2rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
                      <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: fixed ? 'var(--ok)' : 'var(--danger)' }}>
                        {fixed ? edge.fixedKind : edge.kind} (deg={edge.degree})
                      </span>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {fixed ? 'Refactored ✓' : 'Click to refactor'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text)' }}>
                      {fixed ? edge.fixLabel : edge.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Structural Health &amp; CI Fitness Verdict</div>
            <div className="kv-list" style={{ gap: '0.45rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Secret Encapsulation</span>
                <strong className="mono" style={{ color: decomp === 'parnas' ? 'var(--ok)' : 'var(--danger)' }}>
                  {decomp === 'parnas'
                    ? 'Storage & tax rules hidden'
                    : 'Leaked across 4 pipeline steps'}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Connascence Risk Index</span>
                <strong
                  className="mono"
                  style={{
                    color:
                      totalConnascenceRisk < 90
                        ? 'var(--ok)'
                        : totalConnascenceRisk < 190
                        ? 'var(--warn)'
                        : 'var(--danger)',
                  }}
                >
                  {totalConnascenceRisk} pts
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Boundary Call Overhead</span>
                <strong className="mono" style={{ color: boundary === 'monolith_modular' ? 'var(--ok)' : 'var(--warn)' }}>
                  {crossCallLatencyNs < 1000
                    ? `${crossCallLatencyNs} ns (direct vtable/fn)`
                    : `${(crossCallLatencyNs / 1_000_000).toFixed(1)} ms (RPC + serde)`}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Distributed Schema Coupling</span>
                <strong className="mono" style={{ color: schemaCouplingPenalty === 'Isolated' ? 'var(--ok)' : 'var(--danger)' }}>
                  {schemaCouplingPenalty}
                </strong>
              </div>

              {/* CI Fitness Function Box */}
              <div
                style={{
                  marginTop: '0.35rem',
                  padding: '0.6rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${ciPassed ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                  background: ciPassed ? 'var(--ok-soft)' : 'var(--danger-soft)',
                  fontSize: '0.78rem',
                  lineHeight: 1.45,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
                  {ciPassed ? (
                    <>
                      <CheckCircle2 size={15} color="var(--ok)" />
                      <span style={{ color: 'var(--ok)' }}>
                        CI Fitness Gate: {enforceFitnessGate ? 'PASS (0 architectural violations)' : 'BYPASSED (drift unblocked!)'}
                      </span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert size={15} color="var(--danger)" />
                      <span style={{ color: 'var(--danger)' }}>
                        CI Fitness Gate: FAIL ({fitnessViolations} structural violation{fitnessViolations > 1 ? 's' : ''})
                      </span>
                    </>
                  )}
                </div>
                <div style={{ marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                  {ciPassed && enforceFitnessGate
                    ? 'Acyclic module import DAG verified; no dynamic CoE/CoI leaks cross module boundaries.'
                    : !enforceFitnessGate
                    ? 'Warning: Disabling fitness functions lets AI-generated PRs silently introduce cyclic dependencies.'
                    : 'Blocked merge: eliminate Order↔Billing cycle and weaken dynamic CoE/CoI edges to static CoT/CoN.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
