import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
  type BitSegment,
} from '@/primitives';
import { LpmForwardingLab } from './labs/BgpLongestPrefixLab';

function FlatVsHierarchicalSvg() {
  return (
    <svg
      viewBox="0 0 780 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between flat Layer-2 MAC addresses requiring billions of entries versus hierarchical Layer-3 IP prefixes aggregating millions of hosts like postal ZIP codes"
    >
      {/* Left: Flat MAC Space */}
      <rect
        x="14"
        y="14"
        width="362"
        height="222"
        rx="10"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="195" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
        Flat L2 MAC Space (Cannot Scale Globally)
      </text>
      <text x="195" y="56" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Factory serial numbers — zero location structure
      </text>

      <rect
        x="32"
        y="70"
        width="326"
        height="88"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
      />
      <text x="46" y="90" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        a4:83:e7:12:09:4f → Tokyo laptop
      </text>
      <text x="46" y="108" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        a4:83:e7:12:09:50 → São Paulo phone
      </text>
      <text x="46" y="126" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        a4:83:e7:12:09:51 → Berlin server
      </text>
      <text x="46" y="146" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cannot summarize! Table size = O(8,000,000,000)
      </text>

      <rect x="32" y="170" width="326" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="195" y="191" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--danger)">
        1. Switches cannot hold billions of flat MACs
      </text>
      <text x="195" y="209" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        2. Global ARP broadcasts would flood every link on Earth
      </text>

      {/* Right: Hierarchical IP Space */}
      <rect
        x="404"
        y="14"
        width="362"
        height="222"
        rx="10"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="585" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Hierarchical L3 IP Prefixes (Postal ZIP Codes)
      </text>
      <text x="585" y="56" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Network prefix = region/org · Host suffix = local device
      </text>

      <rect
        x="422"
        y="70"
        width="326"
        height="88"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
      />
      <text x="436" y="90" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        198.51.*.* (top 16 bits → 65,536 IPs in 1 rule!)
      </text>
      <text x="448" y="109" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ├─ 198.51.100.* (top 24 bits → Campus A)
      </text>
      <text x="448" y="127" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        └─ 198.51.101.* (top 24 bits → Campus B)
      </text>
      <text x="436" y="146" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Global core routing table = ~1M prefixes (not 8B!)
      </text>

      <rect x="422" y="170" width="326" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="585" y="191" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--ok)">
        1. Routers terminate L2 broadcast/ARP domains
      </text>
      <text x="585" y="209" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        2. Prefix aggregation keeps core routing tables compact
      </text>
    </svg>
  );
}

function ControlVsDataPlaneSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Router architecture separating the software Control Plane building the RIB from the hardware Data Plane FIB forwarding packets in nanoseconds"
    >
      {/* Control Plane */}
      <rect
        x="18"
        y="12"
        width="744"
        height="76"
        rx="10"
        fill="var(--purple-soft)"
        stroke="var(--purple-border)"
        strokeWidth="1.5"
      />
      <text x="34" y="33" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        CONTROL PLANE — ROUTING (CPU Software · Milliseconds–Seconds)
      </text>
      <rect x="34" y="42" width="215" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="141" y="64" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--text)">
        Routing Daemons (Topic 3.2)
      </text>
      <line x1="249" y1="60" x2="294" y2="60" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="292,55 302,60 292,65" fill="var(--purple)" />

      <rect x="302" y="42" width="215" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="409" y="64" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--text)">
        RIB (All Candidate Routes)
      </text>
      <line x1="517" y1="60" x2="562" y2="60" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="560,55 570,60 560,65" fill="var(--purple)" />

      <rect x="570" y="42" width="176" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="658" y="64" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--purple)">
        Select Best → Compile FIB
      </text>

      {/* Down arrow from Control Plane to Data Plane */}
      <line x1="390" y1="88" x2="390" y2="112" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="4 3" />
      <polygon points="384,110 390,120 396,110" fill="var(--accent)" />
      <text x="404" y="106" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        Program Hardware Chip (ASIC / TCAM)
      </text>

      {/* Data Plane */}
      <rect
        x="18"
        y="120"
        width="744"
        height="88"
        rx="10"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="34" y="140" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        DATA PLANE — FORWARDING (Switching ASIC Chip / TCAM · Nanoseconds per Packet)
      </text>

      <rect x="34" y="150" width="142" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="105" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        1. Ingress NIC
      </text>
      <text x="105" y="184" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Strip L2 Ethernet hdr
      </text>

      <line x1="176" y1="172" x2="202" y2="172" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="200,167 210,172 200,177" fill="var(--accent)" />

      <rect x="210" y="150" width="192" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="306" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. FIB Prefix Match
      </text>
      <text x="306" y="184" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Lookup Dst IP in TCAM/Tree
      </text>

      <line x1="402" y1="172" x2="428" y2="172" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="426,167 436,172 426,177" fill="var(--accent)" />

      <rect x="436" y="150" width="150" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="511" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        3. Hop Limit-- &amp; L2
      </text>
      <text x="511" y="184" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        TTL−1 &amp; new Src/Dst MAC
      </text>

      <line x1="586" y1="172" x2="612" y2="172" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="610,167 620,172 610,177" fill="var(--accent)" />

      <rect x="620" y="150" width="126" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="683" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        4. Egress Port
      </text>
      <text x="683" y="184" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Push frame onto wire
      </text>
    </svg>
  );
}

const IPV4_HEADER_SEGMENTS: BitSegment[] = [
  {
    id: 'ver',
    bits: '0:3',
    name: 'Ver',
    value: '4',
    widthWeight: 1,
    tone: 'accent',
    description: '4-bit IP Version field. Always 0100 (4) for IPv4, or 0110 (6) for IPv6.',
    hardwareEffect: 'First 4 bits checked by parser to select IPv4 vs. IPv6 hardware pipeline.',
  },
  {
    id: 'ihl',
    bits: '4:7',
    name: 'IHL',
    value: '5 (20B)',
    widthWeight: 1,
    tone: 'default',
    description:
      'Internet Header Length in 32-bit words. Minimum 5 (= 20 bytes); up to 15 (= 60 bytes) if rare IP Options are attached.',
    hardwareEffect: 'Variable header length forces hardware to compute payload offset dynamically (removed in IPv6).',
  },
  {
    id: 'dscp',
    bits: '8:15',
    name: 'DSCP / ECN',
    value: '0x00',
    widthWeight: 1.5,
    tone: 'purple',
    description:
      '6-bit Differentiated Services Code Point (QoS traffic priority) + 2-bit Explicit Congestion Notification (marks queue congestion without dropping packets, Ch 5).',
    hardwareEffect: 'Switches map DSCP to priority queues and mark ECN Congestion Experienced (CE) bits when buffers fill.',
  },
  {
    id: 'len',
    bits: '16:31',
    name: 'Total Length',
    value: '1500 B',
    widthWeight: 2,
    tone: 'default',
    description: '16-bit total packet size (IP header + payload), max 65,535 bytes.',
    hardwareEffect: 'Used by receivers to strip trailing Ethernet padding on small packets.',
  },
  {
    id: 'frag',
    bits: '32:63',
    name: 'ID (16) · Flags (3) · FragOff (13)',
    value: 'DF=1, MF=0',
    widthWeight: 3.1,
    tone: 'warn',
    description:
      'Fragmentation control word: 16-bit Identification groups fragments; Flags hold Reserved, DF (Don’t Fragment), and MF (More Fragments); 13-bit Fragment Offset locates payload in 8-byte chunks.',
    hardwareEffect:
      'If packet > link MTU and DF=1, router drops it and replies with an ICMP (L3 control/error, Sec 3.1.2) Fragmentation Needed message.',
  },
  {
    id: 'ttl',
    bits: '64:71',
    name: 'TTL',
    value: '64 → 63',
    widthWeight: 1.4,
    tone: 'danger',
    description:
      'Time To Live (hop counter, NOT seconds!). Every L3 router decrements TTL by 1. If TTL reaches 0, the router drops the packet and returns an ICMP (L3 error) Time Exceeded reply.',
    hardwareEffect: 'Prevents misconfigured L3 routing loops from circulating packets forever; powers traceroute.',
  },
  {
    id: 'proto',
    bits: '72:79',
    name: 'Protocol',
    value: '6 (TCP)',
    widthWeight: 1.4,
    tone: 'teal',
    description:
      'Identifies the encapsulated payload protocol: 1 = ICMP (L3 errors/ping), 6 = TCP (reliable byte stream, Ch 4), 17 = UDP (lightweight datagrams, Ch 4), 47 = GRE (Generic Routing Encapsulation tunnel).',
    hardwareEffect: 'Destination OS kernel dispatches payload to the matching Layer-4 protocol handler.',
  },
  {
    id: 'csum',
    bits: '80:95',
    name: 'Hdr Checksum',
    value: '16-bit',
    widthWeight: 1.8,
    tone: 'warn',
    description:
      '16-bit ones’-complement checksum covering ONLY the IPv4 header (not payload). Must be incrementally updated at every router hop because TTL changes!',
    hardwareEffect: 'Eliminated completely in IPv6 because Ethernet CRC-32 + L4 checksums already protect integrity.',
  },
  {
    id: 'addrs',
    bits: '96:159',
    name: 'Src IP (32b) + Dst IP (32b)',
    value: '8 bytes',
    widthWeight: 3.2,
    tone: 'ok',
    description:
      'End-to-end 32-bit Source and Destination IPv4 addresses. Unlike L2 MAC addresses, routers do NOT rewrite Src/Dst IP during normal forwarding (only NAT rewrites them).',
    hardwareEffect: 'Dst IP feeds directly into the router’s Longest Prefix Match TCAM/trie engine.',
  },
];

