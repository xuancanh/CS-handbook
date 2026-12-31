import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Cpu, Database, HardDrive, Network, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type EngineMode = 'duckdb' | 'spark-local' | 'spark-aqe-celeborn' | 'trino';

interface PresetConfig {
  id: string;
  label: string;
  datasetGb: number;
  dimMb: number;
  skewFactor: number;
  engine: EngineMode;
}

const PRESETS: PresetConfig[] = [
  {
    id: 'small-data-trap',
    label: '50 GB "Big Data" Trap',
    datasetGb: 50,
    dimMb: 200,
    skewFactor: 2,
    engine: 'spark-local',
  },
  {
    id: 'skew-no-aqe',
    label: '5 TB Skewed Join (No AQE)',
    datasetGb: 5000,
    dimMb: 256,
    skewFactor: 35,
    engine: 'spark-local',
  },
  {
    id: 'aqe-celeborn',
    label: '5 TB AQE + Celeborn',
    datasetGb: 5000,
    dimMb: 256,
    skewFactor: 35,
    engine: 'spark-aqe-celeborn',
  },
  {
    id: 'trino-oom',
    label: 'Trino High-Fanout OOM Cliff',
    datasetGb: 2500,
    dimMb: 12288,
    skewFactor: 12,
    engine: 'trino',
  },
];

const ENGINE_META: Record<
  EngineMode,
  { name: string; badge: string; nodes: string; perNodeRamGb: number }
> = {
  duckdb: {
    name: 'DuckDB / Polars (Scale-Up)',
    badge: '1 Node · 64 vCPU · 256 GB RAM',
    nodes: '1 × r7i.16xlarge (NVMe)',
    perNodeRamGb: 256,
  },
  'spark-local': {
    name: 'Spark (AQE Off, Local Shuffle)',
    badge: '16 Executors · 32 GB RAM',
    nodes: '16 × m6i.2xlarge',
    perNodeRamGb: 32,
  },
  'spark-aqe-celeborn': {
    name: 'Spark AQE + Celeborn Remote Shuffle',
    badge: '16 Executors + Celeborn Tier',
    nodes: '16 × m6i.2xlarge + Push Workers',
    perNodeRamGb: 32,
  },
  trino: {
    name: 'Trino MPP (Pipelined In-Memory)',
    badge: '16 Workers · 64 GB Heap',
    nodes: '16 × r6i.2xlarge',
    perNodeRamGb: 64,
  },
};

function fmtGb(gb: number): string {
  if (gb >= 1000) return `${(gb / 1000).toFixed(2)} TB`;
  if (gb >= 10) return `${gb.toFixed(0)} GB`;
  return `${gb.toFixed(1)} GB`;
}

function fmtSec(sec: number): string {
  if (sec >= 3600) return `${(sec / 3600).toFixed(1)} hr`;
  if (sec >= 60) return `${(sec / 60).toFixed(1)} min`;
  return `${sec.toFixed(1)} s`;
}

