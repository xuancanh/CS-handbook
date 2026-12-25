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
  | 'l4-maglev-dsr'
  | 'cdn-cache-key-stampede'
  | 'privatelink-vs-tgw'
  | 'sidecar-vs-ebpf-mesh';

type PredictionChoice =
  | 'dsr-asymmetric-bypass'
  | 'origin-stampede'
  | 'cidr-or-tgw-bottleneck'
  | 'ebpf-tcp-bypass';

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
  dataplaneOutcome: string;
  hashOrCacheMetric: string;
  hopOrMemoryTax: string;
  securityBoundary: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'dsr-asymmetric-bypass': 'DSR Bypasses LB on Return',
  'origin-stampede': 'Cache Bust + Origin Stampede',
  'cidr-or-tgw-bottleneck': 'CIDR Clash / TGW Hairpin',
  'ebpf-tcp-bypass': 'eBPF Skips Duplicate TCP/IP',
};

const PRESETS: Record<PresetId, ScenarioPreset> = {
  'l4-maglev-dsr': {
    id: 'l4-maglev-dsr',
    shortLabel: '1. L4 Maglev + DSR',
    title: 'Layer 4 Maglev Consistent Hashing + Direct Server Return (DSR)',
    topologyLine: 'Client → ECMP Router → Maglev L4 Mux (GRE/IP-in-IP) → Backend VIP → Direct Return',
    questionStem:
      'A 40 Gbps video API uses a Layer 4 (L4) Network Load Balancer (NLB) with Maglev consistent hashing and Direct Server Return (DSR) instead of a Layer 7 (L7) proxy. When a backend sends a 40 Gbps response to the client, what happens at the load balancer?',
    truth: 'dsr-asymmetric-bypass',
    dataplaneOutcome: '~0 Gbps LB Egress',
    hashOrCacheMetric: 'Maglev M=65537 (<1% Churn)',
    hopOrMemoryTax: '1-Way GRE Encap (24 B)',
    securityBoundary: 'Client Source IP Preserved',
    nodes: [
      { id: 'n0', title: 'Client + ECMP', sub: '5-Tuple Hash', detail: 'SYN → VIP:443', tone: 'accent' },
      { id: 'n1', title: 'Maglev L4 Mux', sub: 'O(1) Lookup Table', detail: 'GRE wrap → B2', tone: 'purple' },
      { id: 'n2', title: 'Backend B2', sub: 'lo: VIP Alias', detail: 'Decapsulates packet', tone: 'ok' },
      { id: 'n3', title: 'Direct Return', sub: 'Bypass LB Egress', detail: '40 Gbps → Gateway', tone: 'ok' },
    ],
    edges: [
      { pill: 'ECMP to any Maglev', tone: 'accent' },
      { pill: 'GRE encap (no TCP term)', tone: 'purple' },
      { pill: 'DSR: VIP src → Client', tone: 'ok', dashed: true },
    ],
    stepSummaries: [
      'Inspect the L4 packet path: ingress requests carry small HTTP GET headers (~400 B), while responses carry 40 Gbps of video chunks. Predict what happens to return traffic under Direct Server Return (DSR).',
      'Border routers use Equal-Cost Multi-Path (ECMP) routing to spread 5-tuples across stateless Maglev nodes; each Maglev node hashes the 5-tuple into its prime-sized lookup table (M = 65537) so adding/removing a backend disrupts < 1% of active flows.',
      'Maglev does NOT terminate TCP or buffer payloads. It encapsulates the original packet in Generic Routing Encapsulation (GRE) or Geneve and forwards it to Backend B2, which binds the Virtual IP (VIP) on its loopback interface.',
      'DSR Bypasses LB on Return! Backend B2 replies directly through its default gateway with source IP = VIP, offloading 100% of the 40 Gbps egress bandwidth from the load balancer fleet.',
    ],
    verdictDetail:
      'Maglev stabilizes L4 backend selection across ECMP restarts while DSR keeps heavy response traffic off the load balancer.',
  },
  'cdn-cache-key-stampede': {
    id: 'cdn-cache-key-stampede',
    shortLabel: '2. CDN Cache-Key Storm',
    title: 'CDN Edge POP Query-String Cache Bust + Origin Shield Stampede',
    topologyLine: '10k Viral Clicks (?utm_click=...) → 40 Edge POPs Miss → Origin Collapse (503)',
    questionStem:
      'A Content Delivery Network (CDN) Edge Point of Presence (POP) includes every URL query parameter (?utm_source=..., ?fbclid=...) in its cache key without Request Collapsing or an Origin Shield. A campaign link goes viral with unique tracking IDs. What happens?',
    truth: 'origin-stampede',
    dataplaneOutcome: 'Origin 503 Stampede',
    hashOrCacheMetric: '4% Hit Ratio (Key Bust)',
    hopOrMemoryTax: '40× POP Miss Fan-Out',
    securityBoundary: 'Fix: Strip Params + Shield',
    nodes: [
      { id: 'n0', title: 'Viral Clients', sub: 'Unique ?fbclid=...', detail: '10k distinct URLs', tone: 'warn' },
      { id: 'n1', title: '40 Edge POPs', sub: 'Full Query Key', detail: '96% cache miss rate', tone: 'danger' },
      { id: 'n2', title: 'No Origin Shield', sub: 'No Singleflight', detail: '40 POPs miss together', tone: 'danger' },
      { id: 'n3', title: 'Origin ALB/DB', sub: 'Thundering Herd', detail: 'CPU 100% → HTTP 503', tone: 'danger' },
    ],
    edges: [
      { pill: 'Unique tracking params', tone: 'warn' },
      { pill: 'Independent cache misses', tone: 'danger' },
      { pill: '24x origin QPS surge', tone: 'danger', dashed: true },
    ],
    stepSummaries: [
      'Inspect the CDN caching pipeline: the same 2 MiB JSON/image object is requested across 40 global Edge POPs, each with a different ?fbclid= or ?utm_id= query token. Predict the origin impact.',
      'Because the Edge cache key hashes the raw query string, every single click produces a distinct cache key. Edge cache hit ratio collapses from 99% to ~4%.',
      'Without Edge Request Collapsing (singleflight) or a regional Origin Shield tier, concurrent misses across all 40 Edge POPs bypass caching and punch straight to the origin Application Load Balancer (ALB).',
      'Cache Bust + Origin Stampede! Fix by allowlisting cache-relevant query parameters at the Edge, enabling singleflight request collapsing, and placing an Origin Shield POP between Edge POPs and the origin.',
    ],
    verdictDetail:
      'Normalize tracking query parameters out of CDN cache keys and pair Request Collapsing with Origin Shielding.',
  },
  'privatelink-vs-tgw': {
    id: 'privatelink-vs-tgw',
    shortLabel: '3. PrivateLink vs. TGW',
    title: 'Overlapping VPC CIDRs: Peering / TGW Hairpin vs. PrivateLink Endpoint',
    topologyLine: 'Consumer VPC-A (10.0.0.0/16) → Overlapping Provider VPC-B (10.0.0.0/16)',
    questionStem:
      '200 Consumer Virtual Private Clouds (VPCs)—many with overlapping 10.0.0.0/16 Classless Inter-Domain Routing (CIDR) blocks—must call a Provider API without traversing the public internet. What happens if you try VPC Peering or a Transit Gateway (TGW) instead of AWS PrivateLink?',
    truth: 'cidr-or-tgw-bottleneck',
    dataplaneOutcome: 'PrivateLink Resolves Clash',
    hashOrCacheMetric: 'Peering: Non-Transitive',
    hopOrMemoryTax: 'TGW $0.02/GB + Cross-AZ',
    securityBoundary: 'Unidirectional Consumer→NLB',
    nodes: [
      { id: 'n0', title: 'Consumer VPC-A', sub: '10.0.0.0/16', detail: 'Calls local ENI IP', tone: 'accent' },
      { id: 'n1', title: 'VPC Peering', sub: 'CIDR Overlap Reject', detail: 'Fails + non-transitive', tone: 'danger' },
      { id: 'n2', title: 'Transit Gateway', sub: 'Central Hub + FW', detail: 'Cross-AZ hairpin tax', tone: 'warn' },
      { id: 'n3', title: 'PrivateLink ENI', sub: 'Hyperplane NAT', detail: 'Maps → Provider NLB', tone: 'ok' },
    ],
    edges: [
      { pill: '10.0.0.0/16 collision', tone: 'danger' },
      { pill: '$0.02/GB + hop latency', tone: 'warn', dashed: true },
      { pill: 'Asymmetric L4 NAT', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the multi-tenant VPC topology: Consumer VPC-A and Provider VPC-B both allocate 10.0.0.0/16. Predict why VPC Peering fails and how Transit Gateway compares to PrivateLink.',
      'VPC Peering immediately rejects overlapping CIDR blocks (ambiguous longest-prefix routing) and is strictly non-transitive (A↔B↔C cannot route A→C), requiring N(N−1)/2 links for full meshes.',
      'A Transit Gateway solves transitivity for disjoint CIDRs, but routing consumer-to-provider SaaS traffic through a central TGW + inspection firewall adds cross-AZ hops, $0.02/GB processing fees, and still breaks on overlapping 10.0.0.0/16 blocks.',
      'CIDR Clash / TGW Hairpin Avoided via PrivateLink! PrivateLink injects an Elastic Network Interface (ENI) inside Consumer VPC-A and uses Nitro/Hyperplane L4 NAT to reach Provider NLB—tolerating overlapping CIDRs with strictly unidirectional Consumer → Provider access.',
    ],
    verdictDetail:
      'Use PrivateLink (Interface Endpoints) for asymmetric consumer-to-service SaaS exposure across overlapping CIDRs; reserve TGW for disjoint multi-VPC hub routing.',
  },
  'sidecar-vs-ebpf-mesh': {
    id: 'sidecar-vs-ebpf-mesh',
    shortLabel: '4. Sidecar vs. eBPF Mesh',
    title: 'Envoy Sidecar TCP Stack Tax vs. Cilium eBPF & Istio Ambient Mesh',
    topologyLine: 'App Pod A → iptables + Sidecar Envoy (4× TCP/IP) vs. eBPF sockops / ztunnel',
    questionStem:
      'Every Pod in a 2,000-pod Kubernetes cluster runs an Envoy sidecar for SPIFFE mutual TLS (mTLS) and routing, incurring 4 TCP/IP stack traversals per RPC and ~80 MiB RAM per pod. What does switching to Cilium eBPF socket bypass or Istio Ambient Mesh (ztunnel + Waypoint) change?',
    truth: 'ebpf-tcp-bypass',
    dataplaneOutcome: 'Zero Per-Pod Sidecar RAM',
    hashOrCacheMetric: '4× TCP → eBPF Sockmap',
    hopOrMemoryTax: '-160 GiB Cluster RAM',
    securityBoundary: 'SPIFFE mTLS via ztunnel',
    nodes: [
      { id: 'n0', title: 'App Pod A', sub: 'sendmsg() Syscall', detail: 'Emits plaintext RPC', tone: 'accent' },
      { id: 'n1', title: 'iptables + Envoy', sub: '4x TCP/IP Tax', detail: 'Sidecar: 160 GiB RAM', tone: 'danger' },
      { id: 'n2', title: 'eBPF / ztunnel', sub: 'sockops + Node L4', detail: 'Kernel splice + mTLS', tone: 'ok' },
      { id: 'n3', title: 'Waypoint L7', sub: 'On-Demand Envoy', detail: 'Only for L7 retries', tone: 'purple' },
    ],
    edges: [
      { pill: 'Sidecar loop overhead', tone: 'danger', dashed: true },
      { pill: 'Kernel sk_msg bypass', tone: 'ok' },
      { pill: 'Optional L7 HBONE', tone: 'purple', dashed: true },
    ],
    stepSummaries: [
      'Inspect pod-to-pod RPC traversal: under traditional sidecars, traffic leaves App A via lo/eth0, hits iptables REDIRECT into Envoy A, crosses the host network to Envoy B, and re-enters iptables to App B. Predict the eBPF/Ambient improvement.',
      'Traditional sidecars serialize every RPC through 4 full kernel TCP/IP traversals plus user-space context switches, burning ~160 GiB of Envoy memory across 2,000 pods and adding 1.5–3.0 ms to p99 latency.',
      'Extended Berkeley Packet Filter (eBPF) sockops/sk_msg programs splice socket buffers in kernel space (skipping iptables and redundant TCP/IP framing), while Istio Ambient Mesh moves SPIFFE mTLS into a shared per-node Rust ztunnel.',
      'eBPF Skips Duplicate TCP/IP! Per-pod sidecar memory drops to zero, L4 mTLS runs in a lightweight node-level ztunnel over HTTP-Based Overlay Network Environment (HBONE), and heavy Envoy L7 Waypoint proxies run only where L7 policy requires them.',
    ],
    verdictDetail:
      'eBPF socket splicing and Ambient ztunnel/Waypoint separation eliminate the per-pod sidecar RAM and duplicate TCP/IP tax while preserving SPIFFE mTLS.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Packet / Key State',
  '3. Dataplane Path',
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

export function CloudLbMeshRoutingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('l4-maglev-dsr');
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
        '.cnm-anim-target',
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

  const isPositiveOutcome =
    preset.truth === 'dsr-asymmetric-bypass' || preset.truth === 'ebpf-tcp-bypass';
  const bannerClass = !showVerdict
    ? ''
    : isPositiveOutcome
    ? 'lab-banner--ok'
    : preset.truth === 'cidr-or-tgw-bottleneck'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // 4-node layout across 840x272 SVG with explicit clearance for edge pills above/below
  const nodeXs = [24, 232, 440, 648];
  const nodeW = 164;
  const nodeY = 98;
  const nodeH = 88;
  const arrowY = 142;

  return (
    <CustomLab
      title="Cloud Load Balancing, CDN Caching & Service Mesh Simulator"
      badge="Networking Lab · POE"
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

        {/* Packet & Routing SVG */}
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
            aria-label={`Cloud networking dataplane trace for ${preset.title}`}
          >
            <defs>
              <marker id="lab-cnm-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-cnm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-cnm-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-cnm-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-cnm-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
              Packet &amp; Control-Plane Trace (Step {step + 1} of {STEP_LABELS.length})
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
              const pillY = isAbove ? 52 : 204;
              const pillW = 166;
              const pillH = 26;
              const leaderY1 = isAbove ? pillY + pillH : pillY;

              return (
                <g key={`edge-${idx}`} className="cnm-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-cnm-arr-${edge.tone})`}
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
                        fontSize="9.3"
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
                <g key={node.id} className="cnm-anim-target" opacity={active ? 1 : 0.78}>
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
                    fontSize="11.2"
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
                    fontSize="9.6"
                    fontWeight="600"
                    fill={tm.text}
                  >
                    {node.sub}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 67}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspecting hop...'}
                  </text>
                </g>
              );
            })}

            <text x="22" y="253" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              Invariant: Keep hot-path packets off user-space proxies &amp; origins unless L7 inspection or origin miss truly requires it.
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
              Dataplane Outcome
            </div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.dataplaneOutcome : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Hash / Cache Metric
            </div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.hashOrCacheMetric : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Encap / Memory Tax
            </div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.hopOrMemoryTax : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Identity / Trust Model
            </div>
            <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.securityBoundary : 'Pending Step 4'}
            </div>
          </div>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && isPositiveOutcome && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !isPositiveOutcome && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'cidr-or-tgw-bottleneck' ? 'var(--warn)' : 'var(--danger)',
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
