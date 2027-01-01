import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';
import { NitroVpcDataplaneLab } from './labs/NitroVpcDataplaneLab';

function VpcOverlayArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="VPC Overlay SDN encapsulating tenant IPv4 packets inside Geneve headers across an IPv6 physical underlay using a distributed IP Mapping Service"
    >
      <defs>
        <marker id="vpc-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vpc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="vpc-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Virtual Private Cloud (VPC) Overlay SDN: Encapsulation + Distributed IP Mapping Service
      </text>

      {/* Mapping Service at top center */}
      <rect x="278" y="42" width="284" height="46" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="420" y="61" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        Distributed IP Mapping Service
      </text>
      <text x="420" y="78" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (VPC_42, 10.0.2.9) → Underlay 2001:db8::B + ENI
      </text>

      {/* Left Host */}
      <rect x="24" y="114" width="128" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="88" y="137" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Tenant VM A
      </text>
      <text x="88" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        ENI: 10.0.1.5
      </text>
      <text x="88" y="175" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Emits inner IP:
      </text>
      <text x="88" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        10.0.1.5 → 10.0.2.9
      </text>
      <text x="88" y="208" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (Overlapping IP OK)
      </text>

      <line x1="152" y1="167" x2="178" y2="167" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vpc-arr-accent)" />

      {/* Left Nitro Card */}
      <rect x="182" y="114" width="152" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="258" y="137" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Nitro VPC Card A
      </text>
      <text x="258" y="154" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2001:db8::A
      </text>
      <text x="258" y="174" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1. Security Group check
      </text>
      <text x="258" y="190" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        2. Geneve / VXLAN encap
      </text>
      <text x="258" y="206" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        UDP src = hash(5-tuple)
      </text>

      {/* Mapping lookup line */}
      <line x1="258" y1="114" x2="328" y2="88" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#vpc-arr-purple)" />

      <line x1="334" y1="167" x2="360" y2="167" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vpc-arr-ok)" />

      {/* Physical Underlay */}
      <rect x="364" y="122" width="112" height="90" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="420" y="146" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Underlay Fabric
      </text>
      <text x="420" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ToR + Spine/Leaf
      </text>
      <text x="420" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Routes ONLY substrate
      </text>
      <text x="420" y="197" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ::A → ::B (ECMP)
      </text>

      <line x1="476" y1="167" x2="502" y2="167" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vpc-arr-ok)" />

      {/* Right Nitro Card */}
      <rect x="506" y="114" width="152" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="582" y="137" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Nitro VPC Card B
      </text>
      <text x="582" y="154" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2001:db8::B
      </text>
      <text x="582" y="174" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1. Verify VPC metadata
      </text>
      <text x="582" y="190" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        2. Strip outer Geneve
      </text>
      <text x="582" y="206" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ingress SG → DMA to VF
      </text>

      <line x1="658" y1="167" x2="684" y2="167" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vpc-arr-accent)" />

      {/* Right Host */}
      <rect x="688" y="114" width="128" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="752" y="137" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Tenant VM B
      </text>
      <text x="752" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        ENI: 10.0.2.9
      </text>
      <text x="752" y="175" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Receives clean inner:
      </text>
      <text x="752" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        10.0.1.5 → 10.0.2.9
      </text>
      <text x="752" y="208" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (Unaware of ::A/::B)
      </text>
    </svg>
  );
}

