import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { CloudLbMeshRoutingLab } from './labs/CloudLbMeshRoutingLab';

function PrivateVpcConnectivitySvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-transitive VPC Peering, Transit Gateway hub-and-spoke routing, and PrivateLink asymmetric interface endpoints"
    >
      <defs>
        <marker id="vpc-conn-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="vpc-conn-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Column 1: VPC Peering */}
      <rect x="10" y="10" width="262" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="141" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        1. VPC Peering (Mesh)
      </text>
      <text x="141" y="48" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        1-to-1 route table links · N(N−1)/2
      </text>

      <rect x="28" y="64" width="100" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="78" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        VPC A
      </text>
      <text x="78" y="98" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10.1.0.0/16
      </text>

      <rect x="154" y="64" width="100" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="204" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        VPC B
      </text>
      <text x="204" y="98" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10.2.0.0/16
      </text>

      <line x1="128" y1="86" x2="154" y2="86" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="91" y="132" width="100" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="141" y="151" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        VPC C
      </text>
      <text x="141" y="166" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10.3.0.0/16
      </text>

      <line x1="186" y1="108" x2="162" y2="132" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="94" y1="108" x2="118" y2="132" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="72" y="126" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        A→C Blocked!
      </text>

      <rect x="24" y="188" width="234" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="141" y="204" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Non-transitive · No CIDR overlap
      </text>
      <text x="141" y="218" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Zero extra hop fee ($0.01/GB cross-AZ)
      </text>

      {/* Column 2: Transit Gateway */}
      <rect x="289" y="10" width="262" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="420" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        2. Transit Gateway (Hub)
      </text>
      <text x="420" y="48" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Transitive L3 router · O(N) links
      </text>

      <rect x="307" y="64" width="96" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="355" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Spoke VPC A
      </text>
      <text x="355" y="96" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10.1.0.0/16
      </text>

      <rect x="437" y="64" width="96" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="485" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Spoke VPC C
      </text>
      <text x="485" y="96" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10.3.0.0/16
      </text>

      <rect x="336" y="128" width="168" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="420" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Transit Gateway (TGW)
      </text>
      <text x="420" y="164" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Route Domains + FW
      </text>

      <line x1="355" y1="104" x2="386" y2="128" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#vpc-conn-arr-warn)" />
      <line x1="454" y1="128" x2="485" y2="104" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#vpc-conn-arr-warn)" />

      <rect x="303" y="188" width="234" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="420" y="204" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        $0.02/GB TGW tax + disjoint CIDRs
      </text>
      <text x="420" y="218" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Ideal for east-west corporate &amp; VPN hubs
      </text>

      {/* Column 3: PrivateLink */}
      <rect x="568" y="10" width="262" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="699" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. PrivateLink Endpoint
      </text>
      <text x="699" y="48" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Asymmetric SaaS exposure · Overlap OK
      </text>

      <rect x="584" y="64" width="104" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="636" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Consumer VPC
      </text>
      <text x="636" y="96" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        10.0.0.0/16
      </text>
      <text x="636" y="109" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Local ENI: 10.0.1.8
      </text>

      <rect x="712" y="64" width="104" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="764" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Provider VPC
      </text>
      <text x="764" y="96" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        10.0.0.0/16 (Same!)
      </text>
      <text x="764" y="109" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Provider NLB Target
      </text>

      <line x1="688" y1="90" x2="710" y2="90" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#vpc-conn-arr-ok)" />

      <rect x="588" y="132" width="222" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="699" y="149" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--purple)">
        Hyperplane / Nitro L4 NAT
      </text>
      <text x="699" y="164" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Unidirectional: Provider CANNOT initiate
      </text>

      <rect x="582" y="188" width="234" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="699" y="204" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        1000s of Consumers · Zero Route Clash
      </text>
      <text x="699" y="218" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        $0.01/GB + zero Internet Gateway exposure
      </text>
    </svg>
  );
}

function SidecarVsEbpfAmbientSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of traditional Envoy sidecar mesh incurring four TCP/IP traversals per RPC versus eBPF sockops bypass and Istio Ambient Mesh ztunnel plus optional Waypoint proxy"
    >
      <defs>
        <marker id="mesh-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="mesh-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: Sidecar Mesh */}
      <rect x="10" y="8" width="820" height="102" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Traditional Sidecar Service Mesh — 4× Kernel TCP/IP Traversals + Per-Pod Envoy RAM
      </text>

      <rect x="26" y="42" width="118" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="85" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        App Pod A
      </text>
      <text x="85" y="82" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Plaintext RPC
      </text>

      <line x1="144" y1="69" x2="188" y2="69" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#mesh-arr-danger)" />
      <text x="166" y="59" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        iptables
      </text>

      <rect x="192" y="42" width="154" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="269" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Sidecar Envoy A
      </text>
      <text x="269" y="79" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        TCP #1 → #2 + mTLS
      </text>
      <text x="269" y="91" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        ~80 MiB RAM/Pod
      </text>

      <line x1="346" y1="69" x2="424" y2="69" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#mesh-arr-danger)" />
      <text x="385" y="59" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Node Wire (mTLS)
      </text>

      <rect x="428" y="42" width="154" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="505" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Sidecar Envoy B
      </text>
      <text x="505" y="79" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        TCP #3 → #4 + Decap
      </text>
      <text x="505" y="91" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        ~80 MiB RAM/Pod
      </text>

      <line x1="582" y1="69" x2="626" y2="69" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#mesh-arr-danger)" />
      <text x="604" y="59" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        lo
      </text>

      <rect x="630" y="42" width="184" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="722" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        App Pod B
      </text>
      <text x="722" y="81" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        +1.5–3 ms p99 + 160 GiB/2k pods
      </text>

      {/* Bottom: eBPF + Ambient Mesh */}
      <rect x="10" y="124" width="820" height="104" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="145" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Cilium eBPF Socket Splice &amp; Istio Ambient Mesh (Shared Node ztunnel + Optional L7 Waypoint)
      </text>

      <rect x="26" y="158" width="126" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="89" y="180" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        App Pod A
      </text>
      <text x="89" y="197" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero Sidecar Container
      </text>

      <line x1="152" y1="186" x2="218" y2="186" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mesh-arr-ok)" />
      <text x="185" y="176" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        eBPF sockmap
      </text>

      <rect x="220" y="158" width="194" height="56" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="317" y="178" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Per-Node ztunnel (Rust)
      </text>
      <text x="317" y="194" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        SPIFFE mTLS over HBONE
      </text>
      <text x="317" y="207" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        1 shared DaemonSet/node
      </text>

      <line x1="414" y1="186" x2="478" y2="186" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mesh-arr-ok)" />
      <text x="446" y="176" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L4 Fast Path
      </text>

      <rect x="482" y="158" width="174" height="56" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeDasharray="4 3" />
      <text x="569" y="178" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Optional L7 Waypoint
      </text>
      <text x="569" y="194" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Envoy (If L7 Policy)
      </text>
      <text x="569" y="207" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Skipped for pure L4 mTLS
      </text>

      <line x1="656" y1="186" x2="692" y2="186" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mesh-arr-ok)" />

      <rect x="696" y="158" width="118" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="755" y="180" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        App Pod B
      </text>
      <text x="755" y="197" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct Socket
      </text>
    </svg>
  );
}

