import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function BgpEvpnSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="BGP EVPN control plane distributing Type-2 MAC+IP and Type-5 prefix routes across Leaf VTEPs to enable ARP suppression and active-active ESI multi-homing"
    >
      <defs>
        <marker id="evpnPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="evpnOk2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Spine BGP Route Reflector */}
      <rect x="230" y="10" width="400" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="430" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Spine BGP EVPN Route Reflector (Control Plane)
      </text>
      <text x="430" y="45" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Type-2 (MAC+IP → VTEP) · Type-5 (L3 VRF Prefix) · ESI Multi-Homing
      </text>

      {/* Control-plane arrows */}
      <line x1="175" y1="90" x2="315" y2="56" stroke="var(--purple)" strokeWidth="1.9" strokeDasharray="4 3" markerEnd="url(#evpnPurp)" />
      <text x="200" y="70" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        1. Adv Type-2 (VNI 5001)
      </text>
      <line x1="545" y1="56" x2="685" y2="90" stroke="var(--purple)" strokeWidth="1.9" strokeDasharray="4 3" markerEnd="url(#evpnPurp)" />
      <text x="665" y="70" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        2. Program Local ARP Table
      </text>

      {/* Left: Leaf VTEP A + Dual-Homed ESI Leaf A2 */}
      <rect x="26" y="92" width="290" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="171" y="111" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Leaf VTEP A1 + A2 (Active-Active ESI)
      </text>
      <text x="171" y="126" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Learns VM-1: MAC aa:bb · 10.0.1.5 (VRF Blue)
      </text>
      <text x="171" y="139" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Both uplinks active via ECMP (Zero STP!)
      </text>

      {/* Right: Leaf VTEP B */}
      <rect x="544" y="92" width="290" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="689" y="111" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Leaf VTEP B (Rack 9,999)
      </text>
      <text x="689" y="126" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        VM-2 asks ARP: &quot;Who has 10.0.1.5?&quot;
      </text>
      <text x="689" y="139" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        3. Local ARP Suppression Proxy replies (0 Flood!)
      </text>

      {/* Direct VXLAN Unicast Arrow */}
      <line x1="544" y1="119" x2="322" y2="119" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#evpnOk2)" />
      <rect x="342" y="106" width="178" height="25" rx="12" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="431" y="122" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Direct VXLAN Unicast Data
      </text>

      {/* Bottom Invariant Strip */}
      <rect x="26" y="158" width="808" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="430" y="176" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Replaces VXLAN Flood-and-Learn BUM Storms (Broadcast, Unknown-Unicast, Multicast) with Deterministic BGP State
      </text>
    </svg>
  );
}

function IpMulticastHftSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="IP Multicast using IGMPv3 host joins and PIM-SM distribution trees for equal-latency HFT market-data feeds"
    >
      <defs>
        <marker id="mcOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mcWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Exchange Matching Engine */}
      <rect x="235" y="10" width="390" height="42" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="430" y="28" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        Exchange Feed Engine (NASDAQ ITCH / CME MDP 3.0)
      </text>
      <text x="430" y="43" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Emits 1 UDP Packet → Multicast Group 233.54.12.11 (224.0.0.0/4)
      </text>

      <line x1="430" y1="52" x2="430" y2="78" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#mcOk)" />
      <text x="512" y="70" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        1 Single Wire Packet
      </text>

      {/* Cut-Through Multicast Switch ASIC */}
      <rect x="190" y="82" width="480" height="38" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="99" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        PIM-SM Cut-Through Switch ASIC (Hardware 1 → 500 Fan-Out)
      </text>
      <text x="430" y="113" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Duplicates frame in parallel across length-matched fiber (nanosecond fairness!)
      </text>

      {/* Fan-out lines to 4 Trading Firms */}
      {[120, 326, 534, 740].map((tx) => (
        <g key={tx}>
          <line x1="430" y1="120" x2={tx} y2="152" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mcOk)" />
          <line x1={tx - 16} y1="152" x2="412" y2="120" stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
        </g>
      ))}

      {[
        { x: 30, title: 'Firm #1 Engine', sub: 'IGMPv3 Join (S,G)' },
        { x: 236, title: 'Firm #128 Engine', sub: 'IGMPv3 Join (S,G)' },
        { x: 444, title: 'Firm #350 Engine', sub: 'IGMPv3 Join (S,G)' },
        { x: 650, title: 'Firm #500 Engine', sub: 'IGMPv3 Join (S,G)' },
      ].map((f) => (
        <g key={f.title}>
          <rect x={f.x} y="155" width="180" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
          <text x={f.x + 90} y="170" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
            {f.title}
          </text>
          <text x={f.x + 90} y="183" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
            {f.sub} · Equal Arrival Δ &lt;10 ns
          </text>
        </g>
      ))}
    </svg>
  );
}

function SmartNicOffloadSvg() {
  return (
    <svg
      viewBox="0 0 860 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of legacy host-CPU hypervisor networking versus SmartNIC / DPU hardware offload such as AWS Nitro and NVIDIA BlueField"
    >
      {/* Left: Legacy Host CPU Virtualization */}
      <rect x="10" y="8" width="405" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="212" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Legacy Host-CPU Hypervisor (Tax on Tenant Cores)
      </text>

      <rect x="26" y="40" width="176" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="114" y="61" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Tenant VM A (70% CPU)
      </text>
      <rect x="218" y="40" width="180" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="308" y="61" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Tenant VM B (70% CPU)
      </text>

      <rect x="26" y="84" width="372" height="60" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="212" y="102" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Host x86 CPU — 15–30% Cores Burned on Infrastructure!
      </text>
      <text x="212" y="118" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Open vSwitch (soft vSwitch) · VXLAN · Crypto · Block I/O
      </text>
      <text x="212" y="134" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shared L3 Cache Pollution + Hypervisor Attack Surface
      </text>

      <rect x="112" y="155" width="200" height="31" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="212" y="174" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text-muted)">
        Basic NIC (Raw Ethernet Only)
      </text>

      {/* Right: DPU / SmartNIC Offload */}
      <rect x="445" y="8" width="405" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="647" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        DPU / IPU Hardware Offload (Nitro · BlueField · Mount Evans)
      </text>

      <rect x="462" y="40" width="372" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="648" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Host CPUs: ~100% Dedicated to Tenant Workloads!
      </text>
      <text x="648" y="77" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        VMs see native PCIe SR-IOV (virtual NICs) &amp; NVMe SSDs
      </text>

      <line x1="462" y1="102" x2="834" y2="102" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 4" />
      <rect x="572" y="92" width="152" height="19" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="648" y="105" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        PCIe Hardware Isolation
      </text>

      <rect x="462" y="118" width="372" height="68" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="648" y="137" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="var(--purple)">
        Dedicated DPU / IPU Card (ARM Cores + Packet/Crypto ASIC)
      </text>
      <text x="648" y="154" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Line-Rate Geneve/VXLAN · TLS/IPsec · ACLs · NVMe-oF Storage
      </text>
      <text x="648" y="172" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cloud Control Plane Isolated from Tenant Memory!
      </text>
    </svg>
  );
}

function SdnControlDataPlaneSvg() {
  return (
    <svg
      viewBox="0 0 860 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Software-Defined Networking decoupling centralized traffic engineering control plane from programmable switch and host data planes"
    >
      <defs>
        <marker id="sdnArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="140" y="8" width="580" height="58" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="430" y="30" textAnchor="middle" fontSize="11.3" fontWeight="700" fill="var(--purple)">
        Centralized SDN Control Plane (Global Topology + Traffic Engineering Solver)
      </text>
      <text x="430" y="49" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Google B4 TE Server (Inter-DC WAN) · Google Andromeda Controller (Cloud VPCs)
      </text>

      {[155, 430, 705].map((x) => (
        <line
          key={x}
          x1={x}
          y1="66"
          x2={x}
          y2="104"
          stroke="var(--purple)"
          strokeWidth="2"
          strokeDasharray="4 3"
          markerEnd="url(#sdnArrow)"
        />
      ))}
      <rect x="275" y="75" width="310" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="430" y="89" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Southbound APIs: OpenFlow (Match-Action) / P4Runtime / gRPC
      </text>

      {[
        { x: 30, title: 'WAN Switch / Router', sub: 'Weighted Multi-Path Tunnels (98% Util)' },
        { x: 300, title: 'Host Virtual Switch', sub: 'Copilot Direct Fast-Path (+ Hoverboard Cold Fallback)' },
        { x: 590, title: 'DPU / SmartNIC ASIC', sub: 'Hardware Match-Action Cache (<10 µs)' },
      ].map((n) => (
        <g key={n.title}>
          <rect
            x={n.x}
            y="108"
            width={n.title === 'Host Virtual Switch' ? 270 : 240}
            height="56"
            rx="8"
            fill="var(--bg-elevated)"
            stroke="var(--accent-border)"
            strokeWidth="1.6"
          />
          <text
            x={n.x + (n.title === 'Host Virtual Switch' ? 135 : 120)}
            y="130"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="var(--accent)"
          >
            {n.title}
          </text>
          <text
            x={n.x + (n.title === 'Host Virtual Switch' ? 135 : 120)}
            y="148"
            textAnchor="middle"
            fontSize="8.1"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function LinuxEbpfPipelineSvg() {
  const stages = [
    { x: 16, w: 120, title: 'NIC RX Ring', sub: 'Raw DMA Frame', color: 'var(--border-strong)', bg: 'var(--bg-subtle)' },
    { x: 166, w: 150, title: '1. XDP Hook', sub: 'Pre-sk_buff (10+ Mpps)', color: 'var(--ok)', bg: 'var(--ok-soft)' },
    { x: 346, w: 142, title: '2. TC Hook', sub: 'L2/L3 Packet Policy', color: 'var(--accent)', bg: 'var(--accent-soft)' },
    { x: 518, w: 142, title: 'Netfilter/iptables', sub: 'O(N) Chain (Bypassed!)', color: 'var(--danger)', bg: 'var(--danger-soft)' },
    { x: 690, w: 154, title: '3. cgroup/sock', sub: 'Pod connect() O(1) LB', color: 'var(--purple)', bg: 'var(--purple-soft)' },
  ];

  return (
    <svg
      viewBox="0 0 860 190"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux eBPF networking architecture showing Verifier, JIT, O(1) BPF Maps, and kernel hook points XDP, TC, and cgroup socket hooks bypassing iptables"
    >
      <defs>
        <marker id="ebpfArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ebpfPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Top Row: User-space Control Plane -> Verifier/JIT -> O(1) BPF Maps */}
      <rect x="16" y="8" width="246" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="139" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        User-Space CNI (Cilium Agent)
      </text>
      <text x="139" y="43" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compiles C/Rust → eBPF Bytecode
      </text>

      <line x1="262" y1="32" x2="298" y2="32" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#ebpfPurp)" />

      <rect x="302" y="8" width="252" height="48" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="428" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Kernel eBPF Verifier + JIT Compiler
      </text>
      <text x="428" y="43" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Proves bounded loops &amp; safe memory → Native x86/ARM
      </text>

      <line x1="554" y1="32" x2="590" y2="32" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#ebpfPurp)" />

      <rect x="594" y="8" width="250" height="48" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="719" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Shared O(1) BPF Maps (Hash / LPM)
      </text>
      <text x="719" y="43" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Lockless Service &amp; Policy Tables (µs updates!)
      </text>

      {/* Kernel Boundary Line */}
      <line x1="16" y1="72" x2="844" y2="72" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="5 4" />
      <rect x="358" y="63" width="144" height="17" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="430" y="75" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        Linux Kernel Data Path
      </text>

      {/* Packet Pipeline Stages */}
      {stages.map((s, idx) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="96"
            width={s.w}
            height="54"
            rx="7"
            fill={s.bg}
            stroke={s.color}
            strokeWidth={s.title.includes('iptables') ? 1.4 : 1.7}
            strokeDasharray={s.title.includes('iptables') ? '4 3' : undefined}
          />
          <text x={s.x + s.w / 2} y="117" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={s.color === 'var(--border-strong)' ? 'var(--text)' : s.color}>
            {s.title}
          </text>
          <text x={s.x + s.w / 2} y="135" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.sub}
          </text>
          {idx < stages.length - 1 && (
            <line
              x1={s.x + s.w + 2}
              y1="123"
              x2={stages[idx + 1].x - 4}
              y2="123"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#ebpfArr)"
            />
          )}
        </g>
      ))}

      {/* Fast-path bypass arc over Netfilter/iptables */}
      <path
        d="M 417 150 Q 592 184 766 150"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.2"
        strokeDasharray="5 3"
      />
      <text x="592" y="180" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        eBPF Fast-Path Bypasses Legacy Netfilter / iptables Chains Completely!
      </text>
    </svg>
  );
}

function AiCollectivesTrafficSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Ring AllReduce synchronized elephant flows versus Mixture-of-Experts All-to-All N-to-1 incast bursts"
    >
      <defs>
        <marker id="colBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="colRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Ring AllReduce */}
      <rect x="10" y="8" width="412" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="216" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Ring AllReduce (Data Parallel Gradient Sync)
      </text>
      <text x="216" y="43" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ReduceScatter + AllGather · 1 Persistent 400G Flow / GPU!
      </text>

      {/* 4 GPU boxes in a ring */}
      {[
        { x: 56, y: 58, lbl: 'GPU 0', sub: 'Chunk 0' },
        { x: 286, y: 58, lbl: 'GPU 1', sub: 'Chunk 1' },
        { x: 286, y: 122, lbl: 'GPU 2', sub: 'Chunk 2' },
        { x: 56, y: 122, lbl: 'GPU 3', sub: 'Chunk 3' },
      ].map((g) => (
        <g key={g.lbl}>
          <rect x={g.x} y={g.y} width="90" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={g.x + 45} y={g.y + 16} textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
            {g.lbl}
          </text>
          <text x={g.x + 45} y={g.y + 29} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
            {g.sub}
          </text>
        </g>
      ))}

      {/* Ring arrows */}
      <line x1="146" y1="76" x2="282" y2="76" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#colBlue)" />
      <line x1="331" y1="94" x2="331" y2="118" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#colBlue)" />
      <line x1="286" y1="140" x2="150" y2="140" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#colBlue)" />
      <line x1="101" y1="122" x2="101" y2="98" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#colBlue)" />

      <text x="216" y="70" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        400 Gbps Continuous Elephant
      </text>
      <text x="216" y="177" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Zero Flow Entropy → 5-Tuple ECMP Collisions Slash Throughput!
      </text>

      {/* Right: MoE All-to-All */}
      <rect x="438" y="8" width="412" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="644" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        2. Mixture-of-Experts (MoE) All-to-All Token Dispatch
      </text>
      <text x="644" y="43" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bursty N-to-N Routing → Sudden N-to-1 Incast on Hot Experts!
      </text>

      {/* Source GPUs */}
      {[460, 560, 660, 760].map((x, i) => (
        <g key={x}>
          <rect x={x} y="56" width="74" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={x + 37} y="74" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            Rank {i}
          </text>
          {/* Converging incast arrows to Hot Expert 1 */}
          <line x1={x + 37} y1="84" x2="644" y2="122" stroke="var(--danger)" strokeWidth="2.1" markerEnd="url(#colRed)" />
        </g>
      ))}

      {/* Hot Expert Target */}
      <rect x="544" y="124" width="200" height="36" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="644" y="140" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Hot Expert GPU (N-to-1 Incast!)
      </text>
      <text x="644" y="153" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        4 × 400G → 1 × 400G Port (Overflows in &lt;5 µs!)
      </text>

      <text x="644" y="177" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Fills Shallow Switch Buffers Faster Than 1 RTT ECN Feedback!
      </text>
    </svg>
  );
}