export function BatchEngineSizingShuffleLab() {
  const { reducedMotion } = useSlidePlayback();
  const [datasetGb, setDatasetGb] = useState<number>(50);
  const [dimMb, setDimMb] = useState<number>(200);
  const [skewFactor, setSkewFactor] = useState<number>(2);
  const [engine, setEngine] = useState<EngineMode>('spark-local');
  const [revision, setRevision] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const metrics = useMemo(() => {
    // Parquet (~3.5x expansion to raw row/vector footprint for join/agg working set)
    const expandedGb = datasetGb * 3.5;
    const dimGb = dimMb / 1024;
    const clusterWorkers = engine === 'duckdb' ? 1 : 16;

    // Broadcast eligibility:
    // Spark static threshold default = 10 MB; AQE runtime threshold can adapt up to ~512 MB safely;
    // Trino distributed broadcast threshold typically ~256 MB - 1 GB;
    // DuckDB is single-node (build hash table locally in RAM, zero network shuffle).
    const isBroadcast =
      engine === 'duckdb'
        ? false
        : engine === 'spark-local'
        ? dimMb <= 10
        : engine === 'spark-aqe-celeborn'
        ? dimMb <= 512
        : dimMb <= 512;

    // Network shuffle GB
    let networkShuffleGb = 0;
    if (engine === 'duckdb') {
      networkShuffleGb = 0; // Zero network shuffle on single node
    } else if (isBroadcast) {
      networkShuffleGb = dimGb * clusterWorkers;
    } else {
      networkShuffleGb = expandedGb * 0.65 + dimGb;
    }

    // Effective hot-partition working set per executor
    const basePartGb = expandedGb / 200; // assuming 200 partitions
    const effectiveSkew =
      engine === 'spark-aqe-celeborn' ? Math.max(1, Math.sqrt(skewFactor)) : skewFactor;
    const hotTaskWorkingGb =
      engine === 'duckdb'
        ? Math.min(expandedGb * 0.45, 220) // streaming morsel-driven out-of-core buffer
        : isBroadcast
        ? dimGb * 1.4 + basePartGb * 1.5
        : basePartGb * effectiveSkew;

    // Local disk spill GB
    const nodeExecMemGb = ENGINE_META[engine].perNodeRamGb * 0.55;
    let localSpillGb = 0;
    if (engine === 'duckdb') {
      // Out-of-core spill if working hash table / aggregate exceeds ~180 GB RAM
      localSpillGb = Math.max(0, expandedGb * 0.35 - 180);
    } else if (engine === 'spark-local') {
      // Sort-based shuffle always writes map output to local disk + sort spill
      localSpillGb = isBroadcast
        ? Math.max(0, hotTaskWorkingGb - nodeExecMemGb) * 2
        : networkShuffleGb * 1.15 + Math.max(0, hotTaskWorkingGb - nodeExecMemGb) * 4;
    } else if (engine === 'spark-aqe-celeborn') {
      // Push-based remote shuffle avoids local executor disk bottlenecks; AQE splits skewed partitions
      localSpillGb = isBroadcast ? 0 : Math.max(0, hotTaskWorkingGb - nodeExecMemGb) * 0.4;
    } else {
      // Trino pipelined memory-first: fast when fits in cluster RAM, hits OOM cliff when hash table + build > pool
      localSpillGb = 0;
    }

    // OOM or Straggler risk assessment
    let status: 'ok' | 'warn' | 'danger' = 'ok';
    let headline = '';
    let recommendation = '';

    if (engine === 'duckdb') {
      if (datasetGb <= 400) {
        status = 'ok';
        headline = 'Optimal Fit: Single-Node Vectorized Execution (Zero Network Shuffle)';
        recommendation = `At ${fmtGb(datasetGb)} compressed Parquet, DuckDB/Polars processes morsels in L2/L3 cache + NVMe at ~10+ GB/s with zero JVM startup, zero SerDe tax, and $0 cluster idle waste.`;
      } else if (datasetGb <= 1500) {
        status = 'warn';
        headline = 'Out-of-Core NVMe Spill Active (Scale-Up Boundary Approaching)';
        recommendation = `Working set exceeds 256 GB RAM; DuckDB spills hash/sort partitions to local NVMe. Still viable for periodic batch, but concurrency or >2 TB scans favor distributed engines.`;
      } else {
        status = 'danger';
        headline = 'Single-Node I/O & Memory Ceiling Exceeded (>1.5 TB)';
        recommendation = `Scanning ${fmtGb(datasetGb)} on one node saturates local NVMe bandwidth and risks out-of-core thrashing. Switch to Spark AQE + Celeborn or Trino MPP.`;
      }
    } else if (engine === 'spark-local') {
      if (datasetGb <= 200) {
        status = 'warn';
        headline = '"Small-Big-Data" Overhead: Cluster Startup + Shuffle Dominates';
        recommendation = `Running 16 executors on ${fmtGb(datasetGb)} spends most wall time on JVM boot, task scheduling, and local disk shuffle. A single DuckDB/Polars box finishes ~5–15× faster and cheaper.`;
      } else if (skewFactor >= 15 && !isBroadcast) {
        status = 'danger';
        headline = `Straggler & FetchFailedException Risk (${skewFactor}× Key Skew, No AQE)`;
        recommendation = `Static 10 MB broadcast threshold forced a Sort-Merge Join. Hot partition hits ${hotTaskWorkingGb.toFixed(1)} GB on 1 executor, causing heavy disk spill, GC pauses, or executor OOM / FetchFailedException.`;
      } else {
        status = 'warn';
        headline = 'Local Sort-Shuffle I/O Amplification';
        recommendation = `Local disks sustain ${fmtGb(localSpillGb)} of map-side sort & spill I/O. Enabling AQE + Celeborn removes random M×R disk seeks and splits hot keys.`;
      }
    } else if (engine === 'spark-aqe-celeborn') {
      if (datasetGb <= 150) {
        status = 'warn';
        headline = 'Over-Provisioned Cluster for Sub-200 GB Dataset';
        recommendation = `AQE + Celeborn handles skew cleanly, but for ${fmtGb(datasetGb)} a single scale-up DuckDB/Polars instance eliminates cluster overhead entirely.`;
      } else {
        status = 'ok';
        headline = isBroadcast
          ? 'AQE Dynamic Broadcast Conversion Eliminated Shuffle'
          : 'AQE Skew-Split + Celeborn Sequential Push Shuffle';
        recommendation = isBroadcast
          ? `AQE detected post-filter build side (${dimMb} MB) fits runtime broadcast limits and converted Sort-Merge Join → BroadcastHashJoin, skipping ${fmtGb(expandedGb * 0.65)} of shuffle.`
          : `AQE dynamically split the ${skewFactor}× skewed partition across sub-tasks while Celeborn aggregated small random map outputs into sequential partition files.`;
      }
    } else {
      // Trino
      const buildFootprintGb = dimGb * 2.2;
      if (buildFootprintGb > 24 || (hotTaskWorkingGb > 38 && skewFactor >= 10)) {
        status = 'danger';
        headline = 'Trino Pipelined Memory Pool Exceeded (QueryExceededMemoryLimitException)';
        recommendation = `Trino holds hash-join build tables (${buildFootprintGb.toFixed(1)} GB) and concurrent stage pipelines in JVM heap. Without fault-tolerant exchange spooling, this query hits an OOM cliff.`;
      } else if (datasetGb <= 200) {
        status = 'ok';
        headline = 'Fast Sub-Second/Second Interactive MPP Pipelined Scan';
        recommendation = `Pipelined stages stream columnar Pages over HTTP without barrier disk writes — ideal for interactive BI, though single-node DuckDB is cheaper if concurrency is low.`;
      } else {
        status = 'warn';
        headline = 'High-Memory Pipelined Execution — Monitor Query Memory Headroom';
        recommendation = `Trino avoids barrier disk writes and runs fast when all build sides fit in distributed RAM, but concurrent heavy joins risk memory-pool contention.`;
      }
    }

    // Wall-time heuristic (seconds) for visual comparison
    const startupSec = engine === 'duckdb' ? 0.2 : engine === 'trino' ? 1.5 : 18;
    const scanRateGbps = engine === 'duckdb' ? 9.5 : 18.0; // NVMe vs 16-node S3 parallel
    const scanSec = datasetGb / scanRateGbps;
    const shufflePenaltySec =
      engine === 'duckdb'
        ? localSpillGb / 6.0
        : engine === 'spark-local'
        ? (networkShuffleGb / 4.5 + localSpillGb / 3.0) * (1 + (skewFactor > 10 && !isBroadcast ? skewFactor * 0.08 : 0))
        : engine === 'spark-aqe-celeborn'
        ? networkShuffleGb / 8.5 + localSpillGb / 5.0
        : networkShuffleGb / 11.0 + (status === 'danger' ? 180 : 0);

    const estWallSec = startupSec + scanSec + shufflePenaltySec;

    return {
      expandedGb,
      isBroadcast,
      networkShuffleGb,
      localSpillGb,
      hotTaskWorkingGb,
      estWallSec,
      status,
      headline,
      recommendation,
    };
  }, [datasetGb, dimMb, skewFactor, engine]);

  useEffect(() => {
    if (reducedMotion || revision === 0 || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current.querySelectorAll('[data-anim-metric]'),
      { scale: 0.985, opacity: 0.85 },
      { scale: 1, opacity: 1, duration: 0.28, stagger: 0.04, ease: 'power2.out' }
    );
  }, [revision, reducedMotion]);

  const applyPreset = (p: PresetConfig) => {
    setDatasetGb(p.datasetGb);
    setDimMb(p.dimMb);
    setSkewFactor(p.skewFactor);
    setEngine(p.engine);
    setRevision((r) => r + 1);
  };

  const reset = () => {
    setDatasetGb(50);
    setDimMb(200);
    setSkewFactor(2);
    setEngine('spark-local');
    setRevision((r) => r + 1);
  };

  return (
    <CustomLab
      title="Batch Engine Sizing, Shuffle & Skew Crossover Simulator"
      badge="Scale-Up vs. Distributed"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div ref={cardRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            Scenarios:
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="step-pill"
              onClick={() => applyPreset(p)}
            >
              <Sparkles size={12} style={{ marginRight: 4 }} />
              {p.label}
            </button>
          ))}
        </div>

        {/* Controls Grid */}
        <div className="lab-grid-2">
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box-title">Workload &amp; Data Skew Parameters</div>

            <label className="slider-control">
              <div className="kv-row">
                <span>Fact Table (Compressed Parquet)</span>
                <strong className="mono">{fmtGb(datasetGb)}</strong>
              </div>
              <input
                type="range"
                min={10}
                max={10000}
                step={10}
                value={datasetGb}
                onChange={(e) => {
                  setDatasetGb(Number(e.target.value));
                  setRevision((r) => r + 1);
                }}
              />
            </label>

            <label className="slider-control">
              <div className="kv-row">
                <span>Join Build Side (Post-Filter Dim)</span>
                <strong className="mono">
                  {dimMb >= 1024 ? `${(dimMb / 1024).toFixed(1)} GB` : `${dimMb} MB`}
                </strong>
              </div>
              <input
                type="range"
                min={8}
                max={16384}
                step={8}
                value={dimMb}
                onChange={(e) => {
                  setDimMb(Number(e.target.value));
                  setRevision((r) => r + 1);
                }}
              />
            </label>

            <label className="slider-control">
              <div className="kv-row">
                <span>Hot-Key Partition Skew Factor</span>
                <strong className="mono">{skewFactor}×</strong>
              </div>
              <input
                type="range"
                min={1}
                max={50}
                step={1}
                value={skewFactor}
                onChange={(e) => {
                  setSkewFactor(Number(e.target.value));
                  setRevision((r) => r + 1);
                }}
              />
            </label>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div className="panel-box-title">Execution Engine Topology</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem' }}>
              {(Object.keys(ENGINE_META) as EngineMode[]).map((key) => {
                const active = engine === key;
                return (
                  <button
                    key={key}
                    type="button"
                    className={`step-btn ${active ? 'primary' : ''}`}
                    style={{
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      padding: '0.45rem 0.55rem',
                      height: 'auto',
                      textAlign: 'left',
                    }}
                    onClick={() => {
                      setEngine(key);
                      setRevision((r) => r + 1);
                    }}
                  >
                    <span style={{ fontWeight: 700, fontSize: '0.78rem' }}>
                      {ENGINE_META[key].name}
                    </span>
                    <span className="mono" style={{ fontSize: '0.69rem', opacity: 0.85 }}>
                      {ENGINE_META[key].badge}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="kv-list" style={{ marginTop: '0.25rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Compute Footprint</span>
                <span className="mono">{ENGINE_META[engine].nodes}</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Join Strategy</span>
                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  {engine === 'duckdb'
                    ? 'Single-Node Vector Hash Join'
                    : metrics.isBroadcast
                    ? 'Broadcast Hash Join (Map-Side)'
                    : 'Distributed Shuffle / Sort-Merge'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Telemetry Boxes */}
        <div className="lab-grid-4">
          <div className="panel-box" data-anim-metric>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Database size={13} /> Working Set
            </div>
            <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>
              {fmtGb(metrics.expandedGb)}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              ~3.5× Parquet decompression
            </div>
          </div>

          <div className="panel-box" data-anim-metric>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Network size={13} /> Network Shuffle
            </div>
            <div
              className="mono"
              style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                color: metrics.networkShuffleGb === 0 ? 'var(--ok)' : 'var(--accent)',
              }}
            >
              {fmtGb(metrics.networkShuffleGb)}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {engine === 'duckdb' ? 'Zero cross-node TCP' : metrics.isBroadcast ? 'Broadcast dim only' : 'Full hash exchange'}
            </div>
          </div>

          <div className="panel-box" data-anim-metric>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <HardDrive size={13} /> Disk Spill / I/O
            </div>
            <div
              className="mono"
              style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                color: metrics.localSpillGb > 500 ? 'var(--danger)' : 'var(--warn)',
              }}
            >
              {fmtGb(metrics.localSpillGb)}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Hot task: {metrics.hotTaskWorkingGb.toFixed(1)} GB
            </div>
          </div>

          <div className="panel-box" data-anim-metric>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Zap size={13} /> Est. Wall Time
            </div>
            <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--purple)' }}>
              {fmtSec(metrics.estWallSec)}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Includes boot + scan + shuffle
            </div>
          </div>
        </div>

        {/* Verdict Banner */}
        <div
          className={`lab-banner ${
            metrics.status === 'ok'
              ? 'lab-banner--ok'
              : metrics.status === 'warn'
              ? 'lab-banner--warn'
              : 'lab-banner--danger'
          }`}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            <Cpu size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.84rem' }}>
              <strong>{metrics.headline}:</strong> {metrics.recommendation}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
