import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'orchestration' | 'quality' | 'gdpr';
type OrchMode = 'airflow-task' | 'dagster-asset' | 'temporal-durable';
type DriftSeverity = 'healthy' | 'volume-drop' | 'psi-drift';
type GdprStrategy = 'mor-dv' | 'cow-rewrite';

interface AssetNode {
  id: string;
  label: string;
  kind: string;
  cols: string[];
  downstream: string[];
}

const DAG_NODES: AssetNode[] = [
  {
    id: 'raw_events',
    label: 'raw.checkout_events',
    kind: 'Kafka → Iceberg',
    cols: ['event_id', 'user_email', 'amount_cents', 'event_ts'],
    downstream: ['stg_orders'],
  },
  {
    id: 'stg_orders',
    label: 'stg.clean_orders',
    kind: 'dbt / SQLMesh',
    cols: ['order_id', 'user_token', 'net_cents', 'order_date'],
    downstream: ['fct_revenue', 'ml_churn'],
  },
  {
    id: 'fct_revenue',
    label: 'mart.fct_revenue',
    kind: 'Gold Table (WAP)',
    cols: ['order_date', 'gross_usd', 'net_usd'],
    downstream: ['exec_dash'],
  },
  {
    id: 'ml_churn',
    label: 'feat.churn_signals',
    kind: 'Feature Table',
    cols: ['user_token', 'spend_30d_usd', 'tx_count_7d'],
    downstream: [],
  },
  {
    id: 'exec_dash',
    label: 'bi.exec_revenue_kpi',
    kind: 'BI Semantic View',
    cols: ['order_date', 'net_usd'],
    downstream: [],
  },
];

const COLUMN_IMPACT: Record<string, { impactedNodes: string[]; summary: string }> = {
  user_email: {
    impactedNodes: ['raw_events', 'stg_orders', 'ml_churn'],
    summary:
      'PII source column user_email is tokenized via HMAC-SHA256 into user_token in stg.clean_orders and joins into feat.churn_signals. mart.fct_revenue & bi.exec_revenue_kpi are isolated (no PII propagation).',
  },
  amount_cents: {
    impactedNodes: ['raw_events', 'stg_orders', 'fct_revenue', 'ml_churn', 'exec_dash'],
    summary:
      'Upstream schema drop or unit change on amount_cents cascades across all 4 downstream models (stg -> fct_revenue + ml_churn -> exec_dash). Column-level lineage pinpoints 100% of affected consumers before merge.',
  },
  event_ts: {
    impactedNodes: ['raw_events', 'stg_orders', 'fct_revenue', 'exec_dash'],
    summary:
      'event_ts derives order_date partition boundaries; a UTC vs America/New_York mismatch double-counts the 01:00–02:00 DST hour in fct_revenue and exec_dash.',
  },
};

