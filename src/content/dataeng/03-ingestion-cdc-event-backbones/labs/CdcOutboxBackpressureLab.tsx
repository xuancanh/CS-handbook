import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  Flame,
  PauseCircle,
  Play,
  RotateCcw,
  Users,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'cdc' | 'backpressure';
type CdcPattern = 'dual_write' | 'outbox' | 'debezium';

interface CdcState {
  pattern: CdcPattern;
  dbOrders: string[];
  outboxRows: string[];
  walRetainedMb: number;
  slotActive: boolean;
  kafkaEvents: string[];
  banner: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function createInitialCdc(pattern: CdcPattern): CdcState {
  return {
    pattern,
    dbOrders: ['ORD-500 ($90)'],
    outboxRows: [],
    walRetainedMb: 16,
    slotActive: true,
    kafkaEvents: ['ORD-500 ($90)'],
    banner:
      pattern === 'dual_write'
        ? 'Dual-Write mode: App commits to Postgres and separately calls Kafka producer.send() — no cross-system atomicity!'
        : pattern === 'outbox'
        ? 'Transactional Outbox: App writes orders + outbox inside ONE local ACID transaction; async relay ships to Kafka.'
        : 'Debezium WAL (pgoutput): App only writes orders table; Postgres logical replication slot streams committed WAL LSNs to Kafka.',
    tone: 'default',
    revision: 0,
  };
}

type KeyStrategy = 'natural' | 'salted';
type ConsumerMode = 'eager' | 'cooperative' | 'share_group';
type PoisonPolicy = 'blocking_retry' | 'dlq';

interface PartitionView {
  id: number;
  lag: number;
  hotEvents: number;
  owner: string;
  blocked: boolean;
}

interface BackboneState {
  keyStrategy: KeyStrategy;
  consumerMode: ConsumerMode;
  poisonPolicy: PoisonPolicy;
  partitions: PartitionView[];
  workerCount: number;
  dlqCount: number;
  rebalancePauseMs: number;
  banner: string;
  tone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function createInitialBackbone(
  keyStrategy: KeyStrategy = 'natural',
  consumerMode: ConsumerMode = 'cooperative',
  poisonPolicy: PoisonPolicy = 'dlq'
): BackboneState {
  const owners =
    consumerMode === 'share_group'
      ? ['Pool (W1..W4)', 'Pool (W1..W4)', 'Pool (W1..W4)', 'Pool (W1..W4)']
      : ['W1', 'W2', 'W3', 'W1'];
  return {
    keyStrategy,
    consumerMode,
    poisonPolicy,
    partitions: [0, 1, 2, 3].map((id) => ({
      id,
      lag: 2,
      hotEvents: 0,
      owner: owners[id],
      blocked: false,
    })),
    workerCount: 3,
    dlqCount: 0,
    rebalancePauseMs: 0,
    banner: 'Steady state: 4 partitions, 3 active workers. Inject a hot-tenant burst, scale-out, or poison pill!',
    tone: 'default',
    revision: 0,
  };
}

export function CdcOutboxBackpressureLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('cdc');
  const [cdc, setCdc] = useState<CdcState>(() => createInitialCdc('debezium'));
  const [bb, setBb] = useState<BackboneState>(() => createInitialBackbone());
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const target = rootRef.current.querySelector('[data-cdc-banner]');
    if (!target) return;
    gsap.fromTo(
      target,
      { opacity: 0.65, y: 3 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
    );
  }, [cdc.revision, bb.revision, tab, reducedMotion]);

  const handleCdcNormal = () => {
    setCdc((prev) => {
      const nextNum = 500 + prev.dbOrders.length;
      const item = `ORD-${nextNum} ($120)`;
      if (prev.pattern === 'dual_write') {
        return {
          ...prev,
          dbOrders: [...prev.dbOrders, item],
          kafkaEvents: [...prev.kafkaEvents, item],
          banner: `Normal path succeeded (${item} in both DB and Kafka) — but the race window remains unprotected.`,
          tone: 'ok',
          revision: prev.revision + 1,
        };
      }
      if (prev.pattern === 'outbox') {
        return {
          ...prev,
          dbOrders: [...prev.dbOrders, item],
          outboxRows: prev.slotActive ? prev.outboxRows : [...prev.outboxRows, `${item} [SENT=false]`],
          kafkaEvents: prev.slotActive ? [...prev.kafkaEvents, item] : prev.kafkaEvents,
          banner: prev.slotActive
            ? `ACID commit wrote orders + outbox; relay published ${item} to Kafka and marked published.`
            : `DB committed ${item} + outbox row safely; relay is paused so it sits durably in outbox until relay resumes.`,
          tone: prev.slotActive ? 'ok' : 'warn',
          revision: prev.revision + 1,
        };
      }
      return {
        ...prev,
        dbOrders: [...prev.dbOrders, item],
        walRetainedMb: prev.slotActive ? 16 : prev.walRetainedMb + 64,
        kafkaEvents: prev.slotActive ? [...prev.kafkaEvents, item] : prev.kafkaEvents,
        banner: prev.slotActive
          ? `DB committed ${item} to WAL; Debezium pgoutput streamed LSN immediately to Kafka.`
          : `DB committed ${item}, but Debezium slot is PAUSED — Postgres must retain WAL (+64 MB) until confirmed_flush_lsn advances!`,
        tone: prev.slotActive ? 'ok' : 'warn',
        revision: prev.revision + 1,
      };
    });
  };

