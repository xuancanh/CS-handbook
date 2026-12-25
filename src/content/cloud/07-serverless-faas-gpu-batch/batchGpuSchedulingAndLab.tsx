import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';
import { ServerlessColdStartGpuLab } from './labs/ServerlessColdStartGpuLab';

function BatchVsFaasTradeoffSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of FaaS short stateless synchronous scaling versus Managed Batch queue-driven Spot and GPU cluster scheduling"
    >
      {/* Left: FaaS */}
      <rect
        x="12"
        y="10"
        width="398"
        height="206"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. FaaS Execution (Lambda / Workers / Cloud Run)
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        Push-triggered, sub-second scale-out, strict duration &amp; RAM caps
      </text>

      <rect x="28" y="64" width="366" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="211" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        HTTP / Event -&gt; Immediate Sandbox Dispatch
      </text>
      <text x="211" y="99" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        15 min max (Lambda) · 60 min (Cloud Run) · CPU-only
      </text>

      <rect x="28" y="118" width="366" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="211" y="137" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        No Queue Fair-Share · No Multi-Node RDMA
      </text>
      <text x="211" y="153" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Sandboxes cannot exchange NCCL tensors or hold Spot VMs
      </text>

      <rect x="28" y="172" width="366" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="211" y="191" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Best for: APIs, webhooks, ETL glue, &lt; 10 GB RAM jobs
      </text>

      {/* Right: Managed Batch & GPU */}
      <rect
        x="430"
        y="10"
        width="398"
        height="206"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.6"
      />
      <text x="446" y="32" fontSize="11.4" fontWeight="700" fill="var(--purple)">
        B. Managed Batch &amp; GPU Clusters (Batch / Kueue / Slurm)
      </text>
      <text x="446" y="48" fontSize="9.4" fill="var(--text-muted)">
        Queue-buffered admission, Spot pools, Gang &amp; Topology placement
      </text>

      <rect x="446" y="64" width="366" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="629" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Job Queue -&gt; Fair-Share / Priority / Preemption
      </text>
      <text x="629" y="99" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        Hours to weeks runtime · Spot 60-90% savings + On-Demand fallback
      </text>

      <rect x="446" y="118" width="366" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="629" y="137" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Atomic Gang Co-Scheduling + RDMA Rack Locality
      </text>
      <text x="629" y="153" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        All N workers start together inside 1 leaf-switch fabric
      </text>

      <rect x="446" y="172" width="366" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="629" y="191" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Best for: Multi-GPU training, genomics, video transcode, Ray
      </text>
    </svg>
  );
}

function GpuTopologyLocalitySvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="GPU cluster network hierarchy showing intra-node NVLink, intra-rack RDMA leaf switches, and oversubscribed inter-rack spine switch bottleneck"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="232"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        GPU Interconnect Hierarchy: Why Topology-Aware Placement Determines AllReduce Speed
      </text>

      {/* Top Spine Switch */}
      <rect x="255" y="42" width="330" height="34" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="420" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Spine Switch (2:1 to 4:1 Oversubscribed · High Latency)
      </text>

      {/* Uplinks to Spine */}
      <line x1="250" y1="100" x2="340" y2="76" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="590" y1="100" x2="500" y2="76" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="106" y="78" width="132" height="17" rx="8.5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" />
      <text x="172" y="89.5" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cross-Rack Hairpin!
      </text>
      <rect x="602" y="78" width="132" height="17" rx="8.5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" />
      <text x="668" y="89.5" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Avoid Splitting Job!
      </text>

      {/* Rack A */}
      <rect x="24" y="100" width="380" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="214" y="119" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Rack A · Leaf RDMA Switch (InfiniBand / AWS EFA · 400-3,200 Gbps)
      </text>

      <line x1="120" y1="126" x2="120" y2="142" stroke="var(--ok)" strokeWidth="2" />
      <line x1="308" y1="126" x2="308" y2="142" stroke="var(--ok)" strokeWidth="2" />

      <rect x="38" y="142" width="166" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="121" y="161" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Node A1 (8x H100)
      </text>
      <text x="121" y="179" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        NVLink: 900 GB/s
      </text>
      <text x="121" y="198" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Zero-copy GPU-GPU switch
      </text>

      <rect x="224" y="142" width="166" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="307" y="161" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Node A2 (8x H100)
      </text>
      <text x="307" y="179" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        NVLink: 900 GB/s
      </text>
      <text x="307" y="198" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        1-hop RDMA to Node A1
      </text>

      {/* Rack B */}
      <rect x="436" y="100" width="380" height="126" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="626" y="119" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Rack B · Leaf RDMA Switch (Isolated Leaf Domain)
      </text>

      <line x1="532" y1="126" x2="532" y2="142" stroke="var(--purple)" strokeWidth="2" />
      <line x1="720" y1="126" x2="720" y2="142" stroke="var(--purple)" strokeWidth="2" />

      <rect x="450" y="142" width="166" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="533" y="161" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Node B1 (8x H100)
      </text>
      <text x="533" y="179" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        NVLink: 900 GB/s
      </text>
      <text x="533" y="198" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Job 2 lives in Rack B
      </text>

      <rect x="636" y="142" width="166" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="719" y="161" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Node B2 (8x H100)
      </text>
      <text x="719" y="179" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        NVLink: 900 GB/s
      </text>
      <text x="719" y="198" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Same leaf = no spine tax
      </text>
    </svg>
  );
}

