import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'cold-start-snapstart'
  | 'v8-isolate-edge'
  | 'sqs-concurrency-cliff'
  | 'gpu-gang-topology';

type PredictionChoice =
  | 'snapstart-lazy-restore'
  | 'shared-process-isolate'
  | 'account-quota-starvation'
  | 'gang-deadlock-spine-cliff';

interface NodeSpec {
  id: string;
  title: string;
  sub: string;
  detail: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'neutral';
}

interface EdgeSpec {
  pill: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
  dashed?: boolean;
}

interface ServerlessGpuPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  workloadLine: string;
  questionStem: string;
  truth: PredictionChoice;
  startupOrAllocMetric: string;
  throughputOrBwMetric: string;
  bottleneckMetric: string;
  costOrSloMetric: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'snapstart-lazy-restore': 'SnapStart Lazy Faulting + PRNG Re-Seed',
  'shared-process-isolate': 'Shared Host Process + Zero Kernel Boot',
  'account-quota-starvation': 'VisTimeout Redelivery + Account Exhaustion',
  'gang-deadlock-spine-cliff': 'Partial-Alloc Deadlock & Spine Bottleneck',
};

const PRESETS: Record<PresetId, ServerlessGpuPreset> = {
  'cold-start-snapstart': {
    id: 'cold-start-snapstart',
    shortLabel: '1. Firecracker SnapStart',
    title: 'AWS Lambda Cold Start: Full Init vs. Firecracker MicroVM Memory Snapshots',
    workloadLine: '0 -> 200 concurrent Java Spring Boot invokes (1.5 GB footprint, 10x burst)',
    questionStem:
      'A 1.5 GB Java AWS Lambda function scales from 0 to 200 concurrent sandboxes during a burst. How does Firecracker SnapStart eliminate the 5,800 ms Init wall, and what state hazard must you handle?',
    truth: 'snapstart-lazy-restore',
    startupOrAllocMetric: '5,800 -> 240 ms',
    throughputOrBwMetric: '200 MicroVMs / 2s',
    bottleneckMetric: 'userfaultfd page-in',
    costOrSloMetric: '24x P99 Cold Drop',
    nodes: [
      { id: 'n0', title: '200 RPS Burst', sub: '0 Warm Sandboxes', detail: 'Needs 200 workers', tone: 'accent' },
      { id: 'n1', title: 'Snapshot Cache', sub: 'Deduped 4 KiB Blks', detail: 'Pre-baked Init RAM', tone: 'purple' },
      { id: 'n2', title: 'Firecracker VM', sub: 'userfaultfd Lazy', detail: 'Maps pages on fault', tone: 'ok' },
      { id: 'n3', title: 'CRaC Hook', sub: 'afterRestore()', detail: 'Re-seed PRNG & TLS', tone: 'warn' },
      { id: 'n4', title: 'Invoke Handler', sub: 'P99 ~240 ms', detail: 'No 5.8s JVM Init!', tone: 'ok' },
    ],
    edges: [
      { pill: '1 sandbox / req', tone: 'accent' },
      { pill: 'Skip 5.8s JVM init', tone: 'purple' },
      { pill: 'Re-seed RNG/sockets', tone: 'warn' },
      { pill: '24x faster cold start', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the traffic spike: AWS Lambda enforces strict 1-request-per-MicroVM isolation, so 200 simultaneous requests require booting 200 separate sandboxes. Predict how SnapStart accelerates this.',
      'At publish time, Lambda runs your Init phase once, pauses the Firecracker MicroVM, and persists its encrypted RAM/disk state as deduplicated, content-addressed 4 KiB chunks.',
      'On cold invoke, the host maps only the working-set memory pages lazily via Linux userfaultfd while Coordinated Restore at Checkpoint (CRaC) hooks refresh ephemeral connections and Pseudo-Random Number Generator (PRNG) entropy.',
      'SnapStart Confirmed! Cold-start latency drops from ~5,800 ms to ~240 ms (24x), provided you never cache pre-snapshot UUIDs, secrets, or stale TCP sockets across clones.',
    ],
    verdictDetail: 'Content-addressed Firecracker VM snapshots + userfaultfd lazy paging skip Init, while CRaC hooks prevent cloned PRNG/socket state bugs.',
  },
  'v8-isolate-edge': {
    id: 'v8-isolate-edge',
    shortLabel: '2. V8 Edge Isolates',
    title: 'Cloudflare Workers: Multi-Tenant V8 Isolates & WebAssembly (Wasm) vs. MicroVMs',
    workloadLine: '10,000 RPS JWT auth + A/B routing across 300 Edge POPs (2 ms CPU / req)',
    questionStem:
      'An edge router runs lightweight JSON Web Token (JWT) verification across 300 global Points of Presence (POPs) at 10,000 RPS with 2 ms compute per request. Why does a V8 Isolate start in <5 ms vs. 150–400 ms for a MicroVM?',
    truth: 'shared-process-isolate',
    startupOrAllocMetric: '< 5 ms Isolate Init',
    throughputOrBwMetric: '3 MB Heap / Tenant',
    bottleneckMetric: 'No Linux Syscalls',
    costOrSloMetric: 'CPU-Time Billed Only',
    nodes: [
      { id: 'n0', title: '10k RPS Edge', sub: '300 Global POPs', detail: '2 ms JWT verify', tone: 'accent' },
      { id: 'n1', title: 'V8 Host Daemon', sub: '1 Warm OS Process', detail: '0 kernel boot cost', tone: 'ok' },
      { id: 'n2', title: 'V8 Isolate Heap', sub: 'Sandboxed Context', detail: '3 MB RAM, <5 ms init', tone: 'ok' },
      { id: 'n3', title: 'CPU-Time Meter', sub: 'Pauses on I/O', detail: '0 idle wait billing', tone: 'purple' },
      { id: 'n4', title: 'Spectre Guard', sub: 'Ptr Compression', detail: 'No fork() / GPU C++', tone: 'warn' },
    ],
    edges: [
      { pill: 'Anycast to POP', tone: 'accent' },
      { pill: 'No Guest OS boot', tone: 'ok' },
      { pill: 'Bill active CPU ms', tone: 'purple' },
      { pill: 'WebAssembly / JS API', tone: 'warn', dashed: true },
    ],
    stepSummaries: [
      'Inspect the edge workload: 10,000 RPS spread over 300 POPs means many POPs have low per-function traffic and cannot afford 200 ms cold-boot penalties. Predict why V8 Isolates start in <5 ms.',
      'Instead of spawning a Guest Linux kernel and hypervisor per tenant, a long-lived V8 worker daemon multiplexes thousands of lightweight JS/WebAssembly (Wasm) Isolate heaps inside one warm OS process.',
      'Because the OS process and V8 JIT runtime are already resident, instantiating a new tenant Isolate allocates only ~3 MB of heap and takes <5 ms—while billing pauses during upstream fetch() I/O waits.',
      'Shared-Process Isolate Model Confirmed! Sub-5 ms cold starts and zero idle I/O billing beat MicroVMs for HTTP/edge glue, at the trade-off of giving up arbitrary Linux syscalls, fork(), and CUDA drivers.',
    ],
    verdictDetail: 'V8 Isolates share one warm host process with zero guest OS boot (<5 ms, ~3 MB/isolate), trading raw Linux syscall freedom for edge density.',
  },
  'sqs-concurrency-cliff': {
    id: 'sqs-concurrency-cliff',
    shortLabel: '3. SQS Retry Storm',
    title: 'Event-Driven Concurrency Cliff: SQS VisibilityTimeout & Account Quota Starvation',
    workloadLine: 'SQS ESM (VisTimeout=30s < Lambda Timeout=60s) + DB stall + No Reserved Cap',
    questionStem:
      'An Amazon Simple Queue Service (SQS) Lambda consumer has VisibilityTimeout=30s < FunctionTimeout=60s and no Reserved Concurrency cap while a downstream database stalls. What happens to the regional AWS account?',
    truth: 'account-quota-starvation',
    startupOrAllocMetric: '1,000/1,000 Concurr.',
    throughputOrBwMetric: '+60 Workers / min',
    bottleneckMetric: '30s < 60s Redelivery',
    costOrSloMetric: '429 Sync Outage!',
    nodes: [
      { id: 'n0', title: 'SQS Queue', sub: '10k Messages', detail: 'ESM polls 10/batch', tone: 'accent' },
      { id: 'n1', title: 'Short VisTimeout', sub: '30s < 60s Func', detail: 'Re-queues mid-run!', tone: 'danger' },
      { id: 'n2', title: 'Retry Storm', sub: '2x-5x Duplicates', detail: 'ESM +60/min ramp', tone: 'danger' },
      { id: 'n3', title: 'Account Pool', sub: '1,000 Quota Hit', detail: 'No Reserved Cap!', tone: 'warn' },
      { id: 'n4', title: 'Sync API 429', sub: 'Account Starved', detail: 'Checkout fails!', tone: 'danger' },
    ],
    edges: [
      { pill: 'Async ESM poller', tone: 'accent' },
      { pill: 'Lease expires @ 30s', tone: 'danger' },
      { pill: 'Unbounded scale-up', tone: 'danger' },
      { pill: 'Starves checkout API', tone: 'warn', dashed: true },
    ],
    stepSummaries: [
      'Inspect the SQS Event Source Mapping (ESM): VisibilityTimeout is 30 s, Lambda timeout is 60 s, and Reserved Concurrency is unset in a 1,000-concurrency AWS account. Predict the failure cascade.',
      'When the database stalls for 45 s, SQS assumes the consumer crashed at t=30 s (because VisibilityTimeout < FunctionTimeout) and hands the same message to a SECOND Lambda sandbox while the first is still running.',
      'As failure/retry rates rise, ESM continues scaling concurrent pollers up to the regional 1,000-invocation account ceiling—burning 100% of available Lambda slots on duplicate retries.',
      'Account Starvation Confirmed! Uncapped async consumers trigger 429 TooManyRequests across unrelated synchronous APIs. Fix: set VisibilityTimeout >= 6x FunctionTimeout, enable ReportBatchItemFailures, DLQ, and Reserved/Maximum Concurrency.',
    ],
    verdictDetail: 'VisibilityTimeout < FunctionTimeout causes duplicate redeliveries, and an uncapped ESM drains the 1,000 regional account quota—starving sync APIs.',
  },
  'gpu-gang-topology': {
    id: 'gpu-gang-topology',
    shortLabel: '4. GPU Gang & RDMA',
    title: 'Distributed GPU Scheduling: Gang Co-Scheduling & NVLink/RDMA Rack Locality',
    workloadLine: '32-GPU PyTorch FSDP Job (4 x 8 H100 nodes) on 85%-busy Kueue / Slurm cluster',
    questionStem:
      'A 4-node (32-GPU) training job needs AllReduce synchronization every step, but only 2 nodes fit in Rack A and 2 in Rack B across an oversubscribed spine. What breaks without Gang + Topology scheduling?',
    truth: 'gang-deadlock-spine-cliff',
    startupOrAllocMetric: '32/32 Atomic Gang',
    throughputOrBwMetric: '900 GB/s NVLink',
    bottleneckMetric: '4:1 Spine Hairpin',
    costOrSloMetric: '3.8x Step Speedup',
    nodes: [
      { id: 'n0', title: '32-GPU FSDP Job', sub: '4 Nodes x 8 H100', detail: 'Needs all 32 ranks', tone: 'accent' },
      { id: 'n1', title: 'Naive FCFS Pod', sub: 'Holds 2 Nodes Idle', detail: 'Circular deadlock!', tone: 'danger' },
      { id: 'n2', title: 'Gang Scheduler', sub: 'Kueue / Slurm', detail: 'All-or-nothing 32', tone: 'ok' },
      { id: 'n3', title: 'Rack Locality', sub: 'NVLink + 400G RDMA', detail: 'Leaf-switch domain', tone: 'purple' },
      { id: 'n4', title: 'Ring AllReduce', sub: 'Zero Spine Stall', detail: '3.8x step throughput', tone: 'ok' },
    ],
    edges: [
      { pill: 'Submit 4-node job', tone: 'accent' },
      { pill: '2 jobs hold 2 each', tone: 'danger', dashed: true },
      { pill: 'Atomic gang fit', tone: 'ok' },
      { pill: '1-hop RDMA leaf', tone: 'purple' },
    ],
    stepSummaries: [
      'Inspect the 32-GPU training job: PyTorch Fully Sharded Data Parallel (FSDP) blocks at an NCCL barrier every training step until all 32 ranks finish AllReduce. Predict what breaks under naive FCFS placement.',
      'Without Gang Scheduling (all-or-nothing co-allocation), Job A grabs 16 GPUs and Job B grabs the remaining 16 GPUs; both stall forever waiting for the other 16 GPUs—idling $100+/hr of H100 silicon.',
      'Even if all 32 GPUs launch, placing 2 nodes in Rack A and 2 in Rack B forces gradient AllReduce across an oversubscribed spine switch instead of a single Remote Direct Memory Access (RDMA) leaf switch.',
      'Gang + Topology Placement Confirmed! Kueue Coscheduling / Slurm Backfill reserves all 32 GPUs atomically inside one NVLink/InfiniBand leaf domain, avoiding partial deadlock and spine congestion.',
    ],
    verdictDetail: 'Partial allocation causes GPU deadlock, while cross-rack placement throttles AllReduce on the spine; Gang + Topology scheduling fixes both.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism & Path',
  '3. Bottleneck / Physics',
  '4. Sizing & Verdict',
] as const;

const TONE_MAP: Record<NodeSpec['tone'], { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  neutral: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' },
};

export function ServerlessColdStartGpuLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('cold-start-snapstart');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.sf-anim-target',
        { opacity: 0.55, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showEdgePills = step >= 1;
  const showDetail = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'account-quota-starvation' || preset.truth === 'gang-deadlock-spine-cliff'
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // Layout geometry for 5 nodes across 840x320 SVG with zero overlap
  const nodeXs = [18, 188, 358, 528, 698];
  const nodeW = 124;
  const nodeY = 112;
  const nodeH = 82;
  const arrowY = 153;

  return (
    <CustomLab
      title="Serverless Cold-Start, Edge Isolates & GPU Gang Topology Lab"
      badge="Serverless & GPU · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Presets */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Pills */}
        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 600 }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(Object.keys(PREDICTION_LABELS) as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {PREDICTION_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Execution & Topology Pipeline SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.workloadLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 320"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Serverless and GPU scheduling trace diagram for ${preset.title}`}
          >
            <defs>
              <marker id="lab-sf-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-sf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-sf-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-sf-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-sf-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="8"
              width="828"
              height="304"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            <text x="20" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
              Execution &amp; Scheduling Trace (Step {step + 1} of {STEP_LABELS.length})
            </text>
            <text x="820" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              SnapStart · V8 Isolates · SQS Concurrency · GPU Gang RDMA
            </text>

            {/* Connectors and Edge-Label Pills (strictly clear of node rects) */}
            {preset.edges.map((edge, idx) => {
              const x1 = nodeXs[idx] + nodeW + 2;
              const x2 = nodeXs[idx + 1] - 4;
              const midX = (x1 + x2) / 2;
              const tm = TONE_MAP[edge.tone];
              const isAbove = idx % 2 === 0;
              const pillY = isAbove ? 64 : 214;
              const pillW = 152;
              const pillH = 24;
              const leaderY1 = isAbove ? pillY + pillH : pillY;
              const leaderY2 = arrowY;

              return (
                <g key={`edge-${idx}`} className="sf-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-sf-arr-${edge.tone})`}
                  />

                  {showEdgePills && (
                    <g>
                      <line
                        x1={midX}
                        y1={leaderY1}
                        x2={midX}
                        y2={leaderY2}
                        stroke={tm.stroke}
                        strokeWidth="1.1"
                        strokeDasharray="2 2"
                        opacity="0.7"
                      />
                      <rect
                        x={midX - pillW / 2}
                        y={pillY}
                        width={pillW}
                        height={pillH}
                        rx={12}
                        fill={tm.fill}
                        stroke={tm.stroke}
                        strokeWidth="1.3"
                      />
                      <text
                        x={midX}
                        y={pillY + 15.5}
                        textAnchor="middle"
                        fontSize="9.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={tm.text}
                      >
                        {edge.pill}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* 5 Execution Stage Nodes */}
            {preset.nodes.map((node, idx) => {
              const x = nodeXs[idx];
              const activeTone = showEdgePills ? TONE_MAP[node.tone] : TONE_MAP.neutral;
              return (
                <g key={node.id} className="sf-anim-target">
                  <rect
                    x={x}
                    y={nodeY}
                    width={nodeW}
                    height={nodeH}
                    rx={8}
                    fill={activeTone.fill}
                    stroke={activeTone.stroke}
                    strokeWidth="1.7"
                  />
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 24}
                    textAnchor="middle"
                    fontSize="10.6"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 43}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={activeTone.text}
                  >
                    {node.sub}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 64}
                    textAnchor="middle"
                    fontSize="8.6"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspect stage...'}
                  </text>
                </g>
              );
            })}

            {/* Bottom Telemetry Bar */}
            <rect
              x="20"
              y="256"
              width="800"
              height="42"
              rx="7"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text x="32" y="281" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              Boot/Alloc:{' '}
              <tspan fontWeight="700" fill="var(--accent)">
                {showDetail ? preset.startupOrAllocMetric : '—'}
              </tspan>
            </text>
            <text x="234" y="281" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              Scale/BW:{' '}
              <tspan fontWeight="700" fill="var(--ok)">
                {showDetail ? preset.throughputOrBwMetric : '—'}
              </tspan>
            </text>
            <text x="436" y="281" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              Limit:{' '}
              <tspan fontWeight="700" fill="var(--warn)">
                {showVerdict ? preset.bottleneckMetric : '—'}
              </tspan>
            </text>
            <text x="638" y="281" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              Impact:{' '}
              <tspan fontWeight="700" fill="var(--purple)">
                {showVerdict ? preset.costOrSloMetric : '—'}
              </tspan>
            </text>
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict &&
                (preset.truth === 'snapstart-lazy-restore' || preset.truth === 'shared-process-isolate') && (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                )}
              {showVerdict &&
                (preset.truth === 'account-quota-starvation' || preset.truth === 'gang-deadlock-spine-cliff') && (
                  <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${PREDICTION_LABELS[prediction]}) differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
