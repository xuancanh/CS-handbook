import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { ClusterIoProfilingMlperfLab } from './labs/ClusterIoProfilingMlperfLab';

function StragglerAmplificationSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Straggler rank amplification showing 1,023 healthy H100 GPUs idling at an AllReduce barrier while Rank 419 stalls due to thermal throttling or ECC row-remapping degradation"
    >
      <rect x="6" y="4" width="808" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="22" y="25" fontSize="10.2" fontWeight="750" fill="var(--text)">
        Straggler Rank Amplification: T_step = max(T₁, ..., T_N) Across 1,024 GPUs
      </text>
      <text x="796" y="25" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 bad GPU steals 28% of 1,023 peers!
      </text>

      {[
        { y: 42, rank: 'Rank 0..418', cw: 370, status: 'Compute 420 ms', waitW: 162, waitText: 'NCCL Barrier IDLE +162 ms', bad: false },
        { y: 80, rank: 'Rank 419 (Bad)', cw: 532, status: 'Thermal 1410 MHz / ECC Remap: 582 ms!', waitW: 0, waitText: '', bad: true },
        { y: 118, rank: 'Rank 420..1023', cw: 370, status: 'Compute 420 ms', waitW: 162, waitText: 'NCCL Barrier IDLE +162 ms', bad: false },
      ].map((r) => (
        <g key={r.rank}>
          <text x="22" y={r.y + 19} fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={r.bad ? 'var(--danger)' : 'var(--text)'}>
            {r.rank}
          </text>
          <rect
            x="148"
            y={r.y}
            width={r.cw}
            height="28"
            rx="5"
            fill={r.bad ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={r.bad ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="1.3"
          />
          <text
            x={148 + r.cw / 2}
            y={r.y + 18}
            textAnchor="middle"
            fontSize="7.7"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={r.bad ? 'var(--danger)' : 'var(--text)'}
          >
            {r.status}
          </text>
          {r.waitW > 0 && (
            <>
              <rect
                x={148 + r.cw + 4}
                y={r.y}
                width={r.waitW}
                height="28"
                rx="5"
                fill="var(--warn-soft)"
                stroke="var(--warn)"
                strokeDasharray="4 2"
              />
              <text
                x={148 + r.cw + 4 + r.waitW / 2}
                y={r.y + 18}
                textAnchor="middle"
                fontSize="7.4"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--warn)"
              >
                {r.waitText}
              </text>
            </>
          )}
          <rect x="694" y={r.y} width="106" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x="747" y={r.y + 18} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            AllReduce Sync
          </text>
        </g>
      ))}

      <line x1="686" y1="38" x2="686" y2="152" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="22" y="176" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        165.7 GPU-seconds wasted per step across healthy nodes → DCGM / XID quarantine drops 1 bad node &amp; restores 100% pace!
      </text>
    </svg>
  );
}

function KinetoNsysTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="PyTorch Kineto and NVIDIA Nsight Systems nsys timeline showing CPU Python dispatch gap, cudaStreamSynchronize bubble, exposed NCCL AllReduce stall, and H2D starvation"
    >
      <rect x="6" y="4" width="808" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="22" y="24" fontSize="10.2" fontWeight="750" fill="var(--text)">
        nsys / PyTorch Kineto Timeline Forensics: Finding the GPU Idle Bubbles
      </text>
      <text x="796" y="24" textAnchor="end" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CPU Host Thread vs. GPU Streams
      </text>

      {/* Row 1: CPU Thread */}
      <text x="22" y="56" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CPU Python/ATen
      </text>
      <rect x="134" y="38" width="110" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="189" y="55" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Launch Fwd Kernels
      </text>
      <rect x="252" y="38" width="114" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="309" y="55" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        .item() Sync Stall!
      </text>
      <rect x="374" y="38" width="126" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="437" y="55" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Python Dispatch Gap
      </text>
      <rect x="508" y="38" width="120" height="26" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="568" y="55" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Launch Bwd + Opt
      </text>

      {/* Row 2: GPU Compute Stream */}
      <text x="22" y="98" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        GPU Compute (S0)
      </text>
      <rect x="134" y="80" width="110" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="189" y="97" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        GEMM + FA-3
      </text>
      <rect x="252" y="80" width="114" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="309" y="97" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BUBBLE (Sync!)
      </text>
      <rect x="374" y="80" width="126" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--warn)" strokeDasharray="3 2" />
      <text x="437" y="97" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        BUBBLE (Host Bound)
      </text>
      <rect x="508" y="80" width="120" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="568" y="97" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bwd GEMM
      </text>
      <rect x="636" y="80" width="160" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--purple)" strokeDasharray="3 2" />
      <text x="716" y="97" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        IDLE (Exposed NCCL)
      </text>

      {/* Row 3: NCCL & Copy Streams */}
      <text x="22" y="140" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        NCCL / H2D Stream
      </text>
      <rect x="134" y="122" width="110" height="26" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="189" y="139" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--teal)">
        Async H2D Batch t+1
      </text>
      <rect x="636" y="122" width="160" height="26" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="716" y="139" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ncclAllReduce (Unoverlapped!)
      </text>

      {/* Diagnosis footer */}
      <text x="22" y="172" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fixes: (1) Remove .item()/.cpu() syncs; (2) Use CUDA Graphs / torch.compile to crush dispatch gaps; (3) Bucket AllReduce behind Bwd!
      </text>
      <text x="22" y="187" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        Rule: Always inspect nsys timeline FIRST (macro gaps &amp; overlap) before diving into ncu kernel stall counters!
      </text>
    </svg>
  );
}

