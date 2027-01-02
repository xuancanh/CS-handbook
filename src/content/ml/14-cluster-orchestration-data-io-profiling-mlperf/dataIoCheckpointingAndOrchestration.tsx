import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { ClusterIoProfilingMlperfLab } from './labs/ClusterIoProfilingMlperfLab';

function IoRooflineWaterfallSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Storage-to-HBM I/O Roofline comparing naive small-file CPU JPEG decode starving a 989 TFLOPS H100 versus compacted WebDataset/MDS/Lance shards with DALI or GPUDirect Storage cuFile"
    >
      <rect x="6" y="4" width="808" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="22" y="25" fontSize="10.2" fontWeight="750" fill="var(--text)">
        Storage-to-HBM Pipeline: Why a 989 TFLOPS H100 Idles at 25% Utilization
      </text>
      <text x="796" y="25" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1,000× H100 Vision-Language Batch
      </text>

      {/* Top Row: Naive Pipeline */}
      <rect x="20" y="38" width="780" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="34" y="55" fontSize="8.6" fontWeight="750" fill="var(--danger)">
        1. Naive Pipeline: 50 KB JPEGs + Lustre/S3 POSIX + CPU PIL Decode (Step Wall = 112 ms)
      </text>
      {[
        { x: 34, w: 196, l1: 'S3/Lustre MDS open()+stat()', l2: '2.4M IOPS storm · 42 ms', col: 'var(--danger)' },
        { x: 242, w: 234, l1: 'CPU PIL JPEG Decode (GIL)', l2: '8 cores saturated · 58 ms', col: 'var(--warn)' },
        { x: 488, w: 106, l1: 'Unpinned H2D', l2: 'Copy · 12 ms', col: 'var(--purple)' },
        { x: 606, w: 180, l1: 'H100 Compute (28 ms)', l2: '75% IDLE WAIT!', col: 'var(--danger)' },
      ].map((b) => (
        <g key={b.l1}>
          <rect x={b.x} y="63" width={b.w} height="38" rx="5" fill="var(--bg-elevated)" stroke={b.col} strokeWidth="1.2" />
          <text x={b.x + b.w / 2} y="78" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.l1}
          </text>
          <text x={b.x + b.w / 2} y="92" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={b.col}>
            {b.l2}
          </text>
        </g>
      ))}

      {/* Bottom Row: Compacted Streaming + DALI / GDS */}
      <rect x="20" y="122" width="780" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="34" y="139" fontSize="8.6" fontWeight="750" fill="var(--ok)">
        2. Compacted Shards (WebDataset / MDS / Lance 128 MB) + DALI / GDS cuFile (Overlap → 28 ms!)
      </text>
      {[
        { x: 34, w: 196, l1: 'Seq Shard Read / NVMe Cache', l2: '128 MB blobs · 0.8 IOPS/1K', col: 'var(--ok)' },
        { x: 242, w: 180, l1: 'GPU DALI / Pre-Tok uint16', l2: 'NVDEC + DMA · 4.1 ms', col: 'var(--teal)' },
        { x: 434, w: 146, l1: 'GDS cuFile / Pinned', l2: 'Direct DMA · 1.2 ms', col: 'var(--accent)' },
        { x: 592, w: 194, l1: 'H100 Compute (28 ms)', l2: '94% SM Active (Hidden)', col: 'var(--ok)' },
      ].map((b) => (
        <g key={b.l1}>
          <rect x={b.x} y="147" width={b.w} height="38" rx="5" fill="var(--bg-elevated)" stroke={b.col} strokeWidth="1.2" />
          <text x={b.x + b.w / 2} y="162" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.l1}
          </text>
          <text x={b.x + b.w / 2} y="176" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={b.col}>
            {b.l2}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GangVsElasticSchedulingSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive FIFO partial scheduling causing NCCL barrier deadlock versus topology-aware Gang Scheduling and Elastic Spare Queuing"
    >
      <rect x="6" y="4" width="808" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />

      {/* Panel 1: Naive FIFO */}
      <rect x="18" y="16" width="248" height="166" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="142" y="35" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--danger)">
        1. Naive FIFO (Partial Alloc)
      </text>
      <rect x="32" y="48" width="220" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="142" y="64" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Job A gets 4/8 nodes (idle!)
      </text>
      <text x="142" y="77" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Job B gets 4/8 nodes (idle!)
      </text>
      <rect x="32" y="96" width="220" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="142" y="114" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        DISTRIBUTED DEADLOCK!
      </text>
      <text x="142" y="129" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Both wait forever for missing ranks
      </text>
      <text x="142" y="166" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        0% GPU Useful Work
      </text>

      {/* Panel 2: Gang Scheduling */}
      <rect x="284" y="16" width="252" height="166" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="410" y="35" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--accent)">
        2. Gang Scheduling (All-or-Nothing)
      </text>
      <rect x="298" y="48" width="224" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="410" y="64" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        PodGroup minMember = 8 nodes
      </text>
      <text x="410" y="77" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        Co-scheduled on 1 IB Leaf Spine
      </text>
      <rect x="298" y="96" width="224" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="410" y="114" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        All 8 Nodes Boot Together
      </text>
      <text x="410" y="129" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Slurm / Kueue / Volcano atomic
      </text>
      <text x="410" y="166" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 fault pauses gang until swap
      </text>

      {/* Panel 3: Elastic Queuing + Hot Spares */}
      <rect x="554" y="16" width="248" height="166" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="678" y="35" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--ok)">
        3. Elastic + Hot-Spare Pool
      </text>
      <rect x="568" y="48" width="220" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="678" y="64" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        min=64, max=128 nodes + 4 spares
      </text>
      <text x="678" y="77" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Scales DP replicas dynamically
      </text>
      <rect x="568" y="96" width="220" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="678" y="114" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        XID Fault → 45 s Hot-Spare Swap
      </text>
      <text x="678" y="129" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        TorchElastic / MAST re-rendezvous
      </text>
      <text x="678" y="166" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        &gt;92% Fleet Goodput at 16K+ GPUs
      </text>
    </svg>
  );
}

function DcpAndSafetensorsSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive Rank-0 gather checkpointing OOM versus PyTorch Distributed Checkpoint (DCP) two-stage async sharded snapshots and zero-copy safetensors mmap format"
    >
      <rect x="6" y="4" width="808" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />

      {/* Left: PyTorch DCP 2-Stage Async */}
      <rect x="18" y="16" width="446" height="174" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="32" y="35" fontSize="8.8" fontWeight="750" fill="var(--accent)">
        PyTorch DCP: Sharded Two-Stage Async Save (No Rank-0 OOM)
      </text>

      {[
        { x: 30, y: 48, w: 120, h: 42, t1: 'GPU 0..N Shards', t2: 'HBM3 (6.5 TB total)', c: 'var(--accent)' },
        { x: 174, y: 48, w: 132, h: 42, t1: 'Stage 1: D2H Copy', t2: 'Pinned RAM (1–3 s)', c: 'var(--ok)' },
        { x: 330, y: 48, w: 120, h: 42, t1: 'Stage 2: Staggered', t2: 'NVMe/S3 Async Flush', c: 'var(--teal)' },
      ].map((b) => (
        <g key={b.t1}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="5" fill="var(--bg-elevated)" stroke={b.c} strokeWidth="1.2" />
          <text x={b.x + b.w / 2} y={b.y + 17} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.t1}
          </text>
          <text x={b.x + b.w / 2} y={b.y + 32} textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill={b.c}>
            {b.t2}
          </text>
        </g>
      ))}
      <line x1="150" y1="69" x2="174" y2="69" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="306" y1="69" x2="330" y2="69" stroke="var(--teal)" strokeWidth="1.6" />

      <rect x="30" y="106" width="420" height="70" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="44" y="124" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        • Topology-Agnostic Resharding: save TP=8×PP=16 → resume TP=4×PP=32
      </text>
      <text x="44" y="142" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        • 100K-GPU Flush Storm Trap: unthrottled flush hits 50 TB / 10s = 5 TB/s!
      </text>
      <text x="44" y="160" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Fix: local NVMe burst buffer + rate-limited jittered S3/Lustre drain
      </text>

      {/* Right: safetensors zero-copy mmap */}
      <rect x="480" y="16" width="322" height="174" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="494" y="35" fontSize="8.8" fontWeight="750" fill="var(--purple)">
        safetensors: Zero-Copy mmap Layout
      </text>
      <rect x="494" y="48" width="294" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="641" y="66" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [8B u64 header_len] + [JSON Metadata]
      </text>
      <rect x="494" y="84" width="294" height="44" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="641" y="102" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Contiguous Aligned Tensor Byte Buffers
      </text>
      <text x="641" y="118" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        layer.0.q_proj [off0..off1] | layer.0.k_proj ...
      </text>
      <rect x="494" y="138" width="294" height="40" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="641" y="155" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero pickle RCE · Lazy slice via OS mmap()
      </text>
      <text x="641" y="170" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        Direct page-cache → GPU DMA (1.8s load vs 25s)
      </text>
    </svg>
  );
}

const FORK_CUDA_AND_GDS_CODE = `import torch
from torch.utils.data import DataLoader

# TRAP: fork() after torch.cuda.init() duplicates live CUDA driver mutexes/contexts!
# Child worker hangs in libcuda.so or raises:
#   RuntimeError: Cannot re-initialize CUDA in forked subprocess.
bad_loader = DataLoader(dataset, batch_size=64, num_workers=8)  # default Linux 'fork'

# FIX 1: 'spawn' launches clean workers + pin_memory locks page-aligned host DMA buffers
good_loader = DataLoader(
    dataset,
    batch_size=64,
    num_workers=8,
    multiprocessing_context="spawn",
    pin_memory=True,
    prefetch_factor=4,
    persistent_workers=True,
)
# Async PCIe DMA overlap: H2D runs on CUDA copy engine while previous step computes
batch = next(iter(good_loader)).to("cuda", non_blocking=True)

# FIX 2: GPUDirect Storage (GDS / cuFile) — NVMe/NVMe-oF -> GPU HBM bypassing CPU RAM
# Requires nvidia-fs kernel module + O_DIRECT aligned buffers (kvikio / cuFileRead):
#   buf = cupy.empty(n_bytes, dtype=cupy.uint8)
#   with kvikio.CuFile(shard_path, "rb") as f:
#       f.read(buf)  # RDMA / PCIe P2P DMA straight into HBM3!`;