function GpuRdmaPathSvg() {
  return (
    <svg
      viewBox="0 0 860 212"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Two-phase GPUDirect RDMA WRITE walkthrough showing control-plane Memory Region and rkey exchange followed by zero-CPU PCIe peer-to-peer DMA over RoCEv2"
    >
      <defs>
        <marker id="rdmaRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="rdmaOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="rdmaPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Top Lane: Phase 1 Control Plane Setup */}
      <rect x="10" y="8" width="840" height="58" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="24" y="26" fontSize="10" fontWeight="700" fill="var(--purple)">
        Phase 1 (Once at Setup — Control Plane): Pin GPU Memory Region (MR) &amp; Exchange Virtual Addr + Remote Access Key (rkey)
      </text>
      <text x="24" y="43" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Remote GPU registers pinned HBM buffer (PCIe BAR window) → NIC issues 32-bit rkey.
      </text>
      <text x="24" y="57" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Sender &amp; Receiver exchange (VirtAddr, Length, rkey) out-of-band over TCP; Queue Pairs (QPs) move to RTS (Ready-to-Send).
      </text>

      {/* Middle Lane: Traditional Kernel TCP (Contrast) */}
      <rect x="10" y="74" width="840" height="58" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="24" y="91" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Contrast — Traditional Kernel TCP (~25–60 µs · Burns 100% Host CPU):
      </text>
      {[
        { x: 24, w: 122, l: 'GPU 0 HBM' },
        { x: 184, w: 140, l: 'Host RAM Copy #1' },
        { x: 362, w: 152, l: 'Kernel TCP (sk_buff)' },
        { x: 552, w: 118, l: 'NIC → Wire' },
        { x: 708, w: 128, l: 'Remote Copies!' },
      ].map((b, i) => (
        <g key={b.l}>
          <rect x={b.x} y="99" width={b.w} height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x={b.x + b.w / 2} y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          {i < 4 && (
            <line x1={b.x + b.w + 2} y1="111" x2={b.x + b.w + 34} y2="111" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#rdmaRed)" />
          )}
        </g>
      ))}

      {/* Bottom Lane: Phase 2 Data Plane GPUDirect RDMA WRITE */}
      <rect x="10" y="140" width="840" height="66" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="24" y="157" fontSize="10" fontWeight="700" fill="var(--ok)">
        Phase 2 (Data Plane — Zero-CPU GPUDirect RDMA WRITE · ~2 µs · 400–800 Gbps / GPU):
      </text>
      {[
        { x: 24, w: 164, l: 'App Doorbell (WQE)', s: 'Zero syscall → NIC QP' },
        { x: 230, w: 168, l: 'Local RDMA NIC', s: 'PCIe P2P DMA from HBM' },
        { x: 440, w: 172, l: 'RoCEv2 Wire Packet', s: 'IP + UDP:4791 + BTH + rkey' },
        { x: 654, w: 182, l: 'Remote NIC → GPU HBM', s: 'Validates rkey → Direct DMA!' },
      ].map((b, i) => (
        <g key={b.l}>
          <rect x={b.x} y="164" width={b.w} height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x={b.x + b.w / 2} y="178" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          <text x={b.x + b.w / 2} y="191" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.s}
          </text>
          {i < 3 && (
            <line x1={b.x + b.w + 2} y1="181" x2={b.x + b.w + 38} y2="181" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#rdmaOk)" />
          )}
        </g>
      ))}
    </svg>
  );
}

function PfcPauseAndDeadlockSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="PFC Pause congestion spreading freezing innocent victim flows on the left versus a 3-switch cyclic PFC deadlock loop on the right"
    >
      <defs>
        <marker id="pfcRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="pfcWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left Panel: Congestion Spreading & Victim Flows */}
      <rect x="10" y="8" width="468" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="244" y="28" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        1. Congestion Spreading &amp; Head-of-Line Victim Flows
      </text>
      <text x="244" y="42" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        IEEE 802.1Qbb PFC pauses Priority 3 (1 of 8 L2 classes) per-link!
      </text>

      {/* Nodes */}
      <rect x="24" y="58" width="108" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="78" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Innocent Flow B</text>
      <text x="78" y="91" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">To Empty Leaf 4!</text>

      <rect x="184" y="58" width="114" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="241" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Spine Switch</text>
      <text x="241" y="91" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">Queue &gt; XOFF!</text>

      <rect x="350" y="58" width="114" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="407" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Leaf 3 + NIC</text>
      <text x="407" y="91" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">Wedged / Incast</text>

      {/* Upstream PAUSE Arrows */}
      <line x1="350" y1="80" x2="302" y2="80" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#pfcRed)" />
      <text x="326" y="73" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">PAUSE</text>

      <line x1="184" y1="80" x2="136" y2="80" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#pfcRed)" />
      <text x="160" y="73" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">PAUSE</text>

      {/* Explanation Strip */}
      <rect x="24" y="118" width="440" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="244" y="136" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        XOFF = Buffer High-Water Mark Triggering L2 PAUSE Frame
      </text>
      <text x="244" y="152" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Leaf 3 pauses Spine → Spine buffer fills → Spine pauses Leaf 1
      </text>
      <text x="244" y="166" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Innocent Flow B freezes even though Leaf 4 is 0% busy!
      </text>

      {/* Right Panel: Cyclic 3-Switch PFC Deadlock */}
      <rect x="492" y="8" width="358" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="671" y="28" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        2. Cyclic PFC Deadlock (Coffman Cycle!)
      </text>
      <text x="671" y="42" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Transient BGP reroute creates circular buffer wait
      </text>

      {/* 3 Switches in a Cycle: A (top), B (bottom-right), C (bottom-left) */}
      <rect x="626" y="54" width="90" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="671" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">Switch A</text>

      <rect x="734" y="124" width="90" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="779" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">Switch B</text>

      <rect x="518" y="124" width="90" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="563" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">Switch C</text>

      {/* Cyclic PAUSE arrows A -> B -> C -> A */}
      <line x1="710" y1="86" x2="762" y2="120" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#pfcRed)" />
      <line x1="734" y1="140" x2="612" y2="140" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#pfcRed)" />
      <line x1="580" y1="124" x2="632" y2="88" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#pfcRed)" />

      <text x="671" y="114" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        DEADLOCK!
      </text>
      <text x="671" y="177" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Zero drain until PFC Watchdog drops (~200 ms)
      </text>
    </svg>
  );
}

function RailAndPacketTrimmingSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Rail-Optimized Clos connecting same-rank GPUs to dedicated leaf rail switches on the left, paired with Packet Trimming and receiver-driven credit pacing on the right"
    >
      <defs>
        <marker id="trimOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="trimWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="trimPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left Box: Rail-Optimized Clos */}
      <rect x="8" y="8" width="440" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="228" y="26" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Rail-Optimized Clos (1-Hop Same-Rank AllReduce)
      </text>

      {/* Spine */}
      <rect x="130" y="34" width="196" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="228" y="50" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        Spines (Cross-Rail Spray)
      </text>

      {/* Rail Leaf Switches */}
      {[
        { x: 26, lbl: 'Rail 0 (GPU 0s)', c: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 164, lbl: 'Rail 1 (GPU 1s)', c: 'var(--ok)', bg: 'var(--ok-soft)' },
        { x: 302, lbl: 'Rail 7 (GPU 7s)', c: 'var(--teal)', bg: 'var(--teal-soft)' },
      ].map((r) => (
        <g key={r.lbl}>
          <line x1={r.x + 64} y1="74" x2="228" y2="58" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect x={r.x} y="74" width="128" height="25" rx="5" fill={r.bg} stroke={r.c} strokeWidth="1.4" />
          <text x={r.x + 64} y="90" textAnchor="middle" fontSize="8.3" fontWeight="700" fill={r.c}>
            {r.lbl}
          </text>
        </g>
      ))}

      {/* Two 8-GPU Servers */}
      {[
        { x: 22, name: '8-GPU Server A (HGX)' },
        { x: 236, name: '8-GPU Server B (HGX)' },
      ].map((srv) => (
        <g key={srv.name}>
          <rect x={srv.x} y="128" width="198" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={srv.x + 99} y="143" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
            {srv.name}
          </text>
          {[
            { dx: 8, l: 'G0', rx: 90, c: 'var(--accent)' },
            { dx: 70, l: 'G1', rx: 228, c: 'var(--ok)' },
            { dx: 132, l: 'G7', rx: 366, c: 'var(--teal)' },
          ].map((g) => (
            <g key={`${srv.name}-${g.l}`}>
              <rect x={srv.x + g.dx} y="150" width="56" height="20" rx="4" fill="var(--bg-elevated)" stroke={g.c} />
              <text x={srv.x + g.dx + 28} y="163" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={g.c}>
                {g.l}
              </text>
              <line x1={srv.x + g.dx + 28} y1="150" x2={g.rx} y2="99" stroke={g.c} strokeWidth="1.5" />
            </g>
          ))}
        </g>
      ))}

      {/* Right Box: Packet Trimming + Receiver-Driven Credit Pacing */}
      <rect x="462" y="8" width="390" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="657" y="26" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        2. Packet Trimming + Receiver-Driven Credits (EQDS / UET)
      </text>

      {/* Sender -> Congested Switch -> Receiver */}
      <rect x="476" y="44" width="84" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="518" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">Sender</text>
      <text x="518" y="77" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">4 KB Packet</text>

      <rect x="610" y="44" width="102" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="661" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Full Switch Q</text>
      <text x="661" y="77" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">Trims Payload!</text>

      <rect x="758" y="44" width="82" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="799" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Receiver</text>
      <text x="799" y="77" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">Direct DMA</text>

      {/* 4 KB packet in */}
      <line x1="560" y1="60" x2="606" y2="60" stroke="var(--accent)" strokeWidth="3.4" />
      <text x="583" y="53" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">4 KB</text>

      {/* Trimmed 64 B Header out */}
      <line x1="712" y1="60" x2="754" y2="60" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#trimWarn)" />
      <text x="733" y="53" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">64B Hdr</text>

      {/* Receiver Pull Credit + Selective NACK back to Sender */}
      <path d="M 799 88 L 799 116 L 518 116 L 518 92" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#trimPurp)" />
      <rect x="552" y="104" width="214" height="22" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="659" y="118" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Instant 1-RTT NACK + Pull Credit Pacing
      </text>

      {/* Bottom Summary Box */}
      <rect x="476" y="138" width="364" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="658" y="154" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Zero Timeout Stalls · Zero PFC Pause Deadlocks!
      </text>
      <text x="658" y="169" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        NIC places out-of-order packets into HBM by offset &amp; retransmits only trimmed seq#
      </text>
    </svg>
  );
}

function ScaleUpVsScaleOutSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Scale-Up coherent memory domains using NVLink and UALink versus Scale-Out cluster RDMA and packet-sprayed fabrics including InfiniBand, Spectrum-X, UEC, AWS EFA SRD, and Google Falcon"
    >
      {/* Left: Scale-Up Coherent Domain */}
      <rect x="10" y="8" width="390" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="205" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Scale-Up Domain (Intra-Node / Rack-Scale)
      </text>
      <text x="205" y="43" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Coherent Load/Store Memory Semantics · Tensor Parallelism
      </text>

      <rect x="26" y="54" width="358" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="205" y="71" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        NVIDIA NVLink 5 / NVSwitch (GB200 NVL72)
      </text>
      <text x="205" y="86" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        72 GPUs · 1.8 TB/s (14.4 Tbps) per GPU · Sub-µs Load/Store
      </text>

      <rect x="26" y="106" width="358" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="205" y="123" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Open UALink (Ultra Accelerator Link)
      </text>
      <text x="205" y="138" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Open multi-vendor scale-up standard (AMD, Intel, AWS, Google, Meta)
      </text>

      <text x="205" y="173" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Reach: 8–72+ GPUs (Copper Backplane) · Bandwidth: ~10–14 Tbps/GPU
      </text>

      {/* Right: Scale-Out Cluster Fabric */}
      <rect x="416" y="8" width="434" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="633" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Scale-Out Fabric (Inter-Rack · 10k–100k+ GPUs)
      </text>
      <text x="633" y="43" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        RDMA / Reliable Multipath Datagrams · Data, Pipeline &amp; MoE Parallelism
      </text>

      {[
        { y: 54, name: 'InfiniBand (NDR / XDR)', desc: 'Credit-based lossless, Subnet Manager adaptive routing', c: 'var(--accent)' },
        { y: 84, name: 'Spectrum-X & UEC 1.0', desc: 'Ethernet packet spraying + NIC direct placement + trim', c: 'var(--purple)' },
        { y: 114, name: 'AWS EFA / SRD (Nitro)', desc: 'Multipath out-of-order reliable datagrams in Nitro silicon', c: 'var(--warn)' },
        { y: 144, name: 'Google Falcon (Hardware)', desc: 'Hardware reliable multipath transport (RDMA + NVMe-oF + Swift)', c: 'var(--ok)' },
      ].map((f) => (
        <g key={f.name}>
          <rect x="430" y={f.y} width="406" height="25" rx="5" fill="var(--bg-subtle)" stroke={f.c} strokeWidth="1.2" />
          <text x="440" y={f.y + 16} fontSize="8.5" fontWeight="700" fill={f.c}>
            {f.name}:
          </text>
          <text x="582" y={f.y + 16} fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
            {f.desc}
          </text>
        </g>
      ))}

      <text x="633" y="182" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Reach: Thousands of Racks (Optical Clos) · 400–800 Gbps / GPU
      </text>
    </svg>
  );
}