const CLI_DIAGNOSTICS_CODE = `# 1. Live GPU / XID / ECC / Thermal Triage (All-Nodes)
dmesg -T | grep -E "NVRM: Xid|PCIe Bus Error"
nvidia-smi --query-gpu=index,pci.bus_id,clocks.sm,temperature.gpu,ecc.errors.uncorrected.volatile.total,remapped_rows.failure --format=csv
dcgmi diag -r 3   # Full hardware + PCIe/NVLink bandwidth + HBM stress test

# 2. Lustre / Storage I/O & Metadata Forensics
lfs check servers && lfs df -h
lfs getstripe /mnt/lustre/train_shards/shard_0001.mds  # Verify stripe count/size

# 3. Macro Timeline Profiling (nsys + PyTorch Kineto)
nsys profile -t cuda,nvtx,osrt --capture-range=cudaProfilerApi \\
  -o trace_rank0 python train.py --profile-steps 10..12

# 4. Micro Kernel Stall Counters (ncu — run on 1 isolated step, high overhead!)
ncu --metrics smsp__warps_issue_stalled_long_scoreboard_per_issue_active.pct,\\
smsp__warps_issue_stalled_barrier_per_issue_active.pct,\\
smsp__warps_issue_stalled_math_pipe_throttle_per_issue_active.pct,\\
sm__throughput.avg.pct_of_peak_sustained_elapsed \\
  -k regex:"flash_fwd|gemm" -c 5 python train.py`;