function BinaryOctetAndClassfulSvg() {
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const bits192 = [1, 1, 0, 0, 0, 0, 0, 0];
  const bits42 = [0, 0, 1, 0, 1, 0, 1, 0];
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="IPv4 32-bit dotted-decimal octet binary weights compared with rigid Classful A B C boundaries versus flexible CIDR slash-k prefixes"
    >
      {/* Top: 32-bit Dotted-Decimal & Octet Bit Weights */}
      <rect x="14" y="8" width="752" height="106" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="28" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. 32-Bit IPv4 Address = 4 Dotted-Decimal Octets (8 Bits Each, Value 0–255)
      </text>

      {/* Four Octets bar */}
      <rect x="28" y="38" width="102" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="79" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Octet 1 (b0–7)
      </text>
      <rect x="138" y="38" width="102" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="189" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Octet 2 (b8–15)
      </text>
      <rect x="248" y="38" width="102" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="299" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Octet 3 (b16–23)
      </text>
      <rect x="358" y="38" width="106" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="411" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Octet 4 (b24–31)
      </text>

      {/* Bit-weight ruler for 1 octet */}
      <text x="484" y="48" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        Bit weights inside ANY octet:
      </text>
      {weights.map((w, idx) => {
        const x = 484 + idx * 33;
        return (
          <g key={w}>
            <rect x={x} y="54" width="30" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x={x + 15} y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {w}
            </text>
          </g>
        );
      })}

      {/* Example conversions */}
      <text x="28" y="88" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Example <tspan fontWeight="700" fill="var(--accent)">192</tspan> = 128 + 64 ={' '}
        {bits192.join('')}₂ (subnet mask .192)
      </text>
      <text x="28" y="104" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Example <tspan fontWeight="700" fill="var(--ok)">42</tspan>  = 32 + 8 + 2 ={' '}
        {bits42.join('')}₂ (used in LPM below!)
      </text>

      {bits42.map((b, idx) => {
        const x = 484 + idx * 33;
        return (
          <g key={`b42-${idx}`}>
            <rect
              x={x}
              y="80"
              width="30"
              height="20"
              rx="3"
              fill={b === 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={b === 1 ? 'var(--ok)' : 'var(--border-strong)'}
            />
            <text
              x={x + 15}
              y="94"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={b === 1 ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {b}
            </text>
          </g>
        );
      })}
      <text x="748" y="94" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        =42
      </text>

      {/* Bottom Left: Classful Failure */}
      <rect x="14" y="124" width="366" height="100" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="28" y="145" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        2. Why Legacy Classful IPv4 (1981–1993) Broke
      </text>
      <text x="28" y="165" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Class A (/8):  16.8M IPs · Class B (/16): 65,536 IPs
      </text>
      <text x="28" y="182" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Class C (/24): 256 IPs   (ONLY 3 fixed sizes!)
      </text>
      <text x="28" y="202" fontSize="10" fill="var(--text-secondary)">
        Need 1,000 IPs? Class C is too small → forced into Class B
      </text>
      <text x="28" y="216" fontSize="10" fontWeight="650" fill="var(--danger)">
        → Wastes 64,536 IPs OR bloats core tables with 4 × /24s!
      </text>

      {/* Bottom Right: CIDR Solution */}
      <rect x="396" y="124" width="370" height="100" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="145" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. CIDR (RFC 4632, 1993): Slide /k to ANY Bit 0–32
      </text>
      <text x="410" y="165" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Prefix /k = top k network bits | (32−k) host bits
      </text>
      <text x="410" y="182" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Need 1,000 IPs? Allocate /22 → 2^(32−22) = 1,024 IPs!
      </text>
      <text x="410" y="202" fontSize="10" fill="var(--text-secondary)">
        Contiguous blocks aggregate into 1 summary route,
      </text>
      <text x="410" y="216" fontSize="10" fontWeight="650" fill="var(--ok)">
        saving both IPv4 space AND core router FIB memory.
      </text>
    </svg>
  );
}

function LpmWorkedBinarySvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <div className="lab-banner">
        <div style={{ fontSize: '0.84rem' }}>
          <strong>Incoming Packet Destination:</strong>{' '}
          <code className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
            203.0.113.42
          </code>
        </div>
        <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          11001011 . 00000000 . 01110001 .{' '}
          <strong style={{ color: 'var(--ok)' }}>001</strong>01010{' '}
          <span style={{ color: 'var(--text-muted)' }}>(42 = 32 + 8 + 2)</span>
        </div>
      </div>

      <table className="state-trace-table">
        <thead>
          <tr>
            <th>FIB Route Prefix</th>
            <th>Fixed Prefix Bits (Remaining bits = wildcard <code>*</code>)</th>
            <th>Matched?</th>
            <th>Prefix Length</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="mono" style={{ fontWeight: 600 }}>0.0.0.0/0</td>
            <td className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
              ********.********.********.********
            </td>
            <td className="mono" style={{ color: 'var(--accent)' }}>YES (default)</td>
            <td className="mono">0 bits</td>
          </tr>
          <tr>
            <td className="mono" style={{ fontWeight: 600 }}>203.0.113.0/24</td>
            <td className="mono" style={{ fontSize: '0.77rem' }}>
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>11001011.00000000.01110001</span>.********
            </td>
            <td className="mono" style={{ color: 'var(--accent)' }}>YES</td>
            <td className="mono">24 bits</td>
          </tr>
          <tr>
            <td className="mono" style={{ fontWeight: 600 }}>203.0.113.0/25</td>
            <td className="mono" style={{ fontSize: '0.77rem' }}>
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>11001011.00000000.01110001.0</span>*******
            </td>
            <td className="mono" style={{ color: 'var(--accent)' }}>YES (42 &lt; 128)</td>
            <td className="mono">25 bits</td>
          </tr>
          <tr style={{ background: 'var(--ok-soft)' }}>
            <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>203.0.113.32/27</td>
            <td className="mono" style={{ fontSize: '0.77rem' }}>
              <span style={{ color: 'var(--ok)', fontWeight: 700 }}>11001011.00000000.01110001.001</span>*****
            </td>
            <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>YES → WINNER!</td>
            <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>27 bits (Longest)</td>
          </tr>
          <tr style={{ opacity: 0.65 }}>
            <td className="mono">203.0.113.64/26</td>
            <td className="mono" style={{ fontSize: '0.77rem' }}>
              11001011.00000000.01110001.0<span style={{ color: 'var(--danger)', fontWeight: 800, textDecoration: 'underline' }}>1</span>******
            </td>
            <td className="mono" style={{ color: 'var(--danger)' }}>NO (bit 26: 0 ≠ 1)</td>
            <td className="mono">—</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function L2L3PacketWalkSvg() {
  return (
    <svg
      viewBox="0 0 780 128"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Host A checking subnet mask to either ARP directly on same LAN or ARP for Default Gateway R1, forwarding through R2 to Server B with L2 MAC rewritten every hop while L3 IP stays constant"
    >
      {/* Subnet test banner */}
      <rect x="12" y="6" width="756" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="24" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Host A Decision: <tspan fontWeight="700" fill="var(--accent)">(DstIP &amp; Mask) == (SrcIP &amp; Mask)</tspan>?{' '}
        <tspan fill="var(--ok)" fontWeight="700">YES (10.0.1.20) → ARP dst directly</tspan> ·{' '}
        <tspan fill="var(--warn)" fontWeight="700">NO (198.51.100.5) → ARP Default Gw R1!</tspan>
      </text>

      {/* Nodes */}
      <rect x="14" y="46" width="144" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="86" y="65" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Host A</text>
      <text x="86" y="82" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">10.0.1.10/24</text>
      <text x="86" y="98" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">MAC: AA · Gw: .1</text>

      <rect x="220" y="46" width="138" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="289" y="65" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Router R1 (Gw)</text>
      <text x="289" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">L: 10.0.1.1 (R1a)</text>
      <text x="289" y="98" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">R: 172.16.0.1 (R1b)</text>

      <rect x="420" y="46" width="138" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="489" y="65" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Router R2</text>
      <text x="489" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">L: 172.16.0.2 (R2a)</text>
      <text x="489" y="98" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">R: 198.51.100.1 (R2b)</text>

      <rect x="620" y="46" width="146" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="693" y="65" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Server B</text>
      <text x="693" y="82" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">198.51.100.5/24</text>
      <text x="693" y="98" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">MAC: BB</text>

      {/* Hop arrows */}
      <line x1="158" y1="82" x2="212" y2="82" stroke="var(--warn)" strokeWidth="2.5" />
      <polygon points="210,77 220,82 210,87" fill="var(--warn)" />
      <text x="188" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Hop 1</text>

      <line x1="358" y1="82" x2="412" y2="82" stroke="var(--warn)" strokeWidth="2.5" />
      <polygon points="410,77 420,82 410,87" fill="var(--warn)" />
      <text x="388" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Hop 2</text>

      <line x1="558" y1="82" x2="612" y2="82" stroke="var(--ok)" strokeWidth="2.5" />
      <polygon points="610,77 620,82 610,87" fill="var(--ok)" />
      <text x="588" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Hop 3</text>
    </svg>
  );
}

function MtuOverheadSvg() {
  return (
    <svg
      viewBox="0 0 780 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Ethernet 1500-byte MTU compared with encapsulated VPN or VXLAN tunnel payload shrinking to 1450 bytes and forcing fragmentation or PMTUD"
    >
      {/* Standard Ethernet Frame */}
      <text x="20" y="24" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Standard Ethernet II Link (MTU = 1500 B L3 payload inside L2 frame)
      </text>
      <rect x="20" y="34" width="84" height="44" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="62" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">Eth Hdr</text>
      <text x="62" y="68" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">14 B</text>

      <rect x="108" y="34" width="96" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="156" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">IPv4 Hdr</text>
      <text x="156" y="68" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">20 B</text>

      <rect x="208" y="34" width="496" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="456" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        L4 Header (TCP/UDP, Ch 4) + Application Payload (up to 1480 B)
      </text>
      <text x="456" y="69" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total L3 IP Packet = 1500 B ≤ 1500 B MTU ✓
      </text>

      <rect x="708" y="34" width="52" height="44" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="734" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">FCS</text>
      <text x="734" y="68" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">4 B</text>

      {/* Encapsulated Tunnel */}
      <text x="20" y="112" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Tunnel / Virtual Cloud Network (VXLAN L2-over-UDP +50 B · IPsec Encrypted VPN +60–80 B)
      </text>
      <rect x="20" y="122" width="144" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="92" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Outer IP + Tunnel</text>
      <text x="92" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">+50 B overhead</text>

      <rect x="168" y="122" width="510" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="423" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Inner 1500 B Packet → Total = 1550 B &gt; 1500 B Physical Underlay MTU!
      </text>
      <text x="423" y="157" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Exceeds physical link limit by 50 B → Must Fragment OR Drop + ICMP Error!
      </text>

      <rect x="682" y="122" width="78" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="721" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">+50 B</text>
      <text x="721" y="156" textAnchor="middle" fontSize="9" fill="var(--danger)">OVERFLOW</text>

      {/* Bottom invariant strip */}
      <rect x="20" y="178" width="740" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="200" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--danger)">Fragmentation trap:</tspan> Losing 1 fragment drops whole packet · Trailing fragments lack L4 TCP/UDP ports (Ch 4) ·{' '}
        <tspan fontWeight="700" fill="var(--ok)">IPv6 bans router fragmentation.</tspan>
      </text>
    </svg>
  );
}