export const privateVpcAndServiceMeshTopic: Topic = {
  id: 'private-vpc-and-service-mesh',
  number: '5.2',
  title: 'Private VPC Connectivity, Service Mesh & eBPF Dataplanes',
  summary:
    'Comparing VPC Peering, Transit Gateway (TGW), and PrivateLink asymmetric endpoints; Envoy xDS control plane and SPIFFE mutual TLS; the Sidecar TCP tax vs. Cilium eBPF sockops and Istio Ambient Mesh; and interactive CloudLbMeshRoutingLab.',
  status: 'ready',
  sections: [
    {
      id: 'private-vpc-peering-tgw-privatelink',
      number: '5.2.1',
      title: 'Private VPC Connectivity: Peering vs. Transit Gateway vs. PrivateLink',
      depth: 'internals',
      summary:
        'Why VPC Peering hits an O(N²) non-transitive wall and breaks on overlapping CIDRs, when Transit Gateway hub routing makes sense, and how PrivateLink asymmetric endpoints solve multi-tenant SaaS connectivity via Hyperplane NAT.',
      prerequisites: ['cloud-01-nitro-vpc', '5.1.1'],
      terms: [
        'VPC Peering',
        'Transit Gateway (TGW)',
        'AWS PrivateLink (Interface Endpoint)',
        'Asymmetric Endpoint NAT',
      ],
      slides: [
        {
          id: 'vpc-peering-non-transitivity-and-cidr-overlap',
          title: 'VPC Peering Limits: Non-Transitivity & CIDR Collisions',
          subtitle:
            'Why peering 50 Virtual Private Clouds (VPCs) demands 1,225 links—and still fails whenever acquired teams share 10.0.0.0/16',
          tag: 'Internals · VPC Topology',
          fragments: 2,
          takeaway:
            'VPC Peering is strictly non-transitive and rejects overlapping Classless Inter-Domain Routing (CIDR) ranges, turning enterprise multi-VPC growth into an O(N²) routing management and CIDR-planning bottleneck.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{ borderColor: 'var(--border-strong)', background: 'var(--bg-elevated)', padding: '0.6rem 0.8rem' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Key Terms: VPC, CIDR &amp; VPC Peering
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  A <strong>VPC (Virtual Private Cloud)</strong> is an isolated private network inside a cloud provider.
                  Each VPC owns an IP address block written in{' '}
                  <strong>CIDR (Classless Inter-Domain Routing)</strong> notation—for example,{' '}
                  <code>10.1.0.0/16</code> means the first 16 bits are fixed and the remaining 16 bits give 65,536
                  private IPs. <strong>VPC Peering</strong> creates a direct 1-to-1 private routing link between two
                  VPCs so workloads communicate over private IPs without touching the public internet.
                </p>
              </div>
              <PrivateVpcConnectivitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Non-Transitivity &amp; O(N²) Mesh Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If VPC A peers with B, and B peers with C, packets from A cannot hop through B to reach C.
                      Connecting <code>N = 50</code> VPCs full-mesh requires <code>50 × 49 / 2 = 1,225</code> peering
                      connections and manual route-table entries—each subject to per-VPC peering quotas (typically 125).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Overlapping CIDR Blockers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Both VPC Peering and standard Transit Gateway routing require disjoint IP blocks because Layer 3
                      longest-prefix routing cannot disambiguate two <code>10.0.0.0/16</code> subnets across B2B
                      customers or acquired subsidiaries.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>1. Walking through Column 1 of the diagram:</strong> Look at VPC A (<code>10.1.0.0/16</code>),
                VPC B (<code>10.2.0.0/16</code>), and VPC C (<code>10.3.0.0/16</code>). Even when A peers with B and B
                peers with C, the dashed red line marks <code>A → C Blocked!</code> because cloud VPC Peering is
                strictly non-transitive—there is no multi-hop router inside B forwarding A’s packets onward to C.
              </p>
              <p>
                <strong>2. Why it scales badly yet stays cheap:</strong> Connecting <code>N</code> VPCs requires{' '}
                <code>N(N − 1) / 2</code> separate links (1,225 links for 50 VPCs). Worse, if two teams independently
                chose the default <code>10.0.0.0/16</code> CIDR, peering refuses to activate because route tables cannot
                decide which VPC owns <code>10.0.1.5</code>.
              </p>
              <p>
                <strong>3. When VPC Peering is still the right choice:</strong> Recall from Chapter 2 (
                <code>cloud-01-nitro-vpc</code>) that VPC Peering executes directly inside Nitro’s distributed IP Mapping
                Service with no central bottleneck router. Traffic incurs <strong>$0.00/GB</strong> intra-AZ and{' '}
                <strong>$0.01/GB</strong> cross-AZ—making Peering unbeatable for a small, disjoint pair of
                high-bandwidth VPCs (such as an analytics lake VPC and a compute VPC).
              </p>
            </>
          ),
          terms: ['VPC Peering'],
        },
        {
          id: 'tgw-hub-vs-privatelink-hyperplane',
          title: 'Transit Gateway (TGW) Hub vs. PrivateLink Asymmetric Endpoints',
          subtitle:
            'Choosing between L3 hub-and-spoke transitive routing and unidirectional Elastic Network Interface (ENI) service publishing',
          tag: 'Internals · Hyperplane & Routing',
          fragments: 2,
          takeaway:
            'Use Transit Gateway for transitive east-west L3 routing across disjoint corporate VPCs and VPNs; use PrivateLink to expose specific TCP services to thousands of consumer VPCs with overlapping CIDRs and one-way initiation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      TGW (Transit Gateway): O(N) Hub + Egress Tax
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>TGW (Transit Gateway)</strong> is a managed central Layer 3 cloud router acting as a
                      hub. Attaching 50 VPCs replaces 1,225 peering links with <code>50</code> attachments and supports
                      segmented route tables (Prod vs. Dev) plus central firewalls. Tradeoff: an extra{' '}
                      <strong>~$0.02/GB</strong> TGW data-processing fee, hourly attachment fees, and potential
                      cross-AZ hops if inspection appliances sit in one AZ.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      PrivateLink (GCP PSC): Asymmetric Endpoint NAT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>PrivateLink</strong> (or GCP Private Service Connect) publishes a single service privately
                      by placing an <strong>ENI (Elastic Network Interface)</strong>—a virtual network card with a local
                      private IP—inside the Consumer VPC. AWS Hyperplane performs L4 Network Address Translation (
                      <strong>NAT</strong>) straight to the Provider NLB, bypassing Internet Gateways (
                      <strong>IGW</strong>), allowing identical <code>10.0.0.0/16</code> CIDRs, and enforcing strict
                      one-way Consumer → Provider initiation.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Asymmetric Security & Blast-Radius Isolation">
                Because PrivateLink exposes only a single Provider NLB service port via Hyperplane L4 NAT (and not full
                L3 subnet routing), a compromised Provider pod cannot open a TCP connection back into Consumer databases.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>1. Walking through Columns 2 and 3 of the previous diagram:</strong> In <strong>Column 2</strong>
                , Spoke VPC A (<code>10.1.0.0/16</code>) and Spoke VPC C (<code>10.3.0.0/16</code>) attach to a central{' '}
                <strong>Transit Gateway (TGW)</strong>. TGW forwards packets transitively between spokes in{' '}
                <code>O(N)</code> attachments, making it ideal for internal enterprise networks, shared VPNs, and AWS
                Direct Connect hubs where a central IP Address Management (IPAM) system guarantees disjoint CIDRs.
              </p>
              <p>
                <strong>2. Why PrivateLink (Column 3) wins for B2B / SaaS:</strong> Notice that both Consumer VPC and
                Provider VPC use <code>10.0.0.0/16</code>. Instead of merging their IP route tables, the Consumer talks
                to a local <strong>ENI</strong> (<code>10.0.1.8</code>) inside its own subnet, and Hyperplane rewrites
                the packet’s Layer 4 address straight to the Provider NLB. The Provider cannot initiate traffic back
                because Hyperplane only translates return packets for existing Consumer-initiated flows.
              </p>
              <p>
                <strong>3. Cost &amp; Scale Sizing Example:</strong> Suppose a SaaS telemetry platform ingests{' '}
                <code>500 TB/month</code> from 400 enterprise customer VPCs. With PrivateLink, customers keep their own{' '}
                <code>10.0.0.0/16</code> CIDRs and pay <code>~$0.01/GB</code> endpoint processing without touching the
                public internet. Pushing that same traffic through a shared TGW + firewall appliance would cost{' '}
                <code>2×</code> to <code>4×</code> in per-GB processing fees and fail immediately on the first customer
                CIDR collision.
              </p>
            </>
          ),
          terms: [
            'Transit Gateway (TGW)',
            'AWS PrivateLink (Interface Endpoint)',
            'Asymmetric Endpoint NAT',
          ],
          references: [
            {
              label: 'AWS PrivateLink and Hyperplane Distributed L4 NAT Architecture',
              authors: 'Amazon Web Services',
              venue: 'AWS Networking Whitepaper / re:Invent Systems Talk',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-private-vpc-connectivity',
          title: 'Diagnostic Check: Peering vs. Transit Gateway vs. PrivateLink',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'PrivateLink (Interface Endpoints) handles overlapping customer CIDRs and unidirectional SaaS service exposure cleanly without opening full L3 VPC routing.',
          visual: (
            <CheckQuestion
              scenario="Your company sells a hosted vector-database API inside Provider VPC (10.0.0.0/16) to 300 external enterprise customers running on the same cloud Region. Many customers also use 10.0.0.0/16 in their Consumer VPCs, require zero traffic over the public internet, and mandate that the Provider VPC can NEVER initiate connections back into customer subnets."
              prompt="Which private VPC connectivity pattern satisfies overlapping CIDRs, 300-tenant scale, and strict unidirectional initiation?"
              options={[
                {
                  id: 'a',
                  label: 'AWS PrivateLink (VPC Interface Endpoint) fronting the Provider NLB with Hyperplane NAT',
                  detail: 'Maps a local Consumer ENI IP directly to the Provider NLB without shared L3 routing or CIDR uniqueness.',
                },
                {
                  id: 'b',
                  label: 'Full-mesh VPC Peering between the Provider VPC and all 300 Consumer VPCs',
                  detail: 'VPC Peering automatically rewrites overlapping 10.0.0.0/16 CIDRs and supports 300 peers.',
                },
                {
                  id: 'c',
                  label: 'Attaching all 300 Consumer VPCs and the Provider VPC to a single Transit Gateway route table',
                  detail: 'Transit Gateway permits identical 10.0.0.0/16 CIDRs across every spoke attachment.',
                },
                {
                  id: 'd',
                  label: 'Routing all 300 Consumer VPCs through a shared NAT Gateway and Internet Gateway (IGW)',
                  detail: 'IGW routes stay strictly private inside the Region without traversing public IPs.',
                },
              ]}
              correctId="a"
              explanation="VPC Peering (b) rejects overlapping 10.0.0.0/16 CIDRs, hits per-VPC peering limits (~125), and allows bidirectional L3 connectivity unless locked down per SG. Transit Gateway (c) also cannot route overlapping CIDRs in a single route domain without heavy NAT workarounds and opens transitive spoke paths. NAT Gateway + IGW (d) leaves the private VPC fabric onto public endpoints. PrivateLink (a) places a local ENI in each Consumer VPC mapped via L4 NAT to the Provider NLB—handling overlapping CIDRs, 1,000s of consumers, and strict unidirectional Consumer → Provider flow initiation."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of the scenario:</strong> Look closely at the three hard constraints: (1) 300
                independent external customer VPCs, (2) overlapping <code>10.0.0.0/16</code> CIDRs, and (3) strict
                unidirectional Consumer → Provider initiation with zero public internet traversal.
              </p>
              <p>
                <strong>Why each option is right or wrong:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option (a) is correct:</strong> AWS PrivateLink drops a local ENI inside each Consumer VPC and
                  maps traffic via Hyperplane L4 NAT straight to the Provider NLB. Consumers never share route tables
                  with the Provider (so identical <code>10.0.0.0/16</code> blocks work seamlessly), thousands of
                  consumers can attach, and the Provider cannot initiate outbound flows back into Consumer subnets.
                </li>
                <li>
                  <strong>Option (b) is false:</strong> VPC Peering strictly forbids overlapping CIDRs, hits a ~125-peer
                  quota per VPC well before 300 customers, and exposes bidirectional L3 routing unless tightly
                  firewalled.
                </li>
                <li>
                  <strong>Option (c) is false:</strong> A single Transit Gateway route table also cannot disambiguate
                  duplicate <code>10.0.0.0/16</code> prefixes across 300 spokes, and TGW is transitive by default.
                </li>
                <li>
                  <strong>Option (d) is false:</strong> An Internet Gateway (IGW) routes traffic over public IP space,
                  violating the zero-public-internet requirement.
                </li>
              </ul>
              <p>
                Keep Transit Gateway in mind for <strong>internal</strong> multi-VPC + Direct Connect / Site-to-Site VPN
                topologies where corporate IPAM enforces non-overlapping CIDRs across teams.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'service-mesh-ebpf-ambient-and-lab',
      number: '5.2.2',
      title: 'Service Mesh (xDS, SPIFFE mTLS), eBPF Ambient Mesh & Synthesis Lab',
      depth: 'sota',
      summary:
        'Envoy xDS dynamic configuration streams, SPIFFE SVID workload identity and mTLS rotation, the sidecar 4× TCP/IP traversal tax, Cilium eBPF socket splicing & Istio Ambient Mesh (ztunnel + Waypoint), interactive CloudLbMeshRoutingLab, and Staff synthesis check.',
      prerequisites: ['5.1.2', '5.2.1'],
      terms: [
        'Envoy xDS Control Plane',
        'SPIFFE / SVID mTLS',
        'eBPF Socket Splice (sockops)',
        'Istio Ambient Mesh (ztunnel / Waypoint)',
      ],
      slides: [
        {
          id: 'envoy-xds-and-spiffe-mtls',
          title: 'Service Mesh Control Plane: Envoy xDS & SPIFFE mTLS Identity',
          subtitle:
            'Decoupling dynamic endpoint discovery and short-lived cryptographic identity from live proxy packet forwarding',
          tag: 'SOTA · Control Plane & Zero Trust',
          fragments: 0,
          takeaway:
            'Envoy xDS streams Listener/Route/Cluster/Endpoint configs and SPIFFE X.509 SVIDs asynchronously over gRPC so data-plane proxies stay statically stable even if the mesh control plane restarts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{ borderColor: 'var(--border-strong)', background: 'var(--bg-elevated)', padding: '0.6rem 0.8rem' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Key Terms: xDS, SPIFFE &amp; mTLS
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong>xDS (Extensible Discovery Service)</strong> is Envoy’s suite of dynamic gRPC APIs that push
                  live ports, routing rules, healthy Pod IPs, and TLS keys into running proxies with zero restarts.{' '}
                  <strong>SPIFFE (Secure Production Identity Framework for Everyone)</strong> assigns every workload a
                  cryptographic URI name (e.g., <code>spiffe://prod/ns/api</code>) inside a short-lived X.509
                  certificate called an <strong>SVID</strong>. Using these certificates,{' '}
                  <strong>mTLS (Mutual TLS)</strong> makes <em>both</em> the client and server proxies verify each
                  other’s identity before any application data flows.
                </p>
              </div>
              <SequenceDiagram
                title="Envoy xDS Config Streaming & SPIFFE SVID Mutual TLS Handshake"
                actors={[
                  { id: 'cp', label: 'Mesh Control Plane', sublabel: 'istiod / xDS + CA' },
                  { id: 'pa', label: 'Proxy A (Client)', sublabel: 'spiffe://prod/ns/api' },
                  { id: 'pb', label: 'Proxy B (Server)', sublabel: 'spiffe://prod/ns/pay' },
                  { id: 'app', label: 'Payments App', sublabel: 'localhost:8080' },
                ]}
                steps={[
                  {
                    from: 'cp',
                    to: 'pa',
                    label: '1. xDS Stream (CDS/EDS/RDS/LDS)',
                    detail: 'Pushes healthy backend pod IPs (Endpoint Discovery) + retry/timeout budgets over incremental gRPC.',
                    cost: 'Async gRPC',
                    kind: 'normal',
                  },
                  {
                    from: 'cp',
                    to: 'pb',
                    label: '2. Secret Discovery (SDS) SVID',
                    detail: 'Mints 24-hour X.509 SPIFFE Verifiable Identity Document (SVID) certs into proxy RAM—never written to disk.',
                    kind: 'normal',
                  },
                  {
                    from: 'pa',
                    to: 'pb',
                    label: '3. Mutual TLS (mTLS) Handshake',
                    detail: 'Both proxies present X.509 SVIDs; Proxy B authorizes SAN URI spiffe://prod/ns/api before forwarding.',
                    cost: 'TLS 1.3',
                    kind: 'normal',
                  },
                  {
                    from: 'pb',
                    to: 'app',
                    label: '4. Localhost Loopback Delivery',
                    detail: 'App code stays TLS-unaware while every east-west hop is encrypted, authenticated, and traced.',
                    kind: 'return',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>1. Walking through Steps 1–4:</strong> In Step 1, the control plane (e.g., <code>istiod</code>)
                asynchronously streams routing rules and healthy backend IPs over gRPC to Proxy A. In Step 2, Secret
                Discovery Service (SDS) rotates 24-hour SPIFFE SVID certificates directly in proxy memory. In Step 3,
                Proxy A and Proxy B authenticate each other via TLS 1.3 mTLS and check authorization policies on the
                SPIFFE URI before forwarding bytes over localhost in Step 4.
              </p>
              <p>
                <strong>2. The four core xDS APIs:</strong>
              </p>
              <ul>
                <li>
                  <strong>LDS</strong> (Listener Discovery Service): binds ports and TLS/HTTP filter chains.
                </li>
                <li>
                  <strong>RDS</strong> (Route Discovery Service): maps <code>Host</code> + path prefixes + header splits
                  (e.g., canary 5% traffic) to upstream clusters.
                </li>
                <li>
                  <strong>CDS</strong> (Cluster Discovery Service): defines circuit breakers, outlier ejection, and load
                  balancing algorithms (Power-of-Two-Choices least-request).
                </li>
                <li>
                  <strong>EDS</strong> (Endpoint Discovery Service): streams real-time healthy Pod IPs as Kubernetes{' '}
                  <code>EndpointSlices</code> change—preserving <strong>Static Stability</strong> so live traffic keeps
                  flowing using cached maps even if <code>istiod</code> restarts!
                </li>
              </ul>
            </>
          ),
          terms: ['Envoy xDS Control Plane', 'SPIFFE / SVID mTLS'],
          references: [
            {
              label: 'SPIFFE: Secure Production Identity Framework for Everyone (X.509-SVID Specification)',
              authors: 'CNCF SPIFFE Project',
              venue: 'CNCF Graduated Specification',
              year: 2024,
            },
            {
              label: 'Envoy Proxy xDS Protocol (LDS / RDS / CDS / EDS / SDS)',
              authors: 'Envoy Proxy Authors',
              venue: 'CNCF Envoy Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'sidecar-tcp-tax-vs-ebpf-ambient-mesh',
          title: 'The Sidecar TCP Tax vs. Cilium eBPF & Istio Ambient Mesh',
          subtitle:
            'Eliminating four redundant TCP/IP traversals and per-pod Envoy RAM using kernel eBPF socket maps and Ambient proxies',
          tag: 'SOTA · 2024–2026 Dataplanes',
          fragments: 2,
          takeaway:
            'Cilium eBPF sockops bypasses iptables and duplicate TCP/IP stacks in kernel space, while Istio Ambient Mesh splits L4 mTLS (per-node Rust ztunnel over HBONE) from optional L7 Envoy Waypoint proxies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SidecarVsEbpfAmbientSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <MetricChart
                    title="Service Mesh Memory Overhead Across 2,000 Pods (GiB, Lower is Better)"
                    defaultScale="linear"
                    items={[
                      {
                        label: 'Envoy Sidecar Mesh (2,000 × 80 MiB)',
                        sublabel: '1 user-space Envoy per Pod + iptables redirect',
                        value: 160,
                        displayValue: '160 GiB',
                        tone: 'danger',
                      },
                      {
                        label: 'Istio Ambient (Node ztunnel + L7 Waypoints)',
                        sublabel: '1 Rust ztunnel/node + shared namespace Waypoints',
                        value: 18,
                        displayValue: '~18 GiB',
                        tone: 'ok',
                      },
                      {
                        label: 'Cilium eBPF Host-Proxy / Socket Bypass',
                        sublabel: 'Kernel sockops/sk_msg + per-node SPIFFE agent',
                        value: 6,
                        displayValue: '~6 GiB',
                        tone: 'teal',
                      },
                    ]}
                    footnote="A sidecar proxy runs a separate helper container inside every Pod, so RAM scales linearly with total pod count; Ambient and eBPF dataplanes scale with node count and active L7-policy namespaces."
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How eBPF &amp; Ambient Cut the Dataplane Tax
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      1. <strong>Cilium eBPF (Extended Berkeley Packet Filter):</strong> Sandboxed programs run safely
                      inside the Linux kernel. Using <code>sockops</code> and <code>sk_msg</code> socket hooks, eBPF
                      splices bytes directly between co-located pod socket queues, skipping slow <code>iptables</code>{' '}
                      chain walks and redundant TCP/IP traversals.
                    </p>
                    <p style={{ margin: '0.45rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      2. <strong>Istio Ambient Mesh (Graduated 2024):</strong> Separates L4 mTLS encryption into a
                      lightweight per-node Rust Zero-Trust Tunnel (<code>ztunnel</code>) tunneling over HTTP-Based
                      Overlay Network Environment (<strong>HBONE</strong>, HTTP/2 <code>CONNECT</code> on port
                      15008)—invoking heavy Envoy L7 <strong>Waypoint</strong> proxies only for namespaces needing L7
                      retries, header routing, or Wasm filters.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>1. Walking through Panel A vs. Panel B:</strong> In <strong>Panel A (Sidecar Mesh)</strong>,
                every single Kubernetes Pod runs its own Envoy helper container. An RPC from App Pod A to App Pod B
                gets hijacked by <code>iptables</code> into Sidecar Envoy A (TCP traversal #1), re-sent across the node
                network (TCP #2), intercepted into Sidecar Envoy B (TCP #3), and looped back into App Pod B (TCP #4).
                At 2,000 pods × ~80 MiB each, proxies alone burn <code>160 GiB</code> of RAM and add 1.5–3 ms to p99
                tail latency.
              </p>
              <p>
                <strong>2. How Panel B eliminates the waste:</strong> <strong>Cilium eBPF</strong> hooks socket sends
                inside the kernel (<code>sockmap</code> / <code>sk_msg</code>) to bypass <code>iptables</code> and
                duplicate loopback stacks. <strong>Istio Ambient Mesh</strong> replaces per-pod sidecars with a single
                shared Rust <code>ztunnel</code> per node for L4 SPIFFE mTLS over HBONE, bringing in a shared Envoy L7{' '}
                <strong>Waypoint</strong> proxy only when L7 traffic policies are configured.
              </p>
              <p>
                <strong>3. Operational win beyond RAM:</strong> Sidecars also cause container startup and shutdown races
                in Kubernetes—application containers fail when they start before Envoy is ready, and short-lived batch
                or CronJob containers hang forever because the Envoy sidecar never exits. Moving L4 mTLS into a
                node-level <code>ztunnel</code> DaemonSet eliminates sidecar lifecycle coupling and lets platform teams
                upgrade the mesh data plane without restarting application pods.
              </p>
            </>
          ),
          terms: ['eBPF Socket Splice (sockops)', 'Istio Ambient Mesh (ztunnel / Waypoint)'],
          references: [
            {
              label: 'Istio Ambient Mesh Architecture (ztunnel, HBONE & L7 Waypoint Proxies)',
              authors: 'CNCF Istio Project',
              venue: 'Istio Production Documentation',
              year: 2024,
            },
            {
              label: 'Cilium eBPF Datapath: Socket-Level Load Balancing and Service Mesh',
              authors: 'CNCF Cilium Project',
              venue: 'Cilium Architecture Docs',
              year: 2025,
            },
          ],
        },
        {
          id: 'cloud-lb-mesh-routing-lab',
          title: 'Interactive Lab: Cloud Load Balancing, CDN Caching & Service Mesh',
          subtitle:
            'Predict at Step 0 before tracing Maglev DSR, CDN cache-key storms, PrivateLink vs. TGW routing, and sidecar vs. eBPF meshes',
          tag: 'Interactive Lab · Cloud Networking',
          fragments: 0,
          takeaway:
            'Keep hot-path traffic off user-space proxies and origin servers unless L7 inspection or uncached origin reads require it: Maglev+DSR for L4 scale, normalized keys+Shield for CDNs, PrivateLink for SaaS VPCs, and eBPF/Ambient for zero-sidecar mTLS.',
          visual: <CloudLbMeshRoutingLab />,
          notes: (
            <>
              <p>
                Work through all four presets starting at <strong>Step 0 (Inspect &amp; Predict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>L4 Maglev + DSR:</strong> Trace ECMP + Maglev prime lookup (<code>M = 65537</code>) + GRE
                  encapsulation letting Backend B2 send 40 Gbps directly back to clients.
                </li>
                <li>
                  <strong>CDN Cache-Key Storm:</strong> Watch <code>?fbclid=</code> tokens drop Edge hit ratio to 4% and
                  overwhelm the origin across 40 POPs without Request Collapsing or Origin Shield.
                </li>
                <li>
                  <strong>PrivateLink vs. TGW:</strong> Contrast VPC Peering’s non-transitivity and TGW’s{' '}
                  <code>$0.02/GB</code> hop tax against PrivateLink’s overlapping-CIDR Hyperplane NAT.
                </li>
                <li>
                  <strong>Sidecar vs. eBPF Mesh:</strong> Observe 4× TCP/IP sidecar traversals and 160 GiB Envoy tax
                  collapse into kernel <code>sockops</code> and node-level <code>ztunnel</code> + optional L7 Waypoints.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Maglev Consistent Hashing',
            'Direct Server Return (DSR)',
            'Origin Shield',
            'Istio Ambient Mesh (ztunnel / Waypoint)',
          ],
        },
        {
          id: 'check-cloud-networking-synthesis',
          title: 'Diagnostic Check: End-to-End Cloud Networking & Mesh Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Staff cloud networking matches each hop to the leanest viable layer: Anycast+Shielded CDN at the edge, L4 DSR or L7 Envoy only where needed, PrivateLink across tenant boundaries, and eBPF/Ambient inside clusters.',
          visual: (
            <CheckQuestion
              scenario="A Principal Architect reviews a 3,000-pod Kubernetes platform serving global public APIs and private B2B enterprise integrations: (1) Global public downloads (50 Gbps egress) saturate user-space L7 reverse proxies, (2) Edge CDN misses spike origin CPU whenever marketing adds ?utm_campaign= tags, (3) B2B customers share overlapping 10.0.0.0/16 VPC CIDRs, and (4) Envoy sidecars consume 240 GiB RAM and fail short-lived CronJobs when sidecars stay alive."
              prompt="Which end-to-end networking architecture resolves ALL FOUR bottlenecks cleanly?"
              options={[
                {
                  id: 'a',
                  label: '1: L7 ALB Proxy | 2: Raise DNS TTL to 86,400 s | 3: Full-mesh VPC Peering | 4: Two Envoy sidecars per pod',
                  detail: 'Higher DNS TTL stops query-string cache misses and VPC Peering supports overlapping 10.0.0.0/16 CIDRs.',
                },
                {
                  id: 'b',
                  label: '1: GeoDNS round-robin to Pod IPs | 2: Vary: * header | 3: Single shared Transit Gateway | 4: Disable TLS everywhere',
                  detail: 'Vary: * collapses Edge misses into 1 fetch and TGW merges overlapping 10.0.0.0/16 routes automatically.',
                },
                {
                  id: 'c',
                  label: '1: L4 NLB without DSR | 2: Cache-Control: private | 3: Public IGW NAT | 4: Sidecar iptables chains only',
                  detail: 'Cache-Control: private enables shared Edge POP caching and L4 NLB without DSR offloads all egress bytes.',
                },
                {
                  id: 'd',
                  label: '1: Maglev/NLB + GRE DSR | 2: Query-param cache-key allowlist + Request Collapsing + Origin Shield | 3: PrivateLink Interface Endpoints | 4: Istio Ambient Mesh (ztunnel + optional Waypoint) or Cilium eBPF',
                  detail: 'DSR offloads 50 Gbps egress, normalized keys + Shield stop origin stampedes, PrivateLink isolates overlapping CIDRs, and Ambient/eBPF removes per-pod sidecar containers.',
                },
              ]}
              correctId="d"
              explanation="Option (d) solves every bottleneck at the exact right layer: (1) L4 Maglev + GRE Direct Server Return keeps 50 Gbps response bandwidth off the load balancer fleet; (2) stripping marketing utm_* parameters from CDN cache keys plus Request Collapsing + Origin Shield eliminates origin stampedes; (3) PrivateLink Interface Endpoints use Hyperplane NAT to connect overlapping 10.0.0.0/16 customer VPCs unidirectionally without public IPs; and (4) Istio Ambient Mesh (shared per-node Rust ztunnel + on-demand Waypoints) or Cilium eBPF eliminates per-pod sidecar RAM bloat and CronJob shutdown hangs while keeping SPIFFE mTLS."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of the 4 bottlenecks:</strong> Match each symptom directly to the mechanism that
                eliminates it without breaking another invariant:
              </p>
              <ul>
                <li>
                  <strong>Option (a) fails all four:</strong> Keeping an L7 ALB proxy keeps all 50 Gbps egress flowing
                  through user-space proxies; DNS TTL affects DNS lookup caching, not CDN URL cache keys; VPC Peering
                  rejects overlapping <code>10.0.0.0/16</code> CIDRs; and adding a second sidecar doubles memory bloat.
                </li>
                <li>
                  <strong>Option (b) fails all four:</strong> Publishing raw Pod IPs in GeoDNS breaks on pod churn;{' '}
                  <code>Vary: *</code> tells caches that every request is uncacheable; a single TGW route table cannot
                  route duplicate <code>10.0.0.0/16</code> CIDRs; and disabling TLS violates zero-trust security.
                </li>
                <li>
                  <strong>Option (c) fails all four:</strong> Without DSR, return traffic still flows through the L4
                  NLB; <code>Cache-Control: private</code> forbids shared CDN caching; IGW NAT leaves the private network;
                  and sidecar <code>iptables</code> chains preserve the exact CronJob and RAM problem.
                </li>
                <li>
                  <strong>Option (d) is correct:</strong> (1) Maglev + GRE DSR offloads the 50 Gbps egress path; (2)
                  query-parameter allowlisting + Request Collapsing + Origin Shield reduces origin misses to O(1); (3)
                  PrivateLink Hyperplane L4 NAT connects overlapping <code>10.0.0.0/16</code> customer VPCs privately
                  and unidirectionally; and (4) Istio Ambient Mesh or Cilium eBPF provides SPIFFE mTLS with zero
                  per-pod sidecar containers—saving ~220+ GiB RAM and fixing CronJob exits.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
