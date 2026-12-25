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
  | 'reactive-cp-outage'
  | 'static-stability-az'
  | 'cross-region-quorum'
  | 'container-vs-microvm';

type PredictionChoice =
  | 'cp-cascade-outage'
  | 'statically-stable'
  | 'wan-latency-collapse'
  | 'shared-kernel-escape';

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

interface ScenarioPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  topologyLine: string;
  questionStem: string;
  truth: PredictionChoice;
  availabilityTarget: string;
  cpDependency: string;
  blastRadius: string;
  p99Impact: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'cp-cascade-outage': 'CP Cascade Outage',
  'statically-stable': 'Statically Stable DP',
  'wan-latency-collapse': 'WAN Latency Collapse',
  'shared-kernel-escape': 'Kernel / Multi-Tenant Risk',
};

const PRESETS: Record<PresetId, ScenarioPreset> = {
  'reactive-cp-outage': {
    id: 'reactive-cp-outage',
    shortLabel: '1. Reactive Scale-Out Trap',
    title: 'AZ-a Power Loss + Reactive Control Plane (Modal Dependency)',
    topologyLine: '3 AZs @ 92% Utilization → AZ-a Lost → Reactive ASG Calls Control Plane',
    questionStem:
      'A 3-Availability-Zone (AZ) fleet runs at 92% utilization with zero headroom. When AZ-a loses power, its Auto Scaling Group (ASG) calls RunInstances on the regional Control Plane (CP) to spin up replacement Virtual Machines (VMs) in AZ-b/c. What happens?',
    truth: 'cp-cascade-outage',
    availabilityTarget: 'Total Outage',
    cpDependency: 'High (Modal CP Call)',
    blastRadius: 'Region-Wide Cascade',
    p99Impact: 'Timeout / 503 Storm',
    nodes: [
      { id: 'n0', title: 'AZ-a Failure', sub: 'Power + Fiber Cut', detail: '33% fleet vanishes', tone: 'danger' },
      { id: 'n1', title: 'AZ-b / AZ-c', sub: '92% → 138% Load', detail: 'OOM & CPU saturation', tone: 'danger' },
      { id: 'n2', title: 'Regional CP', sub: 'EC2 / ASG API', detail: 'Throttled by retry storm', tone: 'warn' },
      { id: 'n3', title: 'Client Traffic', sub: 'No Replacement VMs', detail: 'Global 503 cascade', tone: 'danger' },
    ],
    edges: [
      { pill: '33% capacity gone', tone: 'danger' },
      { pill: 'Needs RunInstances!', tone: 'warn', dashed: true },
      { pill: 'CP stall = 503s', tone: 'danger', dashed: true },
    ],
    stepSummaries: [
      'Inspect the fleet: 3 AZs are tightly packed at 92% CPU so no single AZ can absorb shifted traffic without provisioning new instances. Predict the outage behavior when AZ-a drops.',
      'AZ-a loses utility power and backup switching; surviving AZ-b and AZ-c jump from 92% to 138% offered load in seconds, triggering queue buildup and garbage-collection stalls.',
      'Every impaired fleet in the region simultaneously calls the Control Plane (RunInstances, AttachVolume, Route53 DNS update). CP APIs saturate or degrade under thundering-herd retries.',
      'Control-Plane Cascade Outage! Because availability depended on mutating the Control Plane during an outage (a modal dependency), recovery stalls while both surviving AZs melt down.',
    ],
    verdictDetail:
      'Tightly packed capacity forces a Control Plane recovery path during a disaster—violating static stability.',
  },
  'static-stability-az': {
    id: 'static-stability-az',
    shortLabel: '2. Static Stability (N+1)',
    title: 'Pre-Provisioned 3-AZ Static Stability (Control Plane Impaired)',
    topologyLine: '3 AZs @ 58% Load (N+1 Headroom) → AZ-a Lost → Pure Data-Plane Evacuation',
    questionStem:
      'A 3-AZ service provisions N/(N−1) = 50% extra capacity (58% steady-state load per AZ) and uses local Data-Plane (DP) load-balancer health checks while the regional Control Plane is completely frozen. When AZ-a fails, what happens?',
    truth: 'statically-stable',
    availabilityTarget: '99.99%+ Preserved',
    cpDependency: 'Zero During Failover',
    blastRadius: 'Contained to AZ-a',
    p99Impact: '< 2 ms Intra-Region',
    nodes: [
      { id: 'n0', title: 'AZ-a Failure', sub: 'Power Substation Trip', detail: 'DP health check fails', tone: 'warn' },
      { id: 'n1', title: 'Nitro LB / DP', sub: 'Local Failover Only', detail: 'Zero CP API calls needed', tone: 'ok' },
      { id: 'n2', title: 'AZ-b & AZ-c', sub: '58% → 87% Load', detail: 'Absorb 100% of traffic', tone: 'ok' },
      { id: 'n3', title: 'Regional CP', sub: 'Frozen / Read-Only', detail: 'Irrelevant to live flows', tone: 'accent' },
    ],
    edges: [
      { pill: 'TCP/HTTP probe fails', tone: 'warn' },
      { pill: 'Pre-warmed routes', tone: 'ok' },
      { pill: 'CP decoupled!', tone: 'accent', dashed: true },
    ],
    stepSummaries: [
      'Inspect the pre-warmed topology: each of the 3 AZs runs at 58% steady-state utilization, and every Nitro Load Balancer already holds target IP tables for AZ-b and AZ-c. Predict what happens if AZ-a drops while the CP is frozen.',
      'Data-Plane health probes stop receiving ACKs from AZ-a within seconds and mark AZ-a targets unhealthy locally—without calling any Control-Plane orchestration or DNS API.',
      'Traffic shifts immediately onto pre-existing warm instances in AZ-b and AZ-c, raising their utilization from 58% to 87% (still safely below saturation).',
      'Statically Stable Data Plane! Even with zero Control-Plane availability, the service stays online in steady state with sub-2 ms intra-region Round-Trip Time (RTT) until operators repair AZ-a.',
    ],
    verdictDetail:
      'Pre-provisioned N/(N−1) headroom plus Data-Plane-only failover eliminates Control-Plane dependencies during outages.',
  },
  'cross-region-quorum': {
    id: 'cross-region-quorum',
    shortLabel: '3. Cross-Region Sync Trap',
    title: 'Multi-AZ (< 2 ms) vs. Cross-Region Synchronous Quorum (82 ms WAN)',
    topologyLine: 'us-east-1 Writer → Synchronous Raft Append across Atlantic → eu-west-1 Quorum',
    questionStem:
      'An architect places 3 synchronous Raft consensus nodes across us-east-1 (Virginia) and eu-west-1 (Dublin, 82 ms Wide Area Network Round-Trip Time, WAN RTT) instead of 3 Availability Zones in one Region (1.4 ms RTT). What happens to every strong write?',
    truth: 'wan-latency-collapse',
    availabilityTarget: 'Throughput Collapsed',
    cpDependency: 'Synchronous WAN Hop',
    blastRadius: 'Cross-Region Egress',
    p99Impact: '82–190 ms per Write',
    nodes: [
      { id: 'n0', title: 'App Pod', sub: 'us-east-1a', detail: 'Issues COMMIT write', tone: 'accent' },
      { id: 'n1', title: 'Raft Leader', sub: 'us-east-1b', detail: 'Needs majority ACK', tone: 'warn' },
      { id: 'n2', title: 'Subsea WAN', sub: 'us-east → eu-west', detail: '82 ms RTT + $0.02/GB', tone: 'danger' },
      { id: 'n3', title: 'eu-west-1a', sub: 'Quorum Peer', detail: 'Locks held during RTT', tone: 'danger' },
    ],
    edges: [
      { pill: 'Write tx (1.4 ms)', tone: 'accent' },
      { pill: '82 ms WAN RTT!', tone: 'danger' },
      { pill: '60× lock hold time', tone: 'danger' },
    ],
    stepSummaries: [
      'Compare physical topology bounds: AZs inside a Region sit < 100 km apart (~1.4 ms RTT on private dark fiber), whereas Regions span continents (82 ms speed-of-light + router hops). Predict write behavior.',
      'The Raft leader in us-east-1 cannot acknowledge the commit until a majority quorum persists the log entry—forcing a synchronous round-trip across the transatlantic Wide Area Network (WAN).',
      'Database row locks and connection-pool threads stay blocked for 82–190 ms instead of 1.4 ms—shrinking single-key write throughput by ~60× and incurring cross-region data transfer fees.',
      'WAN Latency Collapse! Use synchronous Raft/Paxos across 3 Availability Zones inside one Region (< 2 ms RTT), and use asynchronous replication or partitioned ownership across Regions.',
    ],
    verdictDetail:
      'Speed-of-light WAN RTT (82 ms vs 1.4 ms intra-region) stalls synchronous locks and inflates cross-region egress.',
  },
  'container-vs-microvm': {
    id: 'container-vs-microvm',
    shortLabel: '4. Multi-Tenant Sandbox',
    title: 'Shared-Kernel Container vs. Firecracker KVM MicroVM Isolation',
    topologyLine: 'Untrusted Tenant Code → Syscall / Kernel Attack Surface → Host Boundary',
    questionStem:
      'A multi-tenant serverless platform executes untrusted user code in standard Linux containers (namespaces + cgroups v2) sharing one host kernel, instead of Firecracker Kernel-based Virtual Machine (KVM) MicroVMs. What is the security risk?',
    truth: 'shared-kernel-escape',
    availabilityTarget: 'Multi-Tenant Risk',
    cpDependency: 'Shared Ring-0 Kernel',
    blastRadius: 'All Host Tenants',
    p99Impact: '125 ms MicroVM Boot',
    nodes: [
      { id: 'n0', title: 'Untrusted Code', sub: 'Tenant A Payload', detail: 'Invokes Linux syscalls', tone: 'warn' },
      { id: 'n1', title: 'Container Wall', sub: 'namespaces + seccomp', detail: 'Software filter only', tone: 'warn' },
      { id: 'n2', title: 'Host Kernel', sub: 'Shared Ring 0 (~30M LoC)', detail: 'Single kernel CVE = escape', tone: 'danger' },
      { id: 'n3', title: 'MicroVM Fix', sub: 'KVM EPT + Firecracker', detail: '< 5 MiB RAM · 125 ms boot', tone: 'ok' },
    ],
    edges: [
      { pill: '350+ syscalls exposed', tone: 'warn' },
      { pill: 'Ring-0 privilege escalation', tone: 'danger' },
      { pill: 'Hardware VM boundary', tone: 'ok', dashed: true },
    ],
    stepSummaries: [
      'Inspect the isolation boundary: standard containers isolate process views (namespaces) and CPU/RAM quotas (cgroups v2) on a single shared Linux kernel. Predict the multi-tenant exposure.',
      'Tenant A executes arbitrary binaries that directly reach the shared host kernel syscall table and kernel subsystems (eBPF, netfilter, io_uring, overlayfs).',
      'A single Ring-0 kernel privilege-escalation vulnerability lets Tenant A break out of its container namespace and read Tenant B memory on the same physical host.',
      'Shared-Kernel Risk! Multi-tenant serverless platforms (AWS Lambda, Fargate) wrap each sandbox in a Firecracker MicroVM: hardware KVM + Extended Page Tables (EPT) isolation at < 5 MiB overhead and ~125 ms boot.',
    ],
    verdictDetail:
      'Containers share one host kernel (huge syscall attack surface); Firecracker MicroVMs add hardware KVM isolation in < 5 MiB.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Trigger / Boundary',
  '3. Propagation',
  '4. Verdict & Sizing',
] as const;

const TONE_MAP: Record<NodeSpec['tone'], { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  neutral: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' },
};

export function CloudRegionsIsolationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('reactive-cp-outage');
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
        '.cri-anim-target',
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
    : preset.truth === 'statically-stable'
    ? 'lab-banner--ok'
    : preset.truth === 'wan-latency-collapse'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // 4-node geometry across 840x272 SVG with explicit clearance for pills above/below
  const nodeXs = [24, 232, 440, 648];
  const nodeW = 164;
  const nodeY = 98;
  const nodeH = 88;
  const arrowY = 142;

  return (
    <CustomLab
      title="Cloud Topology, Static Stability & Compute Isolation Simulator"
      badge="Foundations Lab · POE"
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

        {/* Fault-Domain & Isolation SVG */}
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
              {preset.topologyLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 272"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Cloud topology and isolation flow for ${preset.title}`}
          >
            <defs>
              <marker id="lab-cri-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-cri-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-cri-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-cri-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-cri-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="8"
              width="828"
              height="256"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            <text x="22" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
              Fault-Domain &amp; Isolation Trace (Step {step + 1} of {STEP_LABELS.length})
            </text>
            <text x="818" y="29" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Predict–Observe–Explain (POE)
            </text>

            {/* Connectors & Edge Pills strictly clear of node boxes */}
            {preset.edges.map((edge, idx) => {
              const x1 = nodeXs[idx] + nodeW + 3;
              const x2 = nodeXs[idx + 1] - 5;
              const midX = (x1 + x2) / 2;
              const tm = TONE_MAP[edge.tone];
              const isAbove = idx % 2 === 0;
              const pillY = isAbove ? 52 : 206;
              const pillW = 166;
              const pillH = 26;
              const leaderY1 = isAbove ? pillY + pillH : pillY;

              return (
                <g key={`edge-${idx}`} className="cri-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-cri-arr-${edge.tone})`}
                  />

                  {showEdgePills && (
                    <g>
                      <line
                        x1={midX}
                        y1={leaderY1}
                        x2={midX}
                        y2={arrowY}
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
                        rx={13}
                        fill={tm.fill}
                        stroke={tm.stroke}
                        strokeWidth="1.3"
                      />
                      <text
                        x={midX}
                        y={pillY + 16.5}
                        textAnchor="middle"
                        fontSize="9.5"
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

            {/* Node Cards */}
            {preset.nodes.map((node, idx) => {
              const x = nodeXs[idx];
              const tm = TONE_MAP[node.tone];
              const active = step >= 2 || idx === 0;
              return (
                <g key={node.id} className="cri-anim-target" opacity={active ? 1 : 0.78}>
                  <rect
                    x={x}
                    y={nodeY}
                    width={nodeW}
                    height={nodeH}
                    rx={8}
                    fill={tm.fill}
                    stroke={tm.stroke}
                    strokeWidth={step >= 2 ? 1.8 : 1.4}
                  />
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 24}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 45}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="600"
                    fill={tm.text}
                  >
                    {node.sub}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 67}
                    textAnchor="middle"
                    fontSize="9.3"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspecting path...'}
                  </text>
                </g>
              );
            })}

            <text x="22" y="253" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              Invariant: Keep steady-state Data-Plane traffic independent of Control-Plane mutations during AZ failures.
            </text>
          </svg>
        </div>

        {/* 4 Telemetry / Verdict KPI Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '0.5rem',
          }}
        >
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Availability Outcome
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.availabilityTarget : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              CP Dependency
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.cpDependency : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Blast Radius
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.blastRadius : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Latency / Boot Metric
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.p99Impact : 'Pending Step 4'}
            </div>
          </div>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'statically-stable' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'statically-stable' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'wan-latency-collapse' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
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
                  <strong>Verdict:</strong> {PREDICTION_LABELS[preset.truth]} — {preset.verdictDetail}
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
