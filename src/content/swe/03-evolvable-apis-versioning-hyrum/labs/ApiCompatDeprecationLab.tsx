import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, ChevronRight, Radio, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabView = 'wire' | 'migration';

type SchemaMutationId =
  | 'add_optional'
  | 'reuse_tag'
  | 'enum_no_default'
  | 'json_key_order'
  | 'error_string';

interface SchemaMutation {
  id: SchemaMutationId;
  title: string;
  semverClaim: string;
  wireFormatDetail: string;
  backwardCompat: boolean;
  forwardCompat: boolean;
  hyrumBreakPct: number;
  failureMechanism: string;
}

const MUTATIONS: Record<SchemaMutationId, SchemaMutation> = {
  add_optional: {
    id: 'add_optional',
    title: 'Add optional field tag = 5 (currency_iso)',
    semverClaim: 'MINOR (1.2.0 -> 1.3.0)',
    wireFormatDetail: 'Tag 5 wire_type=2 (length-delimited): (5 << 3) | 2 = 0x2a',
    backwardCompat: true,
    forwardCompat: true,
    hyrumBreakPct: 0,
    failureMechanism:
      'Safe under Protobuf/Avro: old readers preserve/skip unknown tag 0x2a; new readers default missing field to "".',
  },
  reuse_tag: {
    id: 'reuse_tag',
    title: 'Delete field 3 (int32 cents) & reuse tag 3 as string memo',
    semverClaim: 'MINOR (looks clean in .proto)',
    wireFormatDetail: 'Tag 3 changes wire_type 0 (varint) -> 2 (len-delimited) on 0x18 / 0x1a',
    backwardCompat: false,
    forwardCompat: false,
    hyrumBreakPct: 100,
    failureMechanism:
      'Silent corruption / WireTypeMismatch! Old writers emit varint on field #3; new readers crash decoding UTF-8 bytes.',
  },
  enum_no_default: {
    id: 'enum_no_default',
    title: 'Add enum Status = 3 (DISPUTED) to strict client switch',
    semverClaim: 'MINOR (additive enum)',
    wireFormatDetail: 'Varint 3 on open Proto3 enum vs. closed Java/Rust exhaustive match',
    backwardCompat: true,
    forwardCompat: false,
    hyrumBreakPct: 38,
    failureMechanism:
      'Old readers without UNKNOWN=0 fallback throw IllegalArgumentException or map DISPUTED to PAID.',
  },
  json_key_order: {
    id: 'json_key_order',
    title: 'Reorder JSON keys & sort array deterministically',
    semverClaim: 'PATCH (1.2.3 -> 1.2.4)',
    wireFormatDetail: 'Same JSON schema; raw byte hash & positional regex parser shift',
    backwardCompat: true,
    forwardCompat: true,
    hyrumBreakPct: 14,
    failureMechanism:
      "Hyrum's Law strike! Downstream billing script used regex on raw JSON text order & relied on insertion-ordered IDs.",
  },
  error_string: {
    id: 'error_string',
    title: 'Improve HTTP 422 message ("bad qty" -> "quantity must be > 0")',
    semverClaim: 'PATCH (cosmetic text fix)',
    wireFormatDetail: 'HTTP 422 body.message string altered; error_code unchanged',
    backwardCompat: true,
    forwardCompat: true,
    hyrumBreakPct: 22,
    failureMechanism:
      "Hyrum's Law strike! Mobile SDK v2.1 matched error.message.includes('bad qty') instead of structured error_code.",
  },
};

interface MigrationStep {
  phase: string;
  dbState: string;
  writerBehavior: string;
  readerBehavior: string;
  legacyTrafficPct: number;
  zeroDowntimeSafe: boolean;
  rollbackSafe: boolean;
  brownoutStatus: string;
}

const MIGRATION_STEPS: MigrationStep[] = [
  {
    phase: '0. Baseline (v1 Only)',
    dbState: 'column amount_cents (INT)',
    writerBehavior: 'Writes amount_cents only',
    readerBehavior: 'Reads amount_cents',
    legacyTrafficPct: 100,
    zeroDowntimeSafe: true,
    rollbackSafe: true,
    brownoutStatus: 'No deprecation headers emitted',
  },
  {
    phase: '1. Expand + Dual-Write',
    dbState: 'amount_cents + nullable amount_minor + currency (v2)',
    writerBehavior: 'Dual-writes both v1 & v2 fields atomically',
    readerBehavior: 'Reads v1 (v2 shadow-validated)',
    legacyTrafficPct: 100,
    zeroDowntimeSafe: true,
    rollbackSafe: true,
    brownoutStatus: 'Deprecation (RFC 9745) + Sunset (RFC 8594) headers active',
  },
  {
    phase: '2. Backfill + Parity Check',
    dbState: 'Historical rows backfilled in throttled batches',
    writerBehavior: 'Dual-writes v1 & v2; parity diff = 0.00%',
    readerBehavior: 'Dual-read shadow compare (alert on drift)',
    legacyTrafficPct: 45,
    zeroDowntimeSafe: true,
    rollbackSafe: true,
    brownoutStatus: 'Telemetry attributes remaining 45% to 3 internal SDKs',
  },
  {
    phase: '3. Dark Brownout (Stragglers)',
    dbState: 'v2 column NOT NULL enforced',
    writerBehavior: 'Dual-writes kept alive for instant rollback',
    readerBehavior: 'v2 primary; v1 fails 5% in 15-min scheduled brownout',
    legacyTrafficPct: 4,
    zeroDowntimeSafe: true,
    rollbackSafe: true,
    brownoutStatus: 'Controlled 410 Gone windows expose hidden v1 cron jobs',
  },
  {
    phase: '4. Contract (Hard Sunset)',
    dbState: 'Legacy amount_cents column dropped',
    writerBehavior: 'Writes v2 only',
    readerBehavior: 'Reads v2 only; v1 returns 410 Gone',
    legacyTrafficPct: 0,
    zeroDowntimeSafe: true,
    rollbackSafe: false,
    brownoutStatus: 'Sunset completed after 14-day zero-traffic verification',
  },
];