export const batchGpuSchedulingAndLabTopic: Topic = {
  id: 'batch-gpu-scheduling-and-lab',
  number: '5.2',
  title: 'Managed Batch Queues, GPU Gang Scheduling & Topology Synthesis',
  summary:
    'Queue-backed batch compute (AWS Batch, Kubernetes Kueue, Slurm), Gang co-scheduling deadlock avoidance, NVLink/RDMA rack-locality placement, 2024-2026 SOTA Serverless GPU streaming & CUDA checkpointing, and the interactive ServerlessColdStartGpuLab.',
  status: 'ready',
  sections: [
    {
      id: 'batch-queues-gang-and-gpu-topology',
      number: '5.2.1',
      title: 'Managed Batch Queues, Gang Scheduling & RDMA/NVLink Rack Locality',
      depth: 'mechanism',
      summary:
        'Why long-running Spot & multi-GPU workloads move from FaaS to queue-driven batch schedulers (AWS Batch, Kueue, Slurm), how atomic Gang Scheduling eliminates partial-allocation deadlock, and why Ring AllReduce collapses across oversubscribed spine switches.',
      prerequisites: ['faas-execution-and-cold-starts'],
      terms: [
        'Gang Scheduling',
        'Kubernetes Kueue',
        'Slurm',
        'NVLink & RDMA',
        'AWS Elastic Fabric Adapter (EFA)',
      ],
      slides: [
        {
          id: 'managed-batch-queues-vs-faas',
          title: 'Managed Batch Computing: Queue-Driven Elastic Pools vs. FaaS Limits',
          subtitle:
            'Why AWS Batch, Kubernetes (K8s) Kueue, and Slurm buffer jobs in priority/fair-share queues across Spot Virtual Machine (VM) pools instead of First-Come, First-Served (FCFS) pod admission',
          tag: 'Mechanism · Batch Queueing',
          fragments: 2,
          takeaway:
            'Managed batch schedulers decouple job submission from capacity provisioning—combining Spot pools, fair-share preemption, and multi-hour checkpointing where FaaS timeouts and lack of GPU/RDMA fail.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BatchVsFaasTradeoffSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      Why FaaS Breaks on Long &amp; Heavy Jobs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      AWS Lambda enforces a <strong>15-minute</strong> hard timeout, <strong>10 GB</strong> RAM ceiling,
                      no Graphics Processing Unit (GPU) attach, and zero inter-sandbox{' '}
                      <strong>Remote Direct Memory Access (RDMA)</strong> or Message Passing Interface (MPI) sockets.
                      Multi-hour genomic alignments, 4K video transcodes, and ML training instead submit jobs to a{' '}
                      <strong>managed batch queue</strong> (`AWS Batch`, `Kueue`, or `Slurm`) that provisions Amazon
                      Elastic Compute Cloud (EC2) Spot/On-Demand instances just-in-time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Fair-Share Quotas, Borrowing &amp; Spot Reclaim Resilience
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Queue managers like <strong>Kubernetes Kueue</strong> and <strong>Slurm</strong> enforce
                      multi-tenant `ClusterQueue` quotas with unused-capacity borrowing and priority preemption. When a
                      Spot Compute Environment receives a 2-minute EC2 interruption notice, the worker traps{' '}
                      <code>SIGTERM</code>, flushes its checkpoint to Amazon S3, and re-queues cleanly across diverse
                      instance families (`SPOT_CAPACITY_OPTIMIZED`).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Kubernetes Kueue</strong> became the Cloud-Native Computing Foundation (CNCF) standard
                for batch/AI on K8s:
              </p>
              <ul>
                <li>
                  Standard <code>kube-scheduler</code> evaluates <strong>one Pod at a time</strong> via FCFS queue
                  ordering—it has no concept of team budgets, job-level suspension, or cross-job borrowing.
                </li>
                <li>
                  <code>Kueue</code> sits <em>above</em> the K8s pod scheduler as a job-level admission controller: it
                  holds `Job`, `PyTorchJob`, or `RayJob` workloads in `LocalQueue`/`ClusterQueue` while suspended, checks
                  GPU quota + borrowing, and only unsuspends all pods once full capacity is reserved.
                </li>
              </ul>
            </>
          ),
          terms: ['Kubernetes Kueue', 'Slurm', 'AWS Batch'],
          references: [
            {
              label: 'SLURM: Simple Linux Utility for Resource Management',
              authors: 'Yoo, A. B., Jette, M. A., & Grondona, M.',
              venue: 'Job Scheduling Strategies for Parallel Processing (JSSPP)',
              year: 2003,
            },
          ],
        },
        {
          id: 'gang-scheduling-and-rdma-nvlink-locality',
          title: 'Gang Scheduling & GPU Topology Locality: NVLink, RDMA & AllReduce Cliffs',
          subtitle:
            'Eliminating partial-allocation GPU deadlocks and cross-spine network hairpins across NVIDIA Link (NVLink), InfiniBand, and AWS Elastic Fabric Adapter (EFA)',
          tag: 'Mechanism · Distributed GPU Placement',
          fragments: 0,
          takeaway:
            'Distributed training steps at the speed of the slowest gradient link: Gang scheduling prevents partial-GPU deadlocks, while rack-local RDMA placement keeps Ring AllReduce off oversubscribed spine switches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GpuTopologyLocalitySvg />

              <Derivation
                title="Ring AllReduce Step-Time Bottleneck & Cross-Rack Bandwidth Penalty"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Ring AllReduce Data Volume per GPU Rank',
                    tex: 'V_{\\text{ring}} = 2 \\cdot \\frac{N - 1}{N} \\cdot M \\approx 2M \\quad (N = \\text{GPUs},\\; M = \\text{gradient bytes})',
                    note: 'In PyTorch Fully Sharded Data Parallel (FSDP) / NVIDIA Collective Communications Library (NCCL) Ring AllReduce, each GPU transmits ~2M bytes per step (Scatter-Reduce + AllGather).',
                  },
                  {
                    label: 'Slowest-Hop Dominance in Heterogeneous Links',
                    tex: 'T_{\\text{comm}} = \\frac{2M}{\\min\\left(BW_{\\text{NVLink}},\\; BW_{\\text{RDMA-leaf}},\\; BW_{\\text{spine}}\\right)} + \\alpha_{\\text{hops}}',
                    note: 'Inside an 8-GPU H100 SXM node, NVLink runs at 900 GB/s bidirectional. Across nodes in the same rack, EFA/InfiniBand RDMA delivers 400–3,200 Gbps (50–400 GB/s). Splitting across an oversubscribed 4:1 spine cuts BW_min dramatically!',
                  },
                  {
                    label: 'Why Gang + Topology Placement Saves Millions',
                    tex: 'U_{\\text{MFU}} = \\frac{T_{\\text{compute}}}{T_{\\text{compute}} + \\max(0,\\; T_{\\text{comm}} - T_{\\text{overlap}})}',
                    note: 'Without Gang Scheduling, two 16-GPU jobs each hold 16 of 32 GPUs and deadlock at 0% Model FLOPs Utilization (MFU). With Gang + Slurm/Kueue topology plugins, all 32 GPUs co-schedule inside one leaf domain.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="invariant" title="All-or-Nothing Gang Co-Scheduling Invariant">
                In synchronous Message Passing Interface (MPI) / NCCL training, rank <code>0..N-1</code> must execute
                collective barriers together. If a cluster has <code>32</code> GPUs and two <code>24-GPU</code> jobs
                arrive under naive pod-by-pod FCFS scheduling, Job A can lock 16 GPUs and Job B can lock 16 GPUs—both
                hanging forever waiting for their remaining 8 GPUs. Gang schedulers (<code>Slurm</code>,{' '}
                <code>Kueue + Coscheduling</code>, <code>Volcano</code>) enforce an atomic reservation: either all{' '}
                <code>N</code> pods bind simultaneously, or <code>0</code> GPUs are held.
              </Callout>
              <p>
                <strong>AWS Elastic Fabric Adapter (EFA) &amp; SRD:</strong> Unlike InfiniBand’s lossless Pause-frame
                flow control, AWS EFA builds on <strong>Scalable Reliable Datagram (SRD)</strong> over standard Ethernet
                with out-of-order multi-path packet spraying—eliminating TCP incast and single-path ECMP collisions during
                large <code>AllReduce</code> bursts while still bypassing the OS kernel via RDMA/libfabric.
              </p>
            </>
          ),
          terms: ['Gang Scheduling', 'NVLink & RDMA', 'AWS Elastic Fabric Adapter (EFA)', 'Ring AllReduce'],
          references: [
            {
              label: 'A Cloud-Optimized Transport Protocol for Elastic and Scalable HPC (SRD)',
              authors: 'Shalev, L., Ayoub, H., Boryshpolets, N., & Mor, R.',
              venue: 'IEEE Micro',
              year: 2020,
            },
            {
              label: 'Ray: A Distributed Framework for Emerging AI Applications',
              authors: 'Moritz, P., Nishihara, R., Wang, S., Tumanov, A., Liaw, R., Liang, E., et al.',
              venue: 'USENIX OSDI',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-gpu-gang-and-topology',
          title: 'Diagnostic Check: GPU Gang Scheduling & Network Topology Cliffs',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Pod-by-pod FCFS scheduling deadlocks multi-node GPU training under partial occupancy, and cross-rack placement starves NCCL AllReduce on oversubscribed spine links.',
          visual: (
            <CheckQuestion
              scenario="A shared 64-GPU cluster (8 nodes x 8 H100 GPUs across two 4-node racks connected by a 4:1 oversubscribed spine switch) uses standard Kubernetes kube-scheduler without Kueue/Coscheduling or topology spread constraints. Two 40-GPU PyTorch Fully Sharded Data Parallel (FSDP) jobs submit concurrently."
              prompt="Which dual failure occurs if both jobs are scheduled pod-by-pod across the cluster?"
              options={[
                {
                  id: 'a',
                  label: 'Partial-allocation deadlock (both jobs hold ~32 GPUs waiting for the missing 8) AND cross-rack spine congestion throttles any running job’s AllReduce',
                  detail: 'Without atomic Gang reservation and leaf-rack locality, neither job gets 40 GPUs and cross-rack traffic saturates the 4:1 spine.',
                },
                {
                  id: 'b',
                  label: 'NVLink automatically bridges Rack A to Rack B at 900 GB/s over standard HTTP/2 REST calls',
                  detail: 'NVLink is a regional fabric spanning multiple racks.',
                },
                {
                  id: 'c',
                  label: 'PyTorch FSDP runs single-GPU forward passes independently and skips AllReduce whenever pods span racks',
                  detail: 'NCCL dynamically disables gradient synchronization across spine switches.',
                },
                {
                  id: 'd',
                  label: 'AWS Lambda automatically scales the 40-GPU job into 40 serverless Firecracker MicroVMs with EFA',
                  detail: 'Firecracker MicroVMs support multi-node H100 NVLink attachment.',
                },
              ]}
              correctId="a"
              explanation="Because standard kube-scheduler admits pods one by one, Job 1 and Job 2 can each grab 32 GPUs (4 nodes each), leaving neither able to reach 40 ranks—an atomic deadlock at 0% training progress. Furthermore, even if a 32-GPU job runs alone, scattering its 4 nodes across Rack A and Rack B forces Ring AllReduce across the 4:1 oversubscribed spine instead of staying inside one 4-node RDMA leaf switch. Options (b), (c), and (d) violate physical NVLink boundaries, FSDP synchronization semantics, and Firecracker hardware support."
            />
          ),
          notes: (
            <p>
              In Section 5.2.2, we bridge from static cluster batch scheduling to <strong>2024–2026 SOTA Serverless GPUs</strong>,
              Ray elastic actors, and the interactive synthesis lab.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-serverless-gpu-and-synthesis-lab',
      number: '5.2.2',
      title: 'SOTA Serverless GPUs, Ray Elastic Actors & Synthesis Lab',
      depth: 'sota',
      summary:
        '2024–2026 SOTA GPU cold-start elimination (GPUDirect Storage weight streaming, CUDA CRIU snapshots), Ray dynamic task/actor graphs vs. Slurm/Kueue, full chapter architecture matrix, and the Step-0 POE ServerlessColdStartGpuLab.',
      prerequisites: ['batch-queues-gang-and-gpu-topology'],
      terms: [
        'GPUDirect Storage',
        'CUDA Checkpoint (CRIU)',
        'Ray Actors & Tasks',
        'Serverless GPU Inference',
      ],
      slides: [
        {
          id: 'sota-serverless-gpu-and-ray-vs-slurm',
          title: '2024–2026 SOTA: Serverless GPU Cold-Start Streaming, CUDA Snapshots & Ray',
          subtitle:
            'Eliminating 45-second Large Language Model (LLM) cold boots via Non-Volatile Memory Express (NVMe)-to-High Bandwidth Memory (HBM) streaming and Compute Unified Device Architecture (CUDA) Checkpoint/Restore In Userspace (CRIU)',
          tag: 'SOTA · Serverless GPU & Ray',
          fragments: 2,
          takeaway:
            'Modern serverless GPU platforms cut 70B-parameter cold boots from ~60 s to ~2–5 s via GPUDirect weight streaming and CUDA CRIU snapshots, while Ray fills the gap for elastic dynamic AI pipelines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Comparing Distributed Compute & GPU Runtimes (2024–2026 Spectrum)"
                columns={['Scheduler / Runtime', 'Typical Behavior', 'Operational Tradeoff']}
                steps={[
                  {
                    label: 'Slurm Static MPI',
                    summary:
                      'Built for homogeneous, tightly-coupled 100–32,000 GPU pre-training runs with topology backfill and static rank maps.',
                    status: 'ok',
                    state: {
                      'Startup Latency': '30–180 s (container + NCCL init)',
                      'Gang & Topology': 'Native Leaf/Rail Topology + Backfill',
                      'Fault / Elastic Scale': 'Checkpoints & restarts whole job on node loss',
                      'Fractional / Ray Mix': 'Rigid rank allocation; poor for dynamic ETL + serving',
                    },
                  },
                  {
                    label: 'Kueue + Elastic PyTorch',
                    summary:
                      'Brings fair-share queuing, cluster borrowing, and PodGroup gang scheduling natively to Kubernetes.',
                    status: 'normal',
                    state: {
                      'Startup Latency': '15–60 s (lazy OCI image pull + CUDA load)',
                      'Gang & Topology': 'Kueue Topology-Aware Scheduling (TAS) + Coscheduling',
                      'Fault / Elastic Scale': 'TorchElastic rendezvous reshapes ranks on Spot loss',
                      'Fractional / Ray Mix': 'Supports RayJob, MPIJob, and Batch Job uniformly',
                    },
                  },
                  {
                    label: 'Ray Actors & Tasks',
                    summary:
                      'Dynamic task/actor DAGs for heterogeneous CPU Extract-Transform-Load (ETL), Reinforcement Learning (RL) rollouts, and vLLM batch inference.',
                    status: 'normal',
                    state: {
                      'Startup Latency': 'Sub-ms task dispatch on warm Ray workers',
                      'Gang & Topology': 'Placement Groups (STRICT_PACK / SPREAD)',
                      'Fault / Elastic Scale': 'Lineage reconstruction & per-actor restarts',
                      'Fractional / Ray Mix': 'Fractional GPU (0.25 GPU) + autoscaling worker pools',
                    },
                  },
                  {
                    label: 'SOTA Serverless GPU',
                    summary:
                      'Scale-to-zero GPU inference (Modal, RunPod, Cloud Run GPU) combining GPUDirect Storage weight streaming with CUDA CRIU memory snapshots.',
                    status: 'ok',
                    state: {
                      'Startup Latency': '1.5–5 s (vs 45–90 s cold PyTorch + 14 GB weights)',
                      'Gang & Topology': 'Single-node / NVLink shard (tensor-parallel 1–8 GPUs)',
                      'Fault / Elastic Scale': 'Instant scale-to-zero billing (pay per GPU-second)',
                      'Fractional / Ray Mix': 'Requires host GPU snapshot cache & pre-baked weights',
                    },
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How SOTA Cuts GPU Cold Starts 15× (Weight Streaming + CUDA CRIU)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Why did naive GPU containers take <strong>60+ seconds</strong> to boot? Pulling a 15 GB PyTorch/CUDA
                      image, importing Python libraries, and copying safetensors from S3 through CPU RAM into GPU{' '}
                      <strong>High Bandwidth Memory (HBM)</strong> stalled sequentially. Modern runtimes read weights
                      directly from local NVMe into GPU HBM via <strong>GPUDirect Storage</strong> (<code>Run:ai Model
                      Streamer</code> / <code>Tensorizer</code>) and snapshot initialized CUDA contexts with{' '}
                      <code>cuda-checkpoint</code> + <strong>CRIU</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When to Pick Ray vs. Slurm / Kueue
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Use <strong>Slurm</strong> or <strong>Kueue + PyTorchJob</strong> for synchronous 1,000-GPU
                      pre-training where every rank runs identical dense matrix math. Use <strong>Ray</strong> when a
                      single pipeline mixes CPU data preprocessing, asynchronous <strong>Reinforcement Learning
                      (RL)</strong> rollouts, fractional GPU actors, and LLM batch inference—avoiding idle GPU bubbles
                      between pipeline stages.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="research" title="NVIDIA cuda-checkpoint & Tensorizer Streaming (2024–2025)">
                Previously, Linux <code>CRIU</code> could not checkpoint processes holding open GPU driver file
                descriptors (<code>/dev/nvidia*</code>) and pinned VRAM allocations. NVIDIA’s <code>cuda-checkpoint</code>{' '}
                utility pauses CUDA streams, migrates device allocations cleanly into host RAM, lets CRIU snapshot the
                entire process tree, and restores the warmed vLLM/PyTorch model directly onto a new GPU node—bypassing
                Python imports, CUDA context init, and tensor graph compilation!
              </Callout>
            </>
          ),
          terms: ['GPUDirect Storage', 'cuda-checkpoint', 'Ray Placement Groups'],
          references: [
            {
              label: 'Ray: A Distributed Framework for Emerging AI Applications',
              authors: 'Moritz, P., Nishihara, R., Wang, S., Tumanov, A., Liaw, R., Liang, E., et al.',
              venue: 'USENIX OSDI',
              year: 2018,
            },
            {
              label: 'Kueue: Kubernetes-Native Job Queueing System Architecture',
              authors: 'Kubernetes SIG Scheduling',
              venue: 'Kubernetes Enhancement Proposals (KEP) & Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'serverless-and-batch-sizing-matrix',
          title: 'Staff Synthesis: Choosing the Right Serverless, Edge, or GPU Batch Tier',
          subtitle:
            'End-to-end architectural selection across V8 Isolates, Firecracker FaaS, Cloud Run, Spot Batch, and Topology-Aware GPU Clusters',
          tag: 'SOTA · Architecture Matrix',
          fragments: 0,
          takeaway:
            'Never force one compute abstraction onto every workload: match startup SLO, execution duration, concurrency model, and interconnect physics (HTTP vs. RDMA) to the right tier.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem 0.75rem' }}>
                <table className="state-trace-table" style={{ width: '100%', fontSize: '0.79rem' }}>
                  <thead>
                    <tr>
                      <th>Compute Tier</th>
                      <th>Isolation &amp; Boot</th>
                      <th>Max Duration &amp; Concurrency</th>
                      <th>Network / Hardware</th>
                      <th>Primary Failure Cliff</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                        Cloudflare Workers (V8 Isolate + Wasm)
                      </td>
                      <td>Shared OS process · &lt;5 ms</td>
                      <td>Active CPU-time cap · Thousands/host</td>
                      <td>Anycast Edge POPs · HTTP/Fetch only</td>
                      <td>No native Linux syscalls, fork(), or CUDA</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                        AWS Lambda (Firecracker + SnapStart)
                      </td>
                      <td>KVM MicroVM · ~150–450 ms</td>
                      <td>15 min max · 1 req/sandbox</td>
                      <td>VPC Hyperplane ENI · 10 GB RAM, CPU</td>
                      <td>SQS retry storms exhaust 1,000-slot account quota</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>
                        Cloud Run (Serverless Container)
                      </td>
                      <td>gVisor / Sandbox · ~0.8–2 s</td>
                      <td>60 min max · M=80–1,000 req/inst</td>
                      <td>HTTP/gRPC · Optional L4/GPU attach</td>
                      <td>Thread-safety bugs &amp; shared-pool tail latency</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>
                        AWS Batch / K8s Kueue (Spot)
                      </td>
                      <td>EC2 VM / Pod · 20–90 s</td>
                      <td>Unlimited · Fair-share queues</td>
                      <td>Spot pools · Local NVMe / EFS / Lustre</td>
                      <td>2-min Spot reclaim without S3 checkpoints</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>
                        Slurm / Ray + EFA/InfiniBand
                      </td>
                      <td>Bare-Metal / GPU VM · 15–120 s</td>
                      <td>Days · Gang Co-Scheduled N ranks</td>
                      <td>900 GB/s NVLink + 400–3,200G RDMA</td>
                      <td>Partial-alloc deadlock &amp; cross-spine AllReduce</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Rule 1 · Guardrails for Event-Driven FaaS
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Always pair async consumers with (1) <code>VisibilityTimeout &gt;= 6 × Timeout</code>, (2){' '}
                    <code>ReportBatchItemFailures</code> + DLQ, (3) <code>MaximumConcurrency</code> or Reserved
                    Concurrency caps, and (4) <code>RDS Proxy</code> / HTTP data APIs so burst cold starts never starve
                    synchronous traffic or DB pools.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Rule 2 · Guardrails for Batch &amp; GPU Fleets
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Never run synchronous multi-node training without <strong>Gang Scheduling</strong> and{' '}
                    <strong>Leaf-Rack Topology Locality</strong>. Diversify Spot batch across ≥4 instance families with
                    periodic S3/FSx Lustre checkpoints, and stream LLM weights via GPUDirect/CRIU when serving bursty
                    inference.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              This decision matrix ties together everything from Chapter 1 (Compute Spectrum) and Chapter 3 (Storage
              Tiers) with FaaS isolation, edge V8 isolates, event queues, and distributed GPU scheduling.
            </p>
          ),
        },
        {
          id: 'serverless-cold-start-gpu-lab',
          title: 'Interactive Lab: Cold Starts, V8 Isolates, SQS Cliffs & GPU Topology',
          subtitle:
            'Predict at Step 0 before tracing Firecracker SnapStart, Cloudflare Workers V8 Isolates, SQS concurrency exhaustion, and GPU Gang + RDMA placement',
          tag: 'Interactive Lab · Serverless & GPU',
          fragments: 0,
          takeaway:
            'SnapStart cuts Init via lazy userfaultfd paging (needing CRaC re-seeding), V8 Isolates boot in <5 ms inside one host process, uncapped SQS ESMs drain regional concurrency, and GPU jobs need Gang + Rack locality.',
          visual: <ServerlessColdStartGpuLab />,
          notes: (
            <>
              <p>
                Walk through all four presets starting at <strong>Step 0 (Inspect &amp; Predict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Firecracker SnapStart:</strong> Trace publish-time snapshot chunking, invoke-time{' '}
                  <code>userfaultfd</code> lazy paging (<code>5,800 → 240 ms</code>), and CRaC PRNG/socket re-seeding.
                </li>
                <li>
                  <strong>V8 Edge Isolates:</strong> See why sharing one warm host daemon yields <code>&lt;5 ms</code>{' '}
                  startup and CPU-time-only billing at global edge POPs—at the expense of native Linux syscalls.
                </li>
                <li>
                  <strong>SQS Retry Storm:</strong> Watch <code>VisibilityTimeout (30 s) &lt; FunctionTimeout (60 s)</code>{' '}
                  trigger duplicate redeliveries and exhaust the <code>1,000</code>-slot regional account pool.
                </li>
                <li>
                  <strong>GPU Gang &amp; RDMA:</strong> Compare partial-allocation FCFS deadlock and 4:1 spine hairpins
                  against atomic 32-GPU Kueue/Slurm leaf-domain placement.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Firecracker SnapStart',
            'V8 Isolate',
            'SQS Account Concurrency Exhaustion',
            'GPU Gang Scheduling',
          ],
        },
        {
          id: 'check-serverless-gpu-synthesis',
          title: 'Diagnostic Check: End-to-End Serverless & GPU Architecture Synthesis',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Match each workload to its exact execution physics: V8 Isolates for global sub-5 ms HTTP glue, SnapStart + bounded SQS ESM for bursty FaaS consumers, and Gang + RDMA-local batch/Ray for multi-GPU compute.',
          visual: (
            <CheckQuestion
              scenario="An AI startup runs three production workloads: (1) a global edge JSON Web Token (JWT) verifier and rate-limiter at 300 Points of Presence (POPs) needing <10 ms cold starts, (2) an asynchronous Amazon Simple Queue Service (SQS) invoice-PDF generator using a heavy Python stack that must never starve synchronous checkout APIs, and (3) a 32-GPU PyTorch Fully Sharded Data Parallel (FSDP) fine-tuning pipeline."
              prompt="Which architecture eliminates cold-start timeouts, account quota outages, and distributed GPU deadlocks across all three workloads?"
              options={[
                {
                  id: 'a',
                  label: '1: Cold JVM AWS Lambda | 2: Uncapped SQS ESM (VisTimeout=15s, Timeout=60s) | 3: Standard K8s FCFS pods across racks',
                  detail: 'JVM Lambda gives <5 ms edge starts and FCFS pods avoid GPU gang overhead.',
                },
                {
                  id: 'b',
                  label: '1: Slurm MPI Cluster | 2: Cloudflare Workers running native LibreOffice C++ | 3: AWS Lambda 15-min GPU MicroVMs',
                  detail: 'Cloudflare Workers executes arbitrary Linux binaries while Lambda attaches H100 NVLink.',
                },
                {
                  id: 'c',
                  label: '1: AWS Batch Spot queue | 2: Single-AZ EFS lock server | 3: HTTP/2 REST AllReduce across 4:1 spine switches',
                  detail: 'Batch Spot responds to edge HTTP requests in <5 ms and HTTP/2 replaces RDMA.',
                },
                {
                  id: 'd',
                  label: '1: Cloudflare Workers (V8 Isolates) | 2: Lambda + SnapStart + SQS MaxConcurrency & VisTimeout>=6x | 3: Kueue/Slurm Gang + RDMA leaf locality',
                  detail: 'Isolates boot in <5 ms, SnapStart + bounded ESM protect account quota, and Gang + RDMA prevents deadlock and spine throttling.',
                },
              ]}
              correctId="d"
              explanation="Global <10 ms edge JWT verification fits V8 Isolates (Cloudflare Workers, <5 ms startup, CPU-time billing) rather than cold JVM Lambdas or Spot queues (a, c) or Workers running C++ LibreOffice (b). For the asynchronous Python SQS invoice pipeline, SnapStart eliminates heavy import Init time while setting VisibilityTimeout >= 6x FunctionTimeout, ReportBatchItemFailures, and MaximumConcurrency protects synchronous checkout Lambdas from account quota exhaustion. Finally, 32-GPU FSDP training requires Kueue/Slurm Gang Scheduling inside one RDMA leaf-switch domain—never pod-by-pod FCFS across an oversubscribed spine or nonexistent Lambda GPUs."
            />
          ),
          notes: (
            <p>
              With Serverless FaaS, Edge V8 Isolates, Event Concurrency Cliffs, and Managed Batch/GPU Topology mastered,
              Chapter 6 dives into <strong>Kubernetes Control Plane Internals (`etcd`, Scheduler, CNI &amp; CSI)</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