  const handleBrokerTimeoutAfterDbCommit = () => {
    setCdc((prev) => {
      const nextNum = 500 + prev.dbOrders.length;
      const item = `ORD-${nextNum} ($340)`;
      if (prev.pattern === 'dual_write') {
        return {
          ...prev,
          dbOrders: [...prev.dbOrders, item],
          banner: `DATA LOSS (Dual-Write): Postgres committed ${item}, then app crashed / Kafka timed out! Analytics & downstream billing NEVER receive ${item}!`,
          tone: 'danger',
          revision: prev.revision + 1,
        };
      }
      if (prev.pattern === 'outbox') {
        return {
          ...prev,
          dbOrders: [...prev.dbOrders, item],
          outboxRows: [...prev.outboxRows, `${item} [RETRY_PENDING]`],
          banner: `SAFE UNDER BROKER OUTAGE (Outbox): DB committed ${item} + outbox row atomically. Relay retries Kafka until ACKed — zero lost events!`,
          tone: 'ok',
          revision: prev.revision + 1,
        };
      }
      return {
        ...prev,
        dbOrders: [...prev.dbOrders, item],
        walRetainedMb: prev.walRetainedMb + 48,
        banner: `SAFE UNDER BROKER OUTAGE (Debezium WAL): ${item} is safe in Postgres WAL. Once Kafka recovers, Debezium resumes from confirmed_flush_lsn!`,
        tone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleDbRollbackAfterKafka = () => {
    setCdc((prev) => {
      const nextNum = 500 + prev.dbOrders.length;
      const item = `ORD-${nextNum} ($999)`;
      if (prev.pattern === 'dual_write') {
        return {
          ...prev,
          kafkaEvents: [...prev.kafkaEvents, `${item} [PHANTOM!]`],
          banner: `PHANTOM EVENT (Dual-Write): App published ${item} to Kafka first, then DB constraint/deadlock rolled back Postgres! Warehouse bills a nonexistent order!`,
          tone: 'danger',
          revision: prev.revision + 1,
        };
      }
      return {
        ...prev,
        banner:
          prev.pattern === 'outbox'
            ? `ROLLBACK ISOLATION (Outbox): DB rolled back orders + outbox together in ONE transaction — zero phantom events ever reach Kafka!`
            : `ROLLBACK ISOLATION (Debezium WAL): Postgres pgoutput ONLY emits transactions after a WAL COMMIT record — aborted transactions never enter Kafka!`,
        tone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleToggleSlotOrRelay = () => {
    setCdc((prev) => {
      const nextActive = !prev.slotActive;
      if (!nextActive) {
        return {
          ...prev,
          slotActive: false,
          walRetainedMb: prev.pattern === 'debezium' ? prev.walRetainedMb + 256 : prev.walRetainedMb,
          banner:
            prev.pattern === 'debezium'
              ? 'CDC CONNECTOR STOPPED! Inactive replication slot pins Postgres WAL on primary SSD — if left unmonitored, primary disk hits 100% and crashes OLTP!'
              : 'Relay paused: events accumulate safely in local outbox table (watch table bloat + vacuum pressure).',
          tone: 'danger',
          revision: prev.revision + 1,
        };
      }
      const flushed = prev.outboxRows.map((r) => r.replace(' [RETRY_PENDING]', '').replace(' [SENT=false]', ''));
      return {
        ...prev,
        slotActive: true,
        outboxRows: [],
        walRetainedMb: 16,
        kafkaEvents:
          prev.pattern === 'outbox'
            ? [...prev.kafkaEvents, ...flushed]
            : prev.dbOrders.slice(),
        banner: 'Consumer/CDC resumed! Backlog drained and WAL/outbox storage reclaimed cleanly.',
        tone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleHotBurst = () => {
    setBb((prev) => {
      const nextParts = prev.partitions.map((p) => ({ ...p }));
      if (prev.keyStrategy === 'natural') {
        nextParts[0].lag += 80;
        nextParts[0].hotEvents += 80;
        nextParts[1].lag += 7;
        nextParts[2].lag += 7;
        nextParts[3].lag += 6;
        return {
          ...prev,
          partitions: nextParts,
          rebalancePauseMs: 0,
          banner:
            prev.consumerMode === 'share_group'
              ? 'HOT KEY ON P0 (+80 events): All workers in Share Group still pull records concurrently across P0 via per-record locks, softening skew!'
              : 'HOT-KEY SKEW ON P0: 80% of events hashed to tenant_01 → Partition 0! Even with 3–6 consumers, ONLY P0’s single owner can process tenant_01!',
          tone: prev.consumerMode === 'share_group' ? 'ok' : 'danger',
          revision: prev.revision + 1,
        };
      }
      nextParts.forEach((p) => {
        p.lag += 25;
        p.hotEvents += 20;
      });
      return {
        ...prev,
        partitions: nextParts,
        rebalancePauseMs: 0,
        banner:
          'SALTED KEY (tenant_01#0..3): Celebrity tenant traffic spread evenly (+25/partition) across all workers — per-key strict ordering traded for 4× throughput!',
        tone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleScaleOutWorker = () => {
    setBb((prev) => {
      const nextWorkers = Math.min(6, prev.workerCount + 1);
      const nextParts = prev.partitions.map((p) => ({ ...p }));
      if (prev.consumerMode === 'share_group') {
        nextParts.forEach((p) => {
          p.owner = `Pool (W1..W${nextWorkers})`;
        });
        return {
          ...prev,
          workerCount: nextWorkers,
          partitions: nextParts,
          rebalancePauseMs: 40,
          banner: `SHARE GROUP SCALE-OUT (${nextWorkers} workers > 4 partitions!): Extra workers immediately acquire records concurrently without partition starvation!`,
          tone: 'ok',
          revision: prev.revision + 1,
        };
      }
      // Standard consumer group: max active workers = 4 partitions
      const activeCap = Math.min(4, nextWorkers);
      nextParts.forEach((p, idx) => {
        p.owner = `W${(idx % activeCap) + 1}`;
      });
      const idleWorkers = Math.max(0, nextWorkers - 4);
      const pauseMs = prev.consumerMode === 'eager' ? 4200 : 180;
      return {
        ...prev,
        workerCount: nextWorkers,
        partitions: nextParts,
        rebalancePauseMs: pauseMs,
        banner:
          idleWorkers > 0
            ? `PARTITION CEILING HIT: ${nextWorkers} workers > 4 partitions → ${idleWorkers} worker(s) sit 100% IDLE! (${prev.consumerMode === 'eager' ? 'Eager stop-the-world paused ALL partitions 4.2s' : 'Cooperative sticky migrated 1 partition in 180ms'})`
            : prev.consumerMode === 'eager'
            ? `EAGER REBALANCE (4.2s STOP-THE-WORLD): All 4 partitions revoked globally before reassigning to ${nextWorkers} workers!`
            : `COOPERATIVE STICKY REBALANCE (180ms): Only 1 partition migrated to W${nextWorkers}; other 3 kept streaming uninterrupted!`,
        tone: idleWorkers > 0 || prev.consumerMode === 'eager' ? 'warn' : 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handlePoisonPill = () => {
    setBb((prev) => {
      const nextParts = prev.partitions.map((p) => ({ ...p }));
      if (prev.poisonPolicy === 'blocking_retry') {
        nextParts[0].blocked = true;
        nextParts[0].lag += 30;
        return {
          ...prev,
          partitions: nextParts,
          banner:
            'HEAD-OF-LINE POISON PILL ON P0: Malformed JSON fails infinitely, stalling P0 offset commit — if retry exceeds max.poll.interval.ms, group enters a rebalance death spiral!',
          tone: 'danger',
          revision: prev.revision + 1,
        };
      }
      nextParts[0].blocked = false;
      return {
        ...prev,
        partitions: nextParts,
        dlqCount: prev.dlqCount + 1,
        banner:
          'POISON PILL DIVERTED TO DLQ: Malformed record routed to orders.dlq with stack trace + original offset; P0 keeps flowing with zero lag stall!',
        tone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  return (
    <CustomLab
      title="CDC Outbox/WAL Reliability & Kafka Partition Backpressure Simulator"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'cdc' ? 'active' : ''}`}
            onClick={() => setTab('cdc')}
          >
            <Database size={13} /> Dual-Write / Outbox / WAL
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'backpressure' ? 'active' : ''}`}
            onClick={() => setTab('backpressure')}
          >
            <Activity size={13} /> Skew, Rebalance &amp; DLQ
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'cdc' ? (
          <>
            <div className="prim-header">
              <div className="step-pills">
                {(
                  [
                    ['debezium', 'Debezium WAL (pgoutput)'],
                    ['outbox', 'Transactional Outbox'],
                    ['dual_write', 'Naive Dual-Write'],
                  ] as [CdcPattern, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-pill ${cdc.pattern === id ? 'active' : ''}`}
                    onClick={() => setCdc(createInitialCdc(id))}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="step-btn"
                onClick={() => setCdc(createInitialCdc(cdc.pattern))}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="prim-controls">
              <button type="button" className="step-btn primary" onClick={handleCdcNormal}>
                <Play size={13} /> Commit Checkout Order
              </button>
              <button type="button" className="step-btn" onClick={handleBrokerTimeoutAfterDbCommit}>
                <AlertTriangle size={13} /> Fault: DB Commit → Kafka Timeout
              </button>
              <button type="button" className="step-btn" onClick={handleDbRollbackAfterKafka}>
                <Flame size={13} /> Fault: Kafka Send → DB Rollback
              </button>
              {cdc.pattern !== 'dual_write' && (
                <button
                  type="button"
                  className={`step-btn ${!cdc.slotActive ? 'danger-active' : ''}`}
                  onClick={handleToggleSlotOrRelay}
                >
                  <PauseCircle size={13} /> {cdc.slotActive ? 'Pause Slot / Relay' : 'Resume Slot / Relay'}
                </button>
              )}
            </div>

            <div
              data-cdc-banner
              className={`lab-banner ${
                cdc.tone === 'ok'
                  ? 'lab-banner--ok'
                  : cdc.tone === 'danger'
                  ? 'lab-banner--danger'
                  : cdc.tone === 'warn'
                  ? 'lab-banner--warn'
                  : ''
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                {cdc.tone === 'ok' ? (
                  <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                ) : cdc.tone !== 'default' ? (
                  <AlertTriangle
                    size={15}
                    style={{
                      color: cdc.tone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                      flexShrink: 0,
                    }}
                  />
                ) : null}
                <span>{cdc.banner}</span>
              </div>
            </div>

            <div className="lab-grid-3">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title">Postgres orders Table</div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  {cdc.dbOrders.map((o, i) => (
                    <div key={i} style={{ padding: '0.2rem 0.4rem', background: 'var(--bg-subtle)', borderRadius: 4 }}>
                      {o}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  borderTop: `3px solid ${!cdc.slotActive ? 'var(--danger)' : 'var(--purple)'}`,
                }}
              >
                <div className="panel-box-title">
                  {cdc.pattern === 'outbox'
                    ? 'Outbox Table Buffer'
                    : cdc.pattern === 'debezium'
                    ? 'Postgres WAL Replication Slot'
                    : 'No Durable Buffer'}
                </div>
                {cdc.pattern === 'dual_write' ? (
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    App memory only — crash loses unacknowledged events permanently.
                  </div>
                ) : cdc.pattern === 'outbox' ? (
                  <div className="kv-list mono" style={{ fontSize: '0.73rem' }}>
                    {cdc.outboxRows.length === 0 ? (
                      <span style={{ color: 'var(--ok)' }}>0 pending (all relayed!)</span>
                    ) : (
                      cdc.outboxRows.map((r, i) => (
                        <div key={i} style={{ color: 'var(--warn)' }}>
                          {r}
                        </div>
                      ))
                    )}
                  </div>
                ) : (
                  <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                    <div className="kv-row">
                      <span>slot_state:</span>
                      <strong style={{ color: cdc.slotActive ? 'var(--ok)' : 'var(--danger)' }}>
                        {cdc.slotActive ? 'ACTIVE' : 'INACTIVE (PINNED!)'}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>WAL retained:</span>
                      <strong style={{ color: cdc.walRetainedMb > 100 ? 'var(--danger)' : 'var(--text)' }}>
                        {cdc.walRetainedMb} MB
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title">Kafka orders.events</div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  {cdc.kafkaEvents.map((e, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '0.2rem 0.4rem',
                        background: e.includes('PHANTOM') ? 'var(--danger-soft)' : 'var(--ok-soft)',
                        color: e.includes('PHANTOM') ? 'var(--danger)' : 'var(--text)',
                        borderRadius: 4,
                      }}
                    >
                      {e}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="prim-header">
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${bb.keyStrategy === 'natural' ? 'active' : ''}`}
                  onClick={() =>
                    setBb(createInitialBackbone('natural', bb.consumerMode, bb.poisonPolicy))
                  }
                >
                  Key: tenant_id
                </button>
                <button
                  type="button"
                  className={`step-pill ${bb.keyStrategy === 'salted' ? 'active' : ''}`}
                  onClick={() =>
                    setBb(createInitialBackbone('salted', bb.consumerMode, bb.poisonPolicy))
                  }
                >
                  Key: tenant_id#salt
                </button>
                {(
                  [
                    ['eager', 'Eager Rebalance'],
                    ['cooperative', 'Cooperative Sticky'],
                    ['share_group', 'Share Group (Queue)'],
                  ] as [ConsumerMode, string][]
                ).map(([m, label]) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-pill ${bb.consumerMode === m ? 'active' : ''}`}
                    onClick={() =>
                      setBb(createInitialBackbone(bb.keyStrategy, m, bb.poisonPolicy))
                    }
                  >
                    {label}
                  </button>
                ))}
                <button
                  type="button"
                  className={`step-pill ${bb.poisonPolicy === 'dlq' ? 'active' : ''}`}
                  onClick={() =>
                    setBb((prev) => ({
                      ...prev,
                      poisonPolicy: prev.poisonPolicy === 'dlq' ? 'blocking_retry' : 'dlq',
                    }))
                  }
                >
                  Poison Policy: {bb.poisonPolicy === 'dlq' ? 'DLQ Route' : 'Blocking Retry'}
                </button>
              </div>
              <button
                type="button"
                className="step-btn"
                onClick={() =>
                  setBb(createInitialBackbone(bb.keyStrategy, bb.consumerMode, bb.poisonPolicy))
                }
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="prim-controls">
              <button type="button" className="step-btn primary" onClick={handleHotBurst}>
                <Flame size={13} /> Burst 100 Events (80% tenant_01)
              </button>
              <button type="button" className="step-btn" onClick={handleScaleOutWorker}>
                <Users size={13} /> Scale Out Consumers (+1 Worker: {bb.workerCount}→{Math.min(6, bb.workerCount + 1)})
              </button>
              <button type="button" className="step-btn" onClick={handlePoisonPill}>
                <AlertTriangle size={13} /> Inject Poison Pill on P0
              </button>
            </div>

            <div
              data-cdc-banner
              className={`lab-banner ${
                bb.tone === 'ok'
                  ? 'lab-banner--ok'
                  : bb.tone === 'danger'
                  ? 'lab-banner--danger'
                  : bb.tone === 'warn'
                  ? 'lab-banner--warn'
                  : ''
              }`}
              style={{ fontSize: '0.81rem' }}
            >
              <span>{bb.banner}</span>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                workers={bb.workerCount} · pause={bb.rebalancePauseMs}ms · DLQ={bb.dlqCount}
              </span>
            </div>

            <div className="lab-grid-4">
              {bb.partitions.map((p) => (
                <div
                  key={p.id}
                  className="panel-box"
                  style={{
                    borderTop: `3px solid ${
                      p.blocked || p.lag > 40
                        ? 'var(--danger)'
                        : p.lag > 15
                        ? 'var(--warn)'
                        : 'var(--ok)'
                    }`,
                  }}
                >
                  <div className="kv-row" style={{ marginBottom: '0.35rem' }}>
                    <strong className="mono" style={{ fontSize: '0.82rem' }}>
                      Partition {p.id}
                    </strong>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                      {p.owner}
                    </span>
                  </div>
                  <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                    <div className="kv-row">
                      <span>Lag:</span>
                      <strong style={{ color: p.lag > 40 ? 'var(--danger)' : 'var(--text)' }}>
                        {p.lag} msgs
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>Hot tenant:</span>
                      <span>{p.hotEvents}</span>
                    </div>
                    <div className="kv-row">
                      <span>State:</span>
                      <strong style={{ color: p.blocked ? 'var(--danger)' : 'var(--ok)' }}>
                        {p.blocked ? 'BLOCKED (HoL)' : 'FLOWING'}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