export const stragglersProfilingAndMlperfTopic: Topic = {
  id: 'stragglers-profiling-and-mlperf',
  number: '8.2',
  title: 'Stragglers, GPU Profiling (Kineto/nsys/ncu) & MLPerf',
  summary:
    'Straggler rank amplification, NVIDIA XID hardware faults, ECC row-remapping silent degradation, PCIe vs. NVLink thermal throttling, PyTorch Kineto / nsys timeline bubble forensics, ncu warp stall counters, MLPerf Training & Inference parity/gaming traps, automated DCGM/XID quarantine, and 1,000-GPU Lustre/NVMe sizing.',
  status: 'ready',
  sections: [
    {
      id: 'stragglers-xid-ecc-and-profiling',
      number: '8.2.1',
      title: 'Stragglers, XID/ECC Degradation & Kineto / nsys / ncu Profiling',
      depth: 'internals',
      summary:
        'Why one gray-failure GPU slows all 1,023 peers, NVIDIA XID & ECC row-remapping forensics, PCIe vs. NVLink thermal throttling, nsys/Kineto macro timeline bubbles, and ncu warp stall counters.',
      prerequisites: [
        'Section 8.1 (Storage-to-HBM Roofline, Young–Daly Goodput, Gang Scheduling)',
        'ML Ch 5 (HBM vs. SRAM hierarchy, Tensor Cores, CUDA Graphs)',
      ],
      terms: [
        'Straggler Rank Amplification',
        'NVIDIA XID Faults',
        'ECC Row-Remapping',
        'DCGM Quarantine',
        'nsys / PyTorch Kineto',
        'ncu Warp Stall Counters',
      ],
      slides: [
        {
          id: 'ml-08-straggler-amplification',
          title: 'Straggler Rank Amplification & Silent Hardware Degradation',
          subtitle:
            'Stage 4 — Order-statistics synchronization tax, thermal throttling, ECC row-remapping, and PCIe Gen5 link fallback',
          tag: 'Failure Modes',
          fragments: 2,
          takeaway:
            'In synchronous training, step time is governed by the slowest rank max_i T_i; a single thermally throttled GPU, PCIe Gen5->Gen3 link downgrade, or HBM3 ECC row-remapping hotspot silently taxes 100% of the cluster.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <StragglerAmplificationSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Worked Order-Statistics Math:</strong> If each GPU has just a{' '}
                <strong className="mono">0.1%</strong> chance of a jitter stall on a step, across{' '}
                <strong className="mono">1,024</strong> synchronous GPUs the probability that <em>at least one</em>{' '}
                rank stalls is{' '}
                <strong className="mono">1 − 0.999¹⁰²⁴ ≈ 64.1%</strong>!{' '}
                <strong style={{ color: 'var(--text)' }}>Terms:</strong> <strong>TIM</strong> (Thermal Interface Material
                paste between GPU die &amp; coldplate) · <strong>ECC scrub cycle</strong> (background HBM3 scan that
                detects/corrects bit flips, briefly pausing memory banks).
              </div>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Thermal Throttling: PCIe vs. NVLink vs. Core</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A blocked liquid-cooling manifold or dried TIM forces GPU SM clocks from{' '}
                      <strong className="mono">1980 MHz → 1410 MHz</strong> (-29% FLOPs). Separately, noisy{' '}
                      <strong>PCIe Gen5</strong> lanes retrain down to Gen3 (64 → 16 GB/s H2D/RDMA) without crashing the
                      job, while <strong>NVLink lane degradation</strong> silently cuts intra-node AllReduce bandwidth
                      from 900 → 600 GB/s!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">ECC Row-Remapping &amp; Gray Stragglers</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Modern HBM3 GPUs replace defective memory rows dynamically via <strong>Row-Remapping</strong>{' '}
                      (replacing legacy page retirement). Excessive remapped rows or repeated{' '}
                      <strong>corrected ECC</strong> scrub cycles stall memory banks—making one GPU fail-slow (&ldquo;gray
                      failure&rdquo;) rather than fail-stop, which is far deadlier to fleet Goodput!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Walk the diagram top to bottom: Rank 0..418 and Rank 420..1023 finish compute in <strong>420 ms</strong>,
              then burn <strong>162 ms</strong> sitting idle at the dashed <code>AllReduce Sync</code> barrier waiting on
              one throttled GPU (Rank 419, <strong>582 ms</strong>). Multiplying 1,023 waiting GPUs by 0.162 s wastes{' '}
              <strong>165.7 GPU-seconds on every single step</strong>—nearly 28% of fleet capacity destroyed by 0.1% of
              the hardware! That extreme-value tax is why <MathFormula tex="1 - 0.999^{1024} \approx 64.1\%" /> of
              steps suffer at least one stall when per-GPU jitter goes unchecked. Pinning CPU threads, disabling
              transparent hugepage compaction stalls, and auto-quarantining degraded GPUs are mandatory at scale.
            </p>
          ),
          terms: ['Straggler Rank Amplification', 'ECC Row-Remapping'],
        },
        {
          id: 'ml-08-xid-faults-and-dcgm-quarantine',
          title: 'NVIDIA XID Fault Taxonomy & Automated DCGM Quarantine',
          subtitle:
            'Stage 4/5 — Mapping kernel NVRM XID codes to deterministic cordon, drain, and hot-spare replacement',
          tag: 'Fleet Reliability',
          fragments: 1,
          takeaway:
            'Automated DCGM + kernel XID watchers eliminate manual on-call triage by distinguishing transient app bugs (XID 31) from fatal hardware faults (XID 48, 64, 79, 95) and auto-cordoning bad nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Production NVIDIA XID Fault Reference &amp; Action Matrix</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>XID Code</th>
                      <th>Hardware / Driver Meaning</th>
                      <th>Automated Fleet Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">XID 31</td>
                      <td>GPU Memory Page Fault (illegal address / out-of-bounds kernel)</td>
                      <td>Usually user code/Triton bug — fail job, keep node healthy</td>
                    </tr>
                    <tr>
                      <td className="mono">XID 48</td>
                      <td>Double-Bit ECC Error (DBE, uncorrectable HBM3 corruption)</td>
                      <td>Immediate cordon + drain + reset/RMA if persistent</td>
                    </tr>
                    <tr>
                      <td className="mono">XID 63 / 64</td>
                      <td>ECC Row-Remapping Pending (63) / Remap Table Full Failure (64)</td>
                      <td>63: schedule GPU reset between jobs; 64: immediate RMA</td>
                    </tr>
                    <tr>
                      <td className="mono">XID 79</td>
                      <td>GPU Has Fallen Off the Bus (PCIe link lost / power rail fault)</td>
                      <td>Hard fence node immediately; cold-reboot / BMC RMA</td>
                    </tr>
                    <tr>
                      <td className="mono">XID 95</td>
                      <td>Uncontained ECC Error (corrupted data may have propagated)</td>
                      <td>Quarantine node + discard training step since last clean ckpt</td>
                    </tr>
                    <tr>
                      <td className="mono">XID 119 / 120</td>
                      <td>GSP (GPU System Processor) RPC Timeout / Firmware Hang</td>
                      <td>Cordon node, capture bug-report, reboot / driver check</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Glossary:</strong>{' '}
                <strong>RMA</strong> (Return Merchandise Authorization—vendor hardware replacement) ·{' '}
                <strong>BMC</strong> (Baseboard Management Controller—out-of-band power/reset chip like iDRAC/iLO) ·{' '}
                <strong>GSP</strong> (GPU System Processor—dedicated onboard firmware microcontroller) ·{' '}
                <strong>Flight Recorder</strong> (PyTorch ring buffer dumping last NCCL collectives before crash/hang) ·{' '}
                <strong>dcgmi</strong> (NVIDIA Data Center GPU Manager CLI for health diagnostics).
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Automated DCGM + Node Problem Detector Loop">
                  In Kubernetes (<code>dcgm-exporter</code> + <code>node-problem-detector</code> + Slurm{' '}
                  <code>Prolog/Epilog</code>), every node runs continuous telemetry for <code>DCGM_FI_DEV_XID_ERRORS</code>,{' '}
                  <code>REMAP_FAILURE</code>, NVLink CRC errors, and thermal clock throttling. Fatal codes automatically
                  taint the node (<code>NoSchedule</code>), trigger PyTorch Flight Recorder dump + elastic hot-spare
                  replacement, and run <code>dcgmi diag -r 3</code> before returning the node to the pool.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Read the XID matrix by <strong>blast radius</strong>, from benign user bugs to uncontained corruption.{' '}
              <strong>XID 31</strong> (memory page fault) almost always reflects an out-of-bounds Triton/CUDA kernel
              written by a user—auto-RMAing nodes on XID 31 would wipe out healthy GPUs! By contrast,{' '}
              <strong>XID 48</strong> (uncorrectable double-bit ECC) and <strong>XID 64</strong> (HBM3 row-remapping
              table full) mean physical memory degradation; <strong>XID 79</strong> means the GPU vanished off PCIe
              requiring a BMC hard power-cycle; <strong>XID 95</strong> is the most dangerous for correctness because
              corrupted tensors may already have crossed into gradients—so you must roll back to the last clean
              checkpoint. <strong>XID 119/120</strong> flag onboard GSP firmware hangs, typically resolved by a node
              reboot after dumping driver bug reports.
            </p>
          ),
          terms: ['NVIDIA XID Faults', 'DCGM Quarantine'],
        },
        {
          id: 'ml-08-kineto-nsys-bubble-forensics',
          title: 'PyTorch Kineto & nsys Timeline Bubble Forensics',
          subtitle:
            'Stage 5 — Always inspect macro CPU/GPU/NCCL stream timelines BEFORE optimizing individual kernels',
          tag: '2024–2026 SOTA Profiling',
          fragments: 2,
          takeaway:
            'NVIDIA Nsight Systems (nsys) and PyTorch Kineto reveal cross-stream macro bottlenecks—Python dispatch overhead, accidental .item() CPU-GPU sync barriers, H2D starvation, and unoverlapped NCCL collectives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <KinetoNsysTimelineSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Worked Bubble Read &amp; Terms:</strong> At{' '}
                <strong className="mono">t=10.0 ms</strong> CPU calls <code>aten::item</code> → GPU finishes prior
                kernel &amp; sits in a <strong className="mono">2.4 ms white gap</strong> waiting on host D2H sync →
                next kernel finally launches at <strong className="mono">t=12.4 ms</strong>.{' '}
                <strong style={{ color: 'var(--text)' }}>Terms:</strong> <strong>NVTX</strong> (NVIDIA Tools Extension
                custom code-range markers) · <strong>osrt</strong> (OS runtime trace: mutexes, sleeps, syscalls) ·{' '}
                <strong>Perfetto</strong> (browser trace viewer opened at <code>ui.perfetto.dev</code>).
              </div>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">
                      PyTorch Kineto (<code>torch.profiler</code>)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Kineto is PyTorch&apos;s built-in low-overhead profiler exporting Perfetto/Chrome traces. It correlates
                      Python stack frames (<code>nn.Linear</code>, <code>DataLoader.__next__</code>) directly to CUDA
                      kernels and <strong>CUDA HBM allocation timelines</strong> (catching memory fragmentation spikes!).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">
                      NVIDIA Nsight Systems (<code>nsys</code>)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <code>nsys</code> captures OS thread scheduling (<code>osrt</code>), <code>cudaStreamSynchronize</code>{' '}
                      locks, NVTX ranges, PCIe/NVLink DMA, and NCCL ring waits across ranks. If the GPU stream shows white
                      gaps <em>between</em> kernels, optimizing kernel FLOPs is useless—fix CPU dispatch or syncs first!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Walk the three horizontal swimlanes of the timeline from left to right. The top lane (CPU Python/ATen)
              shows kernel launch calls; the middle lane (GPU Compute S0) shows Tensor Core execution; the bottom lane
              shows overlapped H2D copies and NCCL collectives. Whenever a dashed <strong>BUBBLE</strong> appears on S0,
              look directly <em>up</em> or <em>down</em>: directly above bubble 1 sits <code>.item()</code> (an implicit{' '}
              <code>cudaStreamSynchronize</code> forcing CPU to wait on GPU); above bubble 2 sits a slow Python dispatch
              gap (fixed by CUDA Graphs / <code>torch.compile</code>); directly below bubble 3 sits an unoverlapped{' '}
              <code>ncclAllReduce</code> (fixed by bucketing gradient comms behind backward compute). Always restrict
              capture to 2–3 steady-state steps via <code>cudaProfilerStart()</code> so traces stay tens of MB!
            </p>
          ),
          terms: ['nsys / PyTorch Kineto'],
        },
        {
          id: 'ml-08-ncu-warp-stall-counters',
          title: 'Kernel-Level Roofline: Nsight Compute (ncu) Warp Stall Counters',
          subtitle:
            'Stage 5 — Diagnosing why a specific CUDA/Triton kernel misses Tensor Core peak via hardware warp stall attribution',
          tag: '2024–2026 SOTA Profiling',
          fragments: 1,
          takeaway:
            'When nsys shows packed GPU kernels with no gaps, Nsight Compute (ncu) warp stall counters tell you exactly what stops warps from issuing instructions: Long Scoreboard (HBM latency), Barrier (__syncthreads skew), or Pipe Throttle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <MetricChart
                title="Typical ncu Warp Issue Stall Breakdown Across 3 Slow Kernel Antipatterns"
                defaultScale="linear"
                items={[
                  {
                    label: 'Long Scoreboard (HBM/L2 Wait)',
                    sublabel: 'smsp__warps_issue_stalled_long_scoreboard — Naive softmax/unfused norm',
                    value: 64,
                    displayValue: '64% cycles stalled',
                    tone: 'danger',
                  },
                  {
                    label: 'Barrier (__syncthreads CTA Skew)',
                    sublabel: 'smsp__warps_issue_stalled_barrier — Imbalanced MoE/sparse warp work',
                    value: 41,
                    displayValue: '41% cycles stalled',
                    tone: 'warn',
                  },
                  {
                    label: 'Math Pipe Throttle (Tensor Core Busy)',
                    sublabel: 'smsp__warps_issue_stalled_math_pipe_throttle — Well-tuned FA-3 GEMM!',
                    value: 52,
                    displayValue: '52% (Healthy bound!)',
                    tone: 'ok',
                  },
                  {
                    label: 'Short Scoreboard (SMEM / Bank Conflict)',
                    sublabel: 'smsp__warps_issue_stalled_short_scoreboard — Unswizzled shared mem',
                    value: 28,
                    displayValue: '28% cycles stalled',
                    tone: 'purple',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Glossary:</strong>{' '}
                <strong>Warp</strong> (GPU lockstep unit of 32 threads issuing instructions together) ·{' '}
                <strong>CTA</strong> (Cooperative Thread Array—a CUDA thread block sharing SMEM) ·{' '}
                <strong>Scoreboard</strong> (hardware dependency tracker holding warps waiting on pending memory loads) ·{' '}
                <strong>SMEM bank conflict</strong> (multiple threads hitting same shared-memory bank, serializing
                reads) · <strong>Unswizzled</strong> (unscrambled SMEM layout causing bank conflicts) ·{' '}
                <strong>TMA / cp.async</strong> (async hardware copy from HBM straight into shared memory).
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Reading ncu Counters Correctly: Not All Stalls Are Bad!">
                  <strong>Pipe Throttle</strong> means warps are waiting because Tensor Core / FP32 pipelines are
                  100% busy executing math—that is the <em>desired</em> compute-bound ceiling! By contrast, high{' '}
                  <strong>Long Scoreboard</strong> means warps are starved waiting hundreds of cycles for global HBM
                  loads (fix: fuse ops, tile into SRAM, use Hopper TMA / <code>cp.async</code>), and high{' '}
                  <strong>Barrier</strong> means fast warps sit idle at <code>__syncthreads()</code> waiting on a
                  straggler warp in the same thread block.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Follow the two-stage profiling workflow strictly: <strong>nsys/Kineto</strong> inspects multi-second
              timelines across CPU, DataLoader, NCCL, and GPU streams at ~2% overhead, while <strong>ncu (Nsight
              Compute)</strong> replays a single isolated kernel dozens of times to gather SM hardware counters at
              20–100× overhead—never run <code>ncu</code> across a full epoch or multi-node job! Read the four bars in
              the chart as distinct prescriptions: red <strong>Long Scoreboard (64%)</strong> means warps wait on HBM/L2
              returns (fuse ops, tile into SRAM, add TMA/<code>cp.async</code>); amber <strong>Barrier (41%)</strong>{' '}
              means imbalanced work inside a CTA stalls fast warps at <code>__syncthreads()</code>; purple{' '}
              <strong>Short Scoreboard (28%)</strong> points to SMEM latency or bank conflicts (swizzle shared-memory
              tiles); and green <strong>Math Pipe Throttle (52%)</strong> is actually <em>good news</em>—warps are
              queued behind saturated Tensor Cores!
            </p>
          ),
          terms: ['ncu Warp Stall Counters'],
        },
        {
          id: 'ml-08-profiling-check',
          title: 'Retrieval Check: Mapping nsys, ncu & XID Symptoms to Root Causes',
          subtitle: 'Choose the right profiler and interpretation for a production slow-down',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An engineer profiles a slow training step on an 8× H100 node. Case 1: nsys shows 35% blank white gaps on the GPU compute stream immediately following aten::item calls on the CPU thread. Case 2: On a custom Triton kernel with zero nsys gaps, ncu reports smsp__warps_issue_stalled_long_scoreboard at 68% and Tensor Core pipe utilization at 14%."
              prompt="What is the exact diagnosis and fix for Case 1 and Case 2?"
              options={[
                {
                  id: 'a',
                  label: 'Case 1: Synchronous .item() D2H host sync stalls kernel launch (remove sync / use CUDA Graphs). Case 2: Kernel is HBM latency/bandwidth-bound (fuse loads into SRAM / vectorize / use async TMA)',
                  detail: 'nsys blank gaps + aten::item point to host sync bubbles; Long Scoreboard in ncu specifically measures warps stalled waiting on global HBM/L2 memory returns.',
                },
                {
                  id: 'b',
                  label: 'Case 1: Replace nsys with ncu to measure PCIe bandwidth. Case 2: Pipe Throttle is saturating Tensor Cores so reduce matrix tile size',
                  detail: 'Long Scoreboard indicates Tensor Core ALU saturation rather than memory latency.',
                },
                {
                  id: 'c',
                  label: 'Case 1: Increase __syncthreads() barriers inside the kernel. Case 2: Trigger an XID 64 GPU reset to clear Long Scoreboard counters',
                  detail: 'Hardware ECC row-remapping is the sole cause of Long Scoreboard stalls.',
                },
                {
                  id: 'd',
                  label: 'Both cases are caused by Linux fork() inside DataLoader and require switching to WebDataset',
                  detail: 'DataLoader fork() creates Long Scoreboard stalls inside Triton kernels.',
                },
              ]}
              correctId="a"
              explanation="Case 1 is a classic macro timeline bottleneck visible in nsys/Kineto: calling .item() forces CPU-GPU synchronization, draining the CUDA launch queue and leaving the GPU idle. Case 2 is a micro kernel bottleneck visible in ncu: Long Scoreboard (68%) means warps stalled waiting on global HBM/L2 reads rather than math—solved by kernel fusion, SRAM tiling, vectorized 128-bit loads, and Hopper async TMA!"
            />
          ),
          notes: (
            <p>
              Treat Case 1 and Case 2 as a two-question decision tree during performance reviews. First ask:{' '}
              <em>&ldquo;Are there white gaps between kernels on the GPU stream in <code>nsys</code>?&rdquo;</em> If
              yes (Case 1, triggered by <code>aten::item</code>), the GPU is starved by host CPU synchronization or
              dispatch overhead—do not touch kernel math yet! Only when kernels pack tightly back-to-back do you open{' '}
              <code>ncu</code> (Case 2): seeing <strong>68% Long Scoreboard</strong> alongside just{' '}
              <strong>14% Tensor Core utilization</strong> proves the kernel is memory-latency bound, not compute
              bound—so fusion, SRAM tiling, vectorized 128-bit loads, and Hopper TMA unlock speedups.
            </p>
          ),
        },
      ],
    },
    {
      id: 'mlperf-benchmarking-and-staff-sizing',
      number: '8.2.2',
      title: 'MLPerf Benchmarking, Gaming Traps & 1,000-GPU Storage/Recovery Sizing',
      depth: 'sota',
      summary:
        'MLPerf Training & Inference (Offline vs. Server TTFT/TPOT SLOs, 99%/99.9% accuracy parity, benchmark gaming traps), sizing Lustre/NVMe bandwidth vs. 1,000-GPU training + checkpoint recovery budgets, and full Staff CLI forensics.',
      prerequisites: [
        'Sections 8.1.1–8.2.1 (I/O Roofline, Young–Daly Goodput, DCP, Stragglers, Kineto/nsys/ncu)',
        'ML Ch 4 (Prefill/Decode), Ch 6 (Quantization), Ch 7 (Parallelism); previews Ch 10–11 (Serving & Batching)',
      ],
      terms: [
        'MLPerf Training & Inference',
        'Offline vs. Server Scenario',
        '99% vs. 99.9% Accuracy Parity',
        'Benchmark Gaming Traps',
        'Lustre / NVMe Recovery Sizing',
      ],
      slides: [
        {
          id: 'ml-08-mlperf-training-and-inference',
          title: 'MLPerf Training & Inference: Scenarios, Parity & Gaming Traps',
          subtitle:
            'Stage 5 — Standardized industry measurement rules vs. marketing benchmark distortions',
          tag: '2024–2026 Benchmarking',
          fragments: 2,
          takeaway:
            'MLPerf separates throughput-only Offline from latency-constrained Poisson Server (TTFT/TPOT SLOs) and enforces strict 99% vs. 99.9% FP32 accuracy parity—exposing common gaming traps like synthetic prompt lengths or hidden quantization drift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    MLPerf Training &amp; Inference Scenarios
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Training (Time-to-Train):</strong> Measures wall-clock time from checkpoint init to an
                      exact <strong>target validation metric</strong> (Closed Division forbids model/hyperparameter
                      tricks outside allowed bounds; Open allows algorithmic changes).
                    </li>
                    <li>
                      <strong>Inference Offline:</strong> Entire dataset queued upfront; optimizes pure{' '}
                      <strong>tokens/sec</strong> with zero latency constraint (large batch, huge Chunked Prefill).
                    </li>
                    <li>
                      <strong>Inference Server:</strong> Poisson arrival stream enforcing strict <strong>p99 TTFT</strong>{' '}
                      (e.g., ≤ 450 ms / 2 s) and <strong>p99 TPOT</strong> (e.g., ≤ 25–40 ms) SLOs simultaneously!
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    99% vs. 99.9% Accuracy Parity Gates
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>99% Parity:</strong> Model quality must stay within 1% relative of the FP32/BF16 reference
                      (e.g., ROUGE / F1 / exact-match)—often attainable with aggressive W4A8 or KV INT4.
                    </li>
                    <li>
                      <strong>99.9% High-Accuracy Parity:</strong> Within 0.1% of reference—crucial for reasoning, code,
                      and medical/enterprise models where aggressive INT4 quietly drops accuracy, favoring{' '}
                      <strong>FP8 (E4M3)</strong> or mixed-precision <strong>NVFP4</strong> with BF16 sensitive layers!
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
              >
                <strong style={{ color: 'var(--text)' }}>1-Request Latency Timeline:</strong>{' '}
                <strong className="mono">t=0 arrive → t=180 ms first token [TTFT] → +25 ms/token [TPOT]</strong>.{' '}
                <strong style={{ color: 'var(--text)' }}>Inline Primers:</strong>{' '}
                <strong>TTFT</strong> (Time To First Token—prefill wait) ·{' '}
                <strong>TPOT</strong> (Time Per Output Token—inter-token decode gap) ·{' '}
                <strong>Poisson arrival</strong> (random, bursty real-user traffic) ·{' '}
                <strong>Chunked Prefill</strong> (splits long prompts so decode isn&apos;t blocked) ·{' '}
                <strong>Radix prefix cache</strong> (reuses KV blocks for shared system prompts) ·{' '}
                <strong>Disaggregated P/D</strong> (separate GPU pools for prefill vs. decode) ·{' '}
                <strong>ROUGE/F1</strong> (summary/QA overlap metrics) ·{' '}
                <strong>Speculative decoding</strong> (small draft model proposes tokens verified in parallel).
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    5 Common AI Benchmark Gaming Traps to Audit
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong>1. Prefix/Warmup Leakage:</strong> Pre-populating Radix prefix caches before timing starts.{' '}
                    <strong>2. Offline Masquerading as Server:</strong> Quoting batch=512 tok/s while breaking interactive
                    TTFT/TPOT SLOs. <strong>3. Accuracy-Free Quantization:</strong> Reporting FP4 speed without proving
                    99.9% eval parity. <strong>4. Uncounted Pre/Post-Processing:</strong> Omitting CPU tokenization,
                    JPEG decode, or guardrail latency. <strong>5. Cherry-Picked Fixed Lengths:</strong> Benchmarking
                    uniform 512-token prompts instead of realistic heavy-tailed prompt mixtures.
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="research" title="MLPerf Inference v4.1 / v5.0 Interactive & Reasoning Shifts">
                  Recent MLPerf rounds added strict <strong>Interactive</strong> latency tiers (tighter TTFT/TPOT for
                  real-time chat/agents) and reasoning workloads (long output chains + MoE like Mixtral / DeepSeek-class
                  and Llama 3.1 405B), making disaggregated P/D serving, FP8, and speculative decoding decisive!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Compare the three MLPerf modes like a skeptical buyer reviewing vendor slides. <strong>Training</strong>{' '}
              reports <em>Time-to-Train</em> to a fixed target validation metric—never raw FLOPs—and its{' '}
              <strong>Closed Division</strong> locks model architecture and optimizer rules so nobody wins by dropping
              quality. <strong>Inference Offline</strong> pours the entire prompt set into the engine at once to chase
              peak tokens/sec with huge batches, whereas <strong>Inference Server</strong> fires a bursty Poisson stream
              requiring p99 TTFT and p99 TPOT SLOs on every interactive query simultaneously. Finally, check both the{' '}
              <strong>99% vs. 99.9% accuracy gate</strong> (INT4 often fails 99.9% on reasoning/code, pushing teams to
              FP8 or mixed-precision NVFP4) and the <strong>5 gaming traps</strong>—especially uncounted tokenization,
              pre-warmed Radix caches, and cherry-picked fixed 512-token prompts. Also inspect{' '}
              <strong>MLPerf Power</strong> (tokens/sec/Watt) when comparing datacenter TCO.
            </p>
          ),
          terms: ['MLPerf Training & Inference', 'Offline vs. Server Scenario', '99% vs. 99.9% Accuracy Parity', 'Benchmark Gaming Traps'],
        },
        {
          id: 'ml-08-staff-lustre-nvme-sizing',
          title: 'Staff Production Sizing: Lustre & NVMe for 1,000 GPUs + Recovery',
          subtitle:
            'Stage 6 — Worked bandwidth and capacity budget combining ingest, async DCP flushes, and 5-minute cold recovery',
          tag: 'Capacity Engineering',
          fragments: 1,
          takeaway:
            'Sizing shared Lustre solely for training data ingest severely undersizes checkpoint flush and cold-restart read bursts—size shared storage from the MAX of ingest, async checkpoint drain, and cluster recovery SLA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Derivation
                title="Worked Sizing: 1,000× H100 Cluster (70B Training, 15 min DCP Cadence, 5-min Recovery SLA)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Sustained Training Data Ingest (Pre-tokenized + Multimodal Mix)',
                    tex: String.raw`\text{BW}_{\text{ingest}} = 1{,}000\text{ GPUs} \times 40\text{ MB/s/GPU} = \mathbf{40\text{ GB/s}} \;\text{(read, cached on local NVMe)}`,
                    note: 'Sharded in 128 MB Lance/MDS blobs -> <1,500 MDS metadata IOPS/s total.',
                  },
                  {
                    label: '2. Checkpoint State & Local NVMe Burst Tier (70B AdamW + RNG)',
                    tex: String.raw`S_{\text{ckpt}} = 70\text{B}\times 16\text{ B} = 1{,}120\text{ GB (1.12 TB unique)} \xrightarrow{\times 2.5\text{ envelope}} 2{,}800\text{ GB (2.80 TB)}`,
                    note: 'Exact arithmetic: 16 B/param (BF16 weights + BF16 grads + FP32 master/m/v) = 1,120 GB unique. Applying a 2.5× planning factor (2 retained checkpoint generations + RNG/optimizer metadata/staging) gives 1,120 × 2.5 = 2,800 GB = 2.80 TB, or 22.4 GB/node across 125 nodes (8.96 GB/node unique). Local 30 TB NVMe absorbs Stage-2 snapshots in <2 s!',
                  },
                  {
                    label: '3. Async Background Flush to Shared Lustre (15-min Cadence, 50% Duty)',
                    tex: String.raw`\text{BW}_{\text{flush}} = \frac{2{,}800\text{ GB}}{450\text{ s}} \approx \mathbf{6.2\text{ GB/s}} \;\text{(jittered across nodes)}`,
                    note: '15-min cadence = 900 s; draining 2,800 GB over 50% duty (450 s = 7.5 min) requires 6.22 GB/s sustained—rate-limited to prevent write storms on Lustre OSTs.',
                  },
                  {
                    label: '4. Cold Cluster Recovery Read SLA (1,000 GPUs Reload in ≤ 180 s)',
                    tex: String.raw`\text{BW}_{\text{recovery}} = \frac{2{,}800\text{ GB}}{180\text{ s}} = 15.6\text{ GB/s} \quad\text{(or }\mathbf{120+\text{ GB/s}}\text{ for 405B 6.48 TB + container pulls in 60 s!)}`,
                    note: 'For 405B: 405B × 16 B = 6,480 GB ÷ 60 s = 108 GB/s (120+ GB/s incl. startup reads). Design Target: 150–250 GB/s parallel Lustre/WEKA + 25 GB/s local NVMe/node covers ingest, async flush, and sub-minute recovery simultaneously with ~2× headroom!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Hidden Recovery Spike: Container Images & PyTorch .so Imports">
                  When 1,000 nodes cold-boot simultaneously after a scheduler upgrade, 8,000 Python processes importing{' '}
                  <code>torch</code> + <code>flash_attn</code> from a shared NFS/Lustre <code>/venv</code> triggers a{' '}
                  <strong>5M+ <code>stat()</code> storm</strong>! Always bake Python environments into node-local NVMe
                  squashfs/container images—never run shared-FS virtualenvs on 1,000 GPUs!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Walk the 4-step sizing budget as a <strong>max-over-modes</strong> problem rather than adding average
              loads blindly. Step 1 gives steady-state training data ingest (<strong>40 GB/s</strong> across 1,000 GPUs),
              which looks modest because shard reads hit local NVMe cache. Step 2 derives exact checkpoint size (
              <code>70B × 16 B = 1,120 GB</code> unique, scaled <code>×2.5 = 2,800 GB</code> for two retained
              generations plus metadata/staging). Step 3 spreads that async flush over 450 s (half of a 15-min window)
              for just <strong>6.2 GB/s</strong> background write pressure. Step 4 reveals the real bottleneck:{' '}
              <strong>cold recovery bursts</strong>—reloading 2.8 TB in 180 s takes 15.6 GB/s, while a 405B model (
              <code>6,480 GB</code>) in 60 s demands <strong>108 GB/s</strong> (120+ GB/s with startup overhead). Pairing
              node-local NVMe burst tiers and baked container images cuts shared-Lustre spike pressure by 5–10×!
            </p>
          ),
          terms: ['Lustre / NVMe Recovery Sizing'],
        },
        {
          id: 'ml-08-staff-triage-cli-playbook',
          title: 'Staff Incident Playbook: DCGM/XID, Lustre, nsys & ncu Commands',
          subtitle:
            'Stage 6 — Exact production diagnostics from hardware health gates to SM warp stall counters',
          tag: 'SRE Forensics',
          takeaway:
            'Diagnose bottom-up: verify hardware health (dmesg XID, nvidia-smi ECC/clocks, dcgmi) and storage (lfs), isolate timeline bubbles (nsys), and only then inspect individual kernel stalls (ncu).',
          visual: (
            <CodeWalkthrough
              title="Staff AI Infrastructure Diagnostic Playbook"
              filename="cluster_triage.sh"
              language="bash"
              code={CLI_DIAGNOSTICS_CODE}
              steps={[
                {
                  title: '1. Hardware, XID, ECC Row-Remapping & Thermal Gate',
                  lines: [1, 2, 3, 4],
                  tag: 'Hardware Gate',
                  explanation:
                    'Check dmesg for NVRM XID codes and PCIe Bus Errors first. Query SM clock speed (spots thermal throttling), temperature, volatile uncorrectable ECC, and remapped_rows.failure. Run dcgmi diag -r 3 before returning any repaired node to Slurm/Kueue.',
                },
                {
                  title: '2. Lustre Metadata & OST Striping Check',
                  lines: [6, 7, 8],
                  tag: 'Storage I/O',
                  explanation:
                    'Verify Lustre MDT/OST health (lfs check servers) and ensure multi-GB checkpoint/dataset files use wide striping (lfs getstripe / setstripe -c -1) across multiple Object Storage Targets instead of pinning one OST.',
                },
                {
                  title: '3. Macro Timeline Capture (nsys + NVTX)',
                  lines: [10, 11, 12],
                  tag: 'nsys Timeline',
                  explanation:
                    'Use --capture-range=cudaProfilerApi so nsys records only steady-state steps 10..12, avoiding multi-GB traces. Inspect osrt + cuda + nvtx to catch CPU dispatch gaps, .item() sync stalls, and unoverlapped NCCL collectives.',
                },
                {
                  title: '4. Micro Kernel Stall Attribution (ncu)',
                  lines: [14, 15, 16, 17, 18, 19],
                  tag: 'ncu Counters',
                  explanation:
                    'Run ncu on 1 filtered kernel (-k regex -c 5) to read exact warp stall percentages: long_scoreboard (HBM wait), barrier (__syncthreads skew), and math_pipe_throttle (compute saturation).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Bookmark this 4-step CLI sequence as your bottom-up incident runbook—never jump to step 4 before ruling
              out steps 1–3. First run <code>dmesg</code>, <code>nvidia-smi</code>, and <code>dcgmi diag -r 3</code> to
              verify you are not chasing a thermal cap, PCIe link downgrade, or uncorrectable XID fault. Second verify
              Lustre server health and stripe width: if <code>lfs getstripe</code> reveals <code>stripe_count = 1</code>{' '}
              on a 50 GB checkpoint or shard, every node funnels through a single OST (Object Storage Target) NIC instead
              of striping across the parallel filesystem! Third run <code>nsys</code> over 2–3 steady-state steps to
              expose host sync bubbles or unoverlapped NCCL waits. Only when hardware, storage, and macro timelines are
              clean do you invoke high-overhead <code>ncu</code> on one filtered kernel (<code>-c 5</code>).
            </p>
          ),
        },
        {
          id: 'ml-08-full-lab-slide',
          title: 'Interactive Lab: Full Cluster I/O, Goodput, Stragglers & MLPerf',
          subtitle:
            'Test all three failure domains end-to-end: I/O Roofline, Young–Daly DCP, and Straggler/MLPerf parity',
          tag: 'Interactive Lab',
          visual: <ClusterIoProfilingMlperfLab />,
          notes: (
            <p>
              Use all three tabs together to connect Chapters 7 and 8 end-to-end. On <strong>Tab 1 (I/O Roofline)</strong>{' '}
              compare raw small-file JPEGs against compacted shards + DALI. On <strong>Tab 2 (Young–Daly)</strong>{' '}
              verify how cutting save stall <code>δ</code> lifts Effective Goodput (η) and Effective MFU. Finally, focus
              on <strong>Tab 3 (Stragglers &amp; MLPerf)</strong>: inject a <em>Thermal Clock Cap</em> or{' '}
              <em>XID 64 ECC Row-Remap</em> on just 1 rank out of 1,024 GPUs, watch fleet efficiency plunge, then toggle{' '}
              <strong>Automated DCGM/XID Quarantine</strong> ON to see hot-spare swapping restore ~99% pace! Also
              toggle <em>INT4 AWQ</em> under <em>Server</em> mode to observe how aggressive quantization misses the
              MLPerf 99.9% high-accuracy parity gate even when raw tok/s looks tempting.
            </p>
          ),
        },
        {
          id: 'ml-08-staff-check',
          title: 'Retrieval Check: Full-Stack Cluster & MLPerf Design Review',
          subtitle: 'Synthesize I/O, Young–Daly, profiling, straggler quarantine, and MLPerf parity',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`You are reviewing two production reports on a 1,000-GPU H100 fleet:
1) Training Report: Step MFU is 54%, but weekly MFU_effective is only 34%. Logs show synchronous 2.8 TB Lustre checkpoints every 45 min (δ = 7 min), plus Rank 211 logged XID 64 (remapped_rows.failure = 1) and sits 26% slower than peers without crashing.
2) Inference Report: A vendor claims 8,200 tok/s on 70B using INT4 in MLPerf Offline mode and markets it as "matching FP32 accuracy for interactive chat at 99.9% parity."`}
              prompt="Which diagnosis accurately captures ALL flaws across both reports?"
              options={[
                {
                  id: 'a',
                  label: 'Training only needs a higher Young–Daly interval (180 min) and XID 64 can be ignored; the INT4 Offline claim is valid for interactive Server chat',
                  detail: 'Longer intervals remove checkpoint stalls and Offline throughput guarantees Server TPOT SLOs.',
                },
                {
                  id: 'b',
                  label: 'Switch Training to fork() DataLoader workers to fix MFU_effective, and switch Inference to ncu profiling to fix INT4 accuracy',
                  detail: 'fork() speeds up worker spawning and ncu increases quantization precision.',
                },
                {
                  id: 'c',
                  label: 'Training loses Goodput to BOTH sync checkpoints (fix: PyTorch DCP async + Young–Daly T*) AND a fail-slow XID 64 straggler on Rank 211 (fix: DCGM auto-quarantine + hot-spare swap); Vendor commits 2 MLPerf traps (quoting Offline batch throughput for interactive Server SLOs, and INT4 typically misses the 99.9% parity tier)',
                  detail: 'Async DCP + automated XID 64 quarantine lifts MFU_effective back toward ~50%; MLPerf Server SLOs + 99.9% parity require FP8 + TTFT/TPOT Poisson verification.',
                },
                {
                  id: 'd',
                  label: 'XID 64 is a harmless Python DataLoader warning and 34% MFU_effective is normal hardware overhead at 1,000 GPUs',
                  detail: '1,000-GPU clusters always lose ~37% of step MFU to standard InfiniBand latency.',
                },
              ]}
              correctId="c"
              explanation="Every piece aligns: (1) Sync 7-min checkpoints every 45 min waste ~15.6% directly plus rollback, and XID 64 is an unrecoverable HBM3 row-remapping failure turning Rank 211 into a gray straggler stalling all 999 healthy GPUs—requiring PyTorch DCP async checkpoints and automated DCGM/XID cordon + hot-spare replacement. (2) Vendor Offline throughput ignores Poisson Server TTFT/TPOT SLOs, and INT4 frequently clears only the 99% parity tier rather than 99.9% high-accuracy parity!"
            />
          ),
          notes: (
            <p>
              This capstone review ties together every invariant from Chapter 8 into one real Staff-level audit. On the
              training report, notice the 20-point chasm between 54% <code>MFU_step</code> and 34%{' '}
              <code>MFU_effective</code>: never fix that by tuning kernels—both synchronous 7-minute checkpoints and a
              fail-slow <strong>XID 64</strong> straggler on Rank 211 are stealing fleet Goodput directly! Fix them
              with PyTorch DCP async snapshots at Young–Daly <MathFormula tex="T^*" /> plus automated DCGM/XID
              quarantine and hot-spare swap. On the inference report, catch both MLPerf traps immediately: Offline
              batch throughput says nothing about interactive Poisson TTFT/TPOT SLOs, and INT4 typically clears only
              the 99% parity tier rather than 99.9%. Chapter 9 next moves up the stack to{' '}
              <strong>Mixture-of-Experts (MoE) &amp; Frontier Architectures</strong>—building directly on these
              parallelism, straggler, and memory foundations!
            </p>
          ),
        },
      ],
    },
  ],
};