function Ipv6BootstrapAndNat64Svg() {
  return (
    <svg
      viewBox="0 0 780 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="IPv6 ICMPv6 NDP and SLAAC multicast auto-configuration with DAD alongside NAT64 DNS64 464XLAT IPv6-only transition"
    >
      {/* Left: IPv6 NDP + SLAAC + DAD */}
      <rect x="14" y="8" width="368" height="168" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="198" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        IPv6: NDP + SLAAC + DAD (RFC 4861 / 4862)
      </text>
      <text x="198" y="45" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ICMPv6 Multicast · Replaces Broadcast ARP
      </text>

      <rect x="30" y="56" width="336" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="198" y="71" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. RS → Router Solicitation (ff02::2)
      </text>
      <rect x="30" y="82" width="336" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="198" y="97" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2. RA ← /64 Prefix + Default Gw + RDNSS
      </text>
      <rect x="30" y="108" width="336" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="198" y="123" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Host generates 64-bit random Interface ID (RFC 8981)
      </text>
      <rect x="30" y="134" width="336" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="198" y="149" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        4. DAD (Neighbor Solicitation check → no collision → UP)
      </text>

      {/* Right: NAT64 / DNS64 & 464XLAT */}
      <rect x="398" y="8" width="368" height="168" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="582" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        IPv6-Only → IPv4: NAT64 / 464XLAT (RFC 6146 / 6877)
      </text>
      <text x="582" y="45" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        DNS64 + Carrier PLAT + Phone CLAT
      </text>

      <rect x="414" y="56" width="336" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="582" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        DNS64 (RFC 6147)
      </text>
      <text x="582" y="82" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Synthesizes A 198.51.100.5 → 64:ff9b::198.51.100.5
      </text>

      <rect x="414" y="92" width="336" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="582" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        NAT64 Edge Gateway (Carrier PLAT)
      </text>
      <text x="582" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stateful 64:ff9b::/96 IPv6 ↔ IPv4 packet translation
      </text>

      <rect x="414" y="128" width="336" height="34" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="582" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        464XLAT = Handset CLAT + Carrier PLAT
      </text>
      <text x="582" y="155" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Translates hardcoded IPv4 literals on IPv6-only 5G phones
      </text>
    </svg>
  );
}

function NatTraversalSvg() {
  return (
    <svg
      viewBox="0 0 780 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram contrasting Endpoint-Independent Cone NAT allowing STUN discovery and direct UDP hole punching versus Symmetric NAT breaking hole punching and requiring a TURN relay orchestrated by ICE"
    >
      {/* Top half: Cone / EIM NAT + STUN + UDP Hole Punching */}
      <rect x="10" y="6" width="760" height="94" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="24" y="24" fontSize="11" fontWeight="700" fill="var(--ok)">
        ✓ Path A: Endpoint-Independent (Cone) NAT → STUN Discovery + Direct UDP Hole Punching
      </text>

      {/* Alice & NAT A */}
      <rect x="24" y="34" width="84" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="66" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Alice</text>
      <text x="66" y="70" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">10.0.0.5:5000</text>

      <rect x="128" y="34" width="114" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="185" y="51" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Cone NAT A</text>
      <text x="185" y="65" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">198.51.100.7</text>
      <text x="185" y="79" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">fixed :40001</text>

      {/* STUN + Signaling center */}
      <rect x="316" y="28" width="148" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="390" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">STUN + Signaling</text>
      <text x="390" y="54" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Reports &amp; swaps public IP:port</text>

      {/* Direct UDP punch arrow */}
      <line x1="242" y1="74" x2="530" y2="74" stroke="var(--ok)" strokeWidth="2.5" />
      <polygon points="248,69 239,74 248,79" fill="var(--ok)" />
      <polygon points="528,69 537,74 528,79" fill="var(--ok)" />
      <rect x="292" y="63" width="196" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="390" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct P2P UDP Hole Punch ↔
      </text>

      {/* NAT B & Bob */}
      <rect x="538" y="34" width="114" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="595" y="51" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Cone NAT B</text>
      <text x="595" y="65" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">203.0.113.9</text>
      <text x="595" y="79" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">fixed :52002</text>

      <rect x="672" y="34" width="84" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="714" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Bob</text>
      <text x="714" y="70" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">192.168.1.9:5000</text>

      {/* Lines Alice-NAT & NAT-Bob */}
      <line x1="108" y1="61" x2="128" y2="61" stroke="var(--accent)" strokeWidth="2" />
      <line x1="652" y1="61" x2="672" y2="61" stroke="var(--accent)" strokeWidth="2" />
      {/* Dashed STUN queries */}
      <line x1="242" y1="45" x2="316" y2="45" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="464" y1="45" x2="538" y2="45" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Bottom half: Symmetric NAT -> TURN Relay */}
      <rect x="10" y="108" width="760" height="92" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="24" y="126" fontSize="11" fontWeight="700" fill="var(--warn)">
        ⚠ Path B: Symmetric NAT (New Port per Destination!) → Hole Punch Fails → ICE Falls Back to TURN Relay
      </text>

      <rect x="24" y="136" width="176" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="112" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Symmetric NAT A</text>
      <text x="112" y="167" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">to STUN → :40001</text>
      <text x="112" y="180" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">to Bob  → :49877 (mismatch!)</text>

      <rect x="296" y="136" width="188" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="2" />
      <text x="390" y="155" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Public TURN Relay Server</text>
      <text x="390" y="170" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Forwards all packets</text>
      <text x="390" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Always works (+latency &amp; bandwidth $)</text>

      <rect x="580" y="136" width="176" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="668" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Symmetric NAT B</text>
      <text x="668" y="167" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">to STUN → :52002</text>
      <text x="668" y="180" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">to Alice → :61104 (mismatch!)</text>

      <line x1="200" y1="162" x2="290" y2="162" stroke="var(--warn)" strokeWidth="2.5" />
      <polygon points="288,157 296,162 288,167" fill="var(--warn)" />
      <line x1="484" y1="162" x2="574" y2="162" stroke="var(--warn)" strokeWidth="2.5" />
      <polygon points="572,157 580,162 572,167" fill="var(--warn)" />
    </svg>
  );
}

