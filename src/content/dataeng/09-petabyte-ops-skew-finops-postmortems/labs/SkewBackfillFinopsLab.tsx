import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  DollarSign,
  HardDrive,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'skew' | 'compaction' | 'backfill-finops';
type SkewStrategy = 'hash' | 'salt-8' | 'aqe-split';
type CompactionMode = 'raw-tiny' | 'binpack' | 'zorder' | 'liquid';

export function SkewBackfillFinopsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('skew');

  // Skew state
  const [hotKeyPct, setHotKeyPct] = useState(64);
  const [skewStrategy, setSkewStrategy] = useState<SkewStrategy>('hash');

  // Compaction state
  const [compactionMode, setCompactionMode] = useState<CompactionMode>('raw-tiny');
  const [castTrap, setCastTrap] = useState(false);

  // Backfill + FinOps state
  const [backfillTb, setBackfillTb] = useState(400);
  const [chunkDays, setChunkDays] = useState(7);
  const [concurrency, setConcurrency] = useState(8);
  const [crossAz, setCrossAz] = useState(true);

  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stageRef.current || reducedMotion) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.75, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [mode, skewStrategy, compactionMode, castTrap, crossAz, reducedMotion]);

  // Compute 8 executor workloads (normalized to 100 total work units)
  const restPct = 100 - hotKeyPct;
  const executorLoads: number[] = Array.from({ length: 8 }, (_, idx) => {
    if (skewStrategy === 'hash') {
      return idx === 3 ? Number((hotKeyPct + restPct / 8).toFixed(1)) : Number((restPct / 8).toFixed(1));
    }
    if (skewStrategy === 'salt-8') {
      // Uniformly split hotKey across 8 executors (+ ~10% dimension replication overhead)
      return Number(((100 / 8) * 1.1).toFixed(1));
    }
    // AQE skew split: splits hot partition into 4 sub-splits + isolated skew broadcast
    if (idx < 4) {
      return Number(((hotKeyPct / 4) + restPct / 8).toFixed(1));
    }
    return Number((restPct / 8).toFixed(1));
  });

  const maxLoad = Math.max(...executorLoads);
  const avgLoad = executorLoads.reduce((a, b) => a + b, 0) / 8;
  const tailSkewRatio = Number((maxLoad / Math.max(avgLoad, 0.1)).toFixed(2));
  const spillOomRisk = skewStrategy === 'hash' && hotKeyPct >= 45;

  // Compaction calculations (28.8 GB total partition = 24,000 tiny 1.2 MB files or 112 × 256 MB files)
  const compactionStats = (() => {
    const fileCount = compactionMode === 'raw-tiny' ? 24000 : 112;
    const listOverheadMs = compactionMode === 'raw-tiny' ? 9800 : 120;
    let scanRatio = 1.0;
    if (!castTrap) {
      if (compactionMode === 'raw-tiny') scanRatio = 0.25;
      else if (compactionMode === 'binpack') scanRatio = 0.22;
      else if (compactionMode === 'zorder') scanRatio = 0.045;
      else scanRatio = 0.032; // liquid clustering
    } else {
      // Non-sargable DATE(ts) defeats partition + min/max pruning!
      scanRatio = 1.0;
    }
    const gbScanned = Number((28.8 * scanRatio).toFixed(2));
    const querySec = Number((listOverheadMs / 1000 + gbScanned * 0.45).toFixed(2));
    return { fileCount, listOverheadMs, gbScanned, querySec };
  })();

  // Backfill & FinOps calculations
  const totalWindowDays = 365;
  const totalChunks = Math.ceil(totalWindowDays / chunkDays);
  const tbPerChunk = Number((backfillTb / totalChunks).toFixed(2));
  const downstreamLoadPct = Math.min(180, Math.round(concurrency * tbPerChunk * 4.2));
  const computeCostUsd = Math.round(backfillTb * 18.5);
  const egressCostUsd = crossAz ? Math.round(backfillTb * 1024 * 0.01 * 2) : 0; // $0.01/GB each side for cross-AZ shuffle/read

  return (
    <CustomLab
      title="Petabyte Skew, Compaction Pruning & Backfill FinOps Simulator"
      badge="Ch 9 Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'skew' ? 'active' : ''}`}
            onClick={() => setMode('skew')}
          >
            <BarChart3 size={13} /> Skew &amp; Stragglers
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'compaction' ? 'active' : ''}`}
            onClick={() => setMode('compaction')}
          >
            <HardDrive size={13} /> Compaction &amp; Pruning
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'backfill-finops' ? 'active' : ''}`}
            onClick={() => setMode('backfill-finops')}
          >
            <DollarSign size={13} /> Backfill &amp; FinOps
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setHotKeyPct(64);
              setSkewStrategy('hash');
              setCompactionMode('raw-tiny');
              setCastTrap(false);
              setBackfillTb(400);
              setChunkDays(7);
              setConcurrency(8);
              setCrossAz(true);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {mode === 'skew' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Mitigation:</span>
                <button
                  type="button"
                  className={`step-pill ${skewStrategy === 'hash' ? 'active' : ''}`}
                  onClick={() => setSkewStrategy('hash')}
                >
                  Standard Hash Shuffle
                </button>
                <button
                  type="button"
                  className={`step-pill ${skewStrategy === 'salt-8' ? 'active' : ''}`}
                  onClick={() => setSkewStrategy('salt-8')}
                >
                  Deterministic Salt (K = 8)
                </button>
                <button
                  type="button"
                  className={`step-pill ${skewStrategy === 'aqe-split' ? 'active' : ''}`}
                  onClick={() => setSkewStrategy('aqe-split')}
                >
                  AQE Skew Split (4-way)
                </button>
              </div>
              <span className="mono" style={{ fontSize: '0.78rem', color: spillOomRisk ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                Tail/Mean Ratio: {tailSkewRatio}x {spillOomRisk ? '(EXECUTOR SPILL / OOM!)' : '(Healthy)'}
              </span>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Zipfian Hot-Key Concentration</div>
                <label className="slider-control">
                  <span>
                    Single Hot Key (e.g. <code>user_id IS NULL</code> or bot):{' '}
                    <strong className="mono">{hotKeyPct}% of all rows</strong>
                  </span>
                  <input
                    type="range"
                    min={12}
                    max={85}
                    value={hotKeyPct}
                    onChange={(e) => setHotKeyPct(Number(e.target.value))}
                  />
                </label>
                <div className="kv-list" style={{ marginTop: '0.65rem' }}>
                  <div className="kv-row">
                    <span>Stage Barrier Wall-Clock</span>
                    <strong className="mono">
                      max(T_0..T_7) = {Math.round(maxLoad * 1.4)} sec
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Wasted Idle Cluster Slots</span>
                    <strong className="mono" style={{ color: tailSkewRatio > 2.2 ? 'var(--danger)' : 'var(--ok)' }}>
                      {Math.round(((maxLoad - avgLoad) / maxLoad) * 100)}% cluster-seconds idle
                    </strong>
                  </div>
                </div>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {skewStrategy === 'hash'
                    ? 'Hash(NULL) or Hash(bot_id) routes every skewed row onto Executor T3. T0–T7 sit idle at the stage barrier while T3 spills to disk or OOMKills.'
                    : skewStrategy === 'salt-8'
                    ? 'Salting appends rand()%8 to the join key and replicates the smaller dimension table 8x—uniformly balancing every executor.'
                    : 'Spark AQE detects skewed shuffle partitions exceeding skewedPartitionFactor at runtime and splits T3 into smaller sub-tasks automatically.'}
                </p>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">8-Executor Shuffle Task Duration Profile</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {executorLoads.map((load, idx) => {
                    const isHot = load > 28;
                    return (
                      <div key={idx} style={{ display: 'grid', gridTemplateColumns: '42px 1fr 56px', gap: '0.45rem', alignItems: 'center', fontSize: '0.76rem' }}>
                        <span className="mono">Task {idx}</span>
                        <div className="metric-track" style={{ height: 15 }}>
                          <div
                            className="metric-fill"
                            style={{
                              width: `${Math.min(100, load)}%`,
                              background: isHot ? 'var(--danger)' : 'var(--accent)',
                            }}
                          />
                        </div>
                        <span className="mono" style={{ textAlign: 'right', color: isHot ? 'var(--danger)' : 'var(--text)' }}>
                          {load}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {mode === 'compaction' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>File Layout:</span>
                {(
                  [
                    ['raw-tiny', 'Uncompacted (24k × 1.2MB)'],
                    ['binpack', 'Binpack (256MB)'],
                    ['zorder', 'Z-Order (dt, user_id)'],
                    ['liquid', 'Liquid Clustering'],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    className={`step-pill ${compactionMode === k ? 'active' : ''}`}
                    onClick={() => setCompactionMode(k)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`step-btn ${castTrap ? 'danger-active' : ''}`}
                onClick={() => setCastTrap((v) => !v)}
              >
                {castTrap ? 'WHERE DATE(event_ts) = ... (CLIFF ACTIVE!)' : 'WHERE event_ts >= ... (Sargable)'}
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Query Scan &amp; Catalog Overhead (28.8 GB Table)</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Physical Parquet Files</span>
                    <strong className="mono">{compactionStats.fileCount.toLocaleString()} files</strong>
                  </div>
                  <div className="kv-row">
                    <span>S3 LIST + Footer Metadata Overhead</span>
                    <strong className="mono" style={{ color: compactionStats.listOverheadMs > 1000 ? 'var(--danger)' : 'var(--ok)' }}>
                      {compactionStats.listOverheadMs.toLocaleString()} ms
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Bytes Scanned by Needle Query</span>
                    <strong className="mono" style={{ color: castTrap ? 'var(--danger)' : 'var(--ok)' }}>
                      {compactionStats.gbScanned} GB / 28.8 GB
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>End-to-End Query Latency</span>
                    <strong className="mono">{compactionStats.querySec} s</strong>
                  </div>
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  borderColor: castTrap ? 'var(--danger)' : compactionMode === 'raw-tiny' ? 'var(--warn)' : 'var(--ok)',
                  background: castTrap ? 'var(--danger-soft)' : compactionMode === 'raw-tiny' ? 'var(--warn-soft)' : 'var(--ok-soft)',
                }}
              >
                <div className="panel-box-title">Staff Diagnosis</div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.82rem' }}>
                  {castTrap || compactionMode === 'raw-tiny' ? (
                    <AlertTriangle size={17} style={{ color: castTrap ? 'var(--danger)' : 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    {castTrap ? (
                      <>
                        <strong>Hidden Partition-Pruning Cliff!</strong> Wrapping <code>event_ts</code> inside{' '}
                        <code>DATE(event_ts) = '2026-03-01'</code> or <code>CAST(dt AS STRING)</code> is non-sargable:
                        the optimizer cannot evaluate Iceberg/Parquet min-max statistics and scans{' '}
                        <strong>100% of all 28.8 GB</strong>! Always write{' '}
                        <code>event_ts &gt;= '2026-03-01' AND event_ts &lt; '2026-03-02'</code>.
                      </>
                    ) : compactionMode === 'raw-tiny' ? (
                      <>
                        <strong>Small-File Metadata Bottleneck:</strong> Streaming micro-batches left 24,000 tiny 1.2 MB
                        files. Nearly 10 seconds are wasted purely reading Parquet footers &amp; planning splits before
                        scanning a single user row.
                      </>
                    ) : compactionMode === 'binpack' ? (
                      <>
                        <strong>Binpack Eliminates Small Files, Not Unsorted Overlap:</strong> Merging into 256 MB files
                        cuts S3 API overhead 80x, yet <code>user_id = 42</code> still appears in many files unless
                        clustered.
                      </>
                    ) : (
                      <>
                        <strong>Optimal Multi-Dimensional Pruning:</strong>{' '}
                        {compactionMode === 'zorder'
                          ? 'Z-Order co-locates (dt, user_id) ranges so Parquet row-group min/max skips 95%+ of bytes.'
                          : 'Liquid Clustering incrementally clusters via Hilbert space-filling curves without full-partition rewrites.'}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {mode === 'backfill-finops' && (
          <>
            <div className="lab-banner">
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650 }}>Network Topology:</span>
                <button
                  type="button"
                  className={`step-pill ${crossAz ? 'active' : ''}`}
                  onClick={() => setCrossAz(true)}
                >
                  Multi-AZ Unpinned Shuffle ($0.01/GB × 2)
                </button>
                <button
                  type="button"
                  className={`step-pill ${!crossAz ? 'active' : ''}`}
                  onClick={() => setCrossAz(false)}
                >
                  Single-AZ Pinned Compute ($0 Egress)
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">1-Year Backfill Chunking &amp; Throttling</div>
                <label className="slider-control">
                  <span>
                    Total Historical Data: <strong className="mono">{backfillTb} TB</strong>
                  </span>
                  <input
                    type="range"
                    min={50}
                    max={2000}
                    step={50}
                    value={backfillTb}
                    onChange={(e) => setBackfillTb(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control" style={{ marginTop: '0.45rem' }}>
                  <span>
                    Window Chunk Size: <strong className="mono">{chunkDays} days/run</strong> ({totalChunks} runs total)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={90}
                    value={chunkDays}
                    onChange={(e) => setChunkDays(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control" style={{ marginTop: '0.45rem' }}>
                  <span>
                    Max Concurrent Runs (Pool Cap): <strong className="mono">{concurrency} parallel</strong>
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={32}
                    value={concurrency}
                    onChange={(e) => setConcurrency(Number(e.target.value))}
                  />
                </label>
              </div>

              <div
                className="panel-box"
                style={{
                  borderColor: downstreamLoadPct > 100 ? 'var(--danger)' : crossAz ? 'var(--warn)' : 'var(--ok)',
                  background: downstreamLoadPct > 100 ? 'var(--danger-soft)' : crossAz ? 'var(--warn-soft)' : 'var(--ok-soft)',
                }}
              >
                <div className="panel-box-title">Unit Economics &amp; Downstream Blast Radius</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Volume per Chunk Run</span>
                    <strong className="mono">{tbPerChunk} TB / chunk</strong>
                  </div>
                  <div className="kv-row">
                    <span>Downstream DW / CDC Saturation</span>
                    <strong className="mono" style={{ color: downstreamLoadPct > 100 ? 'var(--danger)' : 'var(--ok)' }}>
                      {downstreamLoadPct}% {downstreamLoadPct > 100 ? '(THROTTLED / SLA BREACH!)' : '(Safe)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Compute Cost Estimate</span>
                    <strong className="mono">${computeCostUsd.toLocaleString()}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Cross-AZ Egress Surprise</span>
                    <strong className="mono" style={{ color: egressCostUsd > 0 ? 'var(--danger)' : 'var(--ok)' }}>
                      ${egressCostUsd.toLocaleString()}
                    </strong>
                  </div>
                </div>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {downstreamLoadPct > 100
                    ? 'Reduce concurrency cap or shrink chunk size! Flooding downstream warehouses/CDC sinks at >100% saturation starves live production queries.'
                    : crossAz
                    ? `Notice: Cross-AZ shuffle egress ($${egressCostUsd.toLocaleString()}) rivals compute! Pin ephemeral Spark/Trino clusters to one AZ matching your S3/GCS bucket region.`
                    : 'Single-AZ pinned backfill with bounded concurrency stays well under downstream IOPS caps with $0 inter-AZ transfer fees.'}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
