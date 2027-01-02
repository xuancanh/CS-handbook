import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'io_roofline' | 'goodput_dcp' | 'straggler_mlperf';
type ClusterScale = '64' | '1000' | '16384';
type DataFormat = 'raw_jpeg_cpu' | 'webdataset_dali' | 'pretok_lance_gds';
type StorageTier = 'nfs_5' | 'lustre_80' | 'lustre_400_nvme';
type WorkerMode = 'fork_2' | 'spawn_pin_8';
type CkptMode = 'sync_lustre' | 'async_dcp';
type StragglerFault = 'healthy' | 'thermal_throttle' | 'ecc_row_remap' | 'acs_misroute';
type MlperfScenario = 'offline' | 'server';
type MlperfPrecision = 'bf16_999' | 'fp8_999' | 'int4_99';

export interface ClusterIoProfilingMlperfLabProps {
  /** Restrict visible tabs when embedded in Topic 8.1 before profiling & MLPerf are introduced. */
  allowedTabs?: LabTab[];
  defaultTab?: LabTab;
}

const SCALE_CONFIG: Record<
  ClusterScale,
  { label: string; gpus: number; nodes: number; mtbfMin: number }
> = {
  '64': { label: '64 GPUs (8 nodes)', gpus: 64, nodes: 8, mtbfMin: 1800 },
  '1000': { label: '1,000 GPUs (125 nodes)', gpus: 1000, nodes: 125, mtbfMin: 600 },
  '16384': { label: '16,384 GPUs (2,048 nodes)', gpus: 16384, nodes: 2048, mtbfMin: 186 },
};

const FORMAT_CONFIG: Record<
  DataFormat,
  {
    label: string;
    bytesPerSampleKiB: number;
    samplesPerGpuSecTarget: number;
    iopsPer1kSamples: number;
    cpuDecodeMsPerBatch: number;
    h2dMsPerBatch: number;
  }
> = {
  raw_jpeg_cpu: {
    label: 'Raw 50 KiB JPEGs (CPU PIL)',
    bytesPerSampleKiB: 50,
    samplesPerGpuSecTarget: 1200,
    iopsPer1kSamples: 2000, // open() + stat() per small file
    cpuDecodeMsPerBatch: 86,
    h2dMsPerBatch: 8.5,
  },
  webdataset_dali: {
    label: 'WebDataset / MDS 128 MB + DALI',
    bytesPerSampleKiB: 50,
    samplesPerGpuSecTarget: 1200,
    iopsPer1kSamples: 0.8, // sequential tar/mds shard reads
    cpuDecodeMsPerBatch: 11,
    h2dMsPerBatch: 3.2,
  },
  pretok_lance_gds: {
    label: 'Pre-Tokenized Lance + GDS cuFile',
    bytesPerSampleKiB: 8, // 4K uint16 tokens = 8 KiB/seq
    samplesPerGpuSecTarget: 24, // 24 seq/s * 4096 tok = ~98K tok/s/GPU peak target
    iopsPer1kSamples: 0.25,
    cpuDecodeMsPerBatch: 1.5,
    h2dMsPerBatch: 0.9,
  },
};

const STORAGE_CONFIG: Record<
  StorageTier,
  { label: string; bwGBs: number; maxMdsIops: number }
> = {
  nfs_5: { label: 'Single NFS (5 GB/s)', bwGBs: 5, maxMdsIops: 15000 },
  lustre_80: { label: 'Lustre (80 GB/s)', bwGBs: 80, maxMdsIops: 120000 },
  lustre_400_nvme: { label: 'Lustre 400 GB/s + Local NVMe', bwGBs: 400, maxMdsIops: 850000 },
};

const INTERVAL_OPTIONS_MIN = [0, 5, 15, 30, 60, 180] as const; // 0 means auto Young-Daly T*

