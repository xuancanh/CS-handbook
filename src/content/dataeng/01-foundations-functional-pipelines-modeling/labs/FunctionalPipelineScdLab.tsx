import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  History,
  Layers,
  Play,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'functional' | 'scd';
type PipelineStrategy = 'append' | 'merge_nodedup' | 'overwrite';
type ScdType = 'type1' | 'type2' | 'type3' | 'type4' | 'type6';

interface PartitionRow {
  orderId: string;
  ds: string;
  amount: number;
  versionTag: string;
  corrupted?: boolean;
}

interface FunctionalState {
  strategy: PipelineStrategy;
  partitions: Record<string, PartitionRow[]>;
  runsExecuted: number;
  lastEvent: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  mutatedDs: string[];
  revision: number;
}

const INITIAL_PARTITIONS: Record<string, PartitionRow[]> = {
  '2025-03-01': [
    { orderId: 'ORD-101', ds: '2025-03-01', amount: 120, versionTag: 'v1' },
    { orderId: 'ORD-102', ds: '2025-03-01', amount: 80, versionTag: 'v1' },
  ],
  '2025-03-02': [
    { orderId: 'ORD-201', ds: '2025-03-02', amount: 250, versionTag: 'v1' },
  ],
};

function clonePartitions(p: Record<string, PartitionRow[]>): Record<string, PartitionRow[]> {
  return Object.fromEntries(
    Object.entries(p).map(([k, rows]) => [k, rows.map((r) => ({ ...r }))])
  );
}

function createInitialFunctional(strategy: PipelineStrategy = 'overwrite'): FunctionalState {
  return {
    strategy,
    partitions: clonePartitions(INITIAL_PARTITIONS),
    runsExecuted: 2,
    lastEvent:
      'Clean initial state: partitions ds=2025-03-01 ($200) and ds=2025-03-02 ($250) materialized once.',
    tone: 'default',
    mutatedDs: [],
    revision: 0,
  };
}

interface CustomerDimRow {
  sk: number;
  customerId: number;
  name: string;
  tier: string;
  prevTier?: string;
  currentTier?: string;
  validFrom: string;
  validTo: string;
  isCurrent?: boolean;
}

interface ScdEvent {
  date: string;
  label: string;
  newTier: string;
}

const SCD_TIMELINE: ScdEvent[] = [
  { date: '2025-01-01', label: 'Initial signup (Silver)', newTier: 'Silver' },
  { date: '2025-02-01', label: 'Upgrade → Gold', newTier: 'Gold' },
  { date: '2025-03-10', label: 'Upgrade → Platinum', newTier: 'Platinum' },
];

const ORDERS_FACTS = [
  { orderId: 'O-1', orderDate: '2025-01-15', amount: 100 },
  { orderId: 'O-2', orderDate: '2025-02-14', amount: 200 },
  { orderId: 'O-3', orderDate: '2025-03-20', amount: 300 },
];

function buildScdRows(
  scdType: ScdType,
  stepIdx: number
): { mainRows: CustomerDimRow[]; historyRows: CustomerDimRow[] } {
  const events = SCD_TIMELINE.slice(0, stepIdx + 1);
  const latest = events[events.length - 1];

  if (scdType === 'type1') {
    return {
      mainRows: [
        {
          sk: 42,
          customerId: 42,
          name: 'Ada L.',
          tier: latest.newTier,
          validFrom: '2025-01-01',
          validTo: '9999-12-31',
        },
      ],
      historyRows: [],
    };
  }

  if (scdType === 'type2') {
    const mainRows: CustomerDimRow[] = events.map((ev, idx) => {
      const nextEv = events[idx + 1];
      return {
        sk: 100 + idx + 1,
        customerId: 42,
        name: 'Ada L.',
        tier: ev.newTier,
        validFrom: ev.date,
        validTo: nextEv ? nextEv.date : '9999-12-31',
        isCurrent: !nextEv,
      };
    });
    return { mainRows, historyRows: [] };
  }

  if (scdType === 'type3') {
    const prev = events.length >= 2 ? events[events.length - 2].newTier : 'NULL';
    return {
      mainRows: [
        {
          sk: 42,
          customerId: 42,
          name: 'Ada L.',
          tier: latest.newTier,
          prevTier: prev,
          validFrom: latest.date,
          validTo: '9999-12-31',
        },
      ],
      historyRows: [],
    };
  }

  if (scdType === 'type4') {
    const mainRows: CustomerDimRow[] = [
      {
        sk: 42,
        customerId: 42,
        name: 'Ada L.',
        tier: latest.newTier,
        validFrom: latest.date,
        validTo: '9999-12-31',
        isCurrent: true,
      },
    ];
    const historyRows: CustomerDimRow[] = events.map((ev, idx) => {
      const nextEv = events[idx + 1];
      return {
        sk: 200 + idx + 1,
        customerId: 42,
        name: 'Ada L.',
        tier: ev.newTier,
        validFrom: ev.date,
        validTo: nextEv ? nextEv.date : '9999-12-31',
        isCurrent: !nextEv,
      };
    });
    return { mainRows, historyRows };
  }

  // Type 6 = Hybrid (1 + 2 + 3): Type 2 rows + currentTier overwritten on all rows + prevTier
  const mainRows: CustomerDimRow[] = events.map((ev, idx) => {
    const nextEv = events[idx + 1];
    return {
      sk: 100 + idx + 1,
      customerId: 42,
      name: 'Ada L.',
      tier: ev.newTier,
      prevTier: idx > 0 ? events[idx - 1].newTier : 'NULL',
      currentTier: latest.newTier,
      validFrom: ev.date,
      validTo: nextEv ? nextEv.date : '9999-12-31',
      isCurrent: !nextEv,
    };
  });
  return { mainRows, historyRows: [] };
}

