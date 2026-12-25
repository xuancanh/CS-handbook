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
  | 'virtio-vmexit'
  | 'nitro-sriov-geneve'
  | 'pmtud-blackhole'
  | 'nat-s3-hairpin';

type PredictionChoice =
  | 'host-cpu-trap'
  | 'zero-copy-offload'
  | 'mtu-drop-hang'
  | 'egress-hairpin-tax';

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

interface DataplanePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  topologyLine: string;
  questionStem: string;
  truth: PredictionChoice;
  hostCpuTax: string;
  wireOverhead: string;
  p99Latency: string;
  monthlyCost50Tb: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'host-cpu-trap': 'VM Exit Host Trap (~18% Host CPU Tax)',
  'zero-copy-offload': 'VFIO/SR-IOV Bypass (< 1% Host CPU Tax)',
  'mtu-drop-hang': 'PMTUD Blackhole (Silent TCP Stall)',
  'egress-hairpin-tax': 'NAT + Cross-AZ Hairpin ($2,750 / 50 TB)',
};

const PRESETS: Record<PresetId, DataplanePreset> = {
  'virtio-vmexit': {
    id: 'virtio-vmexit',
    shortLabel: '1. Virtio + QEMU Trap',
    title: 'Software Virtualization: virtio-net via KVM + QEMU Userspace',
    topologyLine: 'Guest Kernel → VMExit → Host KVM/QEMU → Software Bridge → Physical NIC',
    questionStem:
      'A guest sends a 1,500 B packet over an emulated virtio-net device without Single Root I/O Virtualization (SR-IOV) or Nitro offload. Where does it stall and who pays the CPU cycles?',
    truth: 'host-cpu-trap',
    hostCpuTax: '18% host cores',
    wireOverhead: '0 B (local tap)',
    p99Latency: '145 us (jitter)',
    monthlyCost50Tb: '$0 (compute tax)',
    nodes: [
      { id: 'n0', title: 'Guest VM', sub: 'virtio-net TX', detail: 'Writes ring + kick', tone: 'accent' },
      { id: 'n1', title: 'Host KVM/QEMU', sub: 'VMExit Trap', detail: 'Context switch + copy', tone: 'danger' },
      { id: 'n2', title: 'Host Bridge', sub: 'OVS / iptables', detail: 'Host CPU SDN rules', tone: 'warn' },
      { id: 'n3', title: 'Host NIC', sub: 'Shared PF DMA', detail: 'Contended host queue', tone: 'warn' },
      { id: 'n4', title: 'Peer Host', sub: 'Same-AZ Rack', detail: 'Arrives after host hop', tone: 'neutral' },
    ],
    edges: [
      { pill: 'VMExit + IPI trap', tone: 'danger' },
      { pill: 'skb copy to QEMU', tone: 'warn' },
      { pill: 'Host CPU SDN', tone: 'warn' },
      { pill: '1500 B wire frame', tone: 'accent' },
    ],
    stepSummaries: [
      'Inspect the packet path: Guest writes a descriptor to the virtio ring and kicks the hypervisor. Predict the CPU cost and bottleneck.',
      'Kicking the doorbell forces a hardware VMExit (Virtual Machine Exit), saving guest registers and trapping into the host KVM kernel and QEMU userspace.',
      'Host CPU cores run Open vSwitch (OVS), iptables connection tracking, and buffer copies—stealing ~15–20% of physical CPU cycles and polluting L1/L2 caches.',
      'Bottleneck confirmed: Software virtio burns ~18% host CPU and adds tail-latency jitter whenever noisy neighbors saturate host I/O threads.',
    ],
    verdictDetail: 'VMExit + host QEMU copy taxes host cores (~18% CPU) and adds 145 us P99 jitter.',
  },
  'nitro-sriov-geneve': {
    id: 'nitro-sriov-geneve',
    shortLabel: '2. Nitro SR-IOV + Geneve',
    title: 'AWS Nitro Dataplane: VFIO/SR-IOV + Hardware Geneve Encapsulation',
    topologyLine: 'Guest ENA VF → IOMMU DMA → Nitro VPC Card (Geneve) → Jumbo Underlay → Peer ENI',
    questionStem:
      'A Nitro-hosted VM sends a 1,500 B packet through an Elastic Network Adapter (ENA) Virtual Function mapped via VFIO. How do encapsulation and isolation execute?',
    truth: 'zero-copy-offload',
    hostCpuTax: '< 1% (VMM idle)',
    wireOverhead: '+50 B Geneve',
    p99Latency: '28 us (line rate)',
    monthlyCost50Tb: '$0 (same-AZ)',
    nodes: [
      { id: 'n0', title: 'Guest VM', sub: 'ENA VF Driver', detail: 'Direct doorbell write', tone: 'accent' },
      { id: 'n1', title: 'IOMMU / VFIO', sub: 'GPA → HPA Map', detail: 'Hardware DMA fence', tone: 'purple' },
      { id: 'n2', title: 'Nitro VPC Card', sub: 'Geneve + SG', detail: 'IP Map + 5-tuple hash', tone: 'ok' },
      { id: 'n3', title: 'Underlay 9001B', sub: 'ECMP Spine/Leaf', detail: '1550 B outer frame', tone: 'ok' },
      { id: 'n4', title: 'Peer Nitro ENI', sub: 'Decap → VF', detail: 'Zero host VMExit', tone: 'ok' },
    ],
    edges: [
      { pill: 'PCIe MMIO (0 exits)', tone: 'ok' },
      { pill: 'DMA zero-copy', tone: 'purple' },
      { pill: '+Geneve 50B / ECMP', tone: 'ok' },
      { pill: 'Decap + SG check', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the Nitro dataplane: Guest ENA driver holds direct MMIO access to a Virtual Function (VF). Predict host CPU tax and encapsulation path.',
      'VFIO binds the SR-IOV VF directly to the guest; the IOMMU enforces Guest-to-Host physical memory isolation in silicon with zero hypervisor VMExits.',
      'The Nitro VPC PCIe card pulls the frame via DMA, looks up the IP Mapping Service, enforces stateful Security Groups, and wraps it in a Geneve header (outer UDP port hashed for ECMP).',
      'Zero-copy offload! Host CPU pays < 1% tax (99%+ compute stays with tenant) and a 9,001 B jumbo underlay carries the 1,550 B encapsulated packet without fragmentation.',
    ],
    verdictDetail: 'VFIO + IOMMU + Nitro Geneve offload eliminates VMExits (< 1% CPU tax, 28 us P99).',
  },
  'pmtud-blackhole': {
    id: 'pmtud-blackhole',
    shortLabel: '3. Geneve PMTUD Blackhole',
    title: 'Encapsulation MTU Cliff: 1,500 B Inner Packet on 1,500 B Underlay',
    topologyLine: 'Guest TCP (1500 B, DF=1) → Overlay Encap (1550 B) → 1500 B Router Drop → Blocked ICMP',
    questionStem:
      'A VM sends a 1,500 B TCP segment (Don’t Fragment DF=1) across an overlay link whose physical Maximum Transmission Unit (MTU) is 1,500 B and blocks ICMP. What happens under Path MTU Discovery (PMTUD)?',
    truth: 'mtu-drop-hang',
    hostCpuTax: '< 1% (offloaded)',
    wireOverhead: '1550 B > 1500 B',
    p99Latency: 'Stalled (RTO)',
    monthlyCost50Tb: 'Retries / Drops',
    nodes: [
      { id: 'n0', title: 'Guest TCP', sub: 'MSS 1460 / DF=1', detail: 'Emits 1500 B IP pkt', tone: 'accent' },
      { id: 'n1', title: 'VTEP / Tunnel', sub: 'Adds 50 B Header', detail: '1550 B > 1500 B MTU', tone: 'warn' },
      { id: 'n2', title: 'Underlay Hop', sub: 'MTU 1500 Drop', detail: 'Sends ICMP Frag Needed', tone: 'danger' },
      { id: 'n3', title: 'Firewall / SG', sub: 'Drops ICMP T3C4', detail: 'Sender never notified', tone: 'danger' },
      { id: 'n4', title: 'Peer Endpoint', sub: 'Small Pkts OK', detail: 'Bulk TLS/HTTP hangs', tone: 'neutral' },
    ],
    edges: [
      { pill: '1500 B (DF=1)', tone: 'accent' },
      { pill: '1550 B overcap!', tone: 'danger' },
      { pill: 'ICMP 3/4 dropped', tone: 'danger', dashed: true },
      { pill: 'TCP RTO hang', tone: 'danger', dashed: true },
    ],
    stepSummaries: [
      'Inspect the MTU mismatch: Guest TCP negotiates MSS = 1,460 B (1,500 B IP packet, DF=1), while the overlay adds 50 B VXLAN/Geneve onto a 1,500 B underlay. Predict the failure mode.',
      'Small packets (SYN, ACK, health checks) pass under 1,500 B, so monitoring shows healthy TCP handshakes—but the first 1,500 B payload balloons to 1,550 B.',
      'The 1,500 B underlay router drops the oversized frame and emits ICMP Type 3 Code 4 ("Fragmentation Needed"), which a strict firewall silently discards.',
      'PMTUD Blackhole! TCP hangs in exponential Retransmission Timeout (RTO) loops on large payloads. Fix: use 9,001 B jumbo underlay or clamp inner MSS ≤ 1,410 B (1,390 B on IPv6).',
    ],
    verdictDetail: '1,550 B encapsulated packet exceeds 1,500 B underlay; dropped ICMP causes silent TCP stall.',
  },
  'nat-s3-hairpin': {
    id: 'nat-s3-hairpin',
    shortLabel: '4. NAT → S3 Hairpin Tax',
    title: 'Routing Hairpin Trap: Private Subnet → NAT Gateway → S3 (vs. Gateway Endpoint)',
    topologyLine: 'AZ-a Pod → Cross-AZ Hop → AZ-b NAT Gateway (SNAT) → Internet Gateway → S3 Public IP',
    questionStem:
      'A fleet in Availability Zone (AZ-a) downloads 50 TB/month from S3 via a Network Address Translation (NAT) Gateway in AZ-b instead of a VPC Gateway Endpoint. What is the dominant cost and hop failure?',
    truth: 'egress-hairpin-tax',
    hostCpuTax: '< 1% (Nitro VM)',
    wireOverhead: 'SNAT + Cross-AZ',
    p99Latency: 'Extra AZ + NAT hop',
    monthlyCost50Tb: '$2,750 / mo!',
    nodes: [
      { id: 'n0', title: 'Private VM', sub: 'AZ-a Subnet', detail: 'Targets S3 public IP', tone: 'accent' },
      { id: 'n1', title: 'Cross-AZ Link', sub: 'AZ-a → AZ-b', detail: '$0.01/GB cross-AZ', tone: 'warn' },
      { id: 'n2', title: 'NAT Gateway', sub: 'AZ-b SNAT', detail: '$0.045/GB processing', tone: 'danger' },
      { id: 'n3', title: 'IGW Hairpin', sub: 'Leaves VPC Edge', detail: 'Exits private fabric', tone: 'warn' },
      { id: 'n4', title: 'Amazon S3', sub: 'Same Region', detail: 'Gateway EP = $0/GB!', tone: 'ok' },
    ],
    edges: [
      { pill: '0.0.0.0/0 → NAT', tone: 'warn' },
      { pill: '+$0.01/GB AZ hop', tone: 'warn' },
      { pill: '+$0.045/GB NAT tax', tone: 'danger' },
      { pill: 'Bypassable via GW EP', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the route table: the private subnet in AZ-a lacks an S3 prefix-list route, so 0.0.0.0/0 sends 50 TB/month toward a NAT Gateway in AZ-b. Predict the FinOps and latency impact.',
      'Traffic crosses from AZ-a to AZ-b ($0.01/GB = $500/mo) before reaching the NAT Gateway, adding cross-AZ latency and a single-AZ blast radius.',
      'The NAT Gateway performs stateful Source NAT (SNAT) and bills $0.045/GB ($2,250/mo) just to hairpin out the Internet Gateway to S3 inside the exact same AWS region.',
      'Hairpin Tax ($2,750/mo wasted)! Attaching a free VPC Gateway Endpoint for S3 injects a prefix-list route directly on the Nitro VPC card, dropping NAT + cross-AZ transfer to $0.',
    ],
    verdictDetail: '50 TB × ($0.045/GB NAT + $0.01/GB cross-AZ) = $2,750/mo wasted vs. $0 VPC Gateway Endpoint.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Isolation & Trap',
  '3. Dataplane Action',
  '4. Cost & Verdict',
] as const;

const TONE_MAP: Record<NodeSpec['tone'], { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  neutral: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' },
};

export function NitroVpcDataplaneLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('virtio-vmexit');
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
        '.nv-anim-target',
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
    : preset.truth === 'zero-copy-offload'
    ? 'lab-banner--ok'
    : preset.truth === 'host-cpu-trap'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // Layout geometry for 5 nodes across 840x320 SVG with zero overlap
  const nodeXs = [18, 188, 358, 528, 698];
  const nodeW = 124;
  const nodeY = 112;
  const nodeH = 82;
  const arrowY = 153;

  return (
    <CustomLab
      title="AWS Nitro & VPC Overlay Dataplane Simulator"
      badge="Dataplane Lab · POE"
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

        {/* Dataplane SVG */}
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
            viewBox="0 0 840 320"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Dataplane hop diagram for ${preset.title}`}
          >
            <defs>
              <marker id="lab-nv-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-nv-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-nv-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-nv-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-nv-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
              Packet &amp; Offload Hop Trace (Step {step + 1} of {STEP_LABELS.length})
            </text>
            <text x="820" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Hardware Offload vs. Software Trap vs. Routing Hairpin
            </text>

            {/* Connectors and Edge-Label Pills (strictly clear of node rects) */}
            {preset.edges.map((edge, idx) => {
              const x1 = nodeXs[idx] + nodeW + 2;
              const x2 = nodeXs[idx + 1] - 4;
              const midX = (x1 + x2) / 2;
              const tm = TONE_MAP[edge.tone];
              const isAbove = idx % 2 === 0;
              const pillY = isAbove ? 64 : 216;
              const pillW = 148;
              const pillH = 24;
              const leaderY1 = isAbove ? pillY + pillH : pillY;
              const leaderY2 = arrowY;

              return (
                <g key={`edge-${idx}`} className="nv-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-nv-arr-${edge.tone})`}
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
                        fontSize="9.6"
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

            {/* 5 Dataplane Nodes */}
            {preset.nodes.map((node, idx) => {
              const x = nodeXs[idx];
              const activeTone = showEdgePills ? TONE_MAP[node.tone] : TONE_MAP.neutral;
              return (
                <g key={node.id} className="nv-anim-target">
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
                    fontSize="11"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 43}
                    textAnchor="middle"
                    fontSize="9.8"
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
                    fontSize="9"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspect path...'}
                  </text>
                </g>
              );
            })}

            {/* Bottom Telemetry Bar */}
            <rect
              x="20"
              y="258"
              width="800"
              height="40"
              rx="7"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text x="36" y="282" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              Host CPU Tax:{' '}
              <tspan fontWeight="700" fill="var(--accent)">
                {showDetail ? preset.hostCpuTax : '—'}
              </tspan>
            </text>
            <text x="242" y="282" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              Wire Overhead:{' '}
              <tspan fontWeight="700" fill="var(--purple)">
                {showDetail ? preset.wireOverhead : '—'}
              </tspan>
            </text>
            <text x="462" y="282" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              P99 / Flow:{' '}
              <tspan fontWeight="700" fill="var(--warn)">
                {showVerdict ? preset.p99Latency : '—'}
              </tspan>
            </text>
            <text x="652" y="282" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              50 TB Cost:{' '}
              <tspan fontWeight="700" fill="var(--danger)">
                {showVerdict ? preset.monthlyCost50Tb : '—'}
              </tspan>
            </text>
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'zero-copy-offload' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'zero-copy-offload' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'host-cpu-trap' ? 'var(--warn)' : 'var(--danger)',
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