export const ipCidrAndNatTopic: Topic = {
  id: 'ip-cidr-and-nat',
  number: '3.1',
  title: 'IP, CIDR Subnetting, Longest Prefix Match & NAT',
  summary:
    'Why flat Layer-2 MAC addresses cannot route globally, how IPv4/IPv6 headers and CIDR prefix aggregation solve Internet scale, how L2→L3 forwarding and Longest Prefix Match work in hardware, and how PMTUD, NAT, DHCP, SLAAC, and NAT64 keep real networks running.',
  status: 'ready',
  sections: [
    {
      id: 'ip-addressing-cidr-lpm',
      number: '3.1.1',
      title: 'IP Addressing, CIDR Subnetting, LPM & L2→L3 Forwarding',
      depth: 'concept',
      summary:
        'From flat MAC address limits to hierarchical IP prefixes, Control Plane vs. Data Plane separation, IPv4 & IPv6 packet headers, binary octets & CIDR subnetting, interactive Longest Prefix Match, and the end-to-end L2→L3 default-gateway packet walk.',
      prerequisites: [
        '5-layer stack & encapsulation (Chapter 1)',
        'Ethernet frames, MAC addresses, ARP & L2 switches (Chapter 2)',
      ],
      terms: [
        'IP Address',
        'Prefix Aggregation',
        'Control Plane',
        'Data Plane',
        'RIB',
        'FIB',
        'TCAM',
        'IPv4',
        'IPv6',
        'TTL',
        'CIDR',
        'Subnet Mask',
        'RFC 1918',
        'Longest Prefix Match',
        'Default Gateway',
      ],
      slides: [
        {
          id: 'why-flat-macs-cannot-route',
          title: 'Why Flat MAC Addresses Cannot Route Across 8 Billion Devices',
          subtitle:
            'Chapter 2 solved local Ethernet switching using 48-bit MAC addresses. Here is why Layer 2 collapses the instant you try to connect the planet.',
          tag: 'Motivation',
          takeaway:
            'Flat MAC addresses act like Social Security Numbers (zero location hint); hierarchical IP prefixes act like postal ZIP codes, collapsing billions of hosts into ~1 million core routes.',
          visual: <FlatVsHierarchicalSvg />,
          terms: ['IP Address', 'Prefix Aggregation', 'MAC Address', 'ARP'],
          notes: (
            <>
              <p>
                In Chapter 2, an Ethernet switch learned every connected host&apos;s 48-bit MAC address
                and used ARP broadcasts to discover neighbors inside one Local Area Network (LAN). Why
                not simply wire all switches on Earth together into one giant Ethernet?
              </p>
              <p>Two physical walls stop flat Layer-2 scaling cold:</p>
              <ul>
                <li>
                  <strong>Zero Topological Structure (No Aggregation):</strong> MAC addresses are
                  assigned per factory batch (OUI + serial). Two consecutively numbered laptops might
                  be shipped to Tokyo and Berlin. A switch cannot summarize &ldquo;all Tokyo devices&rdquo;
                  into one rule — every switch would need an 8-billion-entry flat table.
                </li>
                <li>
                  <strong>Global Broadcast Meltdown:</strong> Unknown unicast flooding and ARP{' '}
                  <code>Who has X?</code> broadcasts must traverse every link in the L2 broadcast
                  domain. Even a few thousand hosts per second would saturate global fiber backbones.
                </li>
              </ul>
              <Callout kind="invariant" title="Layer 3 Solves Scale via Hierarchy">
                The <strong>Network Layer (Layer 3)</strong> introduces{' '}
                <strong>IP (Internet Protocol) addresses</strong> split into a{' '}
                <strong>network prefix</strong> (topological location, like a postal ZIP code) and a{' '}
                <strong>host identifier</strong>. Routers terminate L2 broadcast domains and forward
                packets using compact aggregated prefixes instead of individual host addresses.
              </Callout>
            </>
          ),
        },
        {
          id: 'data-plane-vs-control-plane',
          title: 'Forwarding (Data Plane) vs. Routing (Control Plane)',
          subtitle:
            'A router is really two distinct machines glued together: a slow software brain that maps the network, and a nanosecond hardware engine that moves packets.',
          tag: 'Core Abstraction',
          fragments: 2,
          takeaway:
            'Routing (Control Plane, ms software) computes the global map (RIB → FIB); Forwarding (Data Plane, ns ASIC/TCAM) executes per-packet lookups and rewrites L2 MAC headers at every hop.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ControlVsDataPlaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Control Plane (Routing — Software)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Runs routing protocols (covered in Topic 3.2) on the router&apos;s CPU to learn
                      paths across the network. Stores all learned candidates in the{' '}
                      <strong>RIB (Routing Information Base)</strong> and compiles winning entries
                      down into the compact <strong>FIB (Forwarding Information Base)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Data Plane (Forwarding — Hardware)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Runs in a custom switching <strong>ASIC</strong> (Application-Specific Integrated
                      Circuit) using <strong>TCAM</strong> (Ternary Content-Addressable Memory) or
                      compressed prefix lookup trees (<em>tries</em>) to match Dst IP in{' '}
                      <strong>nanoseconds</strong>, decrement <code>TTL</code> (hop counter, next
                      slide), and rewrite <strong>L2 Src/Dst MACs</strong> while leaving L3 IPs intact.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Control Plane', 'Data Plane', 'RIB', 'FIB', 'TCAM'],
          notes: (
            <>
              <p>
                Engineers frequently confuse <em>routing</em> and <em>forwarding</em>, yet separating
                them is the foundational architectural principle of every high-speed router and
                modern <strong>Software-Defined Network (SDN</strong> — centralizing the software
                control plane across a fleet of switches):
              </p>
              <ul>
                <li>
                  <strong>Routing (Control Plane):</strong> Network-wide logic that decides{' '}
                  <em>which end-to-end path</em> packets should take. Changes happen on millisecond to
                  second timescales when links fail or policies change.
                </li>
                <li>
                  <strong>Forwarding (Data Plane):</strong> Local per-router action moving an arriving
                  packet from an ingress port to the right egress port. A 100 Gbps port handling
                  64-byte packets must forward ~148.8 million packets per second — a budget of just{' '}
                  <strong>6.7 nanoseconds per packet</strong>!
                </li>
              </ul>
              <Callout kind="production" title="What Changes at Every Router Hop?">
                During a 12-hop Internet journey from your laptop to a server, the{' '}
                <strong>L3 Source &amp; Destination IP</strong> stay constant end-to-end (absent NAT),
                while the <strong>L2 Ethernet Source &amp; Destination MAC addresses</strong> are
                stripped and rewritten at <em>every single router hop</em> (and the IPv4{' '}
                <code>TTL</code> / IPv6 <code>Hop Limit</code> decreases by 1 at each hop).
              </Callout>
            </>
          ),
        },
        {
          id: 'ipv4-and-ipv6-headers',
          title: 'IPv4 vs. IPv6 Packet Headers: Anatomy & Hardware Evolution',
          subtitle:
            'Click any IPv4 bit range below to inspect what routers actually read in silicon — and see the three costly fields IPv6 deliberately deleted.',
          tag: 'Protocol Layout',
          fragments: 1,
          takeaway:
            'IPv4 carries 32-bit addresses plus variable options, router fragmentation, and per-hop checksums; IPv6 expands to 128-bit addresses with a fixed 40-byte header and zero router checksum or fragmentation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0} focusMode="keep">
                <BitField
                  title="IPv4 Header (RFC 791 — 20 Bytes Standard, 160 Bits)"
                  wordWidthLabel="5 × 32-bit words"
                  segments={IPV4_HEADER_SEGMENTS}
                  defaultSelectedId="ttl"
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.3rem' }}>
                      IPv6 (RFC 8200): Fixed 40 B
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>128-bit Src &amp; Dst IPs</strong> (32 B of the 40 B) give{' '}
                      <span className="mono">3.4 × 10³⁸</span> addresses — removing IPv4&apos;s
                      variable <code>IHL</code> (header length) field for simpler fast-path hardware.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.3rem' }}>
                      No Header Checksum
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      IPv4 routers must recompute the header checksum every hop when <code>TTL</code>{' '}
                      decrements. IPv6 drops it, relying on L2 CRC-32 and mandatory L4 checksums.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.3rem' }}>
                      No Router Fragmentation
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      IPv6 removes fragmentation fields from the base header; only the{' '}
                      <strong>sending host</strong> adapts packet size (via Path MTU Discovery, Sec
                      3.1.2), keeping core routers fast.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['IPv4', 'IPv6', 'TTL', 'IHL', 'DSCP', 'ECN', 'Header Checksum'],
          references: [
            {
              label: 'RFC 791 — Internet Protocol (IPv4)',
              authors: 'J. Postel',
              venue: 'IETF STD 5',
              year: 1981,
            },
            {
              label: 'RFC 8200 — Internet Protocol, Version 6 (IPv6) Specification',
              authors: 'S. Deering, R. Hinden',
              venue: 'IETF STD 86',
              year: 2017,
            },
          ],
          notes: (
            <>
              <p>
                Notice how <strong>IPv4 is a best-effort, connectionless datagram service</strong>:
                routers carry zero per-connection state, packets may arrive out of order, be
                duplicated, or be silently dropped when queues overflow. Reliability and ordering
                belong in Layer 4 (Chapter 4), honoring the End-to-End Principle from Chapter 1.
              </p>
              <Callout kind="invariant" title="Why TTL Exists in Layer 3 (and Not Layer 2 Ethernet)">
                Ethernet frames have <strong>no TTL field</strong> — which is why Chapter 2 needed
                Spanning Tree Protocol (STP) to stop Layer-2 broadcast storms from looping forever.
                Layer 3 instead embeds an 8-bit <strong>TTL</strong> (IPv4) /{' '}
                <strong>Hop Limit</strong> (IPv6) initialized by the sender (commonly 64 on Linux,
                128 on Windows). Every router decrements it by 1 and drops the packet at 0, capping
                transient routing loops cleanly and enabling <code>traceroute</code> (which probes
                with <code>TTL=1, 2, 3…</code> to elicit ICMP <code>Time Exceeded</code> replies
                from each hop!).
              </Callout>
              <p>
                IPv6 also replaces IPv4&apos;s <code>Protocol</code> with <code>Next Header</code>{' '}
                (chaining optional Extension Headers cleanly) and adds a 20-bit{' '}
                <strong>Flow Label</strong> so routers and load balancers can hash encrypted packets
                onto the same path without inspecting Layer-4 headers.
              </p>
            </>
          ),
        },
        {
          id: 'classful-to-cidr-binary',
          title: 'From Classful IPv4 to CIDR Binary Prefixes',
          subtitle:
            'Before splitting subnets, refresh how a 32-bit IPv4 address decomposes into four 8-bit dotted-decimal octets — and why CIDR replaced rigid Class A/B/C boundaries.',
          tag: 'Binary Foundation',
          takeaway:
            'An IPv4 address is just 32 bits written as four 0–255 octets (bit weights 128..1); CIDR (/k) places the network/host boundary at any bit position to eliminate Classful waste.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <BinaryOctetAndClassfulSvg />
              <div className="lab-banner" style={{ fontSize: '0.8rem' }}>
                <span>
                  <strong>IPv6 Contrast (Preview of Sec 3.1.2):</strong> IPv6 uses 128-bit hex
                  prefixes (e.g., <code className="mono">2001:db8:1:2::/64</code>). Every LAN
                  subnet is standardized to a <strong>/64</strong> (2⁶⁴ host IDs), letting hosts
                  auto-configure via <strong>SLAAC + Neighbor Discovery</strong> without ARP or
                  manual subnet crunching.
                </span>
              </div>
            </div>
          ),
          terms: ['CIDR', 'Octet', 'Classful Addressing', 'Subnet Mask'],
          references: [
            {
              label: 'RFC 4632 — Classless Inter-Domain Routing (CIDR)',
              authors: 'V. Fuller, T. Li',
              venue: 'IETF BCP 122',
              year: 2006,
            },
          ],
          notes: (
            <>
              <p>
                Every subnetting and Longest Prefix Match problem becomes effortless the moment you
                read dotted-decimal IPv4 as <strong>32 contiguous bits</strong> grouped into four
                8-bit octets. Memorize the 8 powers of two inside one octet:{' '}
                <code>128, 64, 32, 16, 8, 4, 2, 1</code>. Adding consecutive high bits gives the
                exact subnet mask octets you see everywhere in production:
              </p>
              <ul>
                <li><code>10000000₂</code> = <code>128</code> (<code>/25</code>)</li>
                <li><code>11000000₂</code> = <code>192</code> (<code>/26</code>)</li>
                <li><code>11100000₂</code> = <code>224</code> (<code>/27</code>)</li>
                <li><code>11110000₂</code> = <code>240</code> (<code>/28</code>)</li>
              </ul>
              <Callout kind="production" title="IPv4 DHCP+ARP vs. IPv6 /64 SLAAC+NDP">
                In IPv4, tiny subnets force careful CIDR packing and rely on <strong>DHCP</strong>{' '}
                (IP lease) + <strong>ARP</strong> (broadcast L2 resolution). In IPv6, every standard
                LAN receives a huge <code>/64</code> prefix, allowing stateless auto-configuration (
                <strong>SLAAC</strong>) and multicast <strong>Neighbor Discovery (NDP)</strong> —
                covered in detail in Section 3.1.2!
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-cidr-subnetting',
          title: 'CIDR Notation & Worked Subnetting: Splitting 10.20.30.0/24 into /26s',
          subtitle:
            'Now apply binary bit-borrowing to carve one /24 block into four aligned /26 subnets — and memorize the three RFC 1918 private blocks.',
          tag: 'Worked Math',
          takeaway:
            'A /k prefix fixes the top k bits as the network ID and leaves (32 − k) host bits, yielding 2^(32−k) total addresses and 2^(32−k) − 2 usable host IPs.',
          visual: (
            <Derivation
              title="Worked CIDR Subnetting: 10.20.30.0/24 → Four /26 Subnets"
              revealAllByDefault
              steps={[
                {
                  label: 'Start with a /24 block & borrow 2 host bits for /26',
                  tex: '\\text{Prefix } /26 \\implies 26\\text{ network bits},\\quad h = 32 - 26 = 6\\text{ host bits}',
                  note: 'Borrowing 2 bits from the 4th octet creates 2² = 4 equal subnets. Each subnet contains 2⁶ = 64 addresses (62 usable hosts after reserving Network ID .all-0s and Broadcast .all-1s).',
                },
                {
                  label: 'Write the 4th octet in binary: [2 subnet bits | 6 host bits]',
                  tex: '\\underbrace{b_7\\,b_6}_{\\text{subnet }\\in\\{00,01,10,11\\}} \\mid \\underbrace{b_5\\,b_4\\,b_3\\,b_2\\,b_1\\,b_0}_{\\text{host }\\in[0..63]} \\implies \\text{Subnet Mask} = 255.255.255.192',
                  note: '192 = 128 + 64 = 11000000₂. Bitwise-ANDing any IP with the subnet mask zeros the 6 host bits and yields its exact Network Address.',
                },
                {
                  label: 'Enumerate all four /26 subnets cleanly',
                  tex: '\\begin{aligned} 00\\!: &\\; 10.20.30.0/26 &&(\\text{usable } .1\\text{–}.62,\\; \\text{bcast } .63) \\\\ 01\\!: &\\; 10.20.30.64/26 &&(\\text{usable } .65\\text{–}.126,\\; \\text{bcast } .127) \\\\ 10\\!: &\\; 10.20.30.128/26 &&(\\text{usable } .129\\text{–}.190,\\; \\text{bcast } .191) \\\\ 11\\!: &\\; 10.20.30.192/26 &&(\\text{usable } .193\\text{–}.254,\\; \\text{bcast } .255) \\end{aligned}',
                  note: 'Every subnet boundary must align to a multiple of its block size (64 here). Thus 10.20.30.32/26 is NOT a valid aligned prefix—its true /26 base is 10.20.30.0/26.',
                },
                {
                  label: 'RFC 1918 Private Ranges (Non-Routable on Public Internet)',
                  tex: '10.0.0.0/8 \\;(16.8\\text{M}) \\quad\\mid\\quad 172.16.0.0/12 \\;(1.05\\text{M}) \\quad\\mid\\quad 192.168.0.0/16 \\;(65.5\\text{K})',
                  note: 'Every home Wi-Fi, corporate LAN, and cloud VPC (Virtual Private Cloud) reuses these exact private blocks locally; public Internet routers drop RFC 1918 destinations.',
                },
              ]}
            />
          ),
          terms: ['CIDR', 'Subnet Mask', 'Network Address', 'Broadcast Address', 'RFC 1918'],
          references: [
            {
              label: 'RFC 4632 — Classless Inter-Domain Routing (CIDR)',
              authors: 'V. Fuller, T. Li',
              venue: 'IETF BCP 122',
              year: 2006,
            },
            {
              label: 'RFC 1918 — Address Allocation for Private Internets',
              authors: 'Y. Rekhter et al.',
              venue: 'IETF BCP 5',
              year: 1996,
            },
          ],
          notes: (
            <>
              <p>
                Notice <code>2²⁴ = 16,777,216 ≈ 16.8M</code> addresses in <code>10.0.0.0/8</code>.
                Because CIDR aligns every prefix to a power-of-two boundary, checking alignment takes
                one division: the starting octet must be divisible by the block size (<code>64</code>{' '}
                for <code>/26</code>, <code>32</code> for <code>/27</code>, <code>16</code> for{' '}
                <code>/28</code>).
              </p>
              <Callout kind="production" title="Cloud VPC Usable Host Gotcha">
                Standard IPv4 math reserves <strong>2 addresses</strong> per subnet (network ID and
                broadcast). In AWS/GCP/Azure <strong>VPC (Virtual Private Cloud)</strong> subnets,
                the cloud provider reserves <strong>3 additional IPs</strong> (e.g., <code>.1</code>{' '}
                VPC router, <code>.2</code> DNS name server [Ch 6], <code>.3</code> future use), so a{' '}
                <code>/26</code> VPC subnet yields <strong>59</strong> usable instance IPs rather
                than 62! Meanwhile, point-to-point router links commonly use{' '}
                <strong>RFC 3021 <code>/31</code></strong> (2 usable host IPs, zero wasted broadcast)
                and <strong>loopback interfaces</strong> (virtual software interfaces that stay up as
                long as the router is alive, independent of physical port flaps) use{' '}
                <code>/32</code> (IPv4) or <code>/128</code> (IPv6).
              </Callout>
            </>
          ),
        },
        {
          id: 'longest-prefix-match-worked',
          title: 'Longest Prefix Match (LPM): Binary Tie-Breaking in Routers',
          subtitle:
            'Because CIDR allows overlapping routes (a broad /24 aggregate plus a carved-out /27 exception), routers need one deterministic forwarding rule.',
          tag: 'Core Rule',
          takeaway:
            'When a destination IP matches multiple prefixes in a router’s FIB, hardware ALWAYS forwards via the matching entry with the largest prefix length (/k — most specific match).',
          visual: <LpmWorkedBinarySvg />,
          terms: ['Longest Prefix Match', 'FIB', 'TCAM', 'Default Route'],
          notes: (
            <>
              <p>
                Notice why overlapping prefixes are essential on the real Internet: suppose an ISP
                owns <code>203.0.113.0/24</code> and advertises that single summary route, except
                one customer owning <code>203.0.113.32/27</code> moved to a direct fiber link on{' '}
                <code>eth3</code>. Rather than splitting the <code>/24</code> into seven awkward
                fragments, the router simply installs <em>both</em> prefixes and relies on{' '}
                <strong>Longest Prefix Match (LPM)</strong> to carve out the exception cleanly.
              </p>
              <Callout kind="production" title="How Hardware & Linux Execute LPM at 100M+ Packets/Sec">
                Linearly scanning 1,000,000 prefixes would take milliseconds. High-end switches use{' '}
                <strong>TCAM (Ternary Content-Addressable Memory)</strong>, where every bit stores{' '}
                <code>0</code>, <code>1</code>, or <code>*</code> (don&apos;t care). TCAM compares
                the destination IP against <em>every entry in parallel in a single clock cycle</em>{' '}
                and returns the highest-priority (longest-prefix) match. Software routers (like the
                Linux kernel&apos;s <code>net/ipv4/fib_trie.c</code>) use{' '}
                <strong>LC-Tries (Level-Compressed Tries</strong>, collapsing sparse binary paths
                into multi-bit strides) or <strong>DIR-24-8</strong> (a 2-level table indexing the
                top 24 IPv4 bits directly in one 16M-entry flat array, with an 8-bit overflow table
                for <code>/25–/32</code>) to resolve LPM in 1–2 cache accesses.
              </Callout>
            </>
          ),
        },
        {
          id: 'lpm-forwarding-interactive-lab',
          title: 'Interactive Lab: Binary Longest Prefix Match & Route Failover',
          subtitle:
            'Probe preset or custom IPv4 addresses bit-by-bit against a router FIB — and toggle withdrawing the /27 route live to watch seamless LPM failover to /25.',
          tag: 'Interactive Lab',
          takeaway:
            'LPM evaluates every active prefix in parallel and forwards to the most-specific match; if that specific route withdraws, traffic automatically fails over to the next-longest covering aggregate.',
          visual: <LpmForwardingLab />,
          terms: ['Longest Prefix Match', 'FIB', 'TCAM', 'Default Route'],
          notes: (
            <>
              <p>Try these three experiments in the simulator above:</p>
              <ol>
                <li>
                  Click through <code>203.0.113.42</code>, <code>203.0.113.100</code>,{' '}
                  <code>203.0.113.199</code>, and <code>198.51.100.5</code> to see exactly which bit
                  causes a prefix to fail (underlined red) vs. win (green).
                </li>
                <li>
                  Select <code>203.0.113.42</code> and click{' '}
                  <strong>Withdraw /27 (Failover)</strong>: watch the router automatically drop back
                  to <code>203.0.113.0/25</code> (<code>eth2</code>) with zero manual re-indexing!
                </li>
                <li>
                  Type <code>203.0.113.63</code> (last address inside <code>.32/27</code>) vs.{' '}
                  <code>203.0.113.64</code> (first address outside <code>.32/27</code>) into the
                  custom IP box to verify the exact binary boundary at bit 27.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'l2-l3-host-to-gateway-walk',
          title: 'End-to-End Packet Walk: Same Subnet vs. Default Gateway (L2 vs. L3)',
          subtitle:
            'Closing the bridge from Chapter 2 (ARP & Ethernet) to Chapter 3 (IP Routing): watch what stays constant and what gets rewritten at every router hop.',
          tag: 'L2→L3 Bridge',
          takeaway:
            'Hosts compare (DstIP & Mask) == (SrcIP & Mask) to decide between local ARP and their Default Gateway; across router hops, L2 Src/Dst MACs rewrite every hop while L3 Src/Dst IPs stay constant and TTL decrements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <L2L3PacketWalkSvg />
              <StateTrace
                title="2-Router Packet Trace: Host A (10.0.1.10/24) → Server B (198.51.100.5/24)"
                columns={['Header / Engine Field', 'On-the-Wire Value', 'Change']}
                steps={[
                  {
                    label: 'Hop 1: Host A → Default Gateway R1',
                    summary:
                      'Host A masks Dst (198.51.100.0 ≠ 10.0.1.0) → remote subnet! Host A ARPs for Default Gateway 10.0.1.1 (MAC R1a), sets L2 Dst = R1a, L3 Dst = 198.51.100.5, TTL = 64.',
                    state: {
                      'L2 Src MAC → Dst MAC': 'AA → R1a (Host A to Gateway R1)',
                      'L3 Src IP → Dst IP': '10.0.1.10 → 198.51.100.5',
                      'IPv4 TTL': '64 (initial OS value)',
                      'Lookup Action': 'Subnet mismatch → ARP Default Gw R1',
                    },
                  },
                  {
                    label: 'Hop 2: Router R1 → Router R2',
                    summary:
                      'R1 strips L2 frame, runs FIB LPM on 198.51.100.5 → next-hop 172.16.0.2 (R2). R1 decrements TTL (64→63), updates IPv4 header checksum, and wraps a brand-new L2 frame (R1b → R2a).',
                    status: 'ok',
                    state: {
                      'L2 Src MAC → Dst MAC': 'R1b → R2a (REWRITTEN by R1!)',
                      'L3 Src IP → Dst IP': '10.0.1.10 → 198.51.100.5 (UNCHANGED)',
                      'IPv4 TTL': '63 (decremented by 1)',
                      'Lookup Action': 'R1 FIB LPM → 198.51.100.0/24 via R2',
                    },
                  },
                  {
                    label: 'Hop 3: Router R2 → Server B (Final LAN Delivery)',
                    summary:
                      'R2 sees 198.51.100.0/24 is directly attached! R2 decrements TTL (63→62), ARPs for 198.51.100.5 (MAC BB), rewrites L2 frame (R2b → BB), and delivers to Server B.',
                    status: 'ok',
                    state: {
                      'L2 Src MAC → Dst MAC': 'R2b → BB (REWRITTEN by R2!)',
                      'L3 Src IP → Dst IP': '10.0.1.10 → 198.51.100.5 (UNCHANGED)',
                      'IPv4 TTL': '62 (decremented by 1)',
                      'Lookup Action': 'R2 directly connected → ARP Server B',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['Default Gateway', 'ARP', 'Longest Prefix Match', 'TTL'],
          notes: (
            <>
              <p>
                This is the single most important mental model connecting Layer 2 and Layer 3:
              </p>
              <ul>
                <li>
                  <strong>Same-Subnet Case:</strong> If Host A (<code>10.0.1.10/24</code>) sends to{' '}
                  <code>10.0.1.20</code>, then{' '}
                  <code>(10.0.1.20 &amp; 255.255.255.0) == (10.0.1.10 &amp; 255.255.255.0)</code>.
                  Host A broadcasts ARP directly for <code>10.0.1.20</code> and never touches its
                  default gateway.
                </li>
                <li>
                  <strong>Remote-Subnet Case:</strong> For <code>198.51.100.5</code>, the masked
                  network IDs differ, so Host A consults its local routing table&apos;s{' '}
                  <code>0.0.0.0/0</code> default route, ARPs for its <strong>Default Gateway</strong>{' '}
                  (<code>10.0.1.1</code>), and puts <code>R1a</code> in the Ethernet Destination MAC
                  while keeping <code>198.51.100.5</code> in the IP Destination!
                </li>
              </ul>
              <Callout kind="invariant" title="L2 Is Hop-by-Hop; L3 Is End-to-End">
                Never say &ldquo;ARP finds the destination server&apos;s MAC address across the
                Internet.&rdquo; ARP only ever resolves the MAC address of the{' '}
                <em>immediate Layer-2 next hop</em> (either a peer on your LAN or your local router).
              </Callout>
            </>
          ),
        },
        {
          id: 'cidr-lpm-check',
          title: 'Retrieval Check: CIDR Boundaries & Longest Prefix Match',
          subtitle: 'Compute the binary prefix bounds mentally — do not guess from decimal prefixes alone.',
          tag: 'Retrieval Check',
          takeaway:
            'Always convert the critical octet into binary (or block-size multiples) to verify whether a destination IP falls inside a CIDR prefix before comparing /k lengths.',
          visual: (
            <CheckQuestion
              scenario={`Router FIB entries:\n  1) 10.40.0.0/16   → gw-A\n  2) 10.40.16.0/20  → gw-B\n  3) 10.40.20.0/22  → gw-C\n  4) 10.40.22.0/24  → gw-D\n\nIncoming packet destination IP: 10.40.23.14`}
              prompt="Which next-hop gateway does the router forward 10.40.23.14 to?"
              options={[
                { id: 'a', label: 'gw-A (10.40.0.0/16)', detail: 'Broadest matching prefix' },
                { id: 'b', label: 'gw-B (10.40.16.0/20)', detail: 'Covers 10.40.16.0 – 10.40.31.255' },
                { id: 'c', label: 'gw-C (10.40.20.0/22)', detail: 'Covers 10.40.20.0 – 10.40.23.255' },
                { id: 'd', label: 'gw-D (10.40.22.0/24)', detail: 'Longest /24 prefix in table' },
              ]}
              correctId="c"
              explanation="10.40.22.0/24 only covers 10.40.22.0–10.40.22.255, so 10.40.23.14 fails to match /24 at bit 24 (23 = 00010111₂ vs. 22 = 00010110₂). Next, /22 has a 3rd-octet block size of 2^(24−22) = 4, so 10.40.20.0/22 covers 10.40.20.0 through 10.40.23.255 — a match! Both /16 and /20 also match, so LPM selects the longest matching prefix: 10.40.20.0/22 → gw-C."
            />
          ),
          terms: ['CIDR', 'Longest Prefix Match', 'FIB'],
          notes: (
            <>
              <p>
                A fast mental shortcut for prefix lengths between <code>/17</code> and{' '}
                <code>/24</code>: the 3rd octet block size is <code>2^(24 − k)</code>. For{' '}
                <code>/22</code>, the block size is <code>2² = 4</code>, so blocks start at{' '}
                <code>0, 4, 8, 12, 16, 20, 24…</code>. Because <code>23</code> lies inside{' '}
                <code>[20, 23]</code>, <code>10.40.23.14</code> belongs to{' '}
                <code>10.40.20.0/22</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mtu-pmtud-and-nat',
      number: '3.1.2',
      title: 'MTU, PMTUD, NAT, Host Bootstrap (DHCP/SLAAC) & NAT Traversal',
      depth: 'mechanism',
      summary:
        'Why packet sizes must fit the narrowest link on a path, how PMTUD blackholes break production VPNs, how NAPT/CGNAT stretched IPv4, how hosts bootstrap IPv4/IPv6 (DHCP, NDP/SLAAC, NAT64/464XLAT), and how STUN/TURN/ICE punch through NAT.',
      prerequisites: [
        'IPv4 & IPv6 headers, DF flag, CIDR & RFC 1918 private ranges (Section 3.1.1)',
      ],
      terms: [
        'MTU',
        'Fragmentation',
        'ICMP',
        'PMTUD',
        'PMTUD Blackhole',
        'MSS Clamping',
        'NAT',
        'NAPT',
        'CGNAT',
        'nf_conntrack',
        'DHCP',
        'NDP',
        'SLAAC',
        'NAT64',
        '464XLAT',
        'STUN',
        'TURN',
        'ICE',
        'UDP Hole Punching',
      ],
      slides: [
        {
          id: 'mtu-and-fragmentation',
          title: 'MTU, Tunnel Overhead & Why IP Fragmentation Is Harmful',
          subtitle:
            'Every physical link enforces a Maximum Transmission Unit (MTU). Encapsulating packets inside VPNs or cloud overlays shrinks the usable payload budget.',
          tag: 'Packet Sizing',
          takeaway:
            'In-network IPv4 fragmentation amplifies packet loss and breaks stateless firewalls; modern networks set DF=1 and adapt packet sizes at the sender instead.',
          visual: <MtuOverheadSvg />,
          terms: ['MTU', 'Fragmentation', 'DF Flag', 'VXLAN', 'IPsec'],
          references: [
            {
              label: 'Fragmentation Considered Harmful',
              authors: 'C. A. Kent, J. C. Mogul',
              venue: 'ACM SIGCOMM',
              year: 1987,
            },
          ],
          notes: (
            <>
              <p>
                A link&apos;s <strong>MTU (Maximum Transmission Unit)</strong> is the largest Layer-3
                IP packet (header + payload) that fits inside one Layer-2 frame. Standard Ethernet II
                enforces a <strong>1500-byte MTU</strong>; inside datacenters, operators often enable{' '}
                <strong>Jumbo Frames (9000 bytes)</strong> to reduce per-packet CPU interrupt overhead.
              </p>
              <p>
                When an IPv4 packet exceeds an egress link&apos;s MTU and its <code>DF</code>{' '}
                (Don&apos;t Fragment) bit is <code>0</code>, the router slices the payload into
                multiple smaller IP packets sharing the same 16-bit <code>Identification</code>,
                setting <code>MF=1</code> (More Fragments) on all but the last fragment and marking
                each chunk&apos;s byte position in <code>Fragment Offset</code> (in 8-byte units).
                Only the final destination host reassembles them.
              </p>
              <Callout kind="research" title="Kent & Mogul (SIGCOMM 1987): Fragmentation Considered Harmful">
                <ol style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Loss Amplification:</strong> If a packet is split into 3 fragments and a
                    link has 1% loss, losing <em>any single fragment</em> forces the destination to
                    discard the entire packet and retransmit all 3.
                  </li>
                  <li>
                    <strong>Firewall &amp; Load-Balancer Blindness:</strong> Layer-4 port numbers
                    (TCP/UDP, Ch 4) exist <em>only in the first fragment</em>. Stateless firewalls
                    and multi-path load-balancing hashers (ECMP, Sec 3.2.1) cannot classify trailing
                    fragments.
                  </li>
                  <li>
                    <strong>Reassembly DoS:</strong> Holding partial fragments in kernel RAM until
                    timeout lets attackers exhaust receiver memory.
                  </li>
                </ol>
              </Callout>
            </>
          ),
        },
        {
          id: 'pmtud-and-icmp-blackhole',
          title: 'Path MTU Discovery (PMTUD), ICMP & The Classic Blackhole Outage',
          subtitle:
            'Step through how hosts discover the narrowest link along a path — and why dropping ICMP turns VPNs and cloud overlays into silent blackholes.',
          tag: 'Production Failure',
          takeaway:
            'PMTUD relies on ICMP Type 3 Code 4 (or ICMPv6 Type 2) when DF=1 packets exceed tunnel MTU; blocking ICMP hangs large transfers while pings succeed.',
          visual: (
            <SequenceDiagram
              title="Path MTU Discovery (Normal vs. Firewall ICMP Blackhole)"
              actors={[
                { id: 'sender', label: 'App Server', sublabel: 'Eth MTU 1500' },
                { id: 'fw', label: 'Edge Firewall', sublabel: 'Blocks ICMP?' },
                { id: 'vpn', label: 'VPN Router', sublabel: 'Tunnel MTU 1420' },
                { id: 'client', label: 'Remote Client', sublabel: 'Waiting for JSON' },
              ]}
              steps={[
                {
                  from: 'sender',
                  to: 'client',
                  label: '1. Small probes & handshakes (120 B, DF=1)',
                  detail: 'Ping, DNS, SSH banners, and TLS handshakes stay under 1420 B and succeed normally.',
                  cost: '120 B ✓',
                },
                {
                  from: 'sender',
                  to: 'vpn',
                  label: '2. Full-size payload (1500 B, DF=1)',
                  detail: 'Server sends a 1500 B Don’t Fragment packet toward the 1420 B VPN tunnel.',
                  cost: '1500 B > 1420 B',
                },
                {
                  from: 'vpn',
                  to: 'fw',
                  label: '3. Drop + ICMP 3/4 (Frag Needed, MTU=1420)',
                  detail: 'VPN router drops the packet and returns ICMP Type 3 Code 4 (ICMPv6 Type 2) with Next-Hop MTU 1420.',
                  kind: 'return',
                  cost: 'ICMP 3/4',
                },
                {
                  from: 'fw',
                  to: 'fw',
                  label: '4. BLACKHOLE: Firewall Silently Drops ICMP!',
                  detail: 'A blanket "DROP ALL ICMP" rule hides the MTU hint; server retries 1500 B until timeout.',
                  kind: 'fault',
                  cost: 'SILENT HANG',
                },
                {
                  from: 'sender',
                  to: 'client',
                  label: '5. Fix: Permit ICMP 3/4 or Clamp TCP MSS = 1380 B',
                  detail: 'Allowing ICMP 3/4 — or clamping MSS to 1420 − 40 = 1380 B at the VPN edge — restores streaming.',
                  cost: '1420 B ✓',
                },
              ]}
            />
          ),
          terms: ['ICMP', 'PMTUD', 'PMTUD Blackhole', 'MSS Clamping', 'traceroute'],
          references: [
            {
              label: 'RFC 792 — Internet Control Message Protocol (ICMP)',
              authors: 'J. Postel',
              venue: 'IETF STD 5',
              year: 1981,
            },
            {
              label: 'RFC 1191 — Path MTU Discovery',
              authors: 'J. Mogul, S. Deering',
              venue: 'IETF',
              year: 1990,
            },
            {
              label: 'RFC 8201 — Path MTU Discovery for IP version 6',
              authors: 'J. McCann, S. Deering, J. Mogul, R. Hinden',
              venue: 'IETF STD 87',
              year: 2017,
            },
          ],
          notes: (
            <>
              <p>
                <strong>ICMP (Internet Control Message Protocol, RFC 792)</strong> is Layer 3&apos;s
                diagnostic and error-signaling companion to IP (Protocol 1 in IPv4; ICMPv6 Next
                Header 58 in IPv6). Beyond PMTUD, ICMP powers <code>ping</code> (Type 8/0 Echo
                Request/Reply) and <code>traceroute</code>/<code>mtr</code> (Type 11 Time Exceeded
                when <code>TTL</code> hits 0).
              </p>
              <Callout kind="pitfall" title="The #1 Cloud & VPN Mystery: 'Ping Works, HTTPS Hangs!'">
                Whenever small packets succeed (<code>ping</code>, <code>ssh</code> login,{' '}
                <code>curl -I</code>) but large payloads stall immediately over a VPN,{' '}
                <strong>PPPoE</strong> (Point-to-Point Protocol over Ethernet — DSL/fiber access
                links with 1492 B MTU), or Kubernetes VXLAN overlay, run a non-fragmentable ping
                sweep: <code>ping -M do -s 1472 &lt;host&gt;</code> (Linux) or{' '}
                <code>ping -D -s 1472 &lt;host&gt;</code> (macOS). Two production fixes prevent this
                forever: (1) <strong>Never block ICMP Type 3 Code 4 / ICMPv6 Type 2</strong>, and (2)
                enable <strong>TCP MSS Clamping</strong> at tunnel edges plus{' '}
                <strong>PLPMTUD (RFC 4821 / RFC 8899)</strong>, which probes packet sizes using
                Layer-4 transport acknowledgments (ACKs, Ch 4) without trusting ICMP.
              </Callout>
              <Callout kind="production" title="Reading traceroute / mtr Like a Staff Engineer (Preview of Ch 8)">
                Core routers generate ICMP <code>Time Exceeded</code> on their slow control-plane
                CPU and aggressively rate-limit it. Seeing 40% loss or 120 ms latency at Hop 4 while
                Hops 5–10 show 0% loss and 18 ms means Hop 4 is merely deprioritizing ICMP replies —
                NOT dropping your real forwarded data traffic!
              </Callout>
            </>
          ),
        },
        {
          id: 'nat-napt-cgnat',
          title: 'NAT, NAPT & Carrier-Grade NAT (CGNAT): Stretching IPv4',
          subtitle:
            'IPv4 only has 4.29 billion addresses — far fewer than the 20+ billion devices online. NAPT multiplexes thousands of private RFC 1918 hosts behind one public IP.',
          tag: 'Address Translation',
          fragments: 1,
          takeaway:
            'NAPT maintains a stateful table (e.g., Linux nf_conntrack) rewriting (private IP, port) ↔ (public WAN IP, port) — risking SNAT port exhaustion (~64K ports/dst) and Double NAT under CGNAT (100.64.0.0/10).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="keep">
                <StateTrace
                  title="Stateful NAPT Translation Table Walkthrough (Outbound Request & Reply)"
                  columns={['Packet / Router Field', 'Current Value', 'Change']}
                  steps={[
                    {
                      label: '1. Private Host Sends Request',
                      summary:
                        'Laptop (192.168.1.15, temporary 16-bit L4 ephemeral port 54120, Ch 4) sends a packet to web server 93.184.216.34:443. Public Internet routers cannot route back to RFC 1918 192.168.1.15.',
                      state: {
                        'Packet Src IP:Port': '192.168.1.15 : 54120',
                        'Packet Dst IP:Port': '93.184.216.34 : 443',
                        'NAT State Table': '(empty)',
                        'L3/L4 Checksums': 'original (private Src)',
                      },
                    },
                    {
                      label: '2. NAT Router Rewrites Outbound Header',
                      summary:
                        'NAT gateway allocates public port 40001 on its external WAN IP (198.51.100.7), inserts a row in its connection-tracking table (Linux nf_conntrack), rewrites Src IP:Port, and updates checksums.',
                      status: 'ok',
                      state: {
                        'Packet Src IP:Port': '198.51.100.7 : 40001',
                        'Packet Dst IP:Port': '93.184.216.34 : 443',
                        'NAT State Table': '198.51.100.7:40001 ↔ 192.168.1.15:54120',
                        'L3/L4 Checksums': 'recomputed for public Src',
                      },
                    },
                    {
                      label: '3. Server Replies to Public WAN IP',
                      summary:
                        'The server has zero idea 192.168.1.15 exists — it replies straight to the NAT gateway’s public WAN IP 198.51.100.7:40001.',
                      state: {
                        'Packet Src IP:Port': '93.184.216.34 : 443',
                        'Packet Dst IP:Port': '198.51.100.7 : 40001',
                        'NAT State Table': '198.51.100.7:40001 ↔ 192.168.1.15:54120',
                        'L3/L4 Checksums': 'server original',
                      },
                    },
                    {
                      label: '4. NAT Looks Up Port 40001 & Delivers',
                      summary:
                        'NAT matches Dst 198.51.100.7:40001 in nf_conntrack, rewrites Dst back to 192.168.1.15:54120, recomputes checksums, and forwards onto the private LAN.',
                      status: 'ok',
                      state: {
                        'Packet Src IP:Port': '93.184.216.34 : 443',
                        'Packet Dst IP:Port': '192.168.1.15 : 54120',
                        'NAT State Table': 'HIT → 192.168.1.15:54120 (timer refreshed)',
                        'L3/L4 Checksums': 'recomputed for private Dst',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      Linux <code>nf_conntrack</code> &amp; SNAT Port Exhaustion
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>nf_conntrack</strong> (Linux Netfilter connection-tracking table) tracks
                      every active NAT flow in kernel RAM. Because L4 ports are 16-bit (~64K ephemeral
                      ports), 1 public WAN IP caps at <strong>~64K concurrent flows per destination</strong>{' '}
                      <code>(IP, port)</code> → <strong>SNAT Port Exhaustion</strong>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      Carrier-Grade NAT (CGNAT · RFC 6598 <code>100.64.0.0/10</code>)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Mobile 4G/5G and fiber ISPs ran out of public IPv4 too — placing entire cities
                      behind a <em>second</em> ISP NAPT tier using Shared Address Space{' '}
                      <code>100.64.0.0/10</code> (<strong>Double NAT</strong>, breaking home port
                      forwarding).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['NAT', 'NAPT', 'CGNAT', 'nf_conntrack', 'SNAT Port Exhaustion'],
          references: [
            {
              label: 'RFC 3022 — Traditional IP Network Address Translator (Traditional NAT)',
              authors: 'P. Srisuresh, K. Egevang',
              venue: 'IETF',
              year: 2001,
            },
            {
              label: 'RFC 6598 — IANA-Reserved IPv4 Prefix for Shared Address Space (100.64.0.0/10)',
              authors: 'J. Weil et al.',
              venue: 'IETF BCP 153',
              year: 2012,
            },
          ],
          notes: (
            <>
              <p>
                Strictly speaking, basic 1-to-1 IP mapping is <strong>NAT</strong>, while the
                many-to-one mapping used by every home router and cloud NAT Gateway is{' '}
                <strong>NAPT (Network Address and Port Translation)</strong>.
              </p>
              <Callout kind="production" title="Staff+ Linux, Kubernetes & Cloud Troubleshooting Lens">
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Inspect Live Kernel LPM:</strong> Run{' '}
                    <code>ip route get 203.0.113.42</code> on Linux to see the exact FIB LPM entry,
                    egress interface, next-hop gateway, and chosen source IP in 1 millisecond.
                  </li>
                  <li>
                    <strong><code>nf_conntrack</code> Live Triage &amp; SNAT Port Exhaustion:</strong>{' '}
                    Run <code>conntrack -S</code> to check per-CPU <code>insert_failed</code>,{' '}
                    <code>drop</code>, and <code>search_restart</code> counters, and correlate{' '}
                    <code>conntrack -L</code> with <code>ss -tan</code> to prove ephemeral port
                    exhaustion (<code>net.ipv4.ip_local_port_range</code>). If outbound proxies call{' '}
                    <code>bind(ip, 0)</code> before <code>connect()</code>, enable{' '}
                    <code>IP_BIND_ADDRESS_NO_PORT</code> so ports are shared across distinct
                    destinations rather than exhausted globally.
                  </li>
                  <li>
                    <strong>Cloud NAT Gateway SNAT Exhaustion:</strong> An AWS/GCP NAT Gateway with
                    1 Elastic IP allows ~55K–64K simultaneous connections to the <em>same</em>{' '}
                    external destination <code>(IP, port)</code> (e.g., an external API or S3 VIP).
                    Fix by attaching multiple public IPs to the NAT Gateway, enabling HTTP
                    keep-alive pooling, or egressing over native <strong>IPv6</strong> (zero NAT!).
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'host-bootstrap-dhcp-dora',
          title: 'IPv4 Host Bootstrap: DHCP DORA (RFC 2131) & Relay Agents',
          subtitle:
            'How a freshly plugged-in IPv4 device with no IP address yet leases an address, subnet mask, default gateway, and DNS servers.',
          tag: 'IPv4 Bootstrap',
          takeaway:
            'DHCP uses a 4-message UDP 68↔67 DORA exchange (Discover → Offer → Request → Ack) over L2 broadcast, bridged across VLANs by a router DHCP Relay Agent (giaddr).',
          visual: (
            <SequenceDiagram
              title="DHCP DORA Lease Sequence (Client 0.0.0.0 → 10.0.1.42/24)"
              actors={[
                { id: 'cli', label: 'New Client', sublabel: 'MAC AA:01 · 0.0.0.0' },
                { id: 'rtr', label: 'Gateway / Relay', sublabel: 'giaddr 10.0.1.1' },
                { id: 'srv', label: 'DHCP Server', sublabel: 'Pool 10.0.1.10–250' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'rtr',
                  label: '1. DHCP Discover (L2 Broadcast, UDP 68→67)',
                  detail: 'Client broadcasts from 0.0.0.0 to 255.255.255.255; local gateway relays unicast to central DHCP server with giaddr = 10.0.1.1.',
                  cost: 'Broadcast',
                },
                {
                  from: 'srv',
                  to: 'cli',
                  label: '2. DHCP Offer (IP 10.0.1.42/24 + Gw + DNS + Lease)',
                  detail: 'Server reserves 10.0.1.42 from the subnet pool and proposes a lease (e.g., 24 h) plus gateway and DNS resolvers.',
                  kind: 'return',
                  cost: 'Offer',
                },
                {
                  from: 'cli',
                  to: 'srv',
                  label: '3. DHCP Request (Accept Offer)',
                  detail: 'Client accepts 10.0.1.42 explicitly (telling any competing DHCP servers to release their tentative offers).',
                  cost: 'Request',
                },
                {
                  from: 'srv',
                  to: 'cli',
                  label: '4. DHCP Ack (Lease Bound · Renew at 50% T1)',
                  detail: 'Client binds 10.0.1.42/24, runs an ARP probe (RFC 5227) to ensure no duplicate, and renews unicast at T1 = 50% lease.',
                  kind: 'return',
                  cost: 'Bound ✓',
                },
              ]}
            />
          ),
          terms: ['DHCP', 'DORA', 'DHCP Relay'],
          references: [
            {
              label: 'RFC 2131 — Dynamic Host Configuration Protocol (DHCP)',
              authors: 'R. Droms',
              venue: 'IETF',
              year: 1997,
            },
          ],
          notes: (
            <p>
              Because routers drop L2 broadcasts, a single central DHCP server serves dozens of VLANs via a{' '}
              <strong>DHCP Relay Agent</strong> (Cisco <code>ip helper-address</code>) on each subnet&apos;s
              gateway router, which forwards the broadcast <code>Discover</code> as unicast stamped with its
              gateway IP (<code>giaddr</code>) so the server picks the right pool.
            </p>
          ),
        },
        {
          id: 'host-bootstrap-dhcp-ndp-slaac-nat64',
          title: 'IPv6 Bootstrap & Transition: NDP, SLAAC/DAD, NAT64/DNS64 & 464XLAT',
          subtitle:
            'How IPv6 eliminates broadcast ARP and central lease servers — and how IPv6-only 5G carriers still reach legacy IPv4-only services.',
          tag: 'IPv6 Transition',
          fragments: 2,
          takeaway:
            'IPv6 hosts self-configure /64 addresses via multicast ICMPv6 NDP + SLAAC + DAD (RFC 4861/4862), bridging to IPv4 via NAT64/DNS64 & 464XLAT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Ipv6BootstrapAndNat64Svg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      1. IPv6: NDP + SLAAC + DAD
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>NDP (RFC 4861)</strong> replaces broadcast ARP with targeted ICMPv6
                      multicast. <strong>SLAAC (RFC 4862)</strong> pairs the router&apos;s{' '}
                      <code>/64</code> prefix (RA) with a random 64-bit privacy ID (RFC 8981) and
                      checks uniqueness via <strong>DAD</strong> (Duplicate Address Detection).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      2. NAT64 / DNS64 &amp; 464XLAT
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>DNS64</strong> synthesizes <code>64:ff9b::/96</code> IPv6 addresses
                      for IPv4-only hosts; <strong>NAT64 (RFC 6146)</strong> translates IPv6↔IPv4 at
                      the carrier edge (<code>PLAT</code>); <strong>464XLAT (RFC 6877)</strong> adds
                      a phone <code>CLAT</code> shim for hardcoded IPv4 literals on IPv6-only 5G.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['NDP', 'SLAAC', 'DAD', 'NAT64', 'DNS64', '464XLAT'],
          references: [
            {
              label: 'RFC 4861 — Neighbor Discovery for IP version 6 (IPv6)',
              authors: 'T. Narten, E. Nordmark, W. Simpson, H. Soliman',
              venue: 'IETF',
              year: 2007,
            },
            {
              label: 'RFC 4862 — IPv6 Stateless Address Autoconfiguration (SLAAC)',
              authors: 'S. Thomson, T. Narten, T. Jinmei',
              venue: 'IETF',
              year: 2007,
            },
            {
              label: 'RFC 6146 — Stateful NAT64',
              authors: 'M. Bagnulo, P. Matthews, I. van Beijnum',
              venue: 'IETF',
              year: 2011,
            },
            {
              label: 'RFC 6877 — 464XLAT: Combination of Stateful and Stateless Translation',
              authors: 'M. Mawatari, M. Kawashima, C. Byrne',
              venue: 'IETF',
              year: 2013,
            },
          ],
          notes: (
            <Callout kind="production" title="Why IPv6 Eliminated Broadcast ARP & How 5G Runs IPv6-Only">
              IPv6 has <strong>no broadcast address at all</strong>: Neighbor Discovery (<code>NDP</code>)
              sends ICMPv6 <code>Neighbor Solicitation</code> to a tiny <em>solicited-node multicast</em>{' '}
              address (<code>ff02::1:ffXX:XXXX</code>), sparing unrelated Wi-Fi devices from waking their
              CPUs. Meanwhile, mobile carriers (T-Mobile US, Reliance Jio) deploy <strong>IPv6-only</strong>{' '}
              cellular networks using <strong>SLAAC + RDNSS (RFC 8106)</strong> (Android intentionally omits
              DHCPv6!) paired with <strong>NAT64/DNS64 + 464XLAT</strong> so both domain-based and legacy
              IPv4-literal apps work seamlessly.
            </Callout>
          ),
        },
        {
          id: 'nat-traversal-stun-turn-ice',
          title: 'Why NAT Breaks Inbound P2P — and STUN / TURN / ICE',
          subtitle:
            'If Alice and Bob both sit behind home NATs, both routers drop unsolicited inbound packets. How do Zoom, WebRTC (browser media), and Tailscale (mesh VPN) connect them directly?',
          tag: 'NAT Traversal',
          fragments: 3,
          takeaway:
            'STUN discovers public mappings for direct UDP hole punching across Cone (EIM) NATs; TURN relays packets when Symmetric NATs break port prediction; ICE tests all candidates to pick the fastest path.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <NatTraversalSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      1. STUN + UDP Hole Punching
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>STUN</strong> (<em>Session Traversal Utilities for NAT</em>, RFC 8489)
                      echoes your public <em>Server-Reflexive</em> IP:port. Peers swap addresses via
                      a signaling server (call broker) and fire simultaneous outbound{' '}
                      <strong>UDP</strong> (connectionless L4, Ch 4) packets to open NAT holes!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      2. Symmetric NAT → TURN Relay
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Unlike <strong>Endpoint-Independent (Cone) NAT</strong>,{' '}
                      <strong>Symmetric NAT</strong> allocates a different public port per
                      destination — breaking STUN prediction.{' '}
                      <strong>TURN</strong> (<em>Traversal Using Relays around NAT</em>, RFC 8656)
                      relays packets through a public server.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      3. ICE Orchestrator (RFC 8445)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>ICE</strong> (<em>Interactive Connectivity Establishment</em>) gathers
                      local LAN <em>Host</em>, STUN <em>Server-Reflexive</em>, and TURN{' '}
                      <em>Relayed</em> candidates, probes pairs in priority order, and promotes the
                      lowest-latency working path.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['STUN', 'TURN', 'ICE', 'UDP Hole Punching', 'Symmetric NAT', 'Cone NAT'],
          references: [
            {
              label: 'RFC 8489 — Session Traversal Utilities for NAT (STUN)',
              authors: 'M. Petit-Huguenin et al.',
              venue: 'IETF',
              year: 2020,
            },
            {
              label: 'RFC 8656 — Traversal Using Relays around NAT (TURN)',
              authors: 'T. Reddy et al.',
              venue: 'IETF',
              year: 2020,
            },
            {
              label: 'RFC 8445 — Interactive Connectivity Establishment (ICE)',
              authors: 'A. Keranen, C. Holmberg, J. Rosenberg',
              venue: 'IETF',
              year: 2018,
            },
          ],
          notes: (
            <>
              <p>
                Notice how NAT violates the Chapter 1 <strong>End-to-End Principle</strong>: middleboxes
                now rewrite Layer-3 and Layer-4 headers and keep per-flow state in the middle of the
                network. Protocols that embed IP addresses inside payloads (old FTP, SIP) broke
                completely, and every modern P2P application (WebRTC, Zoom, FaceTime, Tailscale DERP
                + WireGuard) must implement ICE-like hole punching plus relay fallback.
              </p>
              <Callout kind="production" title="Endpoint-Independent (Cone) vs. Symmetric NAT Mapping">
                UDP hole punching succeeds whenever at least one side sits behind an{' '}
                <strong>Endpoint-Independent Mapping (EIM)</strong> NAT (classic &ldquo;Cone
                NAT&rdquo;), because its external port stays fixed regardless of destination. Only
                when <em>both</em> peers sit behind strict Symmetric NATs (or firewalls blocking UDP)
                must traffic fall back to a TURN / TCP-443 relay.
              </Callout>
            </>
          ),
        },
        {
          id: 'pmtud-nat-check',
          title: 'Retrieval Check: Diagnosing a Production VPN Hang',
          subtitle: 'Apply your MTU, PMTUD, and NAT mental model to a classic on-call incident.',
          tag: 'Retrieval Check',
          takeaway:
            'When small packets (ping, SSH auth, HTTP headers) succeed across a tunnel while full-size payloads hang forever, always suspect a PMTUD ICMP blackhole first.',
          visual: (
            <CheckQuestion
              scenario={`Incident: Your team connects two cloud VPCs over a new IPsec VPN tunnel (effective tunnel MTU = 1420 B).\nObservations:\n  • ping -c 5 10.20.0.50 succeeds in 14 ms (0% loss)\n  • ssh user@10.20.0.50 connects and echoes short commands\n  • curl -I https://api.internal/health returns 200 OK\n  • curl https://api.internal/orders (returns 18 KB JSON) hangs until timeout!`}
              prompt="What is the most likely root cause of this failure?"
              options={[
                {
                  id: 'a',
                  label: 'Missing route entry in the destination VPC FIB',
                  detail: 'Destination 10.20.0.50 is unreachable at Layer 3',
                },
                {
                  id: 'b',
                  label: 'NAPT ephemeral port exhaustion on the VPN gateway',
                  detail: 'All 65,535 ephemeral ports are currently occupied',
                },
                {
                  id: 'c',
                  label: 'IPv4 TTL expiring before reaching the remote VPC',
                  detail: 'More than 64 router hops between the two cloud regions',
                },
                {
                  id: 'd',
                  label: 'PMTUD blackhole dropping ICMP Frag Needed packets',
                  detail: '1500 B DF=1 packets exceed the 1420 B tunnel MTU and ICMP 3/4 errors are silently dropped',
                },
              ]}
              correctId="d"
              explanation="Because ping, SSH login, and HTTP HEAD (curl -I) all succeed, routing, TTL, and NAT ports are working fine — they just use small packets (< 1420 B). The 18 KB JSON response triggers full 1500-byte packets with DF=1; the VPN gateway drops them and emits ICMP Type 3 Code 4 (Fragmentation Needed, MTU=1420), which a firewall drops silently. Allowing ICMP 3/4 or enabling TCP MSS clamping (1380 B) fixes it immediately."
            />
          ),
          terms: ['PMTUD Blackhole', 'MTU', 'ICMP', 'MSS Clamping'],
          notes: (
            <>
              <p>
                This exact symptom — &ldquo;small packets work, large payloads hang&rdquo; — is one
                of the highest-signal diagnostics in production networking. Confirm it in 5 seconds
                using <code>ping -M do -s 1472 &lt;dst&gt;</code> (1472 B payload + 20 B IP + 8 B
                ICMP = 1500 B): if <code>-s 1392</code> works (1420 B total) while{' '}
                <code>-s 1472</code> gets 100% loss, you have proved a PMTUD blackhole!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
