import { useState } from 'react';
import { Activity, AlertOctagon, HardDrive, Layers, RotateCcw, Split, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';

type LabTab = 'shard' | 'checkpoint';

interface ShardPartition {
  id: string;
  range: string;
  putQps: number;
  limitQps: number;
  status: 'ok' | 'hot' | 'throttled';
}

const SHARD_PUT_LIMIT = 3500;

export function ObjectStoreS3TailLab() {
  const [tab, setTab] = useState<LabTab>('shard');

  /* ---------------- Tab 1: Prefix Sharding & Auto-Split ---------------- */
  const [keyPattern, setKeyPattern] = useState<'monotonic' | 'hashed'>('monotonic');
  const [autoSplit, setAutoSplit] = useState(true);
  const [totalPutQps, setTotalPutQps] = useState(3000);
  const [splitDepth, setSplitDepth] = useState(1); // 1 = 1 shard, 2 = 2 shards, 4 = 4 shards, 8 = 8 shards

  const buildShards = (): ShardPartition[] => {
    const count = keyPattern === 'hashed' ? Math.max(4, splitDepth) : autoSplit ? splitDepth : 1;
    const shards: ShardPartition[] = [];
    for (let i = 0; i < count; i++) {
      // Under monotonic keys with autoSplit=false (or before split finishes), 100% hits last shard
      const isHotTarget = keyPattern === 'monotonic' && !autoSplit;
      const share = isHotTarget
        ? i === count - 1
          ? totalPutQps
          : 0
        : keyPattern === 'monotonic'
        ? // Even with auto-split, monotonic append still concentrates 65% on tail until split propagates
          i === count - 1
          ? Math.round(totalPutQps * (count === 1 ? 1 : 0.45))
          : Math.round((totalPutQps * 0.55) / Math.max(1, count - 1))
        : Math.round(totalPutQps / count);

      const status: ShardPartition['status'] =
        share > SHARD_PUT_LIMIT ? 'throttled' : share > SHARD_PUT_LIMIT * 0.8 ? 'hot' : 'ok';

      shards.push({
        id: `shard-${i}`,
        range:
          keyPattern === 'hashed'
            ? `[${Math.floor((256 / count) * i)
                .toString(16)
                .padStart(2, '0')}..${Math.floor((256 / count) * (i + 1) - 1)
                .toString(16)
                .padStart(2, '0')}]`
            : `2026-12/${i * 15}m..${(i + 1) * 15}m`,
        putQps: share,
        limitQps: SHARD_PUT_LIMIT,
        status,
      });
    }
    return shards;
  };

  const shards = buildShards();
  const throttledShards = shards.filter((s) => s.status === 'throttled');
  const droppedQps = shards.reduce((acc, s) => acc + Math.max(0, s.putQps - s.limitQps), 0);
  const error503Pct = Math.round((droppedQps / Math.max(1, totalPutQps)) * 100);

  const handleBurst = () => {
    setTotalPutQps((q) => Math.min(24000, q + 3000));
    if (autoSplit) {
      setSplitDepth((d) => Math.min(8, d * 2));
    }
  };

  /* ---------------- Tab 2: AI Checkpoint & EC Rebuild Storm ---------------- */
  const [ckptTib, setCkptTib] = useState(8);
  const [windowSec, setWindowSec] = useState(30);
  const [ecScheme, setEcScheme] = useState<'rs84' | 'rs104' | 'lrc1222'>('rs104');
  const [failedNodes, setFailedNodes] = useState(1);

  const reqThroughputGibS = (ckptTib * 1024) / windowSec;
  const partSizeMib = 64;
  const reqPutPerSec = Math.round((reqThroughputGibS * 1024) / partSizeMib);
  const minShardsNeeded = Math.ceil(reqPutPerSec / SHARD_PUT_LIMIT);

  const ecMeta =
    ecScheme === 'rs84'
      ? { label: 'RS(8,4)', parityFrac: 1.5, repairReadFanout: 8 }
      : ecScheme === 'rs104'
      ? { label: 'RS(10,4)', parityFrac: 1.4, repairReadFanout: 10 }
      : { label: 'LRC(12,2,2)', parityFrac: 1.33, repairReadFanout: 6 };

  // Backend write fanout = payload * parityFrac
  const backendWriteGibS = reqThroughputGibS * ecMeta.parityFrac;
  // Assume each failed node holds 12 TB of hot stripes needing 30-min rebuild -> simulated storm pressure
  const rebuildTrafficGibS = failedNodes * ecMeta.repairReadFanout * 1.8;
  const totalFabricDemandGibS = backendWriteGibS + rebuildTrafficGibS;
  const clusterFabricCapGibS = 450; // e.g. 450 GiB/s backend cluster fabric
  const stormCongested = totalFabricDemandGibS > clusterFabricCapGibS;

  return (
    <CustomLab
      title="S3 Metadata Auto-Sharding, AI Checkpoint Fan-In & EC Rebuild Storm Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'shard' ? 'primary' : ''}`}
            onClick={() => setTab('shard')}
          >
            <Split size={13} /> S3 Prefix Shard-Split
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'checkpoint' ? 'primary' : ''}`}
            onClick={() => setTab('checkpoint')}
          >
            <Activity size={13} /> AI Checkpoint &amp; EC Storm
          </button>
        </div>
      }
    >
      {tab === 'shard' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div
            className={`lab-banner ${
              error503Pct > 0 ? 'lab-banner--danger' : shards.some((s) => s.status === 'hot') ? 'lab-banner--warn' : 'lab-banner--ok'
            }`}
          >
            <span style={{ fontSize: '0.83rem' }}>
              {error503Pct > 0
                ? `HTTP 503 SlowDown! ${throttledShards.length} shard(s) exceeded ${SHARD_PUT_LIMIT} PUT/s (${error503Pct}% throttled). Enable Auto-Split or hash keys across prefixes!`
                : `Healthy S3 Metadata Index: ${totalPutQps.toLocaleString()} PUT/s distributed across ${shards.length} shard(s) with 0% 503 SlowDown.`}
            </span>
            <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
              Shards={shards.length} · 503 Rate={error503Pct}%
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${keyPattern === 'monotonic' ? 'primary' : ''}`}
              onClick={() => setKeyPattern('monotonic')}
            >
              Keys: Monotonic Timestamp
            </button>
            <button
              type="button"
              className={`step-btn ${keyPattern === 'hashed' ? 'primary' : ''}`}
              onClick={() => setKeyPattern('hashed')}
            >
              Keys: Hashed Hex Prefix
            </button>
            <button
              type="button"
              className={`step-btn ${autoSplit ? 'active' : ''}`}
              onClick={() => setAutoSplit((v) => !v)}
            >
              Dynamic Auto-Split: {autoSplit ? 'ON (2018+)' : 'OFF (Legacy)'}
            </button>
            <button type="button" className="step-btn primary" onClick={handleBurst}>
              <Zap size={13} /> +3,000 PUT/s Burst
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setTotalPutQps(3000);
                setSplitDepth(1);
              }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              <Layers size={13} style={{ display: 'inline', marginRight: 4 }} />
              Lexicographic Metadata Index Partitions (Limit: {SHARD_PUT_LIMIT} PUT/s per Partition)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(4, shards.length)}, minmax(0, 1fr))`, gap: '0.45rem' }}>
              {shards.map((s) => {
                const pct = Math.min(100, Math.round((s.putQps / s.limitQps) * 100));
                const tone =
                  s.status === 'throttled' ? 'var(--danger)' : s.status === 'hot' ? 'var(--warn)' : 'var(--ok)';
                const bg =
                  s.status === 'throttled'
                    ? 'var(--danger-soft)'
                    : s.status === 'hot'
                    ? 'var(--warn-soft)'
                    : 'var(--ok-soft)';
                return (
                  <div
                    key={s.id}
                    style={{
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1.5px solid ${tone}`,
                      background: bg,
                      fontSize: '0.73rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: tone }}>
                      <span className="mono">{s.id}</span>
                      <span className="mono">{s.status.toUpperCase()}</span>
                    </div>
                    <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      {s.range}
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', marginTop: '0.25rem', fontWeight: 700 }}>
                      {s.putQps.toLocaleString()} / {s.limitQps.toLocaleString()} PUT/s ({pct}%)
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'checkpoint' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className={`lab-banner ${stormCongested ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span style={{ fontSize: '0.83rem' }}>
              {stormCongested
                ? `REBUILD STORM COLLISION! Checkpoint (${backendWriteGibS.toFixed(0)} GiB/s) + EC Repair (${rebuildTrafficGibS.toFixed(0)} GiB/s) = ${totalFabricDemandGibS.toFixed(0)} GiB/s > ${clusterFabricCapGibS} GiB/s fabric cap!`
                : `Fabric Healthy: Aggregate demand ${totalFabricDemandGibS.toFixed(0)} GiB/s fits inside ${clusterFabricCapGibS} GiB/s backend capacity.`}
            </span>
            <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
              {reqThroughputGibS.toFixed(1)} GiB/s Front-End
            </span>
          </div>

          <div className="lab-grid-3">
            <label className="slider-control panel-box">
              <span>Checkpoint Size: <strong>{ckptTib} TiB</strong></span>
              <input type="range" min={1} max={16} step={1} value={ckptTib} onChange={(e) => setCkptTib(Number(e.target.value))} />
            </label>
            <label className="slider-control panel-box">
              <span>Checkpoint Window: <strong>{windowSec}s</strong></span>
              <input type="range" min={15} max={120} step={15} value={windowSec} onChange={(e) => setWindowSec(Number(e.target.value))} />
            </label>
            <label className="slider-control panel-box">
              <span>Failed Storage Nodes: <strong>{failedNodes}</strong></span>
              <input type="range" min={0} max={8} step={1} value={failedNodes} onChange={(e) => setFailedNodes(Number(e.target.value))} />
            </label>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {(['rs84', 'rs104', 'lrc1222'] as const).map((ec) => (
              <button
                key={ec}
                type="button"
                className={`step-btn ${ecScheme === ec ? 'primary' : ''}`}
                onClick={() => setEcScheme(ec)}
              >
                <HardDrive size={13} />{' '}
                {ec === 'rs84' ? 'RS(8,4) — 8x Repair' : ec === 'rs104' ? 'RS(10,4) — 10x Repair' : 'LRC(12,2,2) — 6x Local Repair'}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">AI/ML Checkpoint Burst Sizing</div>
              <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                <div className="kv-row">
                  <span>Required Frontend PUT Rate</span>
                  <strong className="mono">{reqThroughputGibS.toFixed(1)} GiB/s</strong>
                </div>
                <div className="kv-row">
                  <span>64 MiB Multipart PUTs / sec</span>
                  <strong className="mono">{reqPutPerSec.toLocaleString()} PUT/s</strong>
                </div>
                <div className="kv-row">
                  <span>Min S3 Prefixes Needed (3,500 PUT/s each)</span>
                  <strong className="mono" style={{ color: 'var(--accent)' }}>
                    {minShardsNeeded} prefix shards
                  </strong>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                <AlertOctagon size={13} style={{ display: 'inline', marginRight: 4 }} />
                Backend EC Amplification &amp; Rebuild Collision
              </div>
              <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                <div className="kv-row">
                  <span>Backend Write Bandwidth ({ecMeta.label}, {ecMeta.parityFrac}×)</span>
                  <strong className="mono">{backendWriteGibS.toFixed(1)} GiB/s</strong>
                </div>
                <div className="kv-row">
                  <span>EC Rebuild Read Storm ({failedNodes} failed × {ecMeta.repairReadFanout}× fanout)</span>
                  <strong className="mono" style={{ color: failedNodes > 0 ? 'var(--warn)' : 'var(--ok)' }}>
                    {rebuildTrafficGibS.toFixed(1)} GiB/s
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Total Backend Fabric Load (Cap {clusterFabricCapGibS} GiB/s)</span>
                  <strong className="mono" style={{ color: stormCongested ? 'var(--danger)' : 'var(--ok)' }}>
                    {totalFabricDemandGibS.toFixed(1)} GiB/s
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