export const dataIoCheckpointingAndOrchestrationTopic: Topic = {
  id: 'data-io-checkpointing-and-orchestration',
  number: '8.1',
  title: 'Data/Checkpoint I/O, Reliability Math & Cluster Orchestration',
  summary:
    'Storage-to-HBM I/O Roofline, gang-scheduling vs. elastic queuing, Young–Daly Markov checkpoint cadence and Goodput, WebDataset/MDS/Lance compaction, fork()+CUDA deadlocks, GPUDirect Storage cuFile, Distributed Checkpoint (DCP), safetensors mmap, and Slurm vs. Kueue/Volcano topology-aware orchestration.',
  status: 'ready',
  sections: [
    {
      id: 'storage-hbm-io-roofline-and-young-daly',
      number: '8.1.1',
      title: 'Storage-to-HBM I/O Roofline, Gang Scheduling & Young–Daly Math',
      depth: 'concept',
      summary:
        'Why a 989-TFLOPS H100 idles waiting on S3/Lustre JPEG decoding, gang-scheduling vs. elastic queuing, and formal Young–Daly checkpoint-restart Markov reliability math.',
      prerequisites: [
        'ML Ch 3–4 (Tensor FLOPs, BF16 Roofline, and HBM bandwidth)',
        'ML Ch 7 (3D/4D Distributed Training collectives and MTBF intuition)',
      ],
      terms: [
        'Storage-to-HBM I/O Roofline',
        'Metadata IOPS Storm',
        'Gang Scheduling',
        'Elastic Queuing',
        'Young–Daly Checkpoint Interval',
        'Effective MFU (Goodput)',
      ],
      slides: [
        {
          id: 'ml-08-io-roofline-intuition',
          title: 'Storage-to-HBM I/O Roofline: Why 989 TFLOPS Idles on JPEG Decode',
          subtitle:
            'Stage 1 — Hand-traceable bandwidth & CPU decode budget from S3/Lustre through host RAM into H100 HBM',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'A GPU training step is bounded by the slowest stage in Storage → Network → Host CPU Decode → PCIe DMA → Tensor Core; small-file open()/stat() storms and single-process CPU decoding routinely trap 989-TFLOPS H100s below 20% utilization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <IoRooflineWaterfallSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Glossary:</strong>{' '}
                <strong>POSIX</strong> (standard file API: <code>open/stat/read</code>) ·{' '}
                <strong>MDS</strong> (Lustre Metadata Server tracking file paths/permissions) ·{' '}
                <strong>IOPS</strong> (storage I/O operations/sec) ·{' '}
                <strong>RPC</strong> (remote procedure call over network) ·{' '}
                <strong>GIL</strong> (Python Global Interpreter Lock serializing threads) ·{' '}
                <strong>PCIe DMA</strong> (Direct Memory Access copy engine) ·{' '}
                <strong>Lustre</strong> (parallel HPC filesystem) ·{' '}
                <strong>WebDataset</strong> (sequential <code>.tar</code> shard format).
              </div>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Hand-Traceable Worked Math (1× H100 Vision Step)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Suppose a ViT/VLM step processes batch 32 in <strong className="mono">28 ms</strong> ≈{' '}
                      <strong className="mono">1,143 img/s</strong> per H100 (~<strong className="mono">1,200 img/s</strong>{' '}
                      rounded). At <strong className="mono">50 KiB/JPEG</strong>, raw bytes are tiny (~
                      <strong className="mono">56 MiB/s</strong> per GPU)—yet 1,000 H100s trigger ~
                      <strong className="mono">1.2M files/s × 2 metadata RPCs (open + stat) = 2.4M metadata IOPS/s</strong>{' '}
                      across Lustre/S3! Meanwhile, CPU <code>PIL.Image.open()</code> takes ~
                      <strong className="mono">1.4 ms/core</strong>: 8 cores deliver ~5,714 img/s across 8 GPUs (714
                      img/s/GPU), leaving H100s starved ~38% of step capacity from CPU decode alone.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <MetricChart
                    title="1,000-GPU Aggregate I/O Demand vs. Storage Ceiling"
                    defaultScale="log"
                    items={[
                      {
                        label: 'Vision (Raw 50 KB JPEG)',
                        sublabel: '~56 GB/s bytes; 1.2M files/s × 2 (open+stat) = 2.4M IOPS/s',
                        value: 2400000,
                        displayValue: '2.4M IOPS',
                        tone: 'danger',
                      },
                      {
                        label: 'Lustre MDS Metadata Limit',
                        sublabel: 'Typical 4-MDS cluster saturates at ~120K–250K IOPS',
                        value: 200000,
                        displayValue: '200K IOPS',
                        tone: 'warn',
                      },
                      {
                        label: 'WebDataset / MDS 128 MB Shards',
                        sublabel: '1,000 GPUs sequential reads -> <1,000 metadata RPCs/s',
                        value: 950,
                        displayValue: '950 IOPS',
                        tone: 'ok',
                      },
                    ]}
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every ML engineer learns the GPU compute Roofline (FLOPs vs. HBM bytes/s), but production training runs
                equally obey a <strong>Storage-to-HBM I/O Roofline</strong>:
              </p>
              <p>
                <MathFormula tex="\text{Step Throughput} \le \min\left(\frac{\text{TFLOPS}_{\text{GPU}}}{\text{FLOP/sample}},\; \frac{\text{BW}_{\text{storage}}}{\text{B/sample}},\; \frac{\text{IOPS}_{\text{MDS}}}{\text{RPCs/sample}},\; \frac{\text{Decode}_{\text{CPU}}}{\text{CPU ms/sample}},\; \frac{\text{BW}_{\text{PCIe}}}{\text{B}_{\text{tensor}}\text{/sample}}\right)" />
              </p>
              <p>
                Walk the <strong>4-stage naive waterfall</strong> from left to right: Stage 1 (red) hits Lustre/S3 MDS
                for <code>open()+stat()</code> metadata RPCs (<strong>42 ms</strong>); Stage 2 (amber) decodes JPEGs on
                CPU threads contending on Python&apos;s GIL (<strong>58 ms</strong>); Stage 3 (purple) copies unpinned
                host memory over PCIe (<strong>12 ms</strong>); and Stage 4 leaves the H100 doing only{' '}
                <strong>28 ms</strong> of actual compute inside a <strong>112 ms</strong> wall-time step (28/112 = 25%
                active, 75% idle wait).
              </p>
              <p>
                Now compare the green bottom row: packing raw files into 128 MB sequential shards collapses metadata
                calls from <strong>2.4M IOPS</strong> to <strong>950 IOPS</strong> (below the 200K MDS ceiling), DALI/NVDEC
                and GDS cuFile shrink decode+transfer to ~5.3 ms, and async prefetch overlaps them completely behind the
                28 ms GPU step!
              </p>
            </>
          ),
          terms: ['Storage-to-HBM I/O Roofline', 'Metadata IOPS Storm'],
        },
        {
          id: 'ml-08-gang-vs-elastic-scheduling',
          title: 'Gang-Scheduling vs. Elastic Queuing: Preventing Deadlocks',
          subtitle:
            'Stage 1 — Why distributed collective training cannot use standard microservice FIFO queues',
          tag: 'Orchestration Basics',
          fragments: 2,
          takeaway:
            'Because NCCL collectives block until every rank arrives, partial scheduling causes silent cluster deadlocks; clusters enforce atomic Gang Scheduling for fixed 3D meshes and Elastic Queuing with hot spares for fault resilience.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <GangVsElasticSchedulingSvg />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Gang Scheduling (All-or-Nothing)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      The scheduler refuses to start <em>any</em> pod/task until all <MathFormula tex="N" /> required
                      nodes (e.g., 128× 8-GPU nodes) are simultaneously reserved. Prevents two half-allocated jobs from
                      holding 50% of the cluster hostage while waiting for each other&apos;s GPUs.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Elastic Queuing + Preemption Safety</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      For Data-Parallel / FSDP jobs, <strong>Elastic Queuing</strong> specifies{' '}
                      <code>[min_nodes, max_nodes]</code> (e.g., 64–128 nodes) and adjusts global batch / gradient
                      accumulation dynamically—plus drains a healthy hot spare in &lt;60 s when a rank crashes, rather
                      than requeuing all 128 nodes from scratch!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Walk all three panels of the diagram left to right. In <strong>Panel 1 (Naive FIFO)</strong>, stateless
              microservice scheduling happily starts 4 of 8 nodes for Job A and 4 of 8 for Job B—which works when
              serving independent web requests, but causes a total <strong>0% useful-work deadlock</strong> in
              synchronous ML training (Ch 7) because NCCL collectives block indefinitely waiting for the missing ranks. In{' '}
              <strong>Panel 2 (Gang Scheduling)</strong>, Slurm/Kueue/Volcano hold pods until all 8 required nodes can
              boot atomically on a single InfiniBand leaf switch, eliminating deadlocks; the trade-off is that a single
              hardware fault pauses the entire gang. <strong>Panel 3 (Elastic + Hot-Spare Pool)</strong> preserves
              throughput across 16K+ GPUs by keeping spare nodes warmed up and scaling across the Data-Parallel (DP)
              axis via TorchElastic/MAST re-rendezvous, recovering from XID faults in ~45 s instead of losing queue
              position.
            </p>
          ),
          terms: ['Gang Scheduling', 'Elastic Queuing'],
        },
        {
          id: 'ml-08-young-daly-goodput-derivation',
          title: 'Checkpoint-Restart Markov Math: Young–Daly & Effective MFU',
          subtitle:
            'Stage 2 — Formal derivation of optimal checkpoint cadence T* = √(2δ · MTBF) and cluster Goodput',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'Balancing periodic checkpoint pause overhead (δ/T) against expected crash rollback rework (T / 2·MTBF) yields the Young–Daly optimum T* = √(2δ·MTBF); async DCP cuts δ from 480 s to ~2.5 s, lifting 16K-GPU MFU_effective from ~65% to >92% of step MFU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Glossary:</strong>{' '}
                <strong>MTBF</strong> (Mean Time Between Failures—average uptime between crashes) ·{' '}
                <strong>Poisson failure</strong> (memoryless random crash model where failure rate λ adds linearly with
                GPU count) · <strong>Goodput</strong> (fraction of total wall-clock time spent on <em>useful</em>{' '}
                un-rolled-back training steps).
              </div>
              <Derivation
                title="Young–Daly Optimal Checkpoint Cadence & Effective MFU Derivation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Poisson Cluster Failure Rate & Exponential MTBF',
                    tex: String.raw`\lambda_{\text{cluster}} = N_{\text{GPU}}\,\lambda_{\text{gpu}} \implies \text{MTBF} = \frac{1}{\lambda_{\text{cluster}}} \approx 3.1\text{ hr} \;\text{at } N=16{,}384\text{ GPUs}`,
                    note: 'Independent per-node/per-GPU failure rates sum linearly: 16K GPUs fail ~2,000× more often than an 8-GPU node.',
                  },
                  {
                    label: '2. Expected Time Wasted per Useful Compute Cycle',
                    tex: String.raw`W(T) = \underbrace{\frac{\delta}{T}}_{\text{ckpt stall}} + \underbrace{\frac{T}{2\,\text{MTBF}}}_{\text{avg rollback loss}} + \underbrace{\frac{R}{\text{MTBF}}}_{\text{restart } R}`,
                    note: 'Checkpointing every T minutes costs δ minutes of training pause; a uniform random failure mid-interval loses on average T/2 of progress plus restart time R.',
                  },
                  {
                    label: '3. Minimize Waste W(T) → Young–Daly Optimum T*',
                    tex: String.raw`\frac{dW}{dT} = -\frac{\delta}{T^2} + \frac{1}{2\,\text{MTBF}} = 0 \implies T^* = \sqrt{2\,\delta \cdot \text{MTBF}}`,
                    note: 'Sync Lustre (δ = 8 min, MTBF = 186 min) → T* = √(2×8×186) ≈ 54.55 min (W = 8/54.55 + 54.55/372 ≈ 29.3% stall+rollback loss!). Async DCP (δ = 2.5 s = 0.042 min) → T* = √(2×0.042×186) ≈ 3.95 min (W = 0.042/3.95 + 3.95/372 ≈ 2.1%!). At practical 10–15 min cadence to cap flush load, W ≈ 3.1%–4.3% (excl. R/MTBF).',
                  },
                  {
                    label: '4. Effective Goodput & Effective MFU',
                    tex: String.raw`\eta_{\text{goodput}} = 1 - W(T^*) - W_{\text{straggler}}, \qquad \text{MFU}_{\text{effective}} = \text{MFU}_{\text{step}} \times \eta_{\text{goodput}}`,
                    note: 'Never report single-step MFU_step (e.g., 54%) as cluster productivity—only MFU_effective measures actual tokens trained per GPU-hour across weeks!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Young (1974) / Daly (2006) First-Order Bound">
                  Notice that <MathFormula tex="T^* = \sqrt{2\delta \cdot \text{MTBF}}" /> holds when{' '}
                  <MathFormula tex="\delta \ll \text{MTBF}" />. If synchronous checkpoint duration{' '}
                  <MathFormula tex="\delta" /> approaches <MathFormula tex="\text{MTBF}" /> (e.g. a 100K-GPU cluster
                  with 30-min MTBF and 15-min sync checkpoints), the Markov chain cannot make forward progress at all
                  without <strong>asynchronous</strong> checkpointing!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Step through the four derivation lines carefully. Line 1 turns individual GPU unreliability into cluster
              MTBF (3.1 hr = 186 min at 16K GPUs). Line 2 sums three disjoint losses: periodic save pauses{' '}
              <MathFormula tex="\delta/T" />, average rollback rework <MathFormula tex="T/(2\cdot\text{MTBF})" />, and
              fixed restart downtime <MathFormula tex="R/\text{MTBF}" />. Taking the derivative in Line 3 sets the two{' '}
              <MathFormula tex="T" />-dependent terms equal at <MathFormula tex="T^* = \sqrt{2\delta \cdot \text{MTBF}}" />
              —double-checking our async numbers: at <MathFormula tex="\delta = 0.042\text{ min}" />, optimal{' '}
              <MathFormula tex="T^* \approx 3.95\text{ min}" /> gives ~2.1% combined pause+rollback waste, whereas
              running every 10–15 min trades ~1–2% extra rollback (3.1%–4.3% waste) for 3× lower storage write load. In
              Daly (2006), a higher-order term subtracts a small correction when <MathFormula tex="\delta" /> is large,
              but the square-root law governs production. Finally, Line 4 multiplies step MFU by{' '}
              <strong>Goodput</strong> (<MathFormula tex="\eta_{\text{goodput}}" />): a run with 56% step MFU and 65%
              goodput delivers only <MathFormula tex="36.4\%\;\text{MFU}_{\text{effective}}" />—losing to 48% step MFU
              at 94% goodput (<MathFormula tex="45.1\%" />)!
            </p>
          ),
          references: [
            {
              label: 'A Higher Order Estimate of the Optimum Checkpoint Interval for Restart Dumps',
              authors: 'J. T. Daly',
              venue: 'Future Generation Computer Systems',
              year: 2006,
              note: 'Extends Young (1974) first-order checkpoint-restart Markov model.',
            },
          ],
          terms: ['Young–Daly Checkpoint Interval', 'Effective MFU (Goodput)'],
        },
        {
          id: 'ml-08-stage2-check',
          title: 'Retrieval Check: Applying Young–Daly & Storage I/O Bounds',
          subtitle: 'Compute optimal cadence and diagnose an H100 cluster throughput drop',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 4,096-GPU H100 training run has an empirical cluster MTBF of 600 minutes (10 hours) and step-level MFU of 52%. Currently it runs synchronous Lustre checkpoints taking δ = 8 minutes every 60 minutes, plus restarts take R = 15 minutes. Switching to PyTorch DCP async snapshots shrinks the training pause δ from 8 minutes down to 2 seconds (0.033 min) and hot spares cut R to 4 minutes."
              prompt="Approximately what is the Young–Daly optimal interval T* under async DCP, and by how much does Goodput jump?"
              options={[
                {
                  id: 'a',
                  label: 'T* ≈ 180 min; Goodput stays ~75% because rollback loss is unchanged',
                  detail: 'Async checkpointing only hides restart time R, not checkpoint interval T.',
                },
                {
                  id: 'b',
                  label: 'T* ≈ √(2 × 0.033 × 600) ≈ 6.3 min; total waste drops from ~20.8% (Goodput ~79%) to ~1.7% (Goodput ~98.3%)',
                  detail: 'Cutting δ by 240× shrinks both δ/T and optimal T/2·MTBF rollback waste dramatically, lifting MFU_eff from ~41% to ~51%!',
                },
                {
                  id: 'c',
                  label: 'T* ≈ 0.5 min; frequent checkpoints double Goodput above 100%',
                  detail: 'Zero-stall checkpointing eliminates all hardware failures in the cluster.',
                },
                {
                  id: 'd',
                  label: 'T* ≈ 98 min under async DCP because T* grows inversely with δ',
                  detail: 'Lower stall cost encourages waiting longer between checkpoints.',
                },
              ]}
              correctId="b"
              explanation="Before: W_sync = 8/60 (13.3%) + 60/(2×600) (5.0%) + 15/600 (2.5%) = 20.8% waste → 79.2% Goodput (41.2% MFU_eff). After async DCP + hot spares: T* = √(2 × 0.0333 × 600) = √40 ≈ 6.3 minutes; W_async = 0.0333/6.3 (0.53%) + 6.3/1200 (0.53%) + 4/600 (0.67%) ≈ 1.7% waste → ~98.3% Goodput (51.1% MFU_eff, almost +10 absolute MFU points!). In practice clusters cap cadence at ~10–15 min to protect storage flush bandwidth."
            />
          ),
          notes: (
            <p>
              Use this mental checklist whenever evaluating a checkpoint upgrade. First compare the baseline terms: sync
              saves at 60 min waste <code>8/60 = 13.3%</code> pausing plus <code>60/1200 = 5.0%</code> rollback plus{' '}
              <code>15/600 = 2.5%</code> restarting (<strong>20.8%</strong> total). Notice how async DCP slashes{' '}
              <MathFormula tex="\delta" /> by 240× (8 min → 2 s), which shrinks <em>both</em> terms that scale with{' '}
              <MathFormula tex="\delta" /> and brings <MathFormula tex="T^*" /> down to ~6.3 min. Finally, remember
              storage reality: flushing 6.5 TB every 6.3 min demands 17.2 GB/s sustained write bandwidth, so Staff
              engineers enforce <MathFormula tex="T = \max(T^*,\; T_{\text{storage\_drain}})" /> (typically 10–15 min)
              so background uploads finish before the next snapshot triggers!
            </p>
          ),
        },
      ],
    },
    {
      id: 'dataloaders-dcp-safetensors-and-orchestrators',
      number: '8.1.2',
      title: 'Data Pipelines, fork()/GDS Traps, DCP/safetensors & K8s vs. Slurm',
      depth: 'mechanism',
      summary:
        'Internals of WebDataset/MDS/Lance compaction, DALI & Ray Data, Python fork()+CUDA deadlocks, GPUDirect Storage cuFile, PyTorch DCP sharded async saves, safetensors mmap, 100K-GPU flush storms, and Slurm vs. Kueue/Volcano topology-aware gang scheduling.',
      prerequisites: [
        'Section 8.1.1 (Storage-to-HBM Roofline, Gang Scheduling, Young–Daly Goodput)',
      ],
      terms: [
        'WebDataset / MDS / Lance',
        'NVIDIA DALI & Ray Data',
        'fork() + CUDA Deadlock',
        'GPUDirect Storage (cuFile)',
        'PyTorch DCP (Distributed Checkpoint)',
        'safetensors mmap',
        'Kueue / Volcano Topology-Aware Gang',
      ],
      slides: [
        {
          id: 'ml-08-dataloader-dali-ray-compaction',
          title: 'DataLoader, DALI & Ray Data: Compaction Beats Metadata Storms',
          subtitle:
            'Stage 3 — Packing 100M+ samples into WebDataset, MosaicML MDS & Lance shards plus GPU-offloaded decoding',
          tag: 'Data Internals',
          fragments: 2,
          takeaway:
            'Compact millions of small files into 64–256 MB sequential shards (WebDataset .tar, MosaicML .mds, or columnar Lance), stream asynchronously with Ray Data for heterogeneous CPU/GPU pipelines, and offload JPEG/augmentation to NVIDIA DALI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    WebDataset (.tar) &amp; MDS (.mds)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Sequential 64–256 MB archive shards eliminate POSIX <code>open()/stat()</code> storms on Lustre/S3.
                    MosaicML <strong>Streaming (MDS)</strong> adds an O(1) index header for deterministic mid-epoch
                    resumption + zero-duplicate elastic node-count changes!
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Lance Columnar Format
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Unlike row-oriented <code>.tar</code> or heavyweight Parquet, <strong>Lance</strong> packs multimodal
                    blobs + embeddings into columnar fragments with <strong>O(1) random row access</strong>—100× faster
                    vector/metadata filtering during curated pretraining &amp; RLHF!
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    NVIDIA DALI &amp; Ray Data
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong>DALI</strong> moves JPEG decode (hardware <strong>NVDEC</strong>), crop, and normalize onto
                    the GPU, freeing starved host CPUs. <strong>Ray Data</strong> decouples CPU prep actors onto cheap
                    CPU nodes streaming batches over Arrow/object store to GPU trainers.
                  </div>
                </div>
              </div>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Numeric Contrast &amp; Terms:</strong>{' '}
                <strong className="mono">10,000 × 50 KB JPEGs = 10,000 open()s</strong> vs.{' '}
                <strong className="mono">4 × 128 MB .tar shards = 4 open()s</strong> (2,500× fewer metadata RPCs!).{' '}
                <strong>NVDEC</strong> (dedicated hardware video/JPEG decode engine on the GPU) ·{' '}
                <strong>Arrow</strong> (zero-copy columnar in-memory table format) ·{' '}
                <strong>Object store</strong> (HTTP key-value blob storage like S3/GCS, no POSIX directory tree).
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    S3 / Object Store Rate-Limit &amp; Prefix Partitioning Trap
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Object stores shard request queues by key prefix. Storing 10M shards under one flat prefix{' '}
                    <code>s3://bucket/train/</code> can hit <code>503 SlowDown</code> throttling; hash-prefixing
                    (<code>s3://bucket/train/a3f9/shard_001.mds</code>) plus local NVMe read-through caches spreads
                    load cleanly across storage partitions.
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="production" title="Deterministic Shuffle & Mid-Epoch Resume">
                  In multi-node training, never shuffle by calling random <code>seek()</code> across remote object storage.
                  Pre-shuffle inside 128 MB shards, assign disjoint shard subsets per rank via deterministic seed +
                  step offset, and apply a small in-memory sliding shuffle buffer (e.g., 4,096 samples).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Match the storage format to your modality rather than picking one tool blindly. For pure text
              pretraining, offline tokenization into flat binary <code>uint16</code>/<code>uint32</code> (or{' '}
              <code>MDS</code>/<code>Lance</code>) files turns CPU tokenization into zero-cost sequential slice reads.
              For multimodal image and video runs, uncompressed tensors blow up ~30× from JPEG to RGB FP16, so you must
              ship compressed media in <strong>64–256 MB sequential shards</strong> (cutting metadata RPCs by ~2,500×)
              and offload decoding to <strong>NVIDIA DALI</strong> (using GPU hardware NVDEC) or disaggregated{' '}
              <strong>Ray Data</strong> CPU worker pools streaming over Arrow/object store. Finally, remember the
              amber warning box: hash-prefixing S3 keys spreads request queues across backend partitions so a 1,000-GPU
              epoch start does not trigger <code>503 SlowDown</code> throttling.
            </p>
          ),
          terms: ['WebDataset / MDS / Lance', 'NVIDIA DALI & Ray Data'],
        },
        {
          id: 'ml-08-fork-cuda-deadlock-and-gds',
          title: 'Python fork() + CUDA Deadlocks & GPUDirect Storage (cuFile)',
          subtitle:
            'Stage 3/4 — How Linux fork() duplicates locked CUDA driver mutexes, and bypassing CPU bounce buffers via cuFile',
          tag: 'Systems Trap',
          fragments: 1,
          takeaway:
            'Never use Linux fork() workers after initializing CUDA—always use multiprocessing_context="spawn" + pin_memory=True, or bypass host page cache entirely with GPUDirect Storage (cuFile) over PCIe/NVMe-oF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <CodeWalkthrough
                title="DataLoader Worker Hygiene & GPUDirect Storage (cuFile)"
                filename="dataloader_gds_safe.py"
                language="python"
                code={FORK_CUDA_AND_GDS_CODE}
                steps={[
                  {
                    title: '1. The fork() + CUDA Driver Deadlock Trap',
                    lines: [4, 5, 6, 7],
                    tag: 'Deadlock',
                    explanation:
                      'On Linux, Python multiprocessing defaults to fork(). If the parent already initialized CUDA (e.g., model.to("cuda")), fork() copies process memory INCLUDING locked internal libcuda pthread mutexes—without copying the background driver threads that held them! Workers hang silently or crash.',
                  },
                  {
                    title: '2. spawn + Pinned Page-Locked DMA Buffers',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
                    tag: 'Host DMA',
                    explanation:
                      'multiprocessing_context="spawn" starts fresh worker interpreters with zero CUDA state. pin_memory=True allocates page-locked host RAM so the GPU copy engine executes async H2D DMA (non_blocking=True) at ~50–64 GB/s PCIe Gen5 without CPU staging copies.',
                  },
                  {
                    title: '3. GPUDirect Storage (GDS / libcufile)',
                    lines: [21, 22, 23, 24, 25],
                    tag: 'Zero-Bounce DMA',
                    explanation:
                      'GDS uses the nvidia-fs kernel driver so NVMe SSDs or RDMA storage NICs DMA shard bytes straight into GPU HBM3 via PCIe switch P2P—eliminating host CPU bounce buffers and OS page-cache thrashing for huge checkpoints and embeddings!',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Glossary:</strong>{' '}
                <strong>BAR1</strong> (PCIe Base Address Register exposing GPU HBM window to PCIe peers) ·{' '}
                <strong>O_DIRECT</strong> (Linux flag bypassing OS page cache for direct DMA) ·{' '}
                <strong>NVMe-oF</strong> (NVMe over Fabrics—RDMA access to remote SSDs) ·{' '}
                <strong>Pinned host RAM</strong> (page-locked CPU memory the OS cannot swap, required for async DMA) ·{' '}
                <strong>libcuda pthread mutex</strong> (internal CUDA driver lock duplicated in locked state across{' '}
                <code>fork()</code>).
              </div>
              <Fragment index={1} focusMode="keep">
                <StateTrace
                  title="Data Path State Transition: fork() Hang vs. spawn+pin vs. GDS cuFile"
                  columns={['Path Stage', 'Data / Driver State', 'Outcome']}
                  steps={[
                    {
                      label: 'Parent CUDA Init + fork()',
                      summary: 'Parent holds libcuda internal lock; child inherits locked mutex without owner thread',
                      status: 'fault',
                      state: {
                        'CUDA Context': 'Initialized in Parent (PID 100)',
                        'Worker Spawn': 'fork() -> PID 101 inherits mutex=LOCKED',
                        'DMA Engine': 'Stalled — worker hangs forever on CUDA/IPC',
                      },
                    },
                    {
                      label: 'spawn + pin_memory + non_blocking',
                      summary: 'Clean worker processes fill pinned host ring buffer; GPU DMA engine pulls asynchronously',
                      status: 'normal',
                      state: {
                        'CUDA Context': 'Parent only; workers remain pure CPU',
                        'Worker Spawn': 'spawn -> fresh PIDs, /dev/shm IPC OK',
                        'DMA Engine': '52 GB/s PCIe Gen5 H2D overlapped w/ compute',
                      },
                    },
                    {
                      label: 'GPUDirect Storage (cuFile)',
                      summary: 'nvidia-fs maps GPU BAR1 memory; NVMe/NIC writes directly to HBM3 with 0% CPU copy',
                      status: 'ok',
                      state: {
                        'CUDA Context': 'cuFileBufRegister(d_ptr) pins HBM pages',
                        'Worker Spawn': 'Direct O_DIRECT / RDMA NVMe-oF descriptor',
                        'DMA Engine': 'Zero CPU bounce buffer; lowest host DRAM pressure',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Watch out for a subtle Kubernetes failure tied to <code>DataLoader</code>: PyTorch passes tensors between
              workers and the main trainer via POSIX shared memory in <code>/dev/shm</code>. Docker/K8s defaults{' '}
              <code>/dev/shm</code> to <strong>64 MB</strong>—causing cryptic <code>SIGBUS (Bus error)</code> crashes
              when 8 workers queue batches unless you mount an explicit memory-backed <code>emptyDir</code> (e.g., 32–64 GB).
              Note also that <strong>GDS <code>cuFile</code></strong> requires <code>O_DIRECT</code> alignment and
              compatible NVMe/Lustre/WEKA/VAST drivers; when reading compressed <code>.tar</code> shards that need CPU
              decompression, pinned host RAM remains faster because GDS cannot decompress in-flight.
            </p>
          ),
          terms: ['fork() + CUDA Deadlock', 'GPUDirect Storage (cuFile)'],
        },
        {
          id: 'ml-08-dcp-safetensors-flush-storms',
          title: 'Distributed Checkpoint (DCP), safetensors mmap & 100K-GPU Flush Storms',
          subtitle:
            'Stage 3/4 — Eliminating Rank-0 OOMs, pickle RCE hazards, and synchronized petabyte write storms',
          tag: 'Checkpointing Internals',
          fragments: 2,
          takeaway:
            'PyTorch DCP decouples checkpoint shards from TP/PP/DP topology and snapshots GPU→CPU RAM in ~2 s; safetensors enables zero-copy mmap loading without pickle RCE; staggered local-NVMe drain prevents 100K-GPU storage collapse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <DcpAndSafetensorsSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Primer — <code>mmap()</code> &amp; <code>safetensors</code> Layout:</strong>{' '}
                <code>mmap()</code> maps a file on disk directly into a process&apos;s virtual address space so the OS
                kernel lazily loads only the pages you slice (no 2× RAM copy). A <code>safetensors</code> file has a
                simple, safe 3-part binary layout:{' '}
                <strong className="mono">[8-byte u64 header_len] + [JSON header w/ dtype, shape &amp; offsets] + [contiguous raw tensors]</strong>{' '}
                — zero executable Python code!
              </div>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="keep">
                  <SequenceDiagram
                    title="Two-Stage PyTorch DCP Async Checkpoint + Topology Reshard"
                    actors={[
                      { id: 'gpu', label: 'GPU Ranks', sublabel: 'HBM3 Shards' },
                      { id: 'ram', label: 'Pinned Host RAM', sublabel: 'Stage 1 Buffer' },
                      { id: 'nvme', label: 'Local NVMe', sublabel: 'Burst Tier' },
                      { id: 's3', label: 'Lustre / S3', sublabel: 'Durable Store' },
                    ]}
                    steps={[
                      {
                        from: 'gpu',
                        to: 'ram',
                        label: 'torch.distributed.checkpoint.async_save()',
                        detail: 'All ranks copy local FSDP/TP/PP shards over 64 GB/s PCIe Gen5 to pinned host RAM.',
                        cost: '~1–3 s pause',
                      },
                      {
                        from: 'gpu',
                        to: 'gpu',
                        label: 'Resume Forward/Backward Immediately',
                        detail: 'Training resumes step t+1 while background CPU threads own persistence.',
                        cost: '0 GPU stall',
                        kind: 'return',
                      },
                      {
                        from: 'ram',
                        to: 'nvme',
                        label: 'Write Rank-Local .distcp + .metadata',
                        detail: 'Each node flushes locally to 25–50 GB/s NVMe scratch without touching shared fabric.',
                        cost: '~15 s local',
                      },
                      {
                        from: 'nvme',
                        to: 's3',
                        label: 'Rate-Limited Jittered Upload',
                        detail: 'Staggered uploads avoid 100K-GPU thundering-herd flush storms on Lustre/S3.',
                        cost: '~90–180 s bg',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why safetensors Replaced PyTorch .pt/.bin</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      <li>
                        <strong>Security:</strong> Legacy <code>torch.load()</code> executes Python <code>pickle</code>{' '}
                        opcodes (arbitrary Remote Code Execution!). <code>safetensors</code> parses only a bounded JSON
                        header.
                      </li>
                      <li>
                        <strong>Zero-Copy <code>mmap</code>:</strong> Tensors sit contiguous &amp; aligned in the file.{' '}
                        <code>mmap()</code> maps virtual pages directly without allocating 2× host RAM copies—and TP
                        ranks slice only their shard offset!
                      </li>
                      <li>
                        <strong>100K-GPU Flush Storm Math:</strong> A 50 TB checkpoint written in 10 s demands{' '}
                        <strong>5 TB/s</strong> aggregate Lustre bandwidth. Staggering across local NVMe drops peak
                        shared-storage load &gt;10×!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Legacy <code>torch.save(state_dict)</code> gathers all FSDP/TP weights onto Rank 0 CPU RAM—triggering
              instant Host OOM on 70B+ models! <strong>PyTorch Distributed Checkpoint (DCP)</strong> writes one shard per
              rank plus a global <code>.metadata</code> index recording byte offsets of every tensor slice, enabling
              checkpointing at <code>TP=8, PP=16</code> and resuming cleanly at <code>TP=4, PP=32</code> after node
              loss. For inference/post-training weight distribution, <strong><code>safetensors</code></strong> pairs
              with <code>mmap()</code> (and Linux <code>madvise</code> / GDS) so 8× H100 inference pods load 140 GB FP8
              models in seconds.
            </p>
          ),
          terms: ['PyTorch DCP (Distributed Checkpoint)', 'safetensors mmap'],
        },
        {
          id: 'ml-08-slurm-kueue-volcano-affinity',
          title: 'Slurm vs. Kubernetes Kueue/Volcano & NVLink/IB Rack Affinity',
          subtitle:
            'Stage 3/4 — Topology-aware gang placement so TP/PP/DP meshes never split blindly across spine switches',
          tag: 'Cluster Orchestration',
          fragments: 2,
          takeaway:
            'Slurm’s native topology/tree plugin excels at static bare-metal rack affinity, while Kubernetes Kueue (TopologyAwareScheduling) and Volcano bring gang PodGroups and cloud-native GPU/NIC operators—both must pin TP inside NVLink and PP/DP within leaf IB switches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Slurm (Bare-Metal HPC Standard)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Native Topology:</strong> <code>topology.conf</code> + <code>--switches=1@00:10:00</code>{' '}
                      places jobs onto minimum InfiniBand leaf switches (or single GB200 NVL72 rack domain).
                    </li>
                    <li>
                      <strong>Fast Gang &amp; Epilog:</strong> Sub-second job launch across 16K+ ranks; built-in
                      Prolog/Epilog scripts run <code>dcgmi</code> health gates before releasing nodes.
                    </li>
                    <li>
                      <strong>Weakness:</strong> Weak multi-tenant container isolation, complex integration with inference
                      autoscaling and cloud-native control planes.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Kubernetes + Kueue / Volcano
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Gang Scheduling:</strong> Default <code>kube-scheduler</code> schedules 1 pod at a time
                      (deadlock!). <strong>Volcano</strong> (<code>PodGroup</code>) and <strong>Kueue</strong>{' '}
                      (<code>JobSet</code>/<code>PyTorchJob</code> admission quotas) enforce all-or-nothing queuing.
                    </li>
                    <li>
                      <strong>Topology-Aware Scheduling (TAS):</strong> Kueue TAS (2024–2025) &amp; DRA (Dynamic Resource
                      Allocation) read node labels (<code>topology.kubernetes.io/rack</code>,{' '}
                      <code>nvidia.com/gpu.clique</code>) for NVLink/IB rack affinity!
                    </li>
                    <li>
                      <strong>Unified Fleet:</strong> Same K8s cluster runs pretraining, RL rollouts, and vLLM serving.
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Glossary:</strong>{' '}
                <strong>Clos fabric</strong> (3-tier non-blocking network: <em>Rail</em> switches linking same-index GPU
                NICs → <em>Leaf</em> rack switches → <em>Spine</em> core switches) ·{' '}
                <strong>DRA</strong> (Kubernetes Dynamic Resource Allocation for topology-aware GPUs/NICs) ·{' '}
                <strong>NVL72</strong> (NVIDIA rack domain binding 72 GPUs across 18 nodes via 1,800 GB/s NVLink).
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Why Rack Affinity &amp; Rail-Optimized IB Alignment Matter</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    In a 3-tier Clos InfiniBand/RoCEv2 fabric (Rail switches → Leaf → Spine), placing a 64-GPU{' '}
                    <code>PP=4 × DP=16</code> job on 8 random fragmented nodes across 8 different racks forces{' '}
                    <em>every</em> collective across oversubscribed Spine links—colliding with unrelated jobs and spiking
                    AllReduce tail latency by <strong>2.5–4×</strong>. Pinning contiguous rack/leaf domains keeps traffic
                    on local rail switches!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="pitfall" title="NVL72 Clique Boundary Violation">
                  On GB200/GB300 NVL72 (18 nodes × 4 GPUs = 72 GPUs sharing 1,800 GB/s NVLink), if a scheduler spreads a
                  72-GPU job across <em>two</em> different NVLink cliques instead of one <code>gpu.clique</code> domain,
                  every intra-TP/EP collective drops from 1,800 GB/s NVLink to 100 GB/s InfiniBand—an instant{' '}
                  <strong>18× communication cliff</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Compare the two orchestration columns by workload mix. <strong>Slurm</strong> remains the gold standard on
              dedicated frontier pretraining clusters: its static <code>topology.conf</code> gives sub-second gang
              placement onto minimal InfiniBand leaf switches and runs <code>dcgmi</code> Prolog/Epilog checks right
              before jobs touch hardware. <strong>Kubernetes + Kueue/Volcano</strong> solves multi-tenant cloud fleets
              that share GPUs across pretraining, RL rollouts, and vLLM serving, using gang <code>PodGroup</code>s (so
              default single-pod scheduling never deadlocks) plus Topology-Aware Scheduling (TAS) and DRA. In either
              stack, respect both boundaries below: splitting a job across Clos spine switches spikes tail latency by
              2.5–4×, and splitting a 72-GPU job across two GB200 NVL72 cliques drops collective bandwidth 18×!
            </p>
          ),
          terms: ['Kueue / Volcano Topology-Aware Gang'],
        },
        {
          id: 'ml-08-io-goodput-lab-slide',
          title: 'Interactive Lab: Storage-to-HBM Roofline & Young–Daly Goodput',
          subtitle:
            'Experiment with metadata storms, fork() vs. spawn, and 16K-GPU sync vs. PyTorch DCP Goodput',
          tag: 'Interactive Lab',
          visual: (
            <ClusterIoProfilingMlperfLab
              allowedTabs={['io_roofline', 'goodput_dcp']}
              defaultTab="io_roofline"
            />
          ),
          notes: (
            <p>
              Use this lab to turn the formulas from Section 8.1.1 into intuition before jumping to Topic 8.2. On{' '}
              <strong>Tab 1 (I/O Roofline)</strong>, switch from <em>Raw 50 KiB JPEGs</em> to{' '}
              <em>WebDataset / MDS + DALI</em> and watch MDS metadata IOPS drop ~2,500× while GPU utilization climbs
              from starved to compute-bound; also toggle <code>fork()</code> vs. <code>spawn</code> to see why host
              worker safety matters. On <strong>Tab 2 (Young–Daly Goodput)</strong>, select <em>16,384 GPUs</em> and
              compare synchronous Lustre saves (<code>δ = 8 min</code>) against PyTorch DCP async snapshots (
              <code>δ = 2.5 s</code>): verify how shrinking <code>δ</code> lifts both Effective Goodput (η) and
              Effective MFU while capping practical storage flush bursts.
            </p>
          ),
        },
        {
          id: 'ml-08-orchestration-check',
          title: 'Retrieval Check: Diagnosing Data & Orchestration Failures',
          subtitle: 'Predict → Observe → Explain on a stalled 512-GPU Kubernetes training run',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 512-GPU (64-node) multimodal training job on Kubernetes hangs 20 seconds into startup on some runs, and when it does run, H100 SM utilization sits at 19% while Lustre MDS CPU hits 100%. Meanwhile, Job B (32 nodes) and Job C (32 nodes) sit in Pending/Running deadlocks because kube-scheduler placed 16 pods of each."
              prompt="Which minimal set of three fixes resolves ALL three symptoms?"
              options={[
                {
                  id: 'a',
                  label: 'Increase CUDA timeout to 2 hours, add 4× more CPU cores per node, and switch to torch.save() on Rank 0',
                  detail: 'Higher timeouts and extra cores absorb the metadata storm and let partial pods wait longer.',
                },
                {
                  id: 'b',
                  label: 'Disable DataLoader num_workers (set 0), enable PCIe ACS, and use pickle .pt weights for faster loads',
                  detail: 'Single-process loading avoids fork() and PCIe ACS isolates RDMA packets per pod.',
                },
                {
                  id: 'c',
                  label: 'Switch from InfiniBand to TCP sockets, increase checkpoint frequency to every 30 s, and disable gang queuing',
                  detail: 'TCP removes RDMA rendezvous constraints across fragmented racks.',
                },
                {
                  id: 'd',
                  label: '1) Switch DataLoader to spawn + pin_memory + WebDataset/MDS/DALI shards; 2) Enable Kueue/Volcano gang PodGroups + rack TopologyAwareScheduling; 3) Use DCP async sharded saves',
                  detail: 'spawn fixes fork()+CUDA hangs; 128 MB shards + DALI stop the Lustre MDS storm; Kueue/Volcano gang + TAS prevents partial deadlocks and spine splitting.',
                },
              ]}
              correctId="d"
              explanation="Every symptom maps cleanly: (1) Random startup hangs after CUDA init are the classic Linux fork()+CUDA mutex deadlock—fixed by multiprocessing_context='spawn'; (2) 19% SM utilization + 100% Lustre MDS CPU is a small-file metadata storm + CPU JPEG bottleneck—fixed by WebDataset/MDS/Lance 128 MB sequential shards + NVIDIA DALI; (3) Two 32-node jobs each holding 16 pods in deadlock is classic missing Gang Scheduling—fixed by Kueue/Volcano atomic PodGroups with rack TopologyAwareScheduling."
            />
          ),
          notes: (
            <p>
              Notice how production incident triage works backward from each symptom to its unique layer: a{' '}
              <strong>20-second nondeterministic startup hang</strong> points to <code>fork()</code> duplicating a
              locked CUDA driver mutex (not network bandwidth); <strong>19% GPU utilization paired with 100% MDS CPU</strong>{' '}
              fingerprints a small-file metadata RPC storm plus CPU decode starvation (fixed by 128 MB sequential shards
              and DALI); and <strong>two 32-node jobs each holding 16 idle pods</strong> is the signature of missing
              gang scheduling (fixed by Kueue/Volcano PodGroups plus rack TAS). Mastering those three invariants equips
              you for Topic 8.2: hardware stragglers, XID/ECC faults, kernel profiling (<code>Kineto</code>,{' '}
              <code>nsys</code>, <code>ncu</code>), and MLPerf benchmarking!
            </p>
          ),
        },
      ],
    },
  ],
};