export function ClusterIoProfilingMlperfLab({
  allowedTabs = ['io_roofline', 'goodput_dcp', 'straggler_mlperf'],
  defaultTab,
}: ClusterIoProfilingMlperfLabProps = {}) {
  const { reducedMotion } = useSlidePlayback();
  const safeTabs: LabTab[] = allowedTabs.length > 0 ? allowedTabs : ['io_roofline'];
  const initialTab: LabTab =
    defaultTab && safeTabs.includes(defaultTab) ? defaultTab : safeTabs[0];
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab);

  // Tab 1: Storage-to-HBM I/O Roofline state
  const [scale, setScale] = useState<ClusterScale>('1000');
  const [dataFmt, setDataFmt] = useState<DataFormat>('raw_jpeg_cpu');
  const [storageTier, setStorageTier] = useState<StorageTier>('lustre_80');
  const [workerMode, setWorkerMode] = useState<WorkerMode>('fork_2');

  // Tab 2: Young-Daly Goodput & DCP state
  const [goodputScale, setGoodputScale] = useState<ClusterScale>('16384');
  const [ckptMode, setCkptMode] = useState<CkptMode>('sync_lustre');
  const [intervalChoiceMin, setIntervalChoiceMin] = useState<number>(30);

  // Tab 3: Stragglers, Profiling & MLPerf state
  const [fault, setFault] = useState<StragglerFault>('thermal_throttle');
  const [quarantineOn, setQuarantineOn] = useState<boolean>(false);
  const [mlperfScenario, setMlperfScenario] = useState<MlperfScenario>('server');
  const [mlperfPrecision, setMlperfPrecision] = useState<MlperfPrecision>('fp8_999');

  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!panelRef.current) return;
      const bars = panelRef.current.querySelectorAll('.cluster-anim-bar');
      gsap.fromTo(
        bars,
        { opacity: 0.45, scaleX: 0.94, transformOrigin: 'left center' },
        {
          opacity: 1,
          scaleX: 1,
          duration: reducedMotion ? 0 : 0.26,
          stagger: reducedMotion ? 0 : 0.03,
          ease: 'power2.out',
        }
      );
    },
    {
      dependencies: [
        activeTab,
        scale,
        dataFmt,
        storageTier,
        workerMode,
        goodputScale,
        ckptMode,
        intervalChoiceMin,
        fault,
        quarantineOn,
        mlperfScenario,
        mlperfPrecision,
        reducedMotion,
      ],
    }
  );

  // Tab 1 computations
  const ioMetrics = useMemo(() => {
    const sc = SCALE_CONFIG[scale];
    const fmt = FORMAT_CONFIG[dataFmt];
    const st = STORAGE_CONFIG[storageTier];

    // Demand per GPU & cluster-wide
    const perGpuDemandMBs = (fmt.samplesPerGpuSecTarget * fmt.bytesPerSampleKiB) / 1024;
    const clusterDemandGBs = (perGpuDemandMBs * sc.gpus) / 1024;
    const clusterDemandIops = (fmt.samplesPerGpuSecTarget * sc.gpus * fmt.iopsPer1kSamples) / 1000;

    const bwRatio = Math.min(1, st.bwGBs / Math.max(clusterDemandGBs, 0.01));
    const iopsRatio = Math.min(1, st.maxMdsIops / Math.max(clusterDemandIops, 1));
    const storageFactor = Math.min(bwRatio, iopsRatio);

    const gpuStepComputeMs = 28; // H100 forward+backward microstep compute time
    const effectiveDecodeMs =
      workerMode === 'fork_2'
        ? fmt.cpuDecodeMsPerBatch * (dataFmt === 'raw_jpeg_cpu' ? 1.8 : 1.15)
        : fmt.cpuDecodeMsPerBatch * 0.45;
    const effectiveH2dMs =
      workerMode === 'fork_2' ? fmt.h2dMsPerBatch * 1.4 : fmt.h2dMsPerBatch * 0.6;
    const storageWaitMs =
      storageFactor < 0.99 ? Math.round((gpuStepComputeMs / Math.max(storageFactor, 0.05)) - gpuStepComputeMs) : 0;

    const forkDeadlockRisk = workerMode === 'fork_2';
    const ioBottleMs = Math.max(effectiveDecodeMs + effectiveH2dMs, gpuStepComputeMs + storageWaitMs);
    const stepWallMs = forkDeadlockRisk && dataFmt === 'raw_jpeg_cpu'
      ? Math.max(ioBottleMs, effectiveDecodeMs + storageWaitMs)
      : Math.max(gpuStepComputeMs, effectiveDecodeMs + effectiveH2dMs + storageWaitMs);

    const smOccupancyPct = forkDeadlockRisk
      ? Math.min(100, Math.round((gpuStepComputeMs / Math.max(stepWallMs, gpuStepComputeMs)) * 100))
      : Math.min(98, Math.round((gpuStepComputeMs / Math.max(stepWallMs, gpuStepComputeMs)) * 100));

    const mdsStorm = iopsRatio < 0.85;
    const bwSaturated = bwRatio < 0.85;

    return {
      sc,
      fmt,
      st,
      clusterDemandGBs: Number(clusterDemandGBs.toFixed(1)),
      clusterDemandIops: Math.round(clusterDemandIops),
      effectiveDecodeMs: Number(effectiveDecodeMs.toFixed(1)),
      effectiveH2dMs: Number(effectiveH2dMs.toFixed(1)),
      storageWaitMs,
      gpuStepComputeMs,
      stepWallMs: Number(stepWallMs.toFixed(1)),
      smOccupancyPct,
      mdsStorm,
      bwSaturated,
      forkDeadlockRisk,
    };
  }, [scale, dataFmt, storageTier, workerMode]);

  // Tab 2 computations (Young-Daly Markov Reliability & Goodput)
  const goodputMetrics = useMemo(() => {
    const sc = SCALE_CONFIG[goodputScale];
    const mtbfMin = sc.mtbfMin;
    // Checkpoint stall delta (minutes) & restart overhead R (minutes)
    const deltaMin = ckptMode === 'sync_lustre' ? 8.0 : 2.5 / 60; // 480s sync vs 2.5s async DCP
    const restartMin = ckptMode === 'sync_lustre' ? 14.0 : 4.5; // manual/slow restart vs hot-spare elastic

    const tStarMin = Math.sqrt(2 * deltaMin * mtbfMin);
    const tUsedMin = intervalChoiceMin === 0 ? tStarMin : intervalChoiceMin;

    const ckptOverhead = Math.min(0.65, deltaMin / Math.max(tUsedMin, deltaMin));
    const rollbackWaste = Math.min(0.65, tUsedMin / (2 * mtbfMin));
    const restartWaste = restartMin / mtbfMin;

    const totalWaste = Math.min(0.92, ckptOverhead + rollbackWaste + restartWaste);
    const goodputPct = Math.max(8, Number(((1 - totalWaste) * 100).toFixed(1)));
    const peakStepMfu = 54.0; // H100 BF16 step-level MFU
    const effectiveMfu = Number(((peakStepMfu * goodputPct) / 100).toFixed(1));

    // Aggregate checkpoint burst size (e.g. 405B state = 6.5 TB; 100K-GPU frontier = 48 TB)
    const ckptTotalTB = goodputScale === '64' ? 0.35 : goodputScale === '1000' ? 2.8 : 6.5;
    const flushTargetGBs =
      ckptMode === 'sync_lustre'
        ? Number(((ckptTotalTB * 1024) / 480).toFixed(1)) // all GPUs slam Lustre at once during 480s pause
        : Number(((ckptTotalTB * 1024) / Math.min(tUsedMin * 60 * 0.6, 180)).toFixed(1)); // rate-limited async drain

    return {
      sc,
      mtbfMin,
      deltaMin,
      restartMin,
      tStarMin: Number(tStarMin.toFixed(1)),
      tUsedMin: Number(tUsedMin.toFixed(1)),
      ckptOverheadPct: Number((ckptOverhead * 100).toFixed(1)),
      rollbackWastePct: Number((rollbackWaste * 100).toFixed(1)),
      restartWastePct: Number((restartWaste * 100).toFixed(1)),
      goodputPct,
      effectiveMfu,
      ckptTotalTB,
      flushTargetGBs,
    };
  }, [goodputScale, ckptMode, intervalChoiceMin]);

  // Tab 3 computations (Stragglers, ncu stalls, MLPerf)
  const stragglerMetrics = useMemo(() => {
    const healthyStepMs = 420;
    let rawSlowdownFactor = 1.0;
    let xidLabel = 'None (ECC clean, clocks 1980 MHz)';
    let ncuTopStall = 'Math Pipe Active (74% Tensor Core)';
    let diagnosis = 'Healthy synchronous barrier across 1,024 H100s.';

    if (fault === 'thermal_throttle') {
      rawSlowdownFactor = 1.38;
      xidLabel = 'DCGM Thermal Alert (87°C, clock dropped 1980 → 1410 MHz)';
      ncuTopStall = 'Pipe Throttle / Clock Cap on Rank 419';
      diagnosis =
        'One GPU with dried TIM / blocked liquid loop drops clock 29%, forcing all 1,023 peers to wait +160 ms per AllReduce barrier.';
    } else if (fault === 'ecc_row_remap') {
      rawSlowdownFactor = 1.52;
      xidLabel = 'NVRM Xid 64 (ECC Row-Remap Failure) + Xid 48 (DBE)';
      ncuTopStall = 'Long Scoreboard (HBM3 retries / bank stalls)';
      diagnosis =
        'Degraded HBM3 stack triggers uncorrectable ECC / row-remapping failure—corrupting gradients or stalling memory transactions.';
    } else if (fault === 'acs_misroute') {
      rawSlowdownFactor = 1.74;
      xidLabel = 'PCIe ACS Enabled (P2P RDMA hairpins via CPU Root Complex)';
      ncuTopStall = 'Barrier / NCCL AllReduce Wait (58% idle)';
      diagnosis =
        'PCIe Access Control Services forces GPU-to-NIC RDMA packets up through the host CPU root complex instead of direct PCIe switch P2P.';
    }

    const effectiveStepMs =
      quarantineOn && fault !== 'healthy'
        ? Math.round(healthyStepMs * 1.01) // hot-spare swapped, 1,023/1,024 healthy
        : Math.round(healthyStepMs * rawSlowdownFactor);
    const fleetEfficiencyPct = Number(((healthyStepMs / effectiveStepMs) * 100).toFixed(1));

    // MLPerf scenario + precision checks (Llama-3.1 70B reference)
    const isServer = mlperfScenario === 'server';
    const throughputTokS =
      mlperfPrecision === 'bf16_999'
        ? isServer
          ? 2450
          : 3600
        : mlperfPrecision === 'fp8_999'
        ? isServer
          ? 4850
          : 7100
        : isServer
        ? 5900
        : 8400;
    const p99TtftMs = isServer ? (mlperfPrecision === 'bf16_999' ? 620 : 340) : 2850;
    const p99TpotMs = isServer ? (mlperfPrecision === 'bf16_999' ? 38 : 21) : 145;
    const accParity = mlperfPrecision === 'int4_99' ? 99.1 : 99.92;
    const passes999 = accParity >= 99.9;
    const passesServerSlo = !isServer || (p99TtftMs <= 450 && p99TpotMs <= 25);

    return {
      healthyStepMs,
      effectiveStepMs,
      fleetEfficiencyPct,
      xidLabel,
      ncuTopStall,
      diagnosis,
      throughputTokS,
      p99TtftMs,
      p99TpotMs,
      accParity,
      passes999,
      passesServerSlo,
    };
  }, [fault, quarantineOn, mlperfScenario, mlperfPrecision]);

  return (
    <CustomLab
      title="Interactive Cluster I/O Roofline, Young–Daly Goodput & Profiling/MLPerf Lab"
      badge="Ch 8 Interactive"
    >
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
          Inspect why storage metadata storms and <code>fork()</code> starve H100s, tune Young–Daly async checkpoint cadence across 16K GPUs, and diagnose straggler amplification vs. MLPerf parity gates.
        </div>
        {safeTabs.length > 1 && (
          <div className="step-pills" style={{ gap: '0.35rem' }}>
            {safeTabs.includes('io_roofline') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'io_roofline' ? 'active' : ''}`}
                onClick={() => setActiveTab('io_roofline')}
              >
                <HardDrive size={13} /> 1. Storage-to-HBM I/O Roofline
              </button>
            )}
            {safeTabs.includes('goodput_dcp') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'goodput_dcp' ? 'active' : ''}`}
                onClick={() => setActiveTab('goodput_dcp')}
              >
                <Activity size={13} /> 2. Young–Daly &amp; DCP Goodput
              </button>
            )}
            {safeTabs.includes('straggler_mlperf') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'straggler_mlperf' ? 'active' : ''}`}
                onClick={() => setActiveTab('straggler_mlperf')}
              >
                <Cpu size={13} /> 3. Stragglers, ncu &amp; MLPerf
              </button>
            )}
          </div>
        )}

        {/* TAB 1: Storage-to-HBM I/O Roofline */}
        {activeTab === 'io_roofline' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.7rem', marginBottom: '0.35rem' }}>
                  Cluster Scale &amp; Data Format
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                  {(Object.keys(SCALE_CONFIG) as ClusterScale[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${scale === id ? 'active' : ''}`}
                      onClick={() => setScale(id)}
                    >
                      {SCALE_CONFIG[id].label}
                    </button>
                  ))}
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap' }}>
                  {(Object.keys(FORMAT_CONFIG) as DataFormat[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${dataFmt === id ? 'active' : ''}`}
                      onClick={() => setDataFmt(id)}
                    >
                      {FORMAT_CONFIG[id].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.7rem', marginBottom: '0.35rem' }}>
                  Shared Storage Tier &amp; PyTorch Worker Mode
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                  {(Object.keys(STORAGE_CONFIG) as StorageTier[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${storageTier === id ? 'active' : ''}`}
                      onClick={() => setStorageTier(id)}
                    >
                      {STORAGE_CONFIG[id].label}
                    </button>
                  ))}
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${workerMode === 'fork_2' ? 'danger-active' : ''}`}
                    onClick={() => setWorkerMode('fork_2')}
                  >
                    DataLoader (fork, 2 workers)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${workerMode === 'spawn_pin_8' ? 'active' : ''}`}
                    onClick={() => setWorkerMode('spawn_pin_8')}
                  >
                    spawn + pin_memory (8 workers)
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.74rem', marginBottom: '0.45rem' }}>
                Step Pipeline Waterfall (Target H100 Compute = {ioMetrics.gpuStepComputeMs} ms)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
                {[
                  {
                    label: 'Storage / MDS Wait',
                    ms: ioMetrics.storageWaitMs,
                    color: ioMetrics.storageWaitMs > 10 ? 'var(--danger)' : 'var(--ok)',
                  },
                  {
                    label: 'CPU Decode / Prep',
                    ms: ioMetrics.effectiveDecodeMs,
                    color: ioMetrics.effectiveDecodeMs > 28 ? 'var(--warn)' : 'var(--teal)',
                  },
                  {
                    label: 'PCIe H2D / GDS DMA',
                    ms: ioMetrics.effectiveH2dMs,
                    color: 'var(--purple)',
                  },
                  {
                    label: 'H100 Tensor Compute',
                    ms: ioMetrics.gpuStepComputeMs,
                    color: 'var(--accent)',
                  },
                ].map((row) => {
                  const pct = Math.min(100, Math.max(4, (row.ms / 160) * 100));
                  return (
                    <div
                      key={row.label}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '155px 1fr 78px',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                        {row.label}
                      </span>
                      <div style={{ height: 12, background: 'var(--bg-subtle)', borderRadius: 4, overflow: 'hidden' }}>
                        <div
                          className="cluster-anim-bar"
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            background: row.color,
                            borderRadius: 4,
                          }}
                        />
                      </div>
                      <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, textAlign: 'right' }}>
                        {row.ms} ms
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Aggregate Read BW Demand</div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 800, color: ioMetrics.bwSaturated ? 'var(--danger)' : 'var(--accent)' }}>
                  {ioMetrics.clusterDemandGBs} GB/s
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Tier ceiling: {ioMetrics.st.bwGBs} GB/s
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Metadata RPC Rate</div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 800, color: ioMetrics.mdsStorm ? 'var(--danger)' : 'var(--ok)' }}>
                  {ioMetrics.clusterDemandIops.toLocaleString()} IOPS
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  MDS cap: {ioMetrics.st.maxMdsIops.toLocaleString()} IOPS
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Effective GPU SM Active</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    color: ioMetrics.smOccupancyPct >= 85 ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {ioMetrics.smOccupancyPct}%
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Step wall time: {ioMetrics.stepWallMs} ms
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                ioMetrics.smOccupancyPct >= 85 && !ioMetrics.forkDeadlockRisk
                  ? 'lab-banner--ok'
                  : 'lab-banner--danger'
              }`}
            >
              {ioMetrics.smOccupancyPct >= 85 && !ioMetrics.forkDeadlockRisk ? (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={{ fontSize: '0.82rem' }}>
                    <strong>Compute-Bound Healthy Pipeline:</strong> Sequential shards + <code>spawn</code> /{' '}
                    <code>pin_memory=True</code> keep storage metadata quiet and overlap H2D/DALI prep behind the 28 ms
                    H100 step.
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={{ fontSize: '0.82rem' }}>
                    <strong>Bottleneck Detected:</strong>{' '}
                    {ioMetrics.mdsStorm &&
                      'Lustre/NFS MDS Metadata Storm (small-file open/stat RPCs exceed MDS ceiling). '}
                    {ioMetrics.bwSaturated && 'Storage aggregate GB/s saturated. '}
                    {ioMetrics.effectiveDecodeMs > 28 && 'Host CPU JPEG decode starves Tensor Cores. '}
                    {ioMetrics.forkDeadlockRisk &&
                      'Linux fork() after CUDA init risks duplicating driver locks and deadlocking workers!'}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: Young-Daly & DCP Goodput */}
        {activeTab === 'goodput_dcp' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.7rem', marginBottom: '0.35rem' }}>
                  Cluster Size (Empirical MTBF) &amp; Checkpoint Engine
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                  {(Object.keys(SCALE_CONFIG) as ClusterScale[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${goodputScale === id ? 'active' : ''}`}
                      onClick={() => setGoodputScale(id)}
                    >
                      {SCALE_CONFIG[id].label}
                    </button>
                  ))}
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${ckptMode === 'sync_lustre' ? 'danger-active' : ''}`}
                    onClick={() => setCkptMode('sync_lustre')}
                  >
                    Sync Lustre Save (δ = 480 s)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${ckptMode === 'async_dcp' ? 'active' : ''}`}
                    onClick={() => setCkptMode('async_dcp')}
                  >
                    PyTorch DCP Async (δ = 2.5 s)
                  </button>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.7rem', marginBottom: '0.35rem' }}>
                  Checkpoint Cadence T (Young–Daly T* = {goodputMetrics.tStarMin} min)
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap' }}>
                  {INTERVAL_OPTIONS_MIN.map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`step-btn ${intervalChoiceMin === m ? 'active' : ''}`}
                      onClick={() => setIntervalChoiceMin(m)}
                    >
                      {m === 0 ? `Auto T* (${goodputMetrics.tStarMin}m)` : `${m} min`}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                  Cluster MTBF ≈ <strong className="mono">{goodputMetrics.mtbfMin} min</strong> (
                  {(goodputMetrics.mtbfMin / 60).toFixed(1)} hr) · Hot-spare restart cost R ={' '}
                  <strong className="mono">{goodputMetrics.restartMin} min</strong>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
              <div className="panel-box-title" style={{ fontSize: '0.74rem', marginBottom: '0.45rem' }}>
                Cluster Wall-Clock Breakdown (Effective Goodput = {goodputMetrics.goodputPct}%)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
                {[
                  { label: 'Useful Training (Goodput)', pct: goodputMetrics.goodputPct, color: 'var(--ok)' },
                  { label: 'Checkpoint Stall (δ / T)', pct: goodputMetrics.ckptOverheadPct, color: 'var(--warn)' },
                  { label: 'Rollback Rework (T / 2·MTBF)', pct: goodputMetrics.rollbackWastePct, color: 'var(--danger)' },
                  { label: 'Crash Recovery (R / MTBF)', pct: goodputMetrics.restartWastePct, color: 'var(--purple)' },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '190px 1fr 64px',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {item.label}
                    </span>
                    <div style={{ height: 12, background: 'var(--bg-subtle)', borderRadius: 4, overflow: 'hidden' }}>
                      <div
                        className="cluster-anim-bar"
                        style={{
                          width: `${Math.max(2, item.pct)}%`,
                          height: '100%',
                          background: item.color,
                          borderRadius: 4,
                        }}
                      />
                    </div>
                    <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, textAlign: 'right' }}>
                      {item.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>
                  Effective Goodput <span style={{ textTransform: 'none' }}>η</span>
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.08rem',
                    fontWeight: 800,
                    color: goodputMetrics.goodputPct >= 88 ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {goodputMetrics.goodputPct}%
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Used T = {goodputMetrics.tUsedMin} min
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Effective MFU (54% Peak)</div>
                <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--accent)' }}>
                  {goodputMetrics.effectiveMfu}%
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  MFU_eff = MFU_step × η
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.68rem' }}>Storage Flush Burst</div>
                <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--purple)' }}>
                  {goodputMetrics.flushTargetGBs} GB/s
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {goodputMetrics.ckptTotalTB} TB state snapshot
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Stragglers, ncu & MLPerf */}
        {activeTab === 'straggler_mlperf' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.7rem', marginBottom: '0.35rem' }}>
                  Single-Rank Fault Injection (1,024-GPU Sync Step)
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                  {(
                    [
                      ['healthy', 'Healthy Fleet'],
                      ['thermal_throttle', 'Thermal Clock Cap (-29%)'],
                      ['ecc_row_remap', 'XID 64 ECC Row-Remap'],
                      ['acs_misroute', 'PCIe ACS Misroute'],
                    ] as [StragglerFault, string][]
                  ).map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${
                        fault === id ? (id === 'healthy' ? 'active' : 'danger-active') : ''
                      }`}
                      onClick={() => setFault(id)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
                <div className="step-pills" style={{ gap: '0.25rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${quarantineOn ? 'active' : ''}`}
                    onClick={() => setQuarantineOn((v) => !v)}
                  >
                    <ShieldAlert size={13} /> Automated DCGM/XID Quarantine:{' '}
                    {quarantineOn ? 'ON (Hot-Spare Swapped)' : 'OFF'}
                  </button>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.7rem', marginBottom: '0.35rem' }}>
                  MLPerf Inference v4.1+ Parity &amp; Scenario Gate (70B, 8× H100)
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${mlperfScenario === 'offline' ? 'active' : ''}`}
                    onClick={() => setMlperfScenario('offline')}
                  >
                    Offline (Max tok/s)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${mlperfScenario === 'server' ? 'active' : ''}`}
                    onClick={() => setMlperfScenario('server')}
                  >
                    Server (TTFT ≤ 450ms, TPOT ≤ 25ms)
                  </button>
                </div>
                <div className="step-pills" style={{ gap: '0.25rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${mlperfPrecision === 'bf16_999' ? 'active' : ''}`}
                    onClick={() => setMlperfPrecision('bf16_999')}
                  >
                    BF16 (99.92% parity)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${mlperfPrecision === 'fp8_999' ? 'active' : ''}`}
                    onClick={() => setMlperfPrecision('fp8_999')}
                  >
                    FP8 (99.92% parity)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${mlperfPrecision === 'int4_99' ? 'active' : ''}`}
                    onClick={() => setMlperfPrecision('int4_99')}
                  >
                    INT4 AWQ (99.1% parity)
                  </button>
                </div>
              </div>
            </div>

            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.72rem' }}>
                  Cluster Step Amplification &amp; ncu Counter
                </div>
                <div style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>Step Wall Time:</strong>{' '}
                    <span
                      className="mono"
                      style={{ color: stragglerMetrics.fleetEfficiencyPct >= 95 ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}
                    >
                      {stragglerMetrics.effectiveStepMs} ms
                    </span>{' '}
                    ({stragglerMetrics.fleetEfficiencyPct}% fleet efficiency)
                  </div>
                  <div>
                    <strong>Kernel/Host Signal:</strong> <code>{stragglerMetrics.xidLabel}</code>
                  </div>
                  <div>
                    <strong>Top ncu Stall:</strong> <code>{stragglerMetrics.ncuTopStall}</code>
                  </div>
                  <div style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>
                    {stragglerMetrics.diagnosis}
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ fontSize: '0.72rem' }}>
                  MLPerf Compliance Verifier
                </div>
                <div style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>Throughput:</strong>{' '}
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                      {stragglerMetrics.throughputTokS.toLocaleString()} tok/s
                    </span>
                  </div>
                  <div>
                    <strong>P99 Latency:</strong> TTFT{' '}
                    <span className="mono">{stragglerMetrics.p99TtftMs} ms</span> · TPOT{' '}
                    <span className="mono">{stragglerMetrics.p99TpotMs} ms</span>
                  </div>
                  <div>
                    <strong>99.9% High-Accuracy Parity:</strong>{' '}
                    <span
                      className="mono"
                      style={{ color: stragglerMetrics.passes999 ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}
                    >
                      {stragglerMetrics.accParity}% ({stragglerMetrics.passes999 ? 'PASS 99.9%' : 'FAIL 99.9% — 99% div only'})
                    </span>
                  </div>
                  <div>
                    <strong>Scenario SLO Gate:</strong>{' '}
                    <span
                      className="mono"
                      style={{ color: stragglerMetrics.passesServerSlo ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}
                    >
                      {stragglerMetrics.passesServerSlo ? 'VALID SUBMISSION' : 'DISQUALIFIED (SLO BREACH)'}
                    </span>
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