const CILIUM_EBPF_CODE = `// Cilium eBPF cgroup/connect4 hook: O(1) Kubernetes Service LB
SEC("cgroup/connect4")
int cil_sock4_connect(struct bpf_sock_addr *ctx) {
    struct lb4_key key = {
        .address = ctx->user_ip4,   // Service ClusterIP (10.96.0.10)
        .dport   = ctx->user_port,  // Service Port (443)
    };
    // 1. O(1) BPF Hash Map lookup (no O(N) iptables scan!)
    struct lb4_service *svc = bpf_map_lookup_elem(&LB4_SERVICES_MAP, &key);
    if (!svc) return 1; // Non-service traffic: pass straight through

    // 2. Consistent-hash / random backend pick in O(1)
    __u32 slot = bpf_get_prandom_u32() % svc->count;
    struct lb4_backend *backend = lookup_backend(svc, slot);

    // 3. Rewrite dest ONCE at connect() — zero per-packet NAT!
    ctx->user_ip4  = backend->address;
    ctx->user_port = backend->port;
    return 1; // Subsequent send()/recv() fly straight to Pod IP!
}`;

export const cloudOverlaysSdnAndAiFabricsTopic: Topic = {
  id: 'cloud-overlays-sdn-and-ai-fabrics',
  number: '7.2',
  title: 'Cloud Overlays, SDN, Storage & AI GPU Fabrics',
  summary:
    'Multi-tenant VPC overlays (VXLAN/Geneve 50-byte MTU math), BGP EVPN vs. HFT IP Multicast, SmartNICs/DPUs (Nitro, BlueField), NVMe/TCP & NVMe-oF/RDMA storage fabrics, SDN (Google B4 & Andromeda), Linux eBPF & Cilium, and 2024–2026 AI GPU fabrics (GPUDirect RDMA, PFC deadlocks, Rail-Clos, Spectrum-X, UEC, EFA/SRD & Falcon). (HFT/Linux user-space kernel bypass—DPDK, AF_XDP, OpenOnload—is covered deeply in Chapter 8.)',
  status: 'ready',
  sections: [
    {
      id: 'cloud-vpc-sdn-ebpf',
      number: '7.2.1',
      title: 'Cloud VPC Overlays, DPUs, Storage Fabrics, SDN & Cilium eBPF',
      depth: 'internals',
      summary:
        'How multi-tenant clouds virtualize overlapping 10.0.0.0/16 VPCs with VXLAN/Geneve & BGP EVPN, replicate HFT feeds via IP Multicast, offload hypervisors onto DPUs, run NVMe-oF storage across AZs, engineer WANs with SDN, and replace iptables with Cilium eBPF.',
      prerequisites: [
        'Section 7.1: Clos Fabrics, ECMP & L4/L7 Load Balancing',
        'Chapter 2–3: Ethernet VLANs, IP MTU/PMTUD & UDP Encapsulation',
      ],
      terms: [
        'Underlay vs. Overlay Network',
        'VXLAN (RFC 7348) & 24-bit VNI',
        'Geneve (RFC 8926)',
        'VTEP (VXLAN Tunnel Endpoint)',
        '50-Byte Overlay MTU Cliff',
        'BGP EVPN (RFC 7432 / 8365) & VRF',
        'IP Multicast (IGMPv3 / PIM-SM)',
        'SmartNIC / DPU / IPU (Nitro, BlueField)',
        'NVMe/TCP & NVMe-oF/RDMA Storage Fabrics',
        'SDN (Google B4 & Andromeda)',
        'Linux eBPF (XDP, TC, cgroup, Netkit)',
        'Cilium eBPF, Hubble & Istio Ambient (ztunnel)',
      ],
      slides: [
        {
          id: 'vpc-vxlan-geneve-overlays',
          title: 'Cloud VPC Virtual Networking: VXLAN & Geneve Overlays',
          subtitle:
            'How clouds let 10,000 tenants all use 10.0.0.0/16 on identical switches — and the exact 50-byte L3 MTU math',
          tag: 'Wire Format',
          fragments: 3,
          takeaway:
            'VXLAN/Geneve encapsulate inner tenant Ethernet+IP frames inside outer UDP with a 24-bit VNI; the 50 B L3 overhead (20B Outer IP + 8B UDP + 8B VXLAN + 14B Inner Eth) shrinks inner MTU 1500 → 1450.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <BitField
                title="VXLAN (RFC 7348) / Geneve (RFC 8926) Wire Frame — Exact 50-Byte L3 Overhead Breakdown"
                wordWidthLabel="Outer Eth (14 B, outside L3 MTU) + [50 B L3 Encap = 20B IP + 8B UDP + 8B VXLAN + 14B Inner Eth] + ≤1450 B Inner IP"
                defaultSelectedId="inner-eth"
                segments={[
                  {
                    id: 'outer-eth',
                    bits: '14 B',
                    name: 'Outer Eth',
                    value: 'Outside MTU',
                    widthWeight: 1.0,
                    tone: 'default',
                    description:
                      'Physical underlay L2 Ethernet header (14 B, outside the 1500-byte L3 IP MTU; total wire frame = 1514 B excluding 4 B FCS).',
                    hardwareEffect: 'Rewritten at every L3 Clos switch hop.',
                  },
                  {
                    id: 'outer-ip',
                    bits: '20 B',
                    name: 'Outer IPv4',
                    value: 'VTEP→VTEP',
                    widthWeight: 1.25,
                    tone: 'accent',
                    description:
                      'Physical host VTEP (VXLAN Tunnel Endpoint) IPs. Switches never see tenant 10.0.0.0/16 addresses! Counts 20 B toward the 50 B L3 MTU overhead.',
                    hardwareEffect: 'Routed across Clos underlay via standard eBGP.',
                  },
                  {
                    id: 'outer-udp',
                    bits: '8 B',
                    name: 'Outer UDP',
                    value: 'Dst:4789',
                    widthWeight: 1.05,
                    tone: 'teal',
                    description:
                      'Dst Port = 4789 (VXLAN) or 6081 (Geneve). Outer Src Port = hash(Inner 5-tuple) so Clos switches ECMP-spread tunnels across spines! Counts 8 B toward 50 B.',
                    hardwareEffect: 'Restores ECMP entropy for tunneled tenant flows.',
                  },
                  {
                    id: 'vxlan',
                    bits: '8 B',
                    name: 'VXLAN / VNI',
                    value: '24-bit VNI',
                    widthWeight: 1.15,
                    tone: 'purple',
                    description:
                      '24-bit VXLAN Network Identifier (VNI) isolates 2²⁴ = 16.7M VPCs (vs. 4,094 802.1Q VLANs). Geneve adds variable TLV metadata. Counts 8 B toward 50 B.',
                    hardwareEffect: 'Isolates overlapping tenant VPC address spaces.',
                  },
                  {
                    id: 'inner-eth',
                    bits: '14 B',
                    name: 'Inner Eth',
                    value: 'VM MACs',
                    widthWeight: 1.05,
                    tone: 'warn',
                    description:
                      'Encapsulated tenant L2 Ethernet header! Because VXLAN tunnels L2 inside L3, this 14 B Inner Ethernet header is INSIDE the outer 1500 B L3 MTU (20+8+8+14 = 50 B)!',
                    hardwareEffect: 'Completes the exact 50-byte L3 MTU reduction (1500 → 1450 B).',
                  },
                  {
                    id: 'inner-ip',
                    bits: '≤1450 B',
                    name: 'Inner IP Packet',
                    value: '10.0.1.5→10.0.2.9',
                    widthWeight: 2.3,
                    tone: 'ok',
                    description:
                      'Unmodified tenant IP+TCP/UDP packet. Maximum 1450 B on a 1500 B underlay (unless physical switches run 9000 B Jumbo Frames).',
                    hardwareEffect: 'Prevents DF=1 silent drops / PMTUD blackholes.',
                  },
                ]}
              />

              {/* Worked VM-to-VM Overlapping Tenant Trace */}
              <div
                className="panel-box mono"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.73rem', lineHeight: 1.45 }}
              >
                <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Tenant A (VNI 5001):</span>{' '}
                Outer <code>172.16.1.10 → 172.16.8.22</code> | <strong>VNI=5001</strong> | Inner{' '}
                <code>10.0.1.5 → 10.0.2.9</code> (isolated!)<br />
                <span style={{ color: 'var(--purple)', fontWeight: 700 }}>Tenant B (VNI 9002):</span>{' '}
                Outer <code>172.16.1.10 → 172.16.8.22</code> | <strong>VNI=9002</strong> | Inner{' '}
                <code>10.0.1.5 → 10.0.2.9</code> (identical IPs, zero collision!)
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.75rem' }}>
                    <div className="panel-box-title">Underlay vs. Overlay (VTEP)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Physical Clos switches route only hypervisor{' '}
                      <strong>VTEP (VXLAN Tunnel Endpoint)</strong> IPs; tenant VPCs live
                      in the overlay so VMs migrate freely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.75rem' }}>
                    <div className="panel-box-title">Why Geneve Won Clouds</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Geneve</strong> (AWS VPC, <strong>OVN</strong> — Open Virtual
                      Network, Cilium) adds extensible TLV options for security-group IDs
                      and telemetry beyond VXLAN&apos;s fixed 8 B header.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.75rem' }}>
                    <div className="panel-box-title">Exact 50-Byte MTU Math</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>20B Outer IP + 8B UDP + 8B VXLAN + 14B Inner Eth = 50 B</code>.
                      (Outer Eth is outside L3 MTU!) On 1500 B underlay, inner VM MTU must
                      drop to <strong>1450 B</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classic IEEE 802.1Q VLANs (Chapter 2) only have a 12-bit ID (4,094 tenants)
                and require switches to learn every VM MAC globally.{' '}
                <strong>VXLAN (RFC 7348)</strong> and <strong>Geneve (RFC 8926)</strong>{' '}
                encapsulate full tenant Ethernet frames inside outer UDP/IP datagrams
                carrying a <strong>24-bit VNI</strong> (16.7 million isolated VPCs) between
                hypervisor/DPU <strong>VTEPs (VXLAN Tunnel Endpoints)</strong>.
              </p>
              <p>
                <strong>Exact MTU Accounting:</strong> Ethernet&apos;s standard{' '}
                <code>1500</code>-byte MTU measures the <em>Layer-3 IP packet size</em>{' '}
                (excluding the 14-byte outer Ethernet header and 4-byte FCS, which make
                1518 bytes on the wire). Because VXLAN places an entire inner Ethernet
                frame inside outer IP+UDP+VXLAN, the bytes consumed inside the outer
                1500-byte IP payload are: <code>20 B</code> Outer IPv4 + <code>8 B</code>{' '}
                Outer UDP + <code>8 B</code> VXLAN + <code>14 B</code>{' '}
                <strong>Inner Ethernet</strong> = <strong>50 bytes</strong>, leaving
                exactly <code>1450</code> bytes for the inner tenant IP packet! (With IPv6
                underlays, add 20 B more → 70 B overhead → 1430 B inner MTU.)
              </p>
              <Callout kind="pitfall" title="Security & MTU Traps: UDP/4789 Boundary & Metadata SSRF">
                <ul>
                  <li>
                    <strong>MTU Blackhole:</strong> Leaving inner container MTU at 1500 on
                    a 1500-byte underlay causes small packets (SYN, DNS) to succeed while
                    TLS/HTTP responses &gt;1450 B silently drop when <code>DF=1</code> and
                    ICMP Fragmentation Needed is blocked. Fix: set overlay MTU to 1450 or
                    enable 9000-byte Jumbo Frames on the underlay.
                  </li>
                  <li>
                    <strong>VXLAN Spoofing &amp; Cloud Metadata Isolation:</strong> Never
                    expose underlay VTEP <code>UDP/4789</code> (or Geneve <code>6081</code>)
                    to untrusted tenant or external networks — an attacker who can inject
                    raw UDP/4789 packets with a guessed VNI can pivot straight into another
                    tenant&apos;s VPC! Similarly, cloud hypervisors/DPUs intercept the
                    link-local <code>169.254.169.254</code> metadata IP per-VM and enforce
                    session tokens (<strong>IMDSv2</strong>) to block SSRF credential theft.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 7348: Virtual eXtensible Local Area Network (VXLAN)',
              authors: 'M. Mahalingam et al.',
              venue: 'IETF',
              year: 2014,
            },
            {
              label: 'RFC 8926: Geneve: Generic Network Virtualization Encapsulation',
              authors: 'J. Gross, I. Ganga, T. Sridhar',
              venue: 'IETF',
              year: 2020,
            },
          ],
        },
        {
          id: 'bgp-evpn-control-plane',
          title: 'BGP EVPN Control Plane: Killing VXLAN BUM Storms',
          subtitle:
            'Moving MAC and IP discovery from data-plane broadcast flooding into the Clos BGP control plane',
          tag: 'Control Plane',
          fragments: 3,
          takeaway:
            'BGP EVPN (RFC 7432/8365) distributes MAC+IP (Type-2) and VRF prefix (Type-5) bindings in BGP, eliminating VXLAN ARP flooding while enabling active-active multi-homing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <BgpEvpnSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why Flood-and-Learn VXLAN Breaks</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Plain RFC 7348 VXLAN has no control plane: every ARP or unknown MAC (
                      <strong>BUM</strong>: Broadcast, Unknown-unicast, Multicast) must be
                      replicated to every <strong>VTEP</strong> (VXLAN Tunnel Endpoint) —
                      triggering fabric-wide storms at 10,000 racks!
                    </p>
                  </div>
                </Fragment>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.5rem 0.85rem' }}>
                      <div className="panel-box-title">Type-2 (MAC+IP) &amp; ARP Suppression</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Leafs advertise learned VM <code>MAC+IP → VTEP</code> in BGP; remote
                        Leafs answer local ARP directly (<strong>zero ARP broadcasts</strong>).
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.5rem 0.85rem' }}>
                      <div className="panel-box-title">Type-5 (VRF Prefixes) &amp; ESI Multi-Homing</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Type-5 advertises tenant subnets per <strong>VRF</strong> (Virtual
                        Routing &amp; Forwarding table); shared <strong>ESI</strong>{' '}
                        (Ethernet Segment ID) lets dual-homed servers use both Leafs via ECMP.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Running VXLAN with classic Ethernet data-plane <strong>flood-and-learn</strong>{' '}
                (RFC 7348) collapses at datacenter scale: every time a VM broadcasts an ARP
                request asking &ldquo;who has <code>10.0.4.22</code>?&rdquo;, the source
                VTEP must replicate that frame to hundreds or thousands of remote VTEPs.
              </p>
              <p>
                <strong>BGP EVPN (Ethernet VPN — RFC 7432 &amp; RFC 8365)</strong> promotes
                host reachability into the same BGP control plane already running on the
                Clos underlay:
              </p>
              <ul>
                <li>
                  <strong>EVPN Type-2 (MAC/IP Advertisement):</strong> Carries{' '}
                  <code>(VNI, MAC, IP, Next-Hop=VTEP)</code> so remote Leaf switches
                  intercept ARP requests and reply locally (<strong>ARP Suppression</strong>).
                </li>
                <li>
                  <strong>EVPN Type-5 (IP Prefix):</strong> Advertises full L3 subnets
                  cleanly across tenant <strong>VRFs (Virtual Routing and Forwarding</strong>{' '}
                  instances — isolated routing tables inside a single switch) for
                  inter-subnet routing.
                </li>
                <li>
                  <strong>Active-Active Multi-Homing (ESI):</strong> Dual-homed servers
                  connect to two Leaf switches sharing an{' '}
                  <strong>Ethernet Segment Identifier (ESI)</strong>, forwarding over both
                  uplinks via ECMP with fast failover and zero Spanning Tree (STP)!
                </li>
              </ul>
              <Callout kind="production" title="Live EVPN Control-Plane Inspection">
                On FRRouting / SONiC leaf switches, verify Type-2 MAC+IP bindings and
                Type-5 VRF routes directly with{' '}
                <code>vtysh -c &quot;show bgp l2vpn evpn&quot;</code> and{' '}
                <code>bridge fdb show dev vxlan100</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 7432: BGP MPLS-Based Ethernet VPN (EVPN)',
              authors: 'A. Sajassi, R. Aggarwal, N. Bitar, et al.',
              venue: 'IETF',
              year: 2015,
            },
            {
              label: 'RFC 8365: A Network Virtualization Overlay Solution Using Ethernet VPN (EVPN)',
              authors: 'A. Sajassi, J. Drake, N. Bitar, et al.',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'ip-multicast-igmp-pim-hft',
          title: 'IP Multicast (IGMPv3 & PIM-SM): Sub-Microsecond HFT Market Data',
          subtitle:
            'When hardware 1-to-N replication is mandatory — delivering one exchange price tick to 500 trading firms simultaneously',
          tag: 'Multicast & HFT',
          fragments: 3,
          takeaway:
            'IP Multicast (224.0.0.0/4) uses IGMPv3 host joins and PIM-SM distribution trees so cut-through switches replicate a single market-data packet to 500 HFT engines within nanoseconds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <IpMulticastHftSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.8rem' }}>
                    <div className="panel-box-title">224.0.0.0/4 &amp; IGMPv3 Join</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      IPv4 reserves <code>224.0.0.0/4</code> for group addresses. Hosts
                      signal their first-hop router to join a <code>(Source, Group)</code>{' '}
                      feed via <strong>IGMPv3</strong> (Internet Group Management Protocol).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.8rem' }}>
                    <div className="panel-box-title">PIM-SM Distribution Tree</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>PIM-SM</strong> (Protocol Independent Multicast — Sparse Mode)
                      builds a loop-free tree from the exchange only to subscribed ports so
                      switches replicate packets in silicon.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.8rem' }}>
                    <div className="panel-box-title">Exchange Fairness (ITCH / MDP 3.0)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Binary order-book feeds (<strong>NASDAQ ITCH</strong>,{' '}
                      <strong>CME MDP 3.0</strong>) use UDP multicast + equal-length fiber
                      for nanosecond fairness (HFT kernel bypass → <strong>Chapter 8</strong>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                While cloud VPCs eliminate broadcast flooding via BGP EVPN, financial
                exchanges and live-video ingest networks intentionally rely on{' '}
                <strong>IP Multicast</strong> (<code>224.0.0.0/4</code>, Class D): one
                sender transmits a single UDP packet to a group IP, and intermediate
                switches duplicate that packet in hardware only onto ports with active
                subscribers.
              </p>
              <Callout kind="production" title="HFT Regulatory Fairness & Chapter 8 Kernel-Bypass Link">
                On electronic exchanges (such as <strong>NASDAQ ITCH</strong> equities and{' '}
                <strong>CME MDP 3.0</strong> futures), order-book price ticks are
                published over UDP multicast inside the colocation hall. Sending 500
                separate unicast TCP packets sequentially would deliver the tick to Firm #1
                microseconds ahead of Firm #500 — violating exchange fairness rules! Using
                PIM-SM over cut-through switches and equal-length fiber reels guarantees
                sub-10 ns arrival skew. On the receiving server, HFT firms ingest these UDP
                multicast ticks with <strong>user-space kernel bypass</strong> (Solarflare
                OpenOnload, DPDK, or FPGAs) — covered deeply in <strong>Chapter 8</strong>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 3376: Internet Group Management Protocol, Version 3 (IGMPv3)',
              authors: 'B. Cain, S. Deering, I. Kouvelas, B. Fenner, A. Thyagarajan',
              venue: 'IETF',
              year: 2002,
            },
            {
              label: 'RFC 7761: Protocol Independent Multicast - Sparse Mode (PIM-SM)',
              authors: 'B. Fenner, M. Handley, H. Holbrook, et al.',
              venue: 'IETF',
              year: 2016,
            },
          ],
        },
        {
          id: 'smartnics-dpus-nitro',
          title: 'SmartNICs & DPUs: Offloading the Cloud Hypervisor',
          subtitle:
            'Moving VXLAN encapsulation, encryption, and NVMe storage off host CPUs onto dedicated PCIe processors',
          tag: 'Hardware',
          fragments: 3,
          takeaway:
            'DPUs/IPUs (AWS Nitro, NVIDIA BlueField, Google Mount Evans) offload VPC overlays, crypto, and NVMe-oF storage off host CPUs—enabling ~100% tenant CPU and bare-metal cloud isolation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <SmartNicOffloadSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem' }}>
                    <div className="panel-box-title">AWS Nitro System</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Custom PCIe ASICs offload VPC Geneve encap, encryption, and{' '}
                      <strong>EBS</strong> (Elastic Block Store) remote NVMe storage —
                      shrinking host hypervisor overhead to near zero.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem' }}>
                    <div className="panel-box-title">DPU &amp; IPU Cards (BlueField / Mount Evans)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>DPU</strong> (Data Processing Unit) / <strong>IPU</strong>{' '}
                      (Infrastructure PU) cards present <strong>SR-IOV</strong> (hardware-sliced
                      virtual NICs) &amp; <strong>NVMe-oF</strong> (NVMe over Fabrics) to VMs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem' }}>
                    <div className="panel-box-title">Hardware Zero-Trust Isolation</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Even with root on a bare-metal host, tenants cannot tamper with VPC
                      firewalls or routing tables running across the PCIe isolation boundary!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                As cloud NIC speeds jumped from 10 Gbps to 100–400 Gbps, running software
                virtual switches (like <strong>Open vSwitch</strong>), VXLAN/Geneve
                encapsulation, AES-GCM encryption, and virtualized storage on the host x86
                CPU burned <strong>15–30% of sellable CPU cores</strong> and polluted L3
                caches.
              </p>
              <p>
                <strong>DPUs (Data Processing Units)</strong> and{' '}
                <strong>IPUs (Infrastructure Processing Units)</strong> — pioneered by the{' '}
                <strong>AWS Nitro System</strong>, <strong>NVIDIA BlueField</strong>, and{' '}
                <strong>Intel/Google Mount Evans</strong> — move that entire infrastructure
                plane onto a separate PCIe card. Using{' '}
                <strong>SR-IOV (Single Root I/O Virtualization)</strong>, one physical DPU
                exposes dozens of isolated PCIe Virtual Functions directly to guest VMs
                while transparently enforcing VPC ACLs, encryption, and{' '}
                <strong>NVMe-oF (NVMe over Fabrics)</strong> block storage at 200–400 Gbps.
              </p>
              <Callout kind="production" title="Why Bare-Metal Cloud Instances Exist">
                Because the DPU enforces VPC encapsulation, bandwidth shaping, and security
                groups strictly outside the host CPU&apos;s memory and trust boundary, cloud
                providers can rent raw bare-metal servers without trusting the tenant kernel
                not to spoof other tenants&apos; IPs!
              </Callout>
            </>
          ),
        },
        {
          id: 'storage-database-fabrics-nvmeof',
          title: 'Storage & Database Fabrics: NVMe/TCP, NVMe-oF/RDMA & Cross-AZ Physics',
          subtitle:
            'How disaggregated cloud block storage (EBS, Aurora, Ceph) delivers local-SSD latency over Ethernet — and why Cross-AZ traffic destroys budgets',
          tag: 'Storage Fabrics',
          fragments: 3,
          takeaway:
            'Disaggregated cloud storage (EBS/Aurora/Ceph) runs NVMe/TCP or NVMe-oF/RDMA over Jumbo-MTU storage networks, while cross-AZ replication faces strict speed-of-light p99 latency and egress-cost budgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div className="lab-grid-2">
                <MetricChart
                  title="4 KB Random Block Read Latency (Disaggregated Storage, µs)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Legacy iSCSI / NFS (Kernel TCP)',
                      sublabel: 'Single-queue SCSI/POSIX translation + host CPU copies',
                      value: 650,
                      displayValue: '~500–900 µs',
                      tone: 'danger',
                    },
                    {
                      label: 'NVMe/TCP (Standard Ethernet)',
                      sublabel: 'Multi-queue NVMe commands over TCP (AWS EBS / Ceph)',
                      value: 180,
                      displayValue: '~150–250 µs',
                      tone: 'accent',
                    },
                    {
                      label: 'NVMe-oF / RDMA (RoCEv2)',
                      sublabel: 'Zero-copy hardware DMA directly to remote NVMe SSDs',
                      value: 55,
                      displayValue: '~40–80 µs',
                      tone: 'ok',
                    },
                    {
                      label: 'Cross-AZ Sync DB Write (Quorum)',
                      sublabel: 'Speed-of-light fiber RTT (10–80 km) + 3-AZ Raft/Aurora',
                      value: 1800,
                      displayValue: '~1.2–2.5 ms!',
                      tone: 'warn',
                    },
                  ]}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.48rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.52rem 0.8rem' }}>
                      <div className="panel-box-title">iSCSI/NFS → NVMe/TCP → NVMe-oF/RDMA</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Legacy <strong>iSCSI/NFS</strong> choke on single-queue SCSI locks
                        and kernel copies. <strong>NVMe/TCP</strong> scales across standard
                        Ethernet; <strong>NVMe-oF/RDMA</strong> achieves near-local SSD
                        latency (~50 µs) for Aurora/EBS/Ceph pools!
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.52rem 0.8rem' }}>
                      <div className="panel-box-title">Dedicated 9000 B Jumbo-MTU Storage VLANs</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Isolating storage onto a dedicated <strong>Jumbo Frame (9000 B)</strong>{' '}
                        network cuts packet headers &amp; interrupts <strong>6×</strong> per
                        64 KB database page and shields IOPS from frontend traffic bursts.
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.52rem 0.8rem' }}>
                      <div className="panel-box-title">Cross-AZ Egress Tax &amp; p99 Latency Budget</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Cross-AZ fiber adds <strong>0.5–2 ms RTT</strong> per synchronous
                        quorum write AND costs <strong>~$0.01–$0.02/GB each way</strong> —
                        a multi-million-dollar bill if chatty services ignore AZ affinity!
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern cloud databases and block stores (<strong>AWS EBS</strong>,{' '}
                <strong>Amazon Aurora</strong>, <strong>Ceph</strong>) disaggregate compute
                from storage so compute nodes can fail or autoscale independently of
                petabyte SSD pools. That turns disk I/O directly into a{' '}
                <strong>networking problem</strong>:
              </p>
              <ul>
                <li>
                  <strong><code>iSCSI</code> / <code>NFS</code>:</strong> Carry legacy
                  single-queue SCSI or POSIX file semantics over kernel TCP — adding heavy
                  context-switch and serialization overhead.
                </li>
                <li>
                  <strong><code>NVMe/TCP</code>:</strong> Maps NVMe&apos;s 64,000 parallel
                  lockless submission queues directly onto standard Ethernet/TCP (often
                  hardware-offloaded on DPUs like AWS Nitro), running cleanly over existing
                  Clos fabrics without lossless PFC.
                </li>
                <li>
                  <strong><code>NVMe-oF/RDMA</code>:</strong> Executes NVMe block
                  reads/writes via RDMA over RoCEv2 or InfiniBand, delivering ~40–80 µs
                  remote reads — nearly indistinguishable from a local PCIe SSD!
                </li>
              </ul>
              <Callout kind="production" title="Amazon Aurora & Cross-AZ Replication Physics (SIGMOD 2017)">
                In <strong>Amazon Aurora</strong> (Verbitski et al., SIGMOD 2017), the
                database eliminates shipping 8 KB dirty pages across the network and instead
                streams only compact <strong>redo log records</strong> to a 6-copy storage
                quorum (2 copies in each of 3 Availability Zones, needing 4/6 ACKs). Why?
                Even at the speed of light in glass fiber (~5 µs/km), crossing 30–80 km
                between AZs adds ~0.5–2 ms RTT per synchronous round-trip, and writing to
                4/6 replicas hides single-node/AZ p99 tail-latency spikes! Meanwhile, for
                stateless Kubernetes microservices (Kafka, Envoy, gRPC), enabling{' '}
                <strong>Topology-Aware Routing</strong> (preferring same-AZ pods) saves
                millions in cloud cross-AZ data-transfer fees (~$0.02/GB round-trip).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases',
              authors: 'A. Verbitski, A. Gupta, D. Saha, M. Brahmadesam, et al.',
              venue: 'ACM SIGMOD',
              year: 2017,
              note: 'Demonstrated log-structured disaggregated storage over 3-AZ quorums to cut network I/O and bound p99 tail latency.',
            },
          ],
        },
        {
          id: 'vpc-ebpf-check',
          title: 'Retrieval Check 1: Debugging a Cloud VPC Overlay Blackhole',
          subtitle: 'Predict → Observe → Explain on exact VXLAN 50-byte L3 MTU mechanics',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You deploy a new Kubernetes cluster using VXLAN overlay networking across bare-metal hosts connected via standard 1500-byte MTU physical Ethernet switches. Health probes (/healthz, 120 bytes) and TCP 3-way handshakes succeed immediately, but every HTTPS API call returning a >2 KB JSON body hangs until client timeout."
              prompt="What is the root cause of tiny requests succeeding while >2 KB responses hang indefinitely?"
              options={[
                {
                  id: 'a',
                  label: 'The 24-bit VXLAN VNI space filled up after 4,094 tenant pods shared the bare-metal rack',
                  detail: 'Only 4,094 tenant pods can share a physical switch',
                },
                {
                  id: 'b',
                  label: 'kube-proxy iptables linear rule scans exceeded the TCP SYN timeout on large JSON payloads',
                  detail: 'iptables only drops payloads larger than 2 KB',
                },
                {
                  id: 'c',
                  label: 'Outer UDP port 4789 strips TCP SACK options from inner segments exceeding 2 KB length',
                  detail: 'VXLAN strips TCP options from inner headers',
                },
                {
                  id: 'd',
                  label: '50 B VXLAN overhead inflates 1500 B packets to 1550 B, causing silent DF=1 PMTUD drops',
                  detail:
                    'Small packets (<1450 B) fit inside the 1500 B underlay; full MSS TCP segments drop silently when ICMP Fragmentation Needed is filtered',
                },
              ]}
              correctId="d"
              explanation="VXLAN adds exactly 50 bytes of L3 encapsulation overhead inside the 1500-byte underlay MTU: 20 B Outer IPv4 + 8 B Outer UDP + 8 B VXLAN + 14 B Inner Ethernet = 50 bytes (Outer Ethernet sits outside the 1500 B L3 MTU). On a 1500-byte physical underlay, inner pod interfaces MUST be set to MTU 1450 (or physical switches enabled for 9000-byte Jumbo Frames). Otherwise, tiny packets fit under 1500 B while full 1500 B inner IP packets inflate to 1550 B and silently drop when DF=1 and ICMP Type 3 Code 4 are blocked."
            />
          ),
          notes: (
            <p>
              Quick CLI verification on a suspect pod: run{' '}
              <code>ping -M do -s 1422 &lt;remote-pod-ip&gt;</code> (1422 + 28 IP/ICMP =
              1450 B — succeeds) vs. <code>ping -M do -s 1472 &lt;remote-pod-ip&gt;</code>{' '}
              (1500 B — fails 100%).
            </p>
          ),
        },
        {
          id: 'sdn-google-b4-andromeda',
          title: 'Software-Defined Networking (SDN): Google B4 & Andromeda',
          subtitle:
            'Decoupling the global brain (Control Plane) from line-rate packet forwarding (Data Plane)',
          tag: 'Architecture',
          fragments: 3,
          takeaway:
            'SDN centralizes routing and traffic engineering into software controllers—pushing Google B4 WAN utilization from 35% to ~98% and Andromeda VPC latency under 10 µs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <SdnControlDataPlaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <MetricChart
                    title="Inter-Datacenter WAN Link Utilization"
                    defaultScale="linear"
                    allowScaleToggle={false}
                    items={[
                      {
                        label: 'Classic Distributed OSPF/ECMP',
                        sublabel: 'Heavy over-provisioning for shortest-path spikes',
                        value: 35,
                        displayValue: '30–40%',
                        tone: 'warn',
                      },
                      {
                        label: 'Google B4 SDN WAN (SIGCOMM ’13)',
                        sublabel: 'Centralized TE splits flows across multiple paths',
                        value: 98,
                        displayValue: '~98%!',
                        tone: 'ok',
                      },
                    ]}
                  />
                </Fragment>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.56rem 0.82rem' }}>
                      <div className="panel-box-title">Google B4 (OpenFlow / P4Runtime WAN)</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Centralized solver programs match-action rules via{' '}
                        <strong>OpenFlow / P4Runtime</strong> across global switches,
                        splitting elastic replication over non-shortest fibers (~98% util)!
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.56rem 0.82rem' }}>
                      <div className="panel-box-title">Google Andromeda (Copilot vs. Hoverboard)</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Cold VPC flows traverse shared <strong>Hoverboard</strong> fallback
                        gateways while active pairs get direct peer-to-peer{' '}
                        <strong>Copilot</strong> fast-path caches (&lt;10 µs)!
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In legacy routers, the <strong>Control Plane</strong> (computing routes via
                OSPF/BGP) and the <strong>Data Plane</strong> (forwarding packets in ASICs)
                were fused inside proprietary boxes.{' '}
                <strong>Software-Defined Networking (SDN)</strong> splits them cleanly:
                switches become programmable match-action engines controlled via southbound
                APIs — <strong>OpenFlow</strong> (standardized match-action table rules) or{' '}
                <strong>P4Runtime</strong> (controlling custom P4-programmable switch
                pipelines) — while a fault-tolerant software controller computes globally
                optimal forwarding state.
              </p>
              <ul>
                <li>
                  <strong>Google B4 (Jain et al., SIGCOMM 2013):</strong> Connected
                  Google&apos;s global datacenters over private WAN fibers. B4&apos;s
                  Traffic Engineering (TE) server computes <strong>max-min fair</strong>{' '}
                  multi-path tunnel weights every few seconds — pushing sustained WAN
                  utilization from 30–40% to <strong>~98%</strong>! (Recall:{' '}
                  <em>max-min fairness</em> lexicographically maximizes the smallest
                  allocation first so small flows are never starved, whereas{' '}
                  <em>proportional fairness</em> maximizes <MathFormula tex="\sum \log x_i" />{' '}
                  to trade slight small-flow reduction for higher aggregate throughput.)
                </li>
                <li>
                  <strong>Google Andromeda (Dalton et al., NSDI 2018):</strong> Virtualizes
                  GCP VPCs without O(N²) route explosion by routing rare/cold flows through
                  shared <em>Hoverboard</em> gateways while compiling direct peer-to-peer{' '}
                  <em>Copilot</em> fast-path flows for active VM pairs in milliseconds.
                </li>
              </ul>
              <Callout kind="invariant" title="SDN Control Plane Failure Rule">
                A golden rule of production SDN: if the centralized controller crashes or
                partitions, the <strong>Data Plane must keep forwarding</strong> on its last
                known good state (and gracefully fall back to local BGP/ECMP on link loss).
                Never put synchronous controller RPCs on the live packet fast-path!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'B4: Experience with a Globally-Deployed Software Defined WAN',
              authors: 'S. Jain, A. Kumar, S. Mandal, J. Ong, et al.',
              venue: 'ACM SIGCOMM',
              year: 2013,
            },
            {
              label: 'Andromeda: Performance, Isolation, and Velocity at Scale in Cloud Network Virtualization',
              authors: 'M. Dalton, D. Schultz, J. Adriaens, et al.',
              venue: 'USENIX NSDI',
              year: 2018,
            },
            {
              label: 'Jupiter Evolving: Transforming Google’s Datacenter Network via Optical Circuit Switches and Software-Defined Networking',
              authors: 'L. Poutievski, O. Mashayekhi, J. Ong, A. Singh, M. Tariq, et al.',
              venue: 'ACM SIGCOMM',
              year: 2022,
            },
          ],
        },
        {
          id: 'sdn-programmable-data-planes',
          title: 'Programmable Data Planes: RMT, P4 / PISA & Optical-SDN Jupiter Evolving',
          subtitle:
            'How Protocol-Independent Switch Architecture (PISA) ASICs run custom parsers and match-action telemetry at 25.6–51.2 Tbps line rate',
          tag: 'Graduate Seminar',
          fragments: 2,
          takeaway:
            'RMT & P4/PISA compile stateful Match-Action Tables across strict TCAM/SRAM stage budgets to enable line-rate INT, L4 Maglev/Katran, and NDP/UEC packet trimming; Jupiter Evolving pairs SDN with Optical Circuit Switches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <svg
                viewBox="0 0 780 124"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
                role="img"
                aria-label="PISA / RMT Programmable Switch ASIC pipeline: Programmable Parser Graph feeding Ingress Match-Action Stages (TCAM + SRAM + ALUs), Traffic Manager (Packet Trimming / Queues), Egress Stages, and Deparser"
              >
                <rect x="8" y="6" width="764" height="112" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
                <rect x="20" y="20" width="128" height="84" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
                <text x="84" y="42" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--accent)">1. P4 Parser</text>
                <text x="84" y="58" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">Custom header DAG</text>
                <text x="84" y="73" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">ETH → Geneve → INT</text>
                <text x="84" y="90" textAnchor="middle" fontSize="7.1" fill="var(--accent)">Bit extraction → PHV</text>

                <line x1="148" y1="62" x2="174" y2="62" stroke="var(--accent)" strokeWidth="1.8" />
                <polygon points="172,58 180,62 172,66" fill="var(--accent)" />

                <rect x="182" y="20" width="234" height="84" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
                <text x="299" y="38" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--purple)">
                  2. Ingress Match-Action Stages (12–20)
                </text>
                <rect x="194" y="46" width="98" height="46" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                <text x="243" y="62" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">TCAM / SRAM</text>
                <text x="243" y="76" textAnchor="middle" fontSize="6.9" fill="var(--text-secondary)">LPM / ACLs / Hash</text>
                <rect x="302" y="46" width="102" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="353" y="62" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">Register ALUs</text>
                <text x="353" y="76" textAnchor="middle" fontSize="6.9" fill="var(--text-secondary)">1-cycle per stage!</text>

                <line x1="416" y1="62" x2="442" y2="62" stroke="var(--warn)" strokeWidth="1.8" />
                <polygon points="440,58 448,62 440,66" fill="var(--warn)" />

                <rect x="450" y="20" width="144" height="84" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
                <text x="522" y="42" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--warn)">3. Traffic Mgr</text>
                <text x="522" y="58" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Queues &amp; Mirroring</text>
                <text x="522" y="74" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">NDP/UEC Trim!</text>
                <text x="522" y="90" textAnchor="middle" fontSize="7" fill="var(--text-muted)">Truncate payload on drop</text>

                <line x1="594" y1="62" x2="620" y2="62" stroke="var(--ok)" strokeWidth="1.8" />
                <polygon points="618,58 626,62 618,66" fill="var(--ok)" />

                <rect x="628" y="20" width="132" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
                <text x="694" y="42" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--ok)">4. Egress + Deparser</text>
                <text x="694" y="58" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">INT timestamp stamp</text>
                <text x="694" y="74" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--ok)">L4 Maglev / Katran</text>
                <text x="694" y="90" textAnchor="middle" fontSize="7" fill="var(--text-muted)">Re-assemble wire pkt</text>
              </svg>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      RMT (2013) &amp; P4 / PISA Stage Budgets (2014)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>RMT (Reconfigurable Match Tables)</strong> &amp; <strong>P4/PISA</strong> let
                      operators re-compile parser graphs &amp; match-action logic instead of waiting 4 years for
                      new ASICs — obeying strict <strong>TCAM</strong> (wildcard/LPM), <strong>SRAM</strong>{' '}
                      (exact hash), and fixed 12–20 stage pipeline timing budgets (zero unbounded loops!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      INT, L4 Load Balancing, Packet Trimming &amp; OCS SDN
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      P4 ASICs power <strong>INT</strong> (line-rate queue telemetry, Ch 8),{' '}
                      <strong>L4 Maglev/Katran</strong> VIP NAT in hardware, and{' '}
                      <strong>NDP/UEC packet trimming</strong> (returning trimmed headers when queues fill). At
                      fabric level, <strong>Jupiter Evolving (SIGCOMM 2022)</strong> pairs SDN with{' '}
                      <strong>MEMS Optical Circuit Switches (OCS)</strong> — removing spine switches completely!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Forwarding Metamorphosis: Fast Programmable Match-Action Processing in Hardware for SDN (RMT)',
              authors: 'Pat Bosshart, Glen Gibb, Hun-Seok Kim, George Varghese, Nick McKeown, Martin Izzard, Fernando Mujica & Mark Horowitz',
              venue: 'ACM SIGCOMM',
              year: 2013,
            },
            {
              label: 'P4: Programming Protocol-Independent Packet Processors',
              authors: 'Pat Bosshart, Dan Daly, Glen Gibb, Martin Izzard, Nick McKeown, Jennifer Rexford, et al.',
              venue: 'ACM SIGCOMM Computer Communication Review (CCR)',
              year: 2014,
            },
            {
              label: 'Jupiter Evolving: Transforming Google’s Datacenter Network via Optical Circuit Switches and Software-Defined Networking',
              authors: 'Leon Poutievski, Omid Mashayekhi, Joon Ong, Arjun Singh, Mukarram Tariq, et al.',
              venue: 'ACM SIGCOMM',
              year: 2022,
            },
          ],
          notes: (
            <>
              <p>
                Classic OpenFlow 1.0 assumed switches only parsed fixed Ethernet/IPv4/TCP headers.{' '}
                <strong>RMT (Bosshart et al., SIGCOMM 2013)</strong> proved you could build a configurable
                25+ Tbps switch chip with nearly zero area penalty by replacing fixed logic with a generic{' '}
                <strong>Parser → Pipeline of Match-Action Stages → Deparser</strong> — standardized by{' '}
                <strong>P4 (SIGCOMM CCR 2014)</strong> and deployed in Intel Tofino / Broadcom Trident/Tomahawk
                flexible pipelines.
              </p>
              <Callout kind="invariant" title="Hardware Invariant: Bounded Pipeline Stages Guarantee Line Rate">
                Unlike a Linux CPU (which stalls on cache misses or loops), a PISA pipeline advances every{' '}
                <strong>Packet Header Vector (PHV)</strong> unconditionally by 1 stage per clock tick (~1 ns).
                If your P4 program exceeds the chip&apos;s available <strong>TCAM/SRAM stage memory</strong>{' '}
                or creates a data dependency chain longer than the stage depth, the compiler rejects it —
                guaranteeing deterministic multi-billion-pps forwarding once compiled!
              </Callout>
            </>
          ),
          terms: ['RMT (SIGCOMM 2013)', 'P4 / PISA', 'TCAM / SRAM Stages', 'Packet Trimming', 'Optical Circuit Switch (OCS)'],
        },
        {
          id: 'linux-ebpf-architecture-primer',
          title: 'Linux eBPF Primer: Safe Kernel Hooks (XDP → TC → cgroup) & O(1) Maps',
          subtitle:
            'How modern cloud networking runs custom C/Rust packet logic inside the Linux kernel without crashing it',
          tag: 'First Principles',
          fragments: 3,
          takeaway:
            'eBPF lets CNI agents attach verified, JIT-compiled programs to XDP, TC, and cgroup socket hooks backed by O(1) hash maps—bypassing legacy O(N) netfilter/iptables chains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <LinuxEbpfPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">Verifier + JIT Safety</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Before loading, the kernel <strong>Verifier</strong> proves bounded
                      loops &amp; valid pointers (cannot panic kernel!); the{' '}
                      <strong>JIT</strong> compiles bytecode to native CPU instructions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">Key Hook Points (XDP / TC / cgroup)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>XDP</strong> runs in the NIC driver (Katran, NodePort DSR);{' '}
                      <strong>TC</strong> enforces pod policy; <strong>cgroup</strong>{' '}
                      (container group) hooks <code>connect()</code> to avoid per-packet{' '}
                      <strong>DNAT/SNAT</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">O(1) BPF Maps vs. iptables</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A Kubernetes <strong>CNI</strong> (Container Network Interface) writes
                      pod IPs into lockless <strong>BPF Maps</strong> in µs — replacing
                      legacy <code>netfilter/iptables</code> linear rule scans!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before reading real Cilium eBPF C code on the next slide, lock in the four
                primitives that make <strong>eBPF (extended Berkeley Packet Filter)</strong>{' '}
                the foundation of modern Linux cloud networking:
              </p>
              <ol>
                <li>
                  <strong>Static Verifier &amp; JIT:</strong> Unlike raw Linux kernel
                  modules (where one null-pointer bug panics the entire host), every eBPF
                  program is statically analyzed by the kernel verifier before execution
                  and then JIT-compiled to native x86_64/ARM64 machine code.
                </li>
                <li>
                  <strong>Hook Points Along the Stack:</strong> <code>XDP</code> (earliest,
                  raw NIC RX buffer before <code>sk_buff</code> allocation),{' '}
                  <code>TC</code> (Traffic Control L2/L3 ingress/egress), and{' '}
                  <code>cgroup/sock</code> (per-container Linux control-group socket calls
                  like <code>connect()</code>).
                </li>
                <li>
                  <strong>BPF Maps:</strong> Shared kernel/user-space data structures (hash
                  maps, longest-prefix-match tries, per-CPU arrays) enabling{' '}
                  <MathFormula tex="O(1)" /> lookups in the data plane and microsecond
                  incremental updates from the user-space CNI daemon.
                </li>
                <li>
                  <strong>Why Bypass <code>netfilter / iptables</code>?</strong> Legacy
                  Kubernetes <code>kube-proxy</code> implemented ClusterIP and{' '}
                  <strong>NodePort</strong> (node-level ingress port) load balancing via
                  linear <code>iptables</code> <strong>DNAT/SNAT</strong> (Destination/Source
                  Network Address Translation) rule chains — scanning{' '}
                  <MathFormula tex="O(N)" /> rules per packet!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'k8s-iptables-vs-cilium-ebpf',
          title: 'Kubernetes Networking: iptables O(N) Collapse → Cilium eBPF O(1)',
          subtitle:
            'Rewriting destinations once at connect() — plus Linux 6.7+ Netkit, Hubble & Istio Ambient Mesh',
          tag: 'Linux Kernel',
          fragments: 3,
          takeaway:
            'Cilium eBPF hooks cgroup/connect4 with O(1) BPF maps to eliminate iptables O(N) reload storms, while Netkit, Hubble, and Istio Ambient ztunnel remove veth and sidecar taxes.',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.38fr 1fr',
                gap: '0.75rem',
                alignItems: 'start',
              }}
            >
              <CodeWalkthrough
                title="Cilium Socket-Level Service LB (Linux eBPF)"
                filename="bpf_sock.c"
                language="c"
                code={CILIUM_EBPF_CODE}
                steps={[
                  {
                    title: 'Hook connect() via cgroup',
                    lines: [2, 3, 4, 5, 6],
                    tag: 'Zero Per-Packet NAT',
                    explanation:
                      'Cilium hooks connect() ONCE when a pod dials a ClusterIP — skipping per-packet netfilter NAT completely.',
                  },
                  {
                    title: 'O(1) BPF Hash Map Lookup',
                    lines: [8, 9, 10],
                    tag: 'Constant Time',
                    explanation:
                      'Even at 50,000 Services, bpf_map_lookup_elem() runs in O(1) nanoseconds instead of scanning O(N) iptables chains.',
                  },
                  {
                    title: 'Direct Pod-to-Pod Path',
                    lines: [12, 13, 14, 16, 17, 18],
                    tag: 'Bypass iptables',
                    explanation:
                      'Rewrites ctx->user_ip4 directly to the chosen backend Pod IP so subsequent send()/recv() fly straight to the Pod!',
                  },
                ]}
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">kube-proxy iptables Reload Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      At 10,000 Services (~100k rules), packets walk <MathFormula tex="O(N)" />{' '}
                      chains and 1 pod update triggers a full <code>iptables-restore</code>{' '}
                      lock taking <strong>tens of seconds</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">Cilium eBPF + XDP DSR + Live CLI</div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Microsecond map updates &amp; XDP DSR. Live CLI:{' '}
                      <code>bpftool prog show</code>, <code>bpftool map dump</code>,{' '}
                      <code>cilium-dbg bpf lb list</code>,{' '}
                      <code>hubble observe --verdict DROPPED</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">2024–2026: Netkit &amp; Ambient Mesh</div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Linux 6.7+ <strong>Netkit</strong> BPF devices replace slow{' '}
                      <code>veth</code> pairs, while <strong>Istio Ambient Mesh</strong> (
                      <code>ztunnel</code>) offloads L4 mTLS per-node — killing per-pod
                      Envoy sidecar memory tax!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In early Kubernetes, <code>kube-proxy</code> implemented ClusterIP Service
                load balancing using linear Linux <code>iptables</code> chains. At 10,000+
                services, both data-plane <MathFormula tex="O(N)" /> traversal and
                control-plane <code>iptables-restore</code> table rewrites melt node CPUs.
                <strong>Cilium</strong> (graduated CNCF CNI powering GKE Dataplane V2 and
                large EKS/bare-metal clusters) replaces <code>kube-proxy</code> with{' '}
                <code>cgroup/connect4</code> socket redirection and XDP Geneve/IP-option DSR
                for external NodePort/LoadBalancer ingress.
              </p>
              <Callout kind="production" title="Cloud-Native Frontier: Netkit, Cilium Hubble & Istio Ambient (ztunnel)">
                <ul>
                  <li>
                    <strong>Linux 6.7+ <code>Netkit</code> BPF Devices:</strong> Classic
                    container networking uses <code>veth</code> (virtual Ethernet) pairs
                    that enqueue packets into per-CPU backlog rings with extra softirq
                    overhead. <code>Netkit</code> is a pure BPF-programmable container
                    device that executes eBPF directly on transmit — achieving near-native
                    host network latency!
                  </li>
                  <li>
                    <strong>Cilium Hubble:</strong> Streams L3/L4/L7 flow telemetry, DNS
                    lookups, and dropped-packet reasons directly from eBPF ring buffers with
                    minimal overhead — giving instant service-dependency maps without
                    sidecars.
                  </li>
                  <li>
                    <strong>Istio Ambient Mesh (<code>ztunnel</code>):</strong> Instead of
                    injecting a heavy Envoy proxy container into every single pod, Ambient
                    runs one shared Rust-based L4 mTLS node proxy (<code>ztunnel</code>) per
                    host for zero-trust encryption, adding L7 Envoy waypoint proxies only
                    where L7 routing is explicitly needed.
                  </li>
                </ul>
              </Callout>
              <Callout kind="pitfall" title="Kubernetes Security Trap: CVE-2020-8558 & route_localnet=0">
                Legacy <code>kube-proxy</code> setups sometimes set{' '}
                <code>net.ipv4.conf.all.route_localnet=1</code> to hairpin NodePort packets to{' '}
                <code>127.0.0.1</code>. Under <strong>CVE-2020-8558</strong>, that flag allowed adjacent
                L2/VPC hosts to send packets targeting the node&apos;s own <code>127.0.0.1</code>{' '}
                loopback listeners (unauthenticated local health/admin ports)! Always keep{' '}
                <code>route_localnet=0</code> and use Cilium eBPF socket translation instead.
              </Callout>
            </>
          ),
        },
        {
          id: 'sdn-dpu-ebpf-check',
          title: 'Retrieval Check 2: Cloud DPU Isolation & Cilium eBPF Scaling',
          subtitle: 'Predict → Observe → Explain on bare-metal VPC security and Kubernetes Service bottlenecks',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A platform team faces two issues: (1) their 12,000-Service Kubernetes cluster suffers 25-second routing stalls and 100% kube-proxy CPU during pod autoscale events, and (2) security asks how a cloud provider can safely rent bare-metal servers without letting a root tenant bypass VPC firewalls."
              prompt="Which pair of architectural mechanisms solves both problems cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Enable Spanning Tree Protocol on ToR switches and increase host iptables table limits',
                  detail: 'Uses L2 loop prevention to offload pod routing',
                },
                {
                  id: 'b',
                  label: 'Use Cilium eBPF O(1) maps for kube-proxy and PCIe-isolated DPUs (Nitro) for VPC ACLs',
                  detail:
                    'eBPF eliminates O(N) iptables-restore locks, while the DPU enforces VPC firewalls outside the host CPU trust boundary',
                },
                {
                  id: 'c',
                  label: 'Replace VXLAN with 802.1Q VLANs and run Open vSwitch firewalls inside tenant host RAM',
                  detail: 'VLANs support 16 million tenants and keep firewalls inside host RAM',
                },
                {
                  id: 'd',
                  label: 'Route Kubernetes ClusterIPs with IGMPv3 IP Multicast and disable BGP EVPN completely',
                  detail: 'Floods every microservice RPC to all cluster nodes',
                },
              ]}
              correctId="b"
              explanation="At 12,000 Services, kube-proxy iptables must serialize and atomically reload ~100k+ rules via iptables-restore on every pod churn; Cilium eBPF updates O(1) BPF Hash Maps in microseconds and rewrites destinations once at connect(). For bare-metal cloud security, a DPU/SmartNIC (such as AWS Nitro or NVIDIA BlueField) runs VPC Geneve encapsulation, routing, and security groups on an independent PCIe processor inaccessible even to root on the host CPU."
            />
          ),
          notes: (
            <p>
              Together, DPUs (hardware isolation below the OS) and eBPF (safe programmable
              hooks inside Linux) form the modern two-layer foundation of cloud-native
              infrastructure networking.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ai-gpu-cluster-fabrics',
      number: '7.2.2',
      title: 'AI Training GPU Cluster Networking (2024–2026 Frontier)',
      depth: 'sota',
      summary:
        'Why frontier LLM collectives (Ring AllReduce, MoE All-to-All) break classic TCP, how 2-phase GPUDirect RDMA over RoCEv2 bypasses host CPUs, why lossless PFC deadlocks, and how Rail-Clos, Packet Trimming, NVLink/UALink, Spectrum-X, UEC, AWS EFA/SRD, and Google Falcon scale to 100,000+ GPUs.',
      prerequisites: [
        'Section 7.1: Clos Fabrics & ECMP Elephant-Flow Collisions',
        'Chapter 5: Datacenter Congestion Control (DCTCP, ECN & Swift)',
      ],
      terms: [
        'Ring AllReduce & MoE All-to-All',
        'RDMA (Remote Direct Memory Access) & Memory Regions',
        'RoCEv2 (UDP:4791 + BTH) & GPUDirect RDMA',
        'InfiniBand Credit-Based Flow Control',
        'PFC (IEEE 802.1Qbb) Deadlock & Victim Flows',
        'DCQCN (ECN + CNP)',
        'Rail-Optimized Clos',
        'Packet Trimming & EQDS / UET',
        'Scale-Up (NVLink 5 / UALink) vs. Scale-Out',
        'NVIDIA Spectrum-X, UEC 1.0, AWS EFA/SRD & Google Falcon',
      ],
      slides: [
        {
          id: 'why-llm-breaks-tcp',
          title: 'Why LLM Distributed Training Breaks Traditional Datacenter TCP',
          subtitle:
            'Synchronized 400–800 Gbps GPU collectives invert every assumption web datacenters were built on',
          tag: 'AI Workloads',
          fragments: 3,
          takeaway:
            'LLM training generates few synchronized 400–800 Gbps elephant streams across 16,000+ GPUs—amplifying ECMP collisions, CPU copy limits, and barrier tail latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Web Microservices vs. Frontier LLM Training Network Demand (Gbps Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Web Microservice RPC Flow',
                    sublabel: 'Thousands of independent mice flows (10–100 KB)',
                    value: 0.1,
                    displayValue: '~0.1 Gbps / flow',
                    tone: 'accent',
                  },
                  {
                    label: 'Legacy 100G Server NIC (Kernel TCP)',
                    sublabel: 'Host CPU copies + interrupts cap practical single-flow TCP',
                    value: 40,
                    displayValue: '~25–40 Gbps / core',
                    tone: 'warn',
                  },
                  {
                    label: 'Scale-Out GPU NIC (H100 / B200)',
                    sublabel: '1× 400–800 Gbps dedicated RDMA NIC per single GPU!',
                    value: 800,
                    displayValue: '400–800 Gbps / GPU',
                    tone: 'purple',
                  },
                  {
                    label: 'Scale-Up Intra-Node NVLink',
                    sublabel: 'GPU-to-GPU high-speed interconnect (Tensor Parallelism)',
                    value: 14400,
                    displayValue: '900–1800 GB/s (14.4 Tbps) / GPU',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem' }}>
                    <div className="panel-box-title">Two-Tier AI Parallelism</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Tensor Parallelism</strong> splits matrix ops inside 1 node
                      over <strong>NVLink</strong>; <strong>Data Parallelism</strong> syncs
                      gradients across racks via 400–800G <code>AllReduce</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem' }}>
                    <div className="panel-box-title">Extreme Low-Entropy Elephants</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Each GPU drives only <strong>1–4 long-lived 400–800G streams</strong>{' '}
                      — zero statistical multiplexing! One 5-tuple ECMP collision halves
                      bandwidth instantly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem' }}>
                    <div className="panel-box-title">BSP Barrier &amp; MFU Collapse</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In <strong>BSP</strong> (Bulk Synchronous Parallel) training, all
                      16,384 GPUs stall on the single slowest straggler — making p99.99
                      latency dictate <strong>MFU</strong> (Model FLOPs Utilization)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A frontier GPU server (e.g., 8× NVIDIA H100/B200) actually has{' '}
                <strong>two</strong> distinct networks: a <strong>Scale-Up</strong>{' '}
                intra-node/rack fabric (<strong>NVLink</strong> at 900–1,800 GB/s = up to
                14.4 Tbps bidirectional per GPU!) for fine-grained Tensor Parallelism, and
                a <strong>Scale-Out</strong> inter-node Clos fabric (one 400–800 Gbps NIC
                per GPU = 3.2–6.4 Tbps per server!) for Data Parallelism (<code>AllReduce</code>)
                and Mixture-of-Experts (<code>All-to-All</code>).
              </p>
              <p>
                Moving 6.4 Tbps through Linux kernel TCP <code>sk_buff</code> copies and
                host DRAM would overwhelm every x86 CPU core many times over. Worse, in{' '}
                <strong>Bulk Synchronous Parallel (BSP)</strong> training, every GPU
                pauses at the step barrier until the slowest flow completes — so a single
                ECMP collision or TCP timeout tanks cluster-wide{' '}
                <strong>MFU (Model FLOPs Utilization)</strong> across a $500M cluster!
              </p>
              <Callout kind="research" title="Meta’s Llama 3 24,576-GPU Scale-Out Findings (SIGCOMM 2024)">
                In their SIGCOMM 2024 paper, Meta engineers reported that a 24,576-GPU
                RoCEv2 cluster training Llama 3 generated synchronized, low-entropy elephant
                flows whose collective completion time was dominated by{' '}
                <strong>ECMP load imbalance</strong> and <strong>tail stragglers</strong> —
                motivating collective-aware routing and per-packet spraying.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RDMA over Ethernet for Distributed Training at Meta Scale',
              authors: 'A. Gangidi, R. Miao, S. Zheng, et al.',
              venue: 'ACM SIGCOMM',
              year: 2024,
              note: 'Detailed production architecture and telemetry from Meta’s 24,576-GPU RoCEv2 AI training clusters.',
            },
          ],
        },
        {
          id: 'ai-collectives-ring-allreduce-moe',
          title: 'Worked Collectives: Ring AllReduce vs. MoE All-to-All Traffic Physics',
          subtitle:
            'Why AI workloads create both worst-case ECMP collisions AND microsecond N-to-1 switch incast',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Ring AllReduce drives 1–2 persistent 400G elephants per GPU (crushing ECMP), while MoE All-to-All causes bursty N-to-1 incast into hot expert GPUs faster than 1-RTT ECN can react.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <AiCollectivesTrafficSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.85rem' }}>
                    <div className="panel-box-title">Hockney α–β Bound: Ring vs. Tree / Halving–Doubling</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Bandwidth lower bound is <MathFormula tex="2\frac{P-1}{P}S\beta" />.
                      Ring pays <MathFormula tex="2(P{-}1)\alpha" /> startup latency (breaks
                      at <MathFormula tex="P{=}16{,}384" />!); Recursive Halving–Doubling /
                      Rabenseifner matches <MathFormula tex="\Omega(\log P)\alpha" /> at{' '}
                      <MathFormula tex="2\log_2(P)\alpha + 2\frac{P-1}{P}S\beta" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.85rem' }}>
                    <div className="panel-box-title">Why MoE All-to-All Triggers N-to-1 Incast</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In Mixture-of-Experts models (e.g., DeepSeek-V3, Mixtral), tokens
                      route dynamically to remote expert GPUs. When 16 GPUs simultaneously
                      blast 400G bursts into 1 popular expert, its ToR switch buffer fills
                      in <strong>&lt;5 µs</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Understanding these two collective traffic shapes explains every hardware
                decision in modern AI fabrics:
              </p>
              <ul>
                <li>
                  <strong>Hockney α–β Collective Lower Bounds (Ring vs. Rabenseifner):</strong>{' '}
                  Modeling message transfer time as <MathFormula tex="T = \alpha + S\beta" />{' '}
                  (startup latency <MathFormula tex="\alpha" />, inverse bandwidth{' '}
                  <MathFormula tex="\beta = 1/BW" />): any AllReduce algorithm must touch every
                  shard twice (ReduceScatter + AllGather), imposing a strict bandwidth lower
                  bound of <MathFormula tex="2\frac{P-1}{P}S\beta" /> and a latency lower
                  bound of <MathFormula tex="\Omega(\log P)\alpha" />. <strong>Ring AllReduce</strong>{' '}
                  hits the bandwidth bound over 1–2 locked elephant flows per GPU (killing ECMP),
                  but its <MathFormula tex="2(P{-}1)\alpha" /> latency explodes at{' '}
                  <MathFormula tex="P = 16{,}384" /> GPUs — forcing NCCL to switch to{' '}
                  <strong>Recursive Halving–Doubling (Rabenseifner)</strong> or tree collectives
                  with <MathFormula tex="2\log_2(P)\alpha + 2\frac{P-1}{P}S\beta" />!
                </li>
                <li>
                  <strong>MoE All-to-All:</strong> Every GPU scatters token embeddings to
                  all expert GPUs across the fabric and gathers outputs back on every
                  transformer layer. Because token-to-expert routing is skewed, popular
                  experts experience brutal <strong>N-to-1 incast</strong> bursts that
                  overflow shallow datacenter switch buffers faster than a single RTT of
                  ECN feedback!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rdma-rocev2-gpudirect',
          title: 'RDMA, RoCEv2 & GPUDirect RDMA: 2-Phase Zero-Copy NIC-to-HBM',
          subtitle:
            'Bypassing the OS kernel and host CPU completely to DMA tensors straight between remote GPU memories',
          tag: 'Kernel Bypass',
          fragments: 3,
          takeaway:
            'After control-plane Memory Region (MR) + rkey setup, GPUDirect RDMA over RoCEv2 DMAs tensors directly between remote GPU HBMs via PCIe P2P at 400–800 Gbps with zero CPU involvement.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <GpuRdmaPathSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">RDMA Verbs, QPs &amp; WQEs</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Hardware <strong>verbs</strong> (<code>RDMA WRITE/READ</code>) run via
                      user-space <strong>WQE</strong> (Work Queue Element) doorbells over{' '}
                      <strong>Queue Pairs (QPs)</strong> into pinned{' '}
                      <strong>MRs</strong> protected by <code>rkey</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">RoCEv2 Wire Format &amp; Security Gap</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Wraps InfiniBand&apos;s <strong>BTH</strong> (Base Transport Header)
                      in <strong>IP + UDP:4791</strong>. <em>Caveat:</em> native RoCEv2 lacks
                      wire encryption — requiring isolated fabrics or DPU inline IPsec/PSP!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">GPUDirect P2P &amp; PCIe ACS / NUMA Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Direct <strong>PCIe Switch P2P</strong> hits 400G line rate — but{' '}
                      <strong>PCIe ACS</strong>, strict IOMMU, or cross-NUMA UPI/xGMI
                      hairpinning cuts throughput 50–70%! Check:{' '}
                      <code>nvidia-smi topo -m</code>, <code>rdma link show</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>RDMA (Remote Direct Memory Access)</strong> moves segmentation,
                sequence tracking, reliability, and memory placement out of the OS kernel
                and into NIC silicon. In <strong>Phase 1 (Control Plane)</strong>, each GPU
                registers a pinned buffer (<strong>Memory Region, MR</strong>) exposed over
                a <strong>PCIe BAR (Base Address Register)</strong> window and exchanges the
                remote virtual address + 32-bit <strong><code>rkey</code></strong> (remote
                memory access key) with its peer.
              </p>
              <p>
                In <strong>Phase 2 (Data Plane)</strong>, the training framework rings a
                user-space PCIe doorbell posting a <strong>WQE (Work Queue Element)</strong>{' '}
                for an <code>RDMA WRITE</code> verb. The local NIC pulls 64 MB straight from
                local GPU HBM via <strong>PCIe P2P (Peer-to-Peer)</strong> DMA, wraps it in{' '}
                <strong>RoCEv2</strong> (IP + UDP port 4791 + InfiniBand{' '}
                <strong>BTH — Base Transport Header</strong>), and the remote NIC validates{' '}
                <code>rkey</code> in hardware and writes straight into remote GPU HBM — zero
                host CPU interrupts!
              </p>
              <Callout kind="pitfall" title="The #1 3 AM AI-Cluster Killer: PCIe ACS, IOMMU & Cross-NUMA Hairpinning">
                GPUDirect P2P DMA only stays local to a single PCIe switch if hardware
                topology permits direct peer-to-peer transactions. Leaving{' '}
                <strong>PCIe ACS (Access Control Services)</strong> or strict IOMMU address
                translation enabled — or plugging GPU 0 and NIC 0 onto different CPU NUMA
                sockets — forces every DMA packet to hairpin up through the CPU Root Complex
                and across the inter-socket UPI/xGMI link, silently slashing 400G RDMA
                bandwidth by <strong>50–70%</strong>! Always verify live with:{' '}
                <code>nvidia-smi topo -m</code> (expect <code>PIX</code>, never{' '}
                <code>SYS</code>), <code>rdma link show</code>, <code>rdma statistic show</code>,{' '}
                <code>ib_write_bw -d mlx5_0 --report_gbits</code>, <code>mlnx_qos</code>, and{' '}
                <code>NCCL_DEBUG=INFO</code>.
              </Callout>
              <Callout kind="pitfall" title="Staff+ Security Invariant: RDMA Has Zero Native Wire Encryption!">
                Classic RoCEv2 and InfiniBand transmit <code>rkey</code> and raw model
                weights/gradients in <strong>plaintext</strong>! In multi-tenant AI clouds,
                either (1) each tenant&apos;s GPU backend fabric is physically/VLAN-isolated
                behind DPU-enforced firewalls, or (2) NICs/DPUs run hardware inline wire
                encryption such as <strong>IPsec offload</strong> or{' '}
                <strong>Google PSP (PSP Security Protocol)</strong> — per-connection AES-GCM
                crypto in NIC silicon that preserves line-rate 400–800 Gbps RDMA without
                exposing keys to the host!
              </Callout>
              <Callout kind="invariant" title="Why Early RDMA Silicon Created Lossless Fragility">
                Early RoCEv2 NICs implemented strict <strong>Go-Back-N</strong> recovery:
                dropping or reordering a single packet discarded the entire window! That
                silicon shortcut forced Ethernet networks to deploy lossless{' '}
                <strong>PFC</strong> — creating the deadlock pathologies we dissect next.
              </Callout>
            </>
          ),
        },
        {
          id: 'infiniband-vs-rocev2-pfc-deadlock',
          title: 'InfiniBand vs. RoCEv2 + PFC: Why Lossless Ethernet Deadlocks',
          subtitle:
            'How a single wedged NIC triggers L2 PFC PAUSE storms that freeze innocent flows and lock an entire pod',
          tag: 'Failure Mode',
          fragments: 3,
          takeaway:
            'InfiniBand uses native hop-by-hop buffer credits; retrofitting Ethernet with IEEE 802.1Qbb PFC PAUSE frames causes congestion spreading, victim flows, and cyclic PFC deadlocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PfcPauseAndDeadlockSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">InfiniBand (Credits + Subnet Manager)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Native hop-by-hop <strong>buffer credits</strong> + centralized{' '}
                      <strong>Subnet Manager</strong> (routing/credit controller). Senders
                      never transmit without credits — ultra-fast, but single-vendor lock-in.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">DCQCN (ECN + CNP) Before XOFF</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      RoCEv2 pairs PFC (pausing 1 of 8 <strong>IEEE 802.1Q</strong> L2
                      priority classes) with <strong>DCQCN</strong>: switches mark ECN early
                      so receivers send <strong>CNP</strong> throttles before buffers hit{' '}
                      <strong>XOFF</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">PFC Watchdog &amp; Pause Storms</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      One faulty NIC spamming <code>PFC PAUSE</code> freezes 10,000 GPUs.
                      Production switches run a <strong>PFC Watchdog</strong> that drops
                      stuck queues after ~200 ms to break deadlocks!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike legacy IEEE 802.3x PAUSE (which halted an entire Ethernet cable),{' '}
                <strong>IEEE 802.1Qbb PFC (Priority Flow Control)</strong> pauses only one
                of the <strong>8 Layer-2 priority classes</strong> (typically Priority 3 for
                RoCEv2) when a switch ingress buffer crosses its{' '}
                <strong>XOFF (Transmit-Off)</strong> high-water mark. Yet because PFC
                operates per-link rather than per-flow, it triggers three notorious
                pathologies documented in{' '}
                <strong>Microsoft&apos;s SIGCOMM 2016 paper (Guo et al.)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Head-of-Line (HoL) Victim Flows:</strong> Pausing Priority 3 on a
                  shared Spine port freezes innocent flows headed to completely empty racks.
                </li>
                <li>
                  <strong>Congestion Spreading (Pause Tree):</strong> Paused buffers back up
                  hop-by-hop toward the spines and fan out across the fabric.
                </li>
                <li>
                  <strong>Cyclic PFC Deadlocks:</strong> Under transient BGP routing loops,
                  paused ports form a Coffman circular wait (<code>A → B → C → A</code>)
                  where no switch can drain until the hardware <em>PFC Watchdog</em> timer
                  forces packet drops!
                </li>
              </ol>
              <Callout kind="pitfall" title="Production Outage Postmortems: Congestion Cascades at Hyperscale">
                <ul>
                  <li>
                    <strong>Microsoft Azure RoCEv2 PFC Pause Storms (Guo et al., SIGCOMM 2016):</strong>{' '}
                    Real production deployments discovered faulty NIC firmware emitting
                    endless PFC PAUSE frames (even while idle!) that propagated upstream and
                    blackholed entire datacenter clusters — directly motivating hardware PFC
                    Watchdog timers and strict NIC pause-rate limiters.
                  </li>
                  <li>
                    <strong>AWS us-east-1 Internal Network Congestion Incident (Dec 2021):</strong>{' '}
                    An automated capacity-scaling action triggered massive internal network
                    control-plane traffic that congested internal backbone links between
                    control-plane hosts and networking devices — illustrating how internal
                    congestion + retry amplification can cascade into a multi-hour regional
                    outage when control-plane traffic shares congested paths!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RDMA over Commodity Ethernet at Scale',
              authors: 'C. Guo, H. Wu, Z. Deng, G. Soni, et al.',
              venue: 'ACM SIGCOMM',
              year: 2016,
              note: 'Microsoft’s seminal production analysis of PFC pause storms, victim flows, PFC deadlocks, and PFC Watchdog.',
            },
            {
              label: 'Congestion Control for Large-Scale RDMA Deployments (DCQCN)',
              authors: 'Y. Zhu, H. Eran, D. Firestone, C. Guo, et al.',
              venue: 'ACM SIGCOMM',
              year: 2015,
            },
          ],
        },
        {
          id: 'rail-clos-spectrumx-uec',
          title: '2024–2026 Frontier: Rail-Clos, Packet Trimming, Spectrum-X & UEC',
          subtitle:
            'Achieving InfiniBand-class AI collective speed on open, loss-tolerant Ethernet without PFC deadlocks',
          tag: 'State of the Art',
          fragments: 3,
          takeaway:
            'Rail-Optimized Clos keeps AllReduce 1-hop local, while Spectrum-X and Ultra Ethernet (UEC 1.0) replace ECMP + PFC with per-packet spraying, NIC direct placement, and packet trimming.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RailAndPacketTrimmingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">Rail-Optimized Clos (HGX Servers)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In 8-GPU <strong>HGX</strong> baseboards, all{' '}
                      <strong>same-rank GPUs</strong> (same index <MathFormula tex="i" />{' '}
                      across servers) plug into <strong>Rail Switch <MathFormula tex="i" /></strong>{' '}
                      — keeping <code>AllReduce</code> 1-hop local!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">Packet Spraying + Direct Placement</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Spectrum-X</strong> &amp; <strong>UEC 1.0</strong> (Ultra
                      Ethernet Transport, <strong>UET</strong>) spray packets across every
                      Spine. Each packet carries its GPU HBM offset so NICs DMA out-of-order
                      arrivals directly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">Packet Trimming, EQDS &amp; NSCC</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Instead of PFC, switches trim congested packets to 64 B NACK headers.
                      <strong>EQDS</strong> (Edge-Queued Datagram Service) &amp;{' '}
                      <strong>NSCC</strong> (Network-Signaled CC) pace credits + selective
                      retransmit!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Between 2024 and 2026, AI cluster networking united the open multi-vendor
                economics of Ethernet with InfiniBand-class collective throughput via three
                breakthroughs:
              </p>
              <ol>
                <li>
                  <strong>Rail-Optimized Clos:</strong> Wiring all same-rank GPUs (GPU 0 of
                  every 8-GPU HGX server → Rail Switch 0) keeps massive Data-Parallel{' '}
                  <code>AllReduce</code> rings inside a single Leaf switch hop while
                  reserving Spines for cross-rail MoE <code>All-to-All</code>.
                </li>
                <li>
                  <strong>Per-Packet Spraying + Out-of-Order Direct Placement:</strong>{' '}
                  Because every RDMA and <strong>UET (Ultra Ethernet Transport)</strong>{' '}
                  packet carries its explicit destination HBM offset, the receiving NIC
                  DMAs out-of-order packets #4, #2, #1, #3 straight into GPU HBM and tracks
                  completion in a hardware bitmap — freeing switches to spray across all
                  Spines (~95%+ utilization vs. ECMP&apos;s ~55–65%)!
                </li>
                <li>
                  <strong>Packet Trimming &amp; Receiver-Driven Credit Pacing:</strong>{' '}
                  Pioneered by <strong>NDP (Null Data Packet</strong> — Handley et al.,
                  SIGCOMM 2017; <em>unrelated to Chapter 2&apos;s IPv6 Neighbor Discovery
                  Protocol!</em>) and <strong>EQDS (Edge-Queued Datagram Service</strong> —
                  Olteanu et al., NSDI 2022), and standardized in{' '}
                  <strong>UEC 1.0 (2025)</strong> alongside{' '}
                  <strong>NSCC (Network-Signaled Congestion Control)</strong>: when a switch
                  queue overflows, it strips the 4 KB payload and forwards the 64-byte header
                  at high priority as an instant NACK, letting the receiver schedule an
                  exact 1-RTT selective retransmit while pacing senders with pull credits —
                  completely eliminating deadlock-prone PFC!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'RDMA over Ethernet for Distributed Training at Meta Scale',
              authors: 'A. Gangidi, R. Miao, S. Zheng, et al.',
              venue: 'ACM SIGCOMM',
              year: 2024,
            },
            {
              label: 'An Edge-Queued Datagram Service for All Datacenter Traffic (EQDS)',
              authors:
                'V. Olteanu, H. Eran, D. Dumitrescu, A. Popa, C. Baciu, M. Silberstein, G. Nikolaidis, M. Handley, C. Raiciu',
              venue: 'USENIX NSDI',
              year: 2022,
              note: 'Receiver-driven credit-based transport with packet spraying and trimming — a foundational blueprint for Ultra Ethernet.',
            },
            {
              label: 'Re-architecting Datacenter Networks and Stacks for Low Latency and High Performance (NDP)',
              authors: 'M. Handley, C. Raiciu, A. Agache, A. Voinescu, et al.',
              venue: 'ACM SIGCOMM',
              year: 2017,
              note: 'Introduced Null Data Packet (NDP) packet trimming and receiver-driven pull-queue pacing.',
            },
          ],
        },
        {
          id: 'ai-scale-up-vs-scale-out-fabrics',
          title: 'Scale-Up Coherent Domains vs. Scale-Out Fabrics (NVLink, UALink, EFA/SRD & Falcon)',
          subtitle:
            'Mapping the complete 2025–2026 hyperscaler AI interconnect landscape across rack-scale memory domains and cluster fabrics',
          tag: 'Architecture Map',
          fragments: 3,
          takeaway:
            'Modern AI clusters pair coherent Scale-Up domains (NVLink 5 / UALink) inside a rack with multipath Scale-Out transports (InfiniBand, Spectrum-X, UEC, AWS EFA/SRD, Google Falcon) across thousands of racks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ScaleUpVsScaleOutSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">Scale-Up: NVLink 5 vs. Open UALink</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>NVLink 5 / NVSwitch</strong> unites 72 Blackwell GPUs into one
                      coherent memory domain (1.8 TB/s/GPU). <strong>UALink</strong> brings
                      an open multi-vendor equivalent for non-NVIDIA accelerators.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">AWS EFA / SRD (Nitro Multipath)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>AWS EFA</strong> runs <strong>SRD</strong> (Scalable
                      Reliable Datagram) in Nitro hardware — spraying packets across Clos
                      paths with reliable out-of-order delivery and 0 PFC!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">Google Falcon (Hardware Transport)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Google&apos;s hardware-accelerated reliable transport inside custom
                      IPUs/NICs — unifying RDMA &amp; NVMe-oF with multipath spraying and{' '}
                      <strong>Swift</strong> delay-based CC (Chapter 5)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A Principal-level AI systems architect thinks in{' '}
                <strong>two distinct interconnect domains</strong> separated by physics
                (copper backplanes vs. optical transceivers) and semantics (load/store
                memory vs. explicit message/RDMA transport):
              </p>
              <ul>
                <li>
                  <strong>Scale-Up Coherent Domains (Intra-Node / Rack):</strong> Directly
                  connect GPUs/TPUs via copper traces so a GPU thread can issue direct
                  load/store memory instructions to a peer GPU&apos;s HBM at ~10–14 Tbps/GPU
                  with sub-microsecond latency. <strong>NVIDIA NVLink 5 / NVSwitch</strong>{' '}
                  (e.g., GB200 NVL72) leads in production; the open{' '}
                  <strong>UALink (Ultra Accelerator Link)</strong> consortium standardizes
                  an open scale-up fabric across AMD, Intel, AWS, Google, Meta, and Microsoft.
                </li>
                <li>
                  <strong>Scale-Out Cluster Fabrics (10,000–100,000+ GPUs):</strong> Once a
                  workload outgrows a single rack, optical Clos fabrics take over. Notice
                  how every hyperscaler converged independently on the exact same principle
                  — <strong>hardware multipath packet spraying + out-of-order reliable
                  delivery without lossless PFC</strong>:
                  <ul>
                    <li>
                      <strong>AWS EFA / SRD (Shalev et al., IEEE Micro 2020):</strong>{' '}
                      Pioneered hardware multipath packet spraying in AWS Nitro years before
                      UEC! SRD intentionally drops strict in-order delivery so Nitro NICs
                      can route around congested or failed Clos paths instantaneously.
                    </li>
                    <li>
                      <strong>Google Falcon:</strong> Hardware-accelerated reliable,
                      low-latency transport inside Google&apos;s Mount Evans / custom NICs
                      supporting both RDMA and NVMe-oF, combining multipath spraying with
                      delay-based <strong>Swift</strong> congestion control (Chapter 5).
                    </li>
                    <li>
                      <strong>NVIDIA Spectrum-X &amp; UEC 1.0:</strong> Bring adaptive
                      spraying, direct placement, and selective retransmit to open Ethernet
                      ecosystems alongside classic credit-based <strong>InfiniBand</strong>.
                    </li>
                  </ul>
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Cloud-Optimized Transport Protocol for Elastic and Scalable HPC (AWS SRD)',
              authors: 'L. Shalev, H. Ayoub, N. Bshara, E. Sabbag',
              venue: 'IEEE Micro, Vol. 40, No. 6',
              year: 2020,
              note: 'Detailed AWS Nitro’s Scalable Reliable Datagram (SRD) multipath packet spraying and out-of-order hardware delivery.',
            },
            {
              label: 'Swift: Delay is Simple and Effective for Congestion Control in the Datacenter',
              authors: 'G. Kumar, N. Dukkipati, K. Jang, H. M. G. Wassel, et al.',
              venue: 'ACM SIGCOMM',
              year: 2020,
              note: 'Delay-based RTT congestion control powering Google’s datacenter RDMA and Falcon hardware transport.',
            },
            {
              label: 'Falcon: A Reliable, Low Latency Hardware Transport',
              authors: 'A. Singhvi, N. Dukkipati, P. Cheng, K. Jang, et al.',
              venue: 'ACM SIGCOMM',
              year: 2025,
              note: 'Google’s hardware-offloaded multipath RDMA/NVMe-oF transport combining Swift delay-based CC with ULP packet pacing.',
            },
          ],
        },
        {
          id: 'ai-sizing-and-decision-matrix',
          title: 'Apply Tomorrow: AI Fabric Sizing Math & Architecture Matrix',
          subtitle:
            'Back-of-the-envelope formulas for Training AllReduce, Disaggregated Inference KV-Cache, and Scale-Out selection',
          tag: 'Production Playbook',
          fragments: 2,
          takeaway:
            'Size training collectives via 2((P−1)/P)M/BW and disaggregated prefill-to-decode KV streaming via 2·L·n_kv·d_head·bytes·seq/TTFT, then match the fabric to your operational envelope.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Training AllReduce &amp; Disaggregated Inference Sizing
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div>
                      <strong>Training AllReduce:</strong>{' '}
                      <MathFormula tex="T_{\text{comm}} = 2\frac{P-1}{P}\cdot\frac{M_{\text{bytes}}}{BW_{\text{eff}}}" />{' '}
                      (e.g., 16 GB FP16 gradients at 400 Gbps <MathFormula tex="\approx 0.64\text{ s}" />).
                    </div>
                    <div style={{ marginTop: '0.32rem' }}>
                      <strong>LLM Prefill→Decode KV-Cache (vLLM/SGLang):</strong>{' '}
                      <MathFormula tex="\text{KV} = 2 \cdot L \cdot n_{\text{kv}} \cdot d_{\text{head}} \cdot \text{bytes} \cdot \text{seq}" />
                      , needing <MathFormula tex="BW \ge \text{KV}/\text{TTFT}_{\text{budget}}" />{' '}
                      (e.g., 32K ctx Llama-3 70B ≈ 10 GB → needs 800G RDMA for 100 ms TTFT!).
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Live AI Cluster CLI Verification Strip
                  </div>
                  <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • <code>nvidia-smi topo -m</code> (confirm GPU↔NIC <code>PIX</code>, not <code>SYS</code>)<br />
                    • <code>rdma link show</code> &amp; <code>rdma statistic show</code> (CNP/ECN/drops)<br />
                    • <code>ib_write_bw -d mlx5_0 --report_gbits</code> (line-rate 400G test)<br />
                    • <code>mlnx_qos -i eth0</code> &amp; <code>NCCL_DEBUG=INFO</code> (PFC + ring/tree)
                  </div>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                    Scale-Out AI Fabric Decision Matrix
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '0.25rem 0.4rem' }}>Fabric Stack</th>
                        <th style={{ padding: '0.25rem 0.4rem' }}>Congestion / Loss Control</th>
                        <th style={{ padding: '0.25rem 0.4rem' }}>Multipath</th>
                        <th style={{ padding: '0.25rem 0.4rem' }}>Best Production Fit</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.26rem 0.4rem' }}><strong>InfiniBand NDR/XDR</strong></td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>L2 hop-by-hop credits</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Adaptive routing</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Turnkey NVIDIA superclusters</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.26rem 0.4rem' }}><strong>RoCEv2 + DCQCN + PFC</strong></td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>ECN/CNP + 802.1Qbb XOFF</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>ECMP / flowlets</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Commodity Ethernet (needs tight tuning)</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.26rem 0.4rem' }}><strong>Spectrum-X / UEC 1.0</strong></td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Trimming + NSCC / EQDS</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Packet spraying + OOO DMA</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Open Ethernet at 32K–100K+ GPUs</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.26rem 0.4rem' }}><strong>AWS EFA / SRD</strong></td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Nitro RTT + selective retx</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Nitro packet spraying</td>
                        <td style={{ padding: '0.26rem 0.4rem' }}>Elastic cloud HPC &amp; multi-tenant AI</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern LLM serving splits compute into <strong>Prefill</strong> (compute-bound
                prompt ingestion) and <strong>Decode</strong> (memory-bandwidth-bound token
                generation). Streaming the KV-cache from Prefill nodes to Decode nodes over
                RDMA/NIXL turns network bandwidth directly into Time-To-First-Token (TTFT)
                SLAs!
              </p>
            </>
          ),
        },
        {
          id: 'ai-gpu-fabric-check',
          title: 'Retrieval Check: Frontier AI GPU Fabric Engineering',
          subtitle: 'Predict → Observe → Explain on RoCEv2 PFC deadlocks & Ultra Ethernet',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 16,384-GPU RoCEv2 training cluster running 5-tuple ECMP and lossless IEEE 802.1Qbb PFC suffers two chronic issues: (1) AllReduce stalls at ~58% of theoretical fabric bandwidth, and (2) whenever a single GPU NIC experiences a PCIe hang, unrelated training jobs across other racks suddenly freeze."
              prompt="Which pair of root causes explains both symptoms, and why does Ultra Ethernet (UEC) / Spectrum-X / AWS SRD eliminate them?"
              options={[
                {
                  id: 'a',
                  label: 'NVLink oversubscription plus VXLAN MTU mismatch; fix by enabling 9000 B jumbo frames and BGP',
                  detail: 'Only affects intra-node PCIe bandwidth',
                },
                {
                  id: 'b',
                  label: 'Linux iptables O(N) scans plus TLS 1.3 latency; fix by placing Envoy L7 proxies per GPU',
                  detail: 'L7 proxies accelerate 400 Gbps GPU gradient syncs',
                },
                {
                  id: 'c',
                  label: '5-Tuple ECMP collisions plus PFC PAUSE deadlocks; fix via spraying, direct DMA, and UEC CC',
                  detail:
                    'Spraying removes ECMP collisions while direct placement + selective retransmit eliminate the lossless PFC requirement',
                },
                {
                  id: 'd',
                  label: 'TCP Nagle + 40 ms Delayed ACK stalls; fix by setting TCP_NODELAY on every GPU RDMA socket',
                  detail: 'RoCEv2 runs over TCP sockets',
                },
              ]}
              correctId="c"
              explanation="RoCEv2 runs over UDP (not TCP) with GPUDirect RDMA bypassing the host kernel. Issue (1) is classic 5-tuple ECMP elephant-flow collision across low-entropy GPU streams. Issue (2) is PFC congestion spreading: a single wedged NIC triggers L2 PFC PAUSE frames that back up through spine switches and freeze unrelated victim flows (and can trigger cyclic PFC deadlocks). UEC, Spectrum-X, and AWS SRD eliminate both by spraying packets across all spines, letting NICs DMA out-of-order RDMA writes straight into GPU HBM (direct placement), and using selective retransmit + modern congestion control so Ethernet no longer relies on fragile lossless PFC."
            />
          ),
          notes: (
            <p>
              Notice how Chapter 7 brings the entire Computer Networks curriculum full
              circle: from Chapter 2&apos;s L2 Ethernet and STP, to Chapter 3&apos;s L3
              Clos eBGP/ECMP, to Chapter 4–5&apos;s transport reordering and congestion
              control physics, all the way to 2026&apos;s 800 Gbps packet-sprayed AI GPU
              fabrics.
            </p>
          ),
        },
      ],
    },
  ],
};