function SotaDataplaneConvergenceSvg() {
  const cols = [
    {
      x: 24,
      title: '1. DPU / SmartNIC Offload',
      sub: 'Nitro · BlueField · MANA',
      lines: ['Isolated PCIe chip + ASIC', 'Inline crypto + SDN encap', 'Zero host CPU tax'],
      tone: 'accent' as const,
    },
    {
      x: 294,
      title: '2. Multi-Path SRD Transport',
      sub: 'Scalable Reliable Datagram',
      lines: ['Sprays packets across paths', 'Avoids ECMP flow collisions', 'Out-of-order reassembly'],
      tone: 'ok' as const,
    },
    {
      x: 564,
      title: '3. Host eBPF / XDP Bypass',
      sub: 'Cilium · Katran L4 Load Bal.',
      lines: ['Runs at NIC RX driver hook', 'Skips O(N) iptables chains', 'Direct socket forwarding'],
      tone: 'purple' as const,
    },
  ];

  const toneMap = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  };

  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three pillars of modern cloud dataplanes: Data Processing Units, Scalable Reliable Datagram multi-path transport, and host eBPF XDP bypass"
    >
      <rect x="8" y="8" width="824" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="31" fontSize="11.6" fontWeight="700" fill="var(--text)">
        State of the Art (SOTA) Dataplanes: Data Processing Units (DPUs), SRD Fabrics &amp; eBPF/XDP
      </text>

      {cols.map((col) => {
        const tm = toneMap[col.tone];
        const mid = col.x + 126;
        return (
          <g key={col.title}>
            <rect x={col.x} y="46" width="252" height="130" rx="8" fill={tm.fill} stroke={tm.stroke} strokeWidth="1.6" />
            <text x={mid} y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
              {col.title}
            </text>
            <text x={mid} y="89" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={tm.text}>
              {col.sub}
            </text>
            {col.lines.map((ln, idx) => (
              <text key={ln} x={mid} y={114 + idx * 19} textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
                • {ln}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export const vpcOverlaySdnAndDataplaneTopic: Topic = {
  id: 'vpc-overlay-sdn-and-dataplane',
  number: '2.2',
  title: 'VPC Overlay SDN, ENI Routing & Production Dataplane Traps',
  summary:
    'Decouple tenant overlapping IP topologies from physical fabrics via VXLAN/Geneve encapsulation and IP mapping services, derive MTU overhead and PMTUD blackholes, and eliminate NAT/Transit Gateway hairpins.',
  status: 'ready',
  sections: [
    {
      id: 'vpc-sdn-encapsulation-and-mtu',
      number: '2.2.1',
      title: 'VPC Overlay SDN: Encapsulation, IP Mapping Service & MTU Overhead',
      depth: 'internals',
      summary:
        'Separate physical underlay routing from multi-tenant Virtual Private Cloud (VPC) overlays, inspect VXLAN and Geneve headers bit-by-bit, and derive exact Maximum Transmission Unit (MTU) framing limits.',
      prerequisites: ['Section 2.1.2 (AWS Nitro, KVM/VFIO & SR-IOV)'],
      terms: [
        'VPC Overlay SDN',
        'VXLAN',
        'Geneve',
        'IP Mapping Service',
        'Path MTU Discovery (PMTUD)',
      ],
      slides: [
        {
          id: 'underlay-vs-vpc-overlay-sdn',
          title: 'Physical Underlay vs. VPC Overlay Software-Defined Networking (SDN)',
          subtitle: 'Separating physical rack routing from virtual tenant ENI addresses via encapsulation and mapping',
          tag: 'Internals · Overlay SDN',
          fragments: 2,
          takeaway:
            'Separating an immutable substrate underlay from a tunneled VPC overlay lets millions of tenants reuse 10.0.0.0/16 without polluting physical ToR/BGP routing tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Acronym Primer:</strong> <strong>ToR</strong> = Top-of-Rack switch; <strong>BGP</strong> = Border
                Gateway Protocol; <strong>ECMP</strong> = Equal-Cost Multi-Path routing across spine links;{' '}
                <strong>ENI</strong> = Elastic Network Interface (VM virtual NIC); <strong>SG</strong> = Security Group
                firewall; <strong>VXLAN / Geneve</strong> = UDP tunnel protocols wrapping tenant frames inside outer
                substrate headers.
              </div>
              <VpcOverlayArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Physical VLANs &amp; BGP Fail Multi-Tenancy</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Traditional 802.1Q <strong>Virtual Local Area Networks (VLANs)</strong> top out at{' '}
                      <strong>4,096 IDs</strong>, and pushing millions of ephemeral container/VM{' '}
                      <code>10.0.0.0/16</code> prefixes into physical <strong>Top-of-Rack (ToR)</strong> switches
                      destabilizes <strong>Border Gateway Protocol (BGP)</strong> tables. Overlay tunnels let switches
                      route only static host substrate IPs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. IP Mapping Service &amp; Stateful Offload
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On first flow packet, the Nitro VPC card queries a distributed{' '}
                      <strong>IP Mapping Service</strong> mapping <code>(VPC_ID, 10.0.2.9)</code> to the peer host’s
                      underlay address and caches the result locally—allowing live VM migration or{' '}
                      <strong>Elastic Network Interface (ENI)</strong> reattachment by updating the mapping alone.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two-layer packet journey in the diagram above:</strong>
              </p>
              <ol>
                <li>
                  <strong>Inner Packet Emission:</strong> Tenant VM A sends a normal IPv4 packet{' '}
                  <code>10.0.1.5 → 10.0.2.9</code> through its ENI directly to <em>Nitro VPC Card A</em>.
                </li>
                <li>
                  <strong>Mapping Lookup &amp; Encapsulation:</strong> Nitro Card A enforces outbound Security Groups,
                  queries the <em>Distributed IP Mapping Service</em> for <code>(VPC_42, 10.0.2.9)</code>, learns it
                  lives on substrate host <code>2001:db8::B</code>, and wraps the inner packet inside an outer UDP/Geneve
                  header. Physical ToR and spine switches route purely on <code>::A → ::B</code> using ECMP—never
                  learning millions of tenant <code>10.0.0.0/16</code> prefixes.
                </li>
                <li>
                  <strong>Decapsulation at Destination:</strong> <em>Nitro VPC Card B</em> validates the VPC ID and
                  ingress Security Group, strips the outer Geneve envelope, and DMAs the clean inner frame into Tenant
                  VM B’s Virtual Function.
                </li>
              </ol>
              <Callout kind="invariant" title="Anti-Spoofing at the Hardware Edge">
                Because the Nitro card owns the ENI’s identity, even a compromised guest kernel with raw socket privileges
                cannot spoof another tenant’s VPC ID or source IP on the physical fabric.
              </Callout>
            </>
          ),
          terms: ['VPC Overlay SDN', 'IP Mapping Service'],
          references: [
            {
              label: 'Virtual eXtensible Local Area Network (VXLAN): A Framework for Overlaying Virtualized Layer 2 Networks',
              authors: 'Mahalingam, M., Dutt, D., Duda, K., Agarwal, P., Kreeger, L., et al.',
              venue: 'IETF RFC 7348',
              year: 2014,
            },
            {
              label: 'Andromeda: Performance, Isolation, and Velocity at Scale in Cloud Network Virtualization',
              authors: 'Dalton, M., Schultz, D., Adriaens, J., Arefin, A., Gupta, A., et al.',
              venue: 'USENIX NSDI',
              year: 2018,
            },
          ],
        },
        {
          id: 'vxlan-vs-geneve-packet-headers',
          title: 'Wire Encapsulation Anatomy: VXLAN (RFC 7348) vs. Geneve (RFC 8926)',
          subtitle:
            'Inspecting outer User Datagram Protocol (UDP) ECMP hashing, Virtual Network Identifiers (VNIs), and extensible Type-Length-Value (TLV) metadata',
          tag: 'Internals · Wire Format',
          fragments: 0,
          takeaway:
            'Both VXLAN and Geneve preserve Equal-Cost Multi-Path (ECMP) switch hashing via outer UDP source ports, while Geneve adds extensible TLV options for VPC/security metadata.',
          visual: (
            <BitField
              title="Geneve / VXLAN Encapsulated Wire Frame (Outer Underlay Headers + Inner Tenant Packet)"
              wordWidthLabel="50+ Byte Encapsulation Header Stack (IPv4 Underlay; +20 B if IPv6)"
              defaultSelectedId="geneve-tlv"
              segments={[
                {
                  id: 'outer-l2',
                  bits: '14 B',
                  name: 'Outer Eth',
                  value: 'ToR MACs',
                  widthWeight: 1.0,
                  tone: 'default',
                  description:
                    'Physical underlay Layer-2 Ethernet header rewritten hop-by-hop across leaf and spine switches between Nitro host cards.',
                  hardwareEffect: 'Standard physical switch forwarding; invisible to tenant VMs.',
                },
                {
                  id: 'outer-ip',
                  bits: '20 / 40 B',
                  name: 'Outer IP (v4/v6)',
                  value: '::A → ::B',
                  widthWeight: 1.3,
                  tone: 'accent',
                  description:
                    'Substrate source and destination IP addresses identifying the source and destination Nitro VPC cards / hypervisor hosts.',
                  hardwareEffect: 'Allows underlay BGP/OSPF routing without inspecting inner tenant 10.x addresses.',
                },
                {
                  id: 'outer-udp',
                  bits: '8 B',
                  name: 'Outer UDP',
                  value: 'src=hash, dst=6081',
                  widthWeight: 1.4,
                  tone: 'purple',
                  description:
                    'Destination port is 4789 for VXLAN or 6081 for Geneve. Crucially, the sender hashes the inner TCP/UDP 5-tuple into the outer UDP source port.',
                  hardwareEffect:
                    'Spreads parallel tenant TCP flows evenly across spine Equal-Cost Multi-Path (ECMP) links!',
                },
                {
                  id: 'encap-base',
                  bits: '8 B',
                  name: 'VNI / Geneve Base',
                  value: '24-bit VNI',
                  widthWeight: 1.2,
                  tone: 'ok',
                  description:
                    '8-byte tunnel header carrying the 24-bit Virtual Network Identifier (16.7M isolated segments vs. VLAN’s 4,096) plus protocol type (Ethernet 0x6558).',
                  hardwareEffect: 'Hardware parser maps 24-bit VNI directly to tenant VPC / ENI state.',
                },
                {
                  id: 'geneve-tlv',
                  bits: '0–252 B',
                  name: 'Geneve TLV Options',
                  value: 'VPC / SG / Flow',
                  widthWeight: 1.5,
                  tone: 'teal',
                  description:
                    'Geneve (RFC 8926) replaces VXLAN’s fixed reserved bits with variable Type-Length-Value (TLV) metadata options carrying tenant ENI IDs, Security Group tokens, or Gateway Load Balancer (GWLB) flow cookies.',
                  hardwareEffect:
                    'Enables middleboxes (e.g. Gateway Load Balancer) and Nitro cards to pass stateful metadata in-band.',
                },
                {
                  id: 'inner-pkt',
                  bits: 'Inner Frame',
                  name: 'Tenant L2/L3/Payload',
                  value: '10.0.1.5 → 10.0.2.9',
                  widthWeight: 1.8,
                  tone: 'warn',
                  description:
                    'The untouched tenant Ethernet frame (14 B) + IP header (20 B) + TCP/UDP payload. Subtracted from physical MTU by the 50+ B outer overhead.',
                  hardwareEffect: 'Decapsulated cleanly by the receiving Nitro card before DMA into the guest VF.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why did cloud providers standardize on <strong>UDP-based</strong> overlays (VXLAN and Geneve) instead of
                raw GRE or IP-in-IP?
              </p>
              <ul>
                <li>
                  <strong>ECMP Entropy Without Deep Packet Inspection:</strong> Legacy spine/leaf switches hash the outer
                  5-tuple (<code>src IP, dst IP, proto, src port, dst port</code>) to pick an uplink. With IP-in-IP,
                  every packet between Host A and Host B shares the exact same outer header—pinning all traffic onto one
                  congested spine link! Hashing the inner flow into the <em>outer UDP source port</em> fixes ECMP load
                  balancing automatically.
                </li>
                <li>
                  <strong>Why Geneve beat VXLAN:</strong> VXLAN’s 8-byte header has almost no spare bits. Geneve’s{' '}
                  <code>Opt Len</code> field + TLV options let hardware offload cards and virtual appliances (like AWS
                  Gateway Load Balancer) attach verifiable flow metadata without inventing new RFCs.
                </li>
              </ul>
            </>
          ),
          terms: ['VXLAN', 'Geneve'],
          references: [
            {
              label: 'Geneve: Generic Network Virtualization Encapsulation',
              authors: 'Gross, J., Ganga, I., & Sridhar, T.',
              venue: 'IETF RFC 8926',
              year: 2020,
            },
          ],
        },
        {
          id: 'mtu-overhead-and-fragmentation-derivation',
          title: 'MTU Overhead, MSS Clamping & Path MTU Discovery (PMTUD) Blackholes',
          subtitle:
            'Deriving exact header budgets and why dropping Internet Control Message Protocol (ICMP) Type 3 Code 4 hangs bulk TCP connections',
          tag: 'Internals · MTU Math',
          fragments: 0,
          takeaway:
            'Encapsulation steals ≥ 50 B (IPv4) or ≥ 70 B (IPv6) per packet; without jumbo underlays (9,001 B) or MSS clamping, blocked ICMP Fragmentation Needed triggers silent PMTUD blackholes.',
          visual: (
            <Derivation
              title="Overlay Encapsulation MTU & TCP Maximum Segment Size (MSS) Derivation"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Total Encapsulation Header Overhead',
                  tex: 'H_{\\text{encap}} = \\underbrace{14}_{\\text{Outer Eth}} + \\underbrace{20\\text{ (or }40\\text{)}}_{\\text{Outer IPv4 (IPv6)}} + \\underbrace{8}_{\\text{UDP}} + \\underbrace{8}_{\\text{VXLAN/Geneve}} + L_{\\text{TLV}} \\ge 50\\text{ B (IPv4)} \\; / \\; 70\\text{ B (IPv6)}',
                  note: 'Every encapsulated tenant Ethernet frame adds at least 50 B (or 70 B on IPv6 underlays) plus any Geneve TLV options and inner 14 B Ethernet header.',
                },
                {
                  label: 'Inner Safe MTU on a 1,500 B Constrained Underlay',
                  tex: '\\text{MTU}_{\\text{inner, max}} = \\text{MTU}_{\\text{underlay}} - \\left(H_{\\text{encap}} - 14_{\\text{outer Eth}}\\right) \\le 1500 - 50 = 1450\\text{ B (VXLAN)} \\;\\text{or}\\; \\le 1410\\text{ B (IPv6/TLV)}',
                  note: 'Notice underlay Ethernet switches count L3 payload (MTU = 1500 B), so outer IP + UDP + Geneve + inner Eth (14 B) all eat into the 1500 B budget!',
                },
                {
                  label: 'TCP Maximum Segment Size (MSS) Clamping Rule',
                  tex: '\\text{MSS}_{\\text{clamped}} = \\text{MTU}_{\\text{inner}} - 20_{\\text{inner IPv4}} - 20_{\\text{TCP}} \\le 1410 - 40 = 1370\\text{ B (or } 1460\\text{ B over } 9001\\text{ B Jumbo)}',
                  note: 'Inside AWS VPC, the physical fabric runs 9,001 B Jumbo Frames so inner VMs safely use 1,500 B (or 9,001 B inside same-VPC), while VPN/Direct Connect/overlay CNI links clamp MSS.',
                },
                {
                  label: 'Why PMTUD Blackholes Stall Bulk Transfers Silently',
                  tex: '\\text{TCP SYN/ACK (60 B)} < 1500\\text{ B (passes)} \\quad \\text{vs.} \\quad \\text{TLS/HTTP Data (1500 B} + 50\\text{ B)} > 1500\\text{ B} \\xrightarrow{\\text{ICMP 3/4 blocked}} \\text{RTO Hang}',
                  note: 'With Don’t Fragment (DF=1) set, routers drop oversized frames and send ICMP Type 3 Code 4; if a firewall drops ICMP, TCP handshakes succeed yet large responses stall in a Retransmission Timeout (RTO) hang.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This is one of the most classic real-world cloud networking outages (especially when running Kubernetes{' '}
                <code>VXLAN</code>/<code>Geneve</code> Container Network Interface overlays inside VPCs or across VPN
                tunnels):
              </p>
              <ul>
                <li>
                  <strong>Symptoms of a PMTUD blackhole:</strong> SSH connects, DNS works, HTTP health checks (<code>200 OK</code>)
                  pass—yet downloading a 10 KiB JSON payload or TLS certificate chain hangs until timeout!
                </li>
                <li>
                  <strong>Two permanent fixes:</strong> (1) Run a jumbo underlay (AWS VPC uses <code>9001 B</code> on
                  modern Nitro instances) so <code>1500 B</code> inner packets encapsulate cleanly, or (2) configure{' '}
                  <code>tcpmss</code> clamping / lower pod interface MTU (e.g., <code>1450 B</code> or{' '}
                  <code>1380 B</code>) and permit ICMP <code>Fragmentation Needed</code>.
                </li>
              </ul>
            </>
          ),
          terms: ['Path MTU Discovery (PMTUD)', 'Geneve'],
          references: [
            {
              label: 'Path MTU Discovery',
              authors: 'Mogul, J. & Deering, S.',
              venue: 'IETF RFC 1191',
              year: 1990,
            },
          ],
        },
        {
          id: 'check-vpc-encap-mtu',
          title: 'Diagnostic Check: Geneve Encapsulation & PMTUD Blackholes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'Overlay encapsulation consumes ≥ 50 B of outer headers (including inner Ethernet), so a 1,500 B guest frame sent over a 1,500 B link triggers a PMTUD blackhole if ICMP Type 3 Code 4 is filtered.',
          visual: (
            <CheckQuestion
              scenario="An engineering team deploys a Geneve overlay across a legacy 1,500 B WAN link. Health checks and TCP 3-way handshakes succeed, but TLS handshakes with 3 KiB certificates stall indefinitely on hosts whose firewalls block all inbound ICMP."
              prompt="Why do small packets succeed while bulk TLS payloads hang, and what fixes the outage without relaxing underlay MTU?"
              options={[
                {
                  id: 'a',
                  label: 'Geneve overhead pushes 1,500 B segments over 1,500 B and blocked ICMP breaks PMTUD; clamp TCP MSS',
                  detail: 'Lowering interface MTU or clamping SYN MSS prevents oversized DF=1 packets from dropping.',
                },
                {
                  id: 'b',
                  label: 'Outer UDP port 6081 collisions pin SYN packets onto one ECMP link; disable UDP source hashing',
                  detail: 'Static outer UDP source ports let spine switches cache large TLS payloads across paths.',
                },
                {
                  id: 'c',
                  label: 'The IP Mapping Service expires TCP entries mid-handshake; increase ToR BGP hold timers',
                  detail: 'Underlay leaf switches drop inner 10.0.0.0/16 prefixes during certificate exchange.',
                },
                {
                  id: 'd',
                  label: 'Geneve TLV headers strip TCP ACK flags from packets over 1 KiB; switch to 802.1Q VLANs',
                  detail: 'VLAN tags add zero bytes to Layer-3 frames and support 16 million isolated VPCs.',
                },
              ]}
              correctId="a"
              explanation="TCP SYN/ACK packets are ~60 B and pass cleanly through the 1,500 B WAN link, whereas 1,500 B TLS payload segments expand to 1,550+ B after Geneve encapsulation (Outer IP + UDP + Geneve + Inner Ethernet). Because DF=1 is set and firewalls block ICMP Type 3 Code 4 (Fragmentation Needed), Path MTU Discovery fails silently; clamping TCP MSS or lowering tunnel interface MTU resolves the blackhole."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through why Option A resolves the blackhole and why Options B, C, and D fail:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why Option A holds:</strong> Small control packets like TCP <code>SYN/ACK</code> (~60 B) fit
                  comfortably inside the 1,500 B WAN link, so connections appear healthy. Once TLS sends a 1,500 B
                  certificate segment, Geneve encapsulation adds 50+ B (<code>&gt;= 1,550 B</code>), exceeding the
                  1,500 B physical MTU. With the IP Don’t Fragment (<code>DF=1</code>) bit set, routers drop the packet
                  and return ICMP Type 3 Code 4 (<em>Fragmentation Needed</em>)—which the firewall silently discards.
                  Clamping TCP MSS (or lowering inner interface MTU) keeps encapsulated frames ≤ 1,500 B.
                </li>
                <li>
                  <strong>Why Options B, C, and D fail:</strong> Disabling outer UDP source-port hashing ruins ECMP load
                  balancing without shrinking packet size (B); underlay switches never read inner <code>10.0.0.0/16</code>{' '}
                  prefixes (C); and 802.1Q VLANs max out at 4,096 IDs rather than 16 million (D).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'eni-hairpins-sota-and-nitro-lab',
      number: '2.2.2',
      title: 'SOTA & Production Traps: ENI Routing, NAT/TGW Hairpins & Dataplane Lab',
      depth: 'sota',
      summary:
        'Diagnose Elastic Network Interface (ENI) asymmetric routing drops, Network Address Translation (NAT) and Transit Gateway (TGW) hairpin bills, explore 2024–2026 DPU/SRD/eBPF dataplanes, and run the NitroVpcDataplaneLab.',
      prerequisites: ['Section 2.2.1 (VPC Overlay SDN & Encapsulation)'],
      terms: [
        'Elastic Network Interface (ENI)',
        'NAT Gateway Hairpin',
        'Transit Gateway (TGW)',
        'Scalable Reliable Datagram (SRD)',
        'eBPF / XDP',
      ],
      slides: [
        {
          id: 'eni-routing-and-hairpin-cost-traps',
          title: 'Production Traps: Multi-ENI Asymmetry, NAT Gateway & TGW Hairpins',
          subtitle: 'Diagnosing Linux rp_filter drops and eliminating cross-AZ NAT Gateway and TGW fees',
          tag: 'SOTA · Routing & FinOps Traps',
          fragments: 0,
          takeaway:
            'Default 0.0.0.0/0 routes to a cross-AZ NAT Gateway or Transit Gateway burn $0.02–$0.055/GB in hairpin processing fees, while dual-ENI setups silently drop packets under Linux strict rp_filter.',
          visual: (
            <StateTrace
              title="Packet & FinOps Trace: 50 TB/mo Private Subnet → Amazon S3 (NAT Hairpin vs. VPC Gateway Endpoint)"
              columns={['Dataplane Dimension', 'Observed State', 'Transition / Cost Delta']}
              steps={[
                {
                  label: '1. Multi-ENI Asymmetric Trap (Dual-Homed VM)',
                  summary:
                    'Attaching a secondary Elastic Network Interface (ENI) in the same subnet causes ingress on eth1 to reply via eth0 default gateway—dropped silently if Linux rp_filter=1!',
                  state: {
                    'Active Interfaces': 'eth0 (10.0.1.10) + eth1 (10.0.1.25)',
                    'Linux sysctl rp_filter': '1 (strict) → drops asymmetric eth1 ingress!',
                    'Fix (Policy Routing)': 'Per-ENI ip rule / table + rp_filter=2 (loose)',
                    'Egress Data Fee': '$0.00 / GB (same-AZ VPC)',
                  },
                },
                {
                  label: '2. Cross-AZ NAT Gateway Hairpin (Trap!)',
                  summary:
                    'A private pod in AZ-a downloads 50 TB/mo from Amazon Simple Storage Service (S3) via a shared NAT Gateway in AZ-b because 0.0.0.0/0 routes to NAT instead of a Gateway Endpoint.',
                  status: 'fault',
                  state: {
                    'Packet Path': 'AZ-a Pod → AZ-b NAT GW → IGW → S3 Public IP',
                    'Cross-AZ Hop Tax': '$0.01 / GB ($500 / mo for 50 TB)',
                    'NAT Processing Tax': '$0.045 / GB ($2,250 / mo for 50 TB)',
                    'Total 50 TB/mo Bill': '$2,750 / mo (+ extra AZ hop & blast radius)',
                  },
                },
                {
                  label: '3. Transit Gateway (TGW) Hub-and-Spoke Tax',
                  summary:
                    'Routing east-west microservice traffic between two heavy-bandwidth VPCs through a central Transit Gateway pays $0.02/GB processing (+ cross-AZ if unaligned) vs. VPC Peering.',
                  status: 'fault',
                  state: {
                    'Packet Path': 'VPC-1 ENI → TGW Attachment → TGW Hub → VPC-2 ENI',
                    'TGW Processing Fee': '$0.02 / GB ($1,000 / mo for 50 TB)',
                    'VPC Peering Same-AZ': '$0.00 / GB (direct Nitro mapping, no hub)',
                    'TGW Best Fit': 'Many-to-many transitive mesh / on-prem BGP hub',
                  },
                },
                {
                  label: '4. VPC Gateway Endpoint Fix (S3 / DynamoDB)',
                  summary:
                    'Attaching a free VPC Gateway Endpoint injects an S3 prefix-list route directly onto the Nitro VPC card—eliminating both NAT processing and cross-AZ hops.',
                  status: 'ok',
                  state: {
                    'Packet Path': 'AZ-a Pod → Nitro VPC Card (Prefix Route) → S3',
                    'Cross-AZ Hop Tax': '$0.00 / GB (stays inside regional edge)',
                    'NAT / Endpoint Fee': '$0.00 / GB (Gateway Endpoint is free!)',
                    'Total 50 TB/mo Bill': '$0 / mo (saves $2,750/mo vs. NAT hairpin!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how three subtle VPC dataplane traps show up repeatedly in Staff/Principal architecture reviews:
              </p>
              <ul>
                <li>
                  <strong>Multi-ENI asymmetric routing:</strong> By default, a Linux kernel has one main routing table, so
                  packets arriving on <code>eth1</code> reply out <code>eth0</code> unless policy-based routing (
                  <code>ip rule</code> + separate route tables per ENI) is configured; with <code>rp_filter=1</code>,
                  inbound connections to <code>eth1</code> fail completely!
                </li>
                <li>
                  <strong>NAT Gateway vs. Gateway Endpoint vs. Interface Endpoint:</strong> Gateway Endpoints (for S3
                  and DynamoDB) are <strong>free</strong> (<code>$0/hr</code>, <code>$0/GB</code>) and evaluated right in
                  the VPC route table; PrivateLink Interface Endpoints cost <code>~$0.01/hr/AZ + $0.01/GB</code>—still
                  4.5× cheaper than NAT Gateway’s <code>$0.045/GB</code>!
                </li>
              </ul>
              <Callout kind="pitfall" title="NAT Gateway AZ Alignment">
                Always deploy one NAT Gateway per Availability Zone with zone-local route tables; otherwise, an AZ-b
                outage breaks AZ-a egress AND every gigabyte pays an unnecessary cross-AZ hop.
              </Callout>
            </>
          ),
          terms: ['Elastic Network Interface (ENI)', 'NAT Gateway Hairpin', 'Transit Gateway (TGW)'],
          references: [
            {
              label: 'Amazon VPC Pricing & Gateway Endpoints Documentation',
              authors: 'Amazon Web Services',
              venue: 'aws.amazon.com/vpc/pricing',
              year: 2025,
            },
          ],
        },
        {
          id: 'sota-dpus-srd-and-ebpf-dataplanes',
          title: 'State of the Art (SOTA): DPUs, Scalable Reliable Datagram (SRD) & eBPF/XDP',
          subtitle: 'How DPUs, multi-path SRD packet spraying, and host eBPF/XDP eliminate tail-latency stalls',
          tag: 'SOTA · Modern Fabrics',
          fragments: 3,
          takeaway:
            'Modern cloud fabrics pair hardware DPUs (Nitro/BlueField/MANA) with multi-path packet spraying (SRD) and host-side eBPF/XDP to crush P99 tail latency at 100–400+ Gbps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SotaDataplaneConvergenceSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Industry-Wide DPU Convergence</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      AWS Nitro pioneered the model; today hyperscalers deploy <strong>Data Processing Units (DPUs)</strong>{' '}
                      across fleets—NVIDIA <strong>BlueField</strong>, Azure <strong>MANA</strong> / SmartNICs, and
                      Google <strong>Mount Evans / Falcon</strong>—handling Geneve/VXLAN encap, inline IPsec/AES, and
                      NVMe-oF storage in silicon.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Scalable Reliable Datagram (SRD)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Standard TCP pins an entire flow to a single ECMP spine path—causing head-of-line stalls on link
                      congestion. AWS <strong>SRD</strong> runs inside Nitro cards to spray packets across{' '}
                      <em>hundreds of parallel network paths</em>, bypassing hot switches and reassembling out-of-order
                      packets for EBS &amp; EFA HPC/AI clusters.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Host eBPF &amp; XDP Kernel Bypass
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Inside guest VMs and Kubernetes nodes, <strong>Extended Berkeley Packet Filter (eBPF)</strong> and{' '}
                      <strong>eXpress Data Path (XDP)</strong> (used by Cilium and Katran) replace linear{' '}
                      <code>O(N)</code> <code>iptables</code> service rules with <code>O(1)</code> hash maps directly at
                      the ENA/NIC driver RX hook (Ch 7!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how hardware offload (Nitro/DPU) and software kernel bypass (eBPF/XDP) complement each other:
              </p>
              <ul>
                <li>
                  <strong>Nitro solves the Host-to-Fabric boundary:</strong> Multi-tenant isolation, VPC Geneve SDN,
                  EBS NVMe over SRD, and physical security root-of-trust.
                </li>
                <li>
                  <strong>eBPF/XDP solves the Guest-OS-to-Pod boundary:</strong> Even with zero VMExit tax on Nitro, a
                  Kubernetes worker node running 5,000 ClusterIP Services inside <code>kube-proxy</code>{' '}
                  <code>iptables</code> still wastes CPU walking linear rules—which Chapter 7 solves with Cilium eBPF!
                </li>
              </ul>
            </>
          ),
          terms: ['Scalable Reliable Datagram (SRD)', 'eBPF / XDP'],
          references: [
            {
              label: 'A Cloud-Optimized Transport Protocol for Elastic and Scalable HPC (SRD)',
              authors: 'Shalev, L., Ayoub, H., Bshara, N., & Sabbag, E.',
              venue: 'IEEE Micro, 40(6)',
              year: 2020,
            },
            {
              label: 'XDP (eXpress Data Path) & Cilium eBPF Datapath Architecture',
              authors: 'Cilium / Linux Kernel Networking',
              venue: 'docs.cilium.io',
              year: 2025,
            },
          ],
        },
        {
          id: 'nitro-vpc-dataplane-lab',
          title: 'Interactive Lab: Hypervisor, Nitro Offload & VPC Dataplane Simulator',
          subtitle:
            'Predict at Step 0 before tracing VMExits, SR-IOV/VFIO IOMMU isolation, Geneve MTU blackholes, and NAT hairpins',
          tag: 'Interactive Lab · Dataplane',
          fragments: 0,
          takeaway:
            'Nitro VFIO/SR-IOV cuts host CPU tax under 1% via hardware Geneve offload, whereas unadjusted 1,500 B tunnels trigger PMTUD stalls and S3-via-NAT routes burn $2,750/mo per 50 TB.',
          visual: <NitroVpcDataplaneLab />,
          notes: (
            <>
              <p>
                Work through all four presets starting at <strong>Step 0 (Inspect &amp; Predict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Virtio + QEMU Trap:</strong> Observe the VMExit + host QEMU copy consuming ~18% of host CPU
                  cores.
                </li>
                <li>
                  <strong>Nitro SR-IOV + Geneve:</strong> Observe zero-VMExit BAR0 MMIO + IOMMU DMA + hardware Geneve
                  ECMP hashing at &lt; 1% host CPU.
                </li>
                <li>
                  <strong>Geneve PMTUD Blackhole:</strong> Watch 1,500 B segments bloat to 1,550 B over a 1,500 B
                  underlay while firewalls drop ICMP Type 3 Code 4.
                </li>
                <li>
                  <strong>NAT → S3 Hairpin Tax:</strong> Compare <code>$2,750/mo</code> wasted on NAT + cross-AZ hops
                  against a <code>$0</code> VPC Gateway Endpoint.
                </li>
              </ol>
            </>
          ),
          terms: ['AWS Nitro System', 'VPC Overlay SDN', 'Path MTU Discovery (PMTUD)', 'NAT Gateway Hairpin'],
        },
        {
          id: 'check-hairpins-and-dataplane-synthesis',
          title: 'Diagnostic Check: ENI Routing, Hairpin Traps & SOTA Dataplanes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'Gateway Endpoints eliminate S3/DynamoDB NAT hairpins at $0/GB, VPC Peering removes Transit Gateway processing fees for heavy east-west pairs, and SRD avoids TCP ECMP flow polarization.',
          visual: (
            <CheckQuestion
              scenario="A data pipeline running inside private AZ-a subnets pulls 80 TB/month from Amazon S3 in the same region and writes 40 TB/month to a neighboring Analytics VPC in the same AZ. Current billing shows $4,400/mo in NAT Gateway + cross-AZ charges and $800/mo in Transit Gateway (TGW) processing."
              prompt="Which architectural change eliminates both network processing fees without sacrificing private isolation?"
              options={[
                {
                  id: 'a',
                  label: 'Assign a secondary ENI with rp_filter=1 to S3 traffic; switch TGW attachments to 1,500 B VXLAN',
                  detail: 'Dual-homed ENIs bypass NAT charges automatically while VXLAN reduces underlay MTU.',
                },
                {
                  id: 'b',
                  label: 'Move the NAT Gateway into AZ-a with an Internet Gateway; enable ICMP Type 3 Code 4 rules',
                  detail: 'Zone-local NAT eliminates both the $0.045/GB processing fee and cross-AZ charges.',
                },
                {
                  id: 'c',
                  label: 'Attach a VPC Gateway Endpoint for S3 ($0/GB); replace TGW with same-AZ VPC Peering ($0/GB)',
                  detail: 'Gateway Endpoints keep S3 traffic off NAT while Peering removes the $0.02/GB TGW hop.',
                },
                {
                  id: 'd',
                  label: 'Replace guest ENA VFIO drivers with QEMU virtio-net; route S3 through a central bastion host',
                  detail: 'Software host OVS bridges waive AWS data-processing fees for cross-VPC flows.',
                },
              ]}
              correctId="c"
              explanation="Attaching a free VPC Gateway Endpoint for Amazon S3 injects an S3 prefix-list route directly into the Nitro VPC dataplane, removing both the $0.045/GB NAT Gateway fee and the $0.01/GB cross-AZ hop ($4,400/mo saved). Replacing the Transit Gateway hop between the two high-volume same-AZ VPCs with VPC Peering eliminates the $0.02/GB TGW processing charge ($800/mo saved) with direct Nitro-to-Nitro encapsulation."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through how Option C removes both network surcharges and why A, B, and D fail:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why Option C holds:</strong> Attaching a free VPC Gateway Endpoint for Amazon S3 injects an
                  S3 prefix-list route straight into the Nitro VPC dataplane—bypassing both the{' '}
                  <code>$0.045/GB</code> NAT Gateway processing charge and the <code>$0.01/GB</code> cross-AZ hop (saving{' '}
                  <code>$4,400/mo</code>). Replacing Transit Gateway between the two high-volume same-AZ VPCs with
                  direct VPC Peering eliminates the <code>$0.02/GB</code> TGW processing fee (saving <code>$800/mo</code>).
                </li>
                <li>
                  <strong>Why Options A, B, and D fail:</strong> Strict <code>rp_filter=1</code> breaks dual-ENI routing
                  and S3 still needs a Gateway Endpoint (A); routing through a NAT Gateway still incurs{' '}
                  <code>$0.045/GB</code> processing even when zone-local (B); and swapping VFIO for QEMU/bastions adds
                  latency without waiving AWS transfer billing (D).
                </li>
              </ul>
              <p>
                With bare-metal Nitro virtualization and VPC overlay dataplanes locked in, Chapter 3 builds Cloud Storage
                (EBS, S3 &amp; EFS) atop Nitro NVMe/SRD, while Chapter 7 moves up to{' '}
                <strong>Kubernetes Control Plane &amp; CNI/CSI Internals</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