export function ApiCompatDeprecationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [view, setView] = useState<LabView>('wire');
  const [mutationId, setMutationId] = useState<SchemaMutationId>('add_optional');
  const [stepIdx, setStepIdx] = useState<number>(0);

  const panelRef = useRef<HTMLDivElement>(null);
  const mut = MUTATIONS[mutationId];
  const mig = MIGRATION_STEPS[stepIdx];

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.75, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [view, mutationId, stepIdx, reducedMotion]);

  const handleReset = () => {
    setView('wire');
    setMutationId('add_optional');
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="Wire Compatibility, Hyrum's Law & Expand–Contract Sunset Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${view === 'wire' ? 'active' : ''}`}
            onClick={() => setView('wire')}
          >
            Wire &amp; Hyrum Simulator
          </button>
          <button
            type="button"
            className={`step-btn ${view === 'migration' ? 'active' : ''}`}
            onClick={() => setView('migration')}
          >
            Expand–Contract &amp; Brownout
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={panelRef}>
        {view === 'wire' ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.75rem',
            }}
          >
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Select Proposed API / Schema Edit</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {(Object.keys(MUTATIONS) as SchemaMutationId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${mutationId === id ? 'active' : ''}`}
                    style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                    onClick={() => setMutationId(id)}
                  >
                    {MUTATIONS[id].title}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Compatibility &amp; Hyrum Telemetry</div>
              <div className="kv-list" style={{ gap: '0.45rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Author&apos;s SemVer Label</span>
                  <strong className="mono">{mut.semverClaim}</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Wire / Payload Detail</span>
                  <span className="mono" style={{ fontSize: '0.75rem', textAlign: 'right' }}>
                    {mut.wireFormatDetail}
                  </span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Backward Compat (New reads Old)</span>
                  <strong className="mono" style={{ color: mut.backwardCompat ? 'var(--ok)' : 'var(--danger)' }}>
                    {mut.backwardCompat ? 'PASS' : 'BREAK'}
                  </strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Forward Compat (Old reads New)</span>
                  <strong className="mono" style={{ color: mut.forwardCompat ? 'var(--ok)' : 'var(--danger)' }}>
                    {mut.forwardCompat ? 'PASS' : 'BREAK'}
                  </strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Observed Client Breakage (Hyrum)</span>
                  <strong
                    className="mono"
                    style={{
                      color:
                        mut.hyrumBreakPct === 0
                          ? 'var(--ok)'
                          : mut.hyrumBreakPct < 30
                          ? 'var(--warn)'
                          : 'var(--danger)',
                    }}
                  >
                    {mut.hyrumBreakPct}% of production callers
                  </strong>
                </div>

                <div
                  style={{
                    marginTop: '0.25rem',
                    padding: '0.55rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${mut.hyrumBreakPct === 0 ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                    background: mut.hyrumBreakPct === 0 ? 'var(--ok-soft)' : 'var(--danger-soft)',
                    fontSize: '0.78rem',
                    lineHeight: 1.45,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700 }}>
                    {mut.hyrumBreakPct === 0 ? (
                      <>
                        <CheckCircle2 size={14} color="var(--ok)" />
                        <span style={{ color: 'var(--ok)' }}>Wire-Safe Evolution</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={14} color="var(--danger)" />
                        <span style={{ color: 'var(--danger)' }}>Production Breakage Vector</span>
                      </>
                    )}
                  </div>
                  <div style={{ marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                    {mut.failureMechanism}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {/* Phase Stepper */}
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {MIGRATION_STEPS.map((s, idx) => (
                <button
                  key={s.phase}
                  type="button"
                  className={`step-btn ${stepIdx === idx ? 'primary' : ''}`}
                  onClick={() => setStepIdx(idx)}
                >
                  <span>{s.phase}</span>
                  {idx < MIGRATION_STEPS.length - 1 && <ChevronRight size={12} />}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Schema &amp; Dual-Write State</div>
                <div className="kv-list" style={{ gap: '0.45rem' }}>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Storage Schema</span>
                    <span className="mono" style={{ fontSize: '0.76rem', textAlign: 'right' }}>{mig.dbState}</span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Writer Path</span>
                    <span className="mono" style={{ fontSize: '0.76rem', textAlign: 'right' }}>{mig.writerBehavior}</span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Reader Path</span>
                    <span className="mono" style={{ fontSize: '0.76rem', textAlign: 'right' }}>{mig.readerBehavior}</span>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Sunset Telemetry &amp; Safety Invariants</div>
                <div className="kv-list" style={{ gap: '0.45rem' }}>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Remaining v1 Traffic</span>
                    <strong
                      className="mono"
                      style={{ color: mig.legacyTrafficPct === 0 ? 'var(--ok)' : 'var(--warn)' }}
                    >
                      {mig.legacyTrafficPct}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Zero-Downtime Invariant</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      <ShieldCheck size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> Preserved
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Instant Rollback Possible?</span>
                    <strong className="mono" style={{ color: mig.rollbackSafe ? 'var(--ok)' : 'var(--danger)' }}>
                      {mig.rollbackSafe ? 'YES (v1 still populated)' : 'NO (v1 dropped — irreversible)'}
                    </strong>
                  </div>
                  <div
                    style={{
                      marginTop: '0.2rem',
                      padding: '0.45rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      fontSize: '0.76rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Radio size={14} color="var(--accent)" />
                    <span>{mig.brownoutStatus}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