export function FunctionalPipelineScdLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('functional');
  const [fnState, setFnState] = useState<FunctionalState>(() => createInitialFunctional('overwrite'));
  const [scdType, setScdType] = useState<ScdType>('type2');
  const [scdStep, setScdStep] = useState<number>(2);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || fnState.revision === 0 || !rootRef.current) return;
    const ctx = gsap.context(() => {
      fnState.mutatedDs.forEach((ds) => {
        const el = rootRef.current?.querySelector(`[data-ds="${ds}"]`);
        if (el) {
          gsap.fromTo(
            el,
            { boxShadow: '0 0 0 3px var(--accent)' },
            { boxShadow: '0 0 0 0px transparent', duration: 0.55, ease: 'power2.out' }
          );
        }
      });
    }, rootRef);
    return () => ctx.revert();
  }, [fnState.revision, fnState.mutatedDs, reducedMotion]);

  const handleStrategyChange = (strategy: PipelineStrategy) => {
    setFnState(createInitialFunctional(strategy));
  };

  const handleRunRetryDay2 = () => {
    setFnState((prev) => {
      const next = clonePartitions(prev.partitions);
      const day = '2025-03-02';
      if (prev.strategy === 'append') {
        next[day].push({
          orderId: 'ORD-201',
          ds: day,
          amount: 250,
          versionTag: 'retry-dup',
          corrupted: true,
        });
        return {
          ...prev,
          partitions: next,
          runsExecuted: prev.runsExecuted + 1,
          lastEvent:
            'RETRY CORRUPTION (APPEND): Re-running ds=2025-03-02 appended ORD-201 a second time! Revenue doubled ($250 → $500).',
          tone: 'danger',
          mutatedDs: [day],
          revision: prev.revision + 1,
        };
      }
      if (prev.strategy === 'merge_nodedup') {
        const alreadyUpdated = next[day].some((r) => r.orderId === 'ORD-201');
        if (alreadyUpdated) {
          next[day] = next[day].map((r) =>
            r.orderId === 'ORD-201' ? { ...r, versionTag: 're-merged' } : r
          );
        }
        return {
          ...prev,
          partitions: next,
          runsExecuted: prev.runsExecuted + 1,
          lastEvent:
            'MERGE (retry on identical batch): ORD-201 matched by key, so single retry looks clean — NOW test Late Correction or Backfill to see where mutable MERGE diverges!',
          tone: 'warn',
          mutatedDs: [day],
          revision: prev.revision + 1,
        };
      }
      next[day] = [
        { orderId: 'ORD-201', ds: day, amount: 250, versionTag: 'v2-overwrite' },
      ];
      return {
        ...prev,
        partitions: next,
        runsExecuted: prev.runsExecuted + 1,
        lastEvent:
          'IDEMPOTENT OVERWRITE: Atomic INSERT OVERWRITE replaced ds=2025-03-02 cleanly. f(f(P)) = f(P) holds ($250).',
        tone: 'ok',
        mutatedDs: [day],
        revision: prev.revision + 1,
      };
    });
  };

  const handleLateCorrectionDay1 = () => {
    setFnState((prev) => {
      const next = clonePartitions(prev.partitions);
      const day = '2025-03-01';
      if (prev.strategy === 'append') {
        next[day].push({
          orderId: 'ORD-102',
          ds: day,
          amount: 40,
          versionTag: 'refund-dup',
          corrupted: true,
        });
        return {
          ...prev,
          partitions: next,
          runsExecuted: prev.runsExecuted + 1,
          lastEvent:
            'APPEND FAILURE: Late refund for ORD-102 ($80 → $40) appended as a third row, making day total $240 instead of $160!',
          tone: 'danger',
          mutatedDs: [day],
          revision: prev.revision + 1,
        };
      }
      if (prev.strategy === 'merge_nodedup') {
        next[day] = next[day].map((r) =>
          r.orderId === 'ORD-102'
            ? { ...r, amount: 40, versionTag: 'mutated-in-place', corrupted: true }
            : r
        );
        return {
          ...prev,
          partitions: next,
          runsExecuted: prev.runsExecuted + 1,
          lastEvent:
            'NON-REPRODUCIBLE MERGE: In-place UPDATE overwrote ORD-102 ($80 → $40) without keeping immutable staging history — if an earlier backfill runs from raw logs with a stale filter, state diverges silently!',
          tone: 'warn',
          mutatedDs: [day],
          revision: prev.revision + 1,
        };
      }
      next[day] = [
        { orderId: 'ORD-101', ds: day, amount: 120, versionTag: 'v2-overwrite' },
        { orderId: 'ORD-102', ds: day, amount: 40, versionTag: 'v2-overwrite' },
      ];
      return {
        ...prev,
        partitions: next,
        runsExecuted: prev.runsExecuted + 1,
        lastEvent:
          'PURE RECOMPUTATION: Partition ds=2025-03-01 recomputed from immutable raw events → exact deterministic $160 total.',
        tone: 'ok',
        mutatedDs: [day],
        revision: prev.revision + 1,
      };
    });
  };

  const handleBackfillWithNewLogic = () => {
    setFnState((prev) => {
      const next = clonePartitions(prev.partitions);
      if (prev.strategy === 'append') {
        for (const ds of Object.keys(next)) {
          next[ds].push({
            orderId: ds === '2025-03-01' ? 'ORD-103' : 'ORD-202',
            ds,
            amount: 50,
            versionTag: 'backfill-dup',
            corrupted: true,
          });
        }
        return {
          ...prev,
          partitions: next,
          runsExecuted: prev.runsExecuted + 1,
          lastEvent:
            'BACKFILL DISASTER (APPEND): Backfilling 2 days appended new rows on top of old outputs instead of replacing partitions!',
          tone: 'danger',
          mutatedDs: Object.keys(next),
          revision: prev.revision + 1,
        };
      }
      if (prev.strategy === 'merge_nodedup') {
        // Removed canceled order ORD-101 in new business logic, but MERGE only upserts matched keys and leaves zombie ORD-101!
        next['2025-03-01'].push({
          orderId: 'ORD-103',
          ds: '2025-03-01',
          amount: 50,
          versionTag: 'backfill-upsert',
        });
        next['2025-03-01'] = next['2025-03-01'].map((r) =>
          r.orderId === 'ORD-101'
            ? { ...r, versionTag: 'ZOMBIE (deleted in v2 logic!)', corrupted: true }
            : r
        );
        return {
          ...prev,
          partitions: next,
          runsExecuted: prev.runsExecuted + 1,
          lastEvent:
            'ZOMBIE ROW TRAP (MERGE): Updated logic excluded canceled ORD-101, but MERGE only inserts/updates new keys — zombie ORD-101 stays forever in ds=2025-03-01!',
          tone: 'danger',
          mutatedDs: ['2025-03-01'],
          revision: prev.revision + 1,
        };
      }
      next['2025-03-01'] = [
        { orderId: 'ORD-102', ds: '2025-03-01', amount: 40, versionTag: 'v3-logic' },
        { orderId: 'ORD-103', ds: '2025-03-01', amount: 50, versionTag: 'v3-logic' },
      ];
      next['2025-03-02'] = [
        { orderId: 'ORD-201', ds: '2025-03-02', amount: 250, versionTag: 'v3-logic' },
        { orderId: 'ORD-202', ds: '2025-03-02', amount: 50, versionTag: 'v3-logic' },
      ];
      return {
        ...prev,
        partitions: next,
        runsExecuted: prev.runsExecuted + 1,
        lastEvent:
          'CLEAN BACKFILL (FUNCTIONAL OVERWRITE): Canceled ORD-101 vanished and ORD-103/202 materialized atomically via staging swap — zero zombie rows!',
        tone: 'ok',
        mutatedDs: ['2025-03-01', '2025-03-02'],
        revision: prev.revision + 1,
      };
    });
  };

  const { mainRows, historyRows } = buildScdRows(scdType, scdStep);

  // Compute point-in-time vs current-attribute revenue breakdown for the active SCD mode
  const pointInTimeTotals: Record<string, number> = {};
  const currentTotals: Record<string, number> = {};
  const currentTier = SCD_TIMELINE[scdStep].newTier;

  for (const ord of ORDERS_FACTS) {
    if (ord.orderDate > SCD_TIMELINE[scdStep].date || scdStep === 2) {
      // evaluate all 3 orders for step 2; otherwise only orders up to current timeline date
    }
    const matchingTier =
      scdType === 'type1'
        ? currentTier
        : scdType === 'type3'
        ? ord.orderDate >= SCD_TIMELINE[scdStep].date
          ? currentTier
          : scdStep >= 1 && ord.orderDate >= SCD_TIMELINE[scdStep - 1].date
          ? SCD_TIMELINE[scdStep - 1].newTier
          : 'UNKNOWN (lost >1 hop!)'
        : (() => {
            const rowsToSearch = scdType === 'type4' ? historyRows : mainRows;
            const hit = rowsToSearch.find(
              (r) => ord.orderDate >= r.validFrom && ord.orderDate < r.validTo
            );
            return hit ? hit.tier : currentTier;
          })();

    pointInTimeTotals[matchingTier] = (pointInTimeTotals[matchingTier] ?? 0) + ord.amount;
    currentTotals[currentTier] = (currentTotals[currentTier] ?? 0) + ord.amount;
  }

  return (
    <CustomLab
      title="Functional Partition Backfill & SCD Types 1–6 Simulator"
      badge="Hands-On Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'functional' ? 'active' : ''}`}
            onClick={() => setTab('functional')}
          >
            <Layers size={13} /> Functional Backfills
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'scd' ? 'active' : ''}`}
            onClick={() => setTab('scd')}
          >
            <History size={13} /> SCD Types 1–6
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'functional' ? (
          <>
            <div className="prim-header">
              <div className="step-pills">
                {(
                  [
                    ['overwrite', 'Functional Partition Overwrite'],
                    ['merge_nodedup', 'Mutable Upsert (MERGE)'],
                    ['append', 'Naive Append'],
                  ] as [PipelineStrategy, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-pill ${fnState.strategy === id ? 'active' : ''}`}
                    onClick={() => handleStrategyChange(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="step-btn"
                onClick={() => setFnState(createInitialFunctional(fnState.strategy))}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="prim-controls">
              <button type="button" className="step-btn primary" onClick={handleRunRetryDay2}>
                <RefreshCw size={13} /> Retry Batch ds=2025-03-02
              </button>
              <button type="button" className="step-btn" onClick={handleLateCorrectionDay1}>
                <Play size={13} /> Late Refund (ORD-102: $80→$40)
              </button>
              <button type="button" className="step-btn" onClick={handleBackfillWithNewLogic}>
                <Database size={13} /> Backfill v2 (Drop Canceled ORD-101)
              </button>
            </div>

            <div
              className={`lab-banner ${
                fnState.tone === 'ok'
                  ? 'lab-banner--ok'
                  : fnState.tone === 'danger'
                  ? 'lab-banner--danger'
                  : fnState.tone === 'warn'
                  ? 'lab-banner--warn'
                  : ''
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                {fnState.tone === 'ok' ? (
                  <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                ) : fnState.tone !== 'default' ? (
                  <AlertTriangle
                    size={15}
                    style={{
                      color: fnState.tone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                      flexShrink: 0,
                    }}
                  />
                ) : null}
                <span>{fnState.lastEvent}</span>
              </div>
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                runs={fnState.runsExecuted}
              </span>
            </div>

            <div className="lab-grid-2">
              {Object.entries(fnState.partitions).map(([ds, rows]) => {
                const total = rows.reduce((acc, r) => acc + r.amount, 0);
                const hasCorruption = rows.some((r) => r.corrupted);
                return (
                  <div
                    key={ds}
                    data-ds={ds}
                    className="panel-box"
                    style={{
                      borderTop: `3px solid ${hasCorruption ? 'var(--danger)' : 'var(--ok)'}`,
                    }}
                  >
                    <div className="kv-row" style={{ marginBottom: '0.45rem' }}>
                      <span className="panel-box-title" style={{ margin: 0 }}>
                        Partition ds={ds}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: hasCorruption ? 'var(--danger)' : 'var(--ok)',
                        }}
                      >
                        SUM = ${total} ({rows.length} rows)
                      </span>
                    </div>
                    <div className="kv-list">
                      {rows.map((r, i) => (
                        <div
                          key={`${r.orderId}-${i}`}
                          className="kv-row mono"
                          style={{
                            fontSize: '0.75rem',
                            padding: '0.28rem 0.45rem',
                            borderRadius: 4,
                            background: r.corrupted ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                            color: r.corrupted ? 'var(--danger)' : 'var(--text)',
                          }}
                        >
                          <span>{r.orderId}</span>
                          <span>${r.amount}</span>
                          <span style={{ opacity: 0.8 }}>{r.versionTag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="prim-header">
              <div className="step-pills">
                {(
                  [
                    ['type1', 'Type 1 (Overwrite)'],
                    ['type2', 'Type 2 (History Rows)'],
                    ['type3', 'Type 3 (Prev Col)'],
                    ['type4', 'Type 4 (Mini/History)'],
                    ['type6', 'Type 6 (1+2+3 Hybrid)'],
                  ] as [ScdType, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-pill ${scdType === id ? 'active' : ''}`}
                    onClick={() => setScdType(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="prim-controls">
                {SCD_TIMELINE.map((ev, idx) => (
                  <button
                    key={ev.date}
                    type="button"
                    className={`step-btn ${scdStep === idx ? 'primary' : ''}`}
                    onClick={() => setScdStep(idx)}
                  >
                    {idx + 1}. {ev.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <div className="panel-box-title">
                dim_customer ({scdType.toUpperCase()}) — As of {SCD_TIMELINE[scdStep].date}
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>sk</th>
                    <th>cust_id</th>
                    <th>tier</th>
                    {(scdType === 'type3' || scdType === 'type6') && <th>prev_tier</th>}
                    {scdType === 'type6' && <th>current_tier</th>}
                    <th>valid_from</th>
                    <th>valid_to</th>
                    {(scdType === 'type2' || scdType === 'type4' || scdType === 'type6') && (
                      <th>is_current</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {mainRows.map((r) => (
                    <tr key={r.sk} className={r.isCurrent ? 'state-trace-row changed' : ''}>
                      <td className="mono">{r.sk}</td>
                      <td className="mono">{r.customerId}</td>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {r.tier}
                      </td>
                      {(scdType === 'type3' || scdType === 'type6') && (
                        <td className="mono">{r.prevTier}</td>
                      )}
                      {scdType === 'type6' && (
                        <td className="mono" style={{ color: 'var(--accent)' }}>
                          {r.currentTier}
                        </td>
                      )}
                      <td className="mono">{r.validFrom}</td>
                      <td className="mono">{r.validTo}</td>
                      {(scdType === 'type2' || scdType === 'type4' || scdType === 'type6') && (
                        <td className="mono">{String(Boolean(r.isCurrent))}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>

              {historyRows.length > 0 && (
                <div style={{ marginTop: '0.65rem' }}>
                  <div className="panel-box-title">dim_customer_history (Type 4 Audit Log)</div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>hist_sk</th>
                        <th>cust_id</th>
                        <th>tier</th>
                        <th>valid_from</th>
                        <th>valid_to</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historyRows.map((r) => (
                        <tr key={r.sk}>
                          <td className="mono">{r.sk}</td>
                          <td className="mono">{r.customerId}</td>
                          <td className="mono">{r.tier}</td>
                          <td className="mono">{r.validFrom}</td>
                          <td className="mono">{r.validTo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title">Point-in-Time Revenue (As-Of Order Date)</div>
                <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                  {Object.entries(pointInTimeTotals).map(([tier, amt]) => (
                    <div key={tier} className="kv-row">
                      <span>{tier}</span>
                      <strong>${amt}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  {scdType === 'type1'
                    ? 'Type 1 erases history: Jan/Feb orders misattributed to latest tier!'
                    : scdType === 'type3'
                    ? 'Type 3 tracks only 1 previous value: 2nd upgrade wipes Silver forever!'
                    : 'Exact historical attribution across all 3 orders (O-1:$100, O-2:$200, O-3:$300).'}
                </div>
              </div>

              <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                <div className="panel-box-title">Current-State Rollup (No Date Join Needed?)</div>
                <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                  {Object.entries(currentTotals).map(([tier, amt]) => (
                    <div key={tier} className="kv-row">
                      <span>current_tier = {tier}</span>
                      <strong>${amt}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  {scdType === 'type6'
                    ? 'Type 6 exposes BOTH historical tier AND current_tier on every row — zero extra join for "as-is" vs "as-was"!'
                    : scdType === 'type2'
                    ? 'Pure Type 2 requires a self-join to is_current = true to slice historical facts by today’s tier.'
                    : 'Current dimension row gives today’s tier directly.'}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