export function LineageQualityGovernanceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('orchestration');
  const [orchMode, setOrchMode] = useState<OrchMode>('dagster-asset');
  const [selectedCol, setSelectedCol] = useState<'user_email' | 'amount_cents' | 'event_ts'>('amount_cents');
  const [drift, setDrift] = useState<DriftSeverity>('healthy');
  const [wapBranchState, setWapBranchState] = useState<'idle' | 'auditing' | 'published' | 'quarantined'>('idle');
  const [gdprStrategy, setGdprStrategy] = useState<GdprStrategy>('mor-dv');
  const [vacuumed, setVacuumed] = useState(false);
  const [deleteBatchCount, setDeleteBatchCount] = useState(12);

  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stageRef.current || reducedMotion) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [tab, orchMode, selectedCol, drift, wapBranchState, gdprStrategy, vacuumed, reducedMotion]);

  const runWapAudit = () => {
    setWapBranchState('auditing');
    if (drift === 'healthy') {
      setWapBranchState('published');
    } else {
      setWapBranchState('quarantined');
    }
  };

  const resetLab = () => {
    setDrift('healthy');
    setWapBranchState('idle');
    setVacuumed(false);
    setDeleteBatchCount(12);
    setSelectedCol('amount_cents');
  };

  const impact = COLUMN_IMPACT[selectedCol];

  // GDPR sizing calculations
  // Suppose 100 Parquet files of 256 MB each = 25.6 GB per partition; 12 daily delete batches affect 40 files.
  const filesAffected = Math.min(100, deleteBatchCount * 3);
  const totalPartitionGb = 25.6;
  const cowBytesRewrittenGb = Number(((filesAffected / 100) * totalPartitionGb * deleteBatchCount * 0.25).toFixed(1));
  const morDvBytesWrittenMb = Number((deleteBatchCount * 0.42).toFixed(2));
  const readAmpPenaltyPct =
    gdprStrategy === 'cow-rewrite'
      ? 0
      : Math.min(68, Math.round(deleteBatchCount * 2.8));

  return (
    <CustomLab
      title="Orchestration, OpenLineage, WAP Circuit Breaker & GDPR Delete Bench"
      badge="Ch 7 Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'orchestration' ? 'active' : ''}`}
            onClick={() => setTab('orchestration')}
          >
            <GitBranch size={13} /> Orchestration &amp; Lineage
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'quality' ? 'active' : ''}`}
            onClick={() => setTab('quality')}
          >
            <ShieldAlert size={13} /> WAP Circuit Breaker
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'gdpr' ? 'active' : ''}`}
            onClick={() => setTab('gdpr')}
          >
            <Trash2 size={13} /> GDPR Deletes &amp; Vacuum
          </button>
          <button type="button" className="step-btn" onClick={resetLab}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'orchestration' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Control Plane:</span>
                <button
                  type="button"
                  className={`step-pill ${orchMode === 'airflow-task' ? 'active' : ''}`}
                  onClick={() => setOrchMode('airflow-task')}
                >
                  Airflow (Task + Datasets)
                </button>
                <button
                  type="button"
                  className={`step-pill ${orchMode === 'dagster-asset' ? 'active' : ''}`}
                  onClick={() => setOrchMode('dagster-asset')}
                >
                  Dagster (Software-Defined Assets)
                </button>
                <button
                  type="button"
                  className={`step-pill ${orchMode === 'temporal-durable' ? 'active' : ''}`}
                  onClick={() => setOrchMode('temporal-durable')}
                >
                  Temporal (Durable Replay)
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Trace Column:</span>
                {(['amount_cents', 'user_email', 'event_ts'] as const).map((col) => (
                  <button
                    key={col}
                    type="button"
                    className={`step-pill ${selectedCol === col ? 'active' : ''}`}
                    onClick={() => setSelectedCol(col)}
                  >
                    <code>{col}</code>
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-grid-3">
              {DAG_NODES.map((node) => {
                const isImpacted = impact.impactedNodes.includes(node.id);
                return (
                  <div
                    key={node.id}
                    className="panel-box"
                    style={{
                      borderColor: isImpacted ? 'var(--accent)' : 'var(--border)',
                      background: isImpacted ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <strong className="mono" style={{ fontSize: '0.8rem', color: isImpacted ? 'var(--accent)' : 'var(--text)' }}>
                        {node.label}
                      </strong>
                      <span className="status-pill">{node.kind}</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.4rem' }}>
                      {node.cols.map((c) => (
                        <span
                          key={c}
                          className="mono"
                          style={{
                            fontSize: '0.72rem',
                            padding: '0.1rem 0.38rem',
                            borderRadius: 4,
                            background: 'var(--bg-subtle)',
                            border: '1px solid var(--border-strong)',
                          }}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {isImpacted ? 'Impacted by column lineage' : 'Isolated from traced column'}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Execution Model Semantics</div>
                <div className="kv-list">
                  {orchMode === 'airflow-task' && (
                    <>
                      <div className="kv-row">
                        <span>Scheduling Unit</span>
                        <strong className="mono">DAG Task + .expand()</strong>
                      </div>
                      <div className="kv-row">
                        <span>Data Awareness</span>
                        <strong className="mono">Dataset URI triggers</strong>
                      </div>
                      <div className="kv-row">
                        <span>Weakness</span>
                        <span>No native partition completeness matrix without external metadata</span>
                      </div>
                    </>
                  )}
                  {orchMode === 'dagster-asset' && (
                    <>
                      <div className="kv-row">
                        <span>Scheduling Unit</span>
                        <strong className="mono">@asset + PartitionsDefinition</strong>
                      </div>
                      <div className="kv-row">
                        <span>Data Awareness</span>
                        <strong className="mono">FreshnessPolicy + Auto-Materialize</strong>
                      </div>
                      <div className="kv-row">
                        <span>Strength</span>
                        <span>Tracks exact partition health &amp; column lineage natively</span>
                      </div>
                    </>
                  )}
                  {orchMode === 'temporal-durable' && (
                    <>
                      <div className="kv-row">
                        <span>Scheduling Unit</span>
                        <strong className="mono">Deterministic Workflow + Activity</strong>
                      </div>
                      <div className="kv-row">
                        <span>Failure Recovery</span>
                        <strong className="mono">Event-sourced History Replay</strong>
                      </div>
                      <div className="kv-row">
                        <span>Strength</span>
                        <span>Sub-second heterogeneous microservices, APIs &amp; long-lived waits</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">OpenLineage Column-Level Blast Radius</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {impact.summary}
                </p>
              </div>
            </div>
          </>
        )}

        {tab === 'quality' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Inject Data Anomaly:</span>
                <button
                  type="button"
                  className={`step-pill ${drift === 'healthy' ? 'active' : ''}`}
                  onClick={() => {
                    setDrift('healthy');
                    setWapBranchState('idle');
                  }}
                >
                  Healthy Batch (PSI = 0.03)
                </button>
                <button
                  type="button"
                  className={`step-pill ${drift === 'volume-drop' ? 'active' : ''}`}
                  onClick={() => {
                    setDrift('volume-drop');
                    setWapBranchState('idle');
                  }}
                >
                  Volume Drop (-62%, z = -5.4)
                </button>
                <button
                  type="button"
                  className={`step-pill ${drift === 'psi-drift' ? 'active' : ''}`}
                  onClick={() => {
                    setDrift('psi-drift');
                    setWapBranchState('idle');
                  }}
                >
                  Distribution Drift (PSI = 0.41)
                </button>
              </div>
              <button type="button" className="step-btn primary" onClick={runWapAudit}>
                <Play size={13} /> Execute Write → Audit → Publish
              </button>
            </div>

            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">1. WRITE (Isolated WAP Branch)</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Target Ref</span>
                    <code className="mono">branch: audit_20260301</code>
                  </div>
                  <div className="kv-row">
                    <span>Production `main`</span>
                    <strong style={{ color: 'var(--ok)' }}>Untouched (Snapshot #418)</strong>
                  </div>
                  <div className="kv-row">
                    <span>Row Count</span>
                    <span className="mono">{drift === 'volume-drop' ? '3,810,000' : '10,042,100'}</span>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">2. AUDIT (Circuit Breaker Gates)</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Freshness SLA (&le; 45m)</span>
                    <strong style={{ color: 'var(--ok)' }}>PASS (18m)</strong>
                  </div>
                  <div className="kv-row">
                    <span>Volume Bounds (&ge; -20%)</span>
                    <strong style={{ color: drift === 'volume-drop' ? 'var(--danger)' : 'var(--ok)' }}>
                      {drift === 'volume-drop' ? 'FAIL (-62%)' : 'PASS (+0.4%)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>PSI Drift (&le; 0.25)</span>
                    <strong style={{ color: drift === 'psi-drift' ? 'var(--danger)' : 'var(--ok)' }}>
                      {drift === 'psi-drift' ? 'FAIL (0.41)' : 'PASS (0.03)'}
                    </strong>
                  </div>
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  borderColor:
                    wapBranchState === 'published'
                      ? 'var(--ok)'
                      : wapBranchState === 'quarantined'
                      ? 'var(--danger)'
                      : 'var(--border)',
                  background:
                    wapBranchState === 'published'
                      ? 'var(--ok-soft)'
                      : wapBranchState === 'quarantined'
                      ? 'var(--danger-soft)'
                      : 'var(--bg-elevated)',
                }}
              >
                <div className="panel-box-title">3. PUBLISH / QUARANTINE</div>
                {wapBranchState === 'idle' && (
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Click <strong>Execute Write → Audit → Publish</strong> to run circuit-breaker gates against the staging branch.
                  </p>
                )}
                {wapBranchState === 'published' && (
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start', fontSize: '0.82rem' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong>Fast-Forward Committed:</strong> <code>main</code> atomically points to Snapshot #419. Downstream BI &amp; ML jobs notified.
                    </div>
                  </div>
                )}
                {wapBranchState === 'quarantined' && (
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start', fontSize: '0.82rem' }}>
                    <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong>Circuit Tripped — Quarantined:</strong> Bad batch stays isolated on <code>audit_20260301</code> for replay/triage. Zero bad rows ever reached <code>main</code>!
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {tab === 'gdpr' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Iceberg Delete Mode:</span>
                <button
                  type="button"
                  className={`step-pill ${gdprStrategy === 'mor-dv' ? 'active' : ''}`}
                  onClick={() => setGdprStrategy('mor-dv')}
                >
                  MoR Deletion Vectors (Iceberg V3 / Puffin)
                </button>
                <button
                  type="button"
                  className={`step-pill ${gdprStrategy === 'cow-rewrite' ? 'active' : ''}`}
                  onClick={() => setGdprStrategy('cow-rewrite')}
                >
                  CoW Partition Rewrite
                </button>
              </div>
              <button
                type="button"
                className={`step-btn ${vacuumed ? 'active' : 'primary'}`}
                onClick={() => setVacuumed((v) => !v)}
              >
                <Lock size={13} /> {vacuumed ? 'Snapshots Expired (GDPR Compliant)' : 'Run expire_snapshots() + Compaction'}
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Daily GDPR Erasure Batch Volume</div>
                <label className="slider-control">
                  <span>
                    Delete batches before compaction: <strong className="mono">{deleteBatchCount} batches</strong> ({filesAffected}% of partition files touched)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={deleteBatchCount}
                    onChange={(e) => {
                      setDeleteBatchCount(Number(e.target.value));
                      setVacuumed(false);
                    }}
                  />
                </label>
                <div className="kv-list" style={{ marginTop: '0.7rem' }}>
                  <div className="kv-row">
                    <span>Partition Size</span>
                    <strong className="mono">25.6 GB (100 Parquet files)</strong>
                  </div>
                  <div className="kv-row">
                    <span>Write Cost Across {deleteBatchCount} Batches</span>
                    <strong className="mono" style={{ color: gdprStrategy === 'cow-rewrite' ? 'var(--danger)' : 'var(--ok)' }}>
                      {gdprStrategy === 'cow-rewrite' ? `${cowBytesRewrittenGb} GB rewritten` : `${morDvBytesWrittenMb} MB bitmaps`}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Reader Scan Penalty (before compaction)</span>
                    <strong className="mono" style={{ color: readAmpPenaltyPct > 25 ? 'var(--warn)' : 'var(--ok)' }}>
                      +{readAmpPenaltyPct}% CPU / IOPS
                    </strong>
                  </div>
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  borderColor: vacuumed ? 'var(--ok)' : 'var(--warn)',
                  background: vacuumed ? 'var(--ok-soft)' : 'var(--warn-soft)',
                }}
              >
                <div className="panel-box-title">Legal Erasure Compliance Status (30-Day SLA)</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Latest Snapshot Visibility</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>Erased rows hidden</strong>
                  </div>
                  <div className="kv-row">
                    <span>Historical Time-Travel Snapshots</span>
                    <strong className="mono" style={{ color: vacuumed ? 'var(--ok)' : 'var(--danger)' }}>
                      {vacuumed ? 'Purged via expire_snapshots()' : 'PII STILL IN OLD PARQUET FILES!'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Physical Storage Bytes</span>
                    <strong className="mono" style={{ color: vacuumed ? 'var(--ok)' : 'var(--danger)' }}>
                      {vacuumed ? 'Rewritten & orphan files deleted' : 'Immutable objects retain deleted PII'}
                    </strong>
                  </div>
                </div>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {vacuumed
                    ? 'Compaction materialized the deletion vectors into new Parquet files and expire_snapshots() + remove_orphan_files() physically erased old object versions.'
                    : 'Executing DELETE FROM in Iceberg/Delta only commits a new snapshot. You MUST compact delete vectors AND expire old snapshots to physically erase PII bytes under GDPR Art. 17.'}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
