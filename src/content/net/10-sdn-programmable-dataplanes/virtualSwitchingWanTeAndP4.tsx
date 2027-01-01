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
import { SdnPipelineAndTeLab } from './labs/SdnPipelineAndTeLab';

function OvsDatapathEvolutionSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Open vSwitch packet flow through Linux kernel Megaflow wildcard cache, Netlink upcall to userspace ovs-vswitchd Tuple Space Search classifier, and SmartNIC TC flower offload"
    >
      <defs>
        <marker id="ovs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ovs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ovs-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Userspace Zone */}
      <rect x="14" y="10" width="812" height="78" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Userspace Slow Path: ovs-vswitchd (OpenFlow Tuple Space Search [TSS] Classifier)
      </text>
      <text x="30" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Evaluates multi-table OpenFlow rules (ACL + VXLAN + L3) and computes minimal wildcard bitmask
      </text>
      <text x="30" y="66" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        First packet misses kernel cache -&gt; Netlink upcall -&gt; installs Megaflow mask so next 99.99% packets stay in kernel
      </text>

      {/* Upcall / Install Arrows */}
      <line x1="330" y1="126" x2="330" y2="92" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="4 2" markerEnd="url(#ovs-arr-warn)" />
      <rect x="172" y="96" width="148" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="246" y="111" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Miss: Netlink Upcall
      </text>

      <line x1="510" y1="88" x2="510" y2="122" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#ovs-arr-ok)" />
      <rect x="522" y="96" width="196" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="620" y="111" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Install Wildcard Megaflow Mask
      </text>

      {/* Kernel / Hardware Zone */}
      <rect x="14" y="126" width="812" height="86" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      <rect x="28" y="140" width="180" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="118" y="162" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        RX NIC / veth Port
      </text>
      <text x="118" y="180" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        40–100 Gbps Ingress
      </text>

      <line x1="208" y1="169" x2="254" y2="169" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ovs-arr)" />

      <rect x="260" y="138" width="320" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="158" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Kernel Datapath: openvswitch.ko Megaflows
      </text>
      <text x="420" y="175" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Masked hash lookup (e.g. dst=10.2.0.0/16, tp_src=*)
      </text>
      <text x="420" y="191" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        1 entry caches millions of microflows (~1–2 Mpps/core)
      </text>

      <line x1="580" y1="169" x2="626" y2="169" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ovs-arr-ok)" />

      <rect x="632" y="140" width="178" height="58" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="721" y="161" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        TX Pod / VM / VXLAN
      </text>
      <text x="721" y="179" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fast-path (0 userspace hops)
      </text>
    </svg>
  );
}

function B4UtilizationSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 35% WAN utilization under legacy shortest-path ECMP versus over 95% utilization in Google B4 and Microsoft SWAN via centralized Multi-Commodity Flow traffic engineering"
    >
      {/* Left: Legacy ECMP */}
      <rect x="14" y="10" width="400" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="214" y="32" textAnchor="middle" fontSize="11.0" fontWeight="700" fill="var(--danger)">
        Legacy IGP / ECMP WAN: ~35–40% Average Utilization
      </text>
      <text x="214" y="49" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Shortest path saturates while non-shortest fibers sit nearly empty
      </text>

      <rect x="30" y="68" width="368" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <rect x="30" y="68" width="352" height="32" rx="6" fill="var(--danger)" opacity="0.22" />
      <text x="214" y="88" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Direct A-&gt;B: 100% SATURATED (Drops Backup Traffic)
      </text>

      <rect x="30" y="114" width="368" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="30" y="114" width="42" height="32" rx="6" fill="var(--text-muted)" opacity="0.25" />
      <text x="214" y="134" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2-Hop A-&gt;C-&gt;B: ~10% Utilized (Wasted $$$ Fiber)
      </text>

      <text x="214" y="172" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--danger)">
        Requires 2.5x–3x fiber overprovisioning to absorb burst peaks
      </text>

      {/* Right: B4 / SWAN */}
      <rect x="426" y="10" width="400" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="626" y="32" textAnchor="middle" fontSize="11.0" fontWeight="700" fill="var(--ok)">
        Google B4 &amp; Microsoft SWAN: &gt;95% Link Utilization
      </text>
      <text x="626" y="49" textAnchor="middle" fontSize="9.0" fill="var(--text-muted)">
        Multi-Commodity Flow LP + Weighted-ECMP (WCMP) + Bandwidth Calendaring
      </text>

      <rect x="442" y="68" width="368" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <rect x="442" y="68" width="350" height="32" rx="6" fill="var(--ok)" opacity="0.22" />
      <text x="626" y="88" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct A-&gt;B: 95% (P1 Interactive + Slice of P2)
      </text>

      <rect x="442" y="114" width="368" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <rect x="442" y="114" width="342" height="32" rx="6" fill="var(--accent)" opacity="0.2" />
      <text x="626" y="134" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2-Hop A-&gt;C-&gt;B: 93% (Replication + Bulk Backup)
      </text>

      <text x="626" y="172" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero-transient two-phase updates prevent micro-burst drops
      </text>
    </svg>
  );
}

function AndromedaNitroVpcSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Google Andromeda hierarchical fast-path and Hoverboard gateways versus AWS Nitro dedicated PCIe hardware VPC offload"
    >
      <defs>
        <marker id="vpc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="vpc-arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Google Andromeda */}
      <rect x="12" y="10" width="402" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="213" y="32" textAnchor="middle" fontSize="11.0" fontWeight="700" fill="var(--accent)">
        A. Google Andromeda: Hierarchical Fast-Path + Hoverboards
      </text>

      <rect x="30" y="50" width="134" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="97" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Host A Fast-Path
      </text>
      <text x="97" y="84" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Coprocessor Thread
      </text>

      <rect x="260" y="50" width="134" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="327" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Host B VM
      </text>
      <text x="327" y="84" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct (&lt;10 us!)
      </text>

      <line x1="164" y1="68" x2="254" y2="68" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#vpc-arr)" />
      <text x="209" y="59" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Hot VM Pair
      </text>

      <rect x="108" y="122" width="208" height="46" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="212" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Hoverboard Gateway Pool
      </text>
      <text x="212" y="157" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cold / long-tail / multicast flows
      </text>

      <line x1="97" y1="94" x2="138" y2="120" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#vpc-arr-w)" />
      <line x1="286" y1="120" x2="327" y2="94" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#vpc-arr-w)" />

      <text x="213" y="192" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Avoids O(N^2) host flow explosion while keeping hot paths direct
      </text>

      {/* Right: AWS Nitro */}
      <rect x="426" y="10" width="402" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="627" y="32" textAnchor="middle" fontSize="11.0" fontWeight="700" fill="var(--purple)">
        B. AWS Nitro VPC: Dedicated Hardware PCIe Offload
      </text>

      <rect x="442" y="50" width="370" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="627" y="70" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Guest EC2 Instance (100% Host CPU &amp; RAM!)
      </text>
      <text x="627" y="88" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct SR-IOV Virtual Function (ENA) — 0 hypervisor tax
      </text>

      <line x1="627" y1="102" x2="627" y2="122" stroke="var(--purple)" strokeWidth="2.2" />

      <rect x="442" y="124" width="370" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="627" y="144" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Nitro VPC Card (Custom Hardware ASIC)
      </text>
      <text x="627" y="162" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Geneve Encap + Security Group Conntrack + NAT + Rate Limit
      </text>

      <text x="627" y="195" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HW crypto isolation + deterministic multi-100G line rate
      </text>
    </svg>
  );
}

function PisaPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="RMT and PISA programmable switch pipeline consisting of Programmable Parser, Ingress Match-Action Units, Traffic Manager buffer, Egress Match-Action Units, and Deparser"
    >
      <defs>
        <marker id="pisa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="31" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Reconfigurable Match Tables (RMT) / Protocol-Independent Switch Architecture (PISA)
      </text>

      {[
        {
          x: 24,
          w: 140,
          title: '1. Parser',
          l1: 'P4 State Machine',
          l2: 'Extracts Packet',
          l3: 'Header Vector (PHV)',
          tone: 'accent' as const,
        },
        {
          x: 184,
          w: 162,
          title: '2. Ingress MAU',
          l1: 'SRAM + TCAM Stages',
          l2: 'LPM / ACL / ECMP',
          l3: 'Stateful ALUs',
          tone: 'purple' as const,
        },
        {
          x: 366,
          w: 110,
          title: '3. Traffic Mgr',
          l1: 'Packet Buffer',
          l2: 'VOQ Scheduling',
          l3: 'Exposes qdepth',
          tone: 'warn' as const,
        },
        {
          x: 496,
          w: 162,
          title: '4. Egress MAU',
          l1: 'INT Hop Stamp',
          l2: 'Push sw_id, port,',
          l3: 'qdepth & latency',
          tone: 'ok' as const,
        },
        {
          x: 678,
          w: 136,
          title: '5. Deparser',
          l1: 'Re-emits valid',
          l2: 'PHV headers onto',
          l3: 'wire at Tbps rate',
          tone: 'teal' as const,
        },
      ].map((b, i) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y={48}
            width={b.w}
            height="108"
            rx="8"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.6"
          />
          <text x={b.x + b.w / 2} y={70} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y={94} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.l1}
          </text>
          <text x={b.x + b.w / 2} y={112} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {b.l2}
          </text>
          <text x={b.x + b.w / 2} y={130} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {b.l3}
          </text>
          {i < 4 && (
            <line x1={b.x + b.w} y1={102} x2={b.x + b.w + 16} y2={102} stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pisa-arr)" />
          )}
        </g>
      ))}

      <text x="420" y="178" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        12–20 Match–Action Unit (MAU) stages run in strict pipeline lockstep (~1 GHz+) for deterministic Tbps forwarding &amp; INT
      </text>
    </svg>
  );
}

function FormalVerificationSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three complementary formal network verification layers: Batfish pre-deploy config simulation, Header Space Analysis geometric header algebra, and VeriFlow sub-millisecond incremental runtime equivalence-class checking"
    >
      <defs>
        <marker id="fv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Defense-in-Depth Formal Verification: Pre-Deploy CI (Batfish) + Algebraic (HSA) + Live Guard (VeriFlow)
      </text>

      {[
        {
          x: 28,
          title: '1. Batfish (Pre-Deploy CI)',
          sub: 'Control-Plane -> FIB Simulator',
          b1: 'Parses BGP/OSPF/ACL configs',
          b2: 'Computes exact FIBs before push',
          b3: 'Catches blackholes on PR merge',
          tone: 'accent' as const,
        },
        {
          x: 294,
          title: '2. Header Space Analysis (HSA)',
          sub: 'Geometric {0, 1}^L Wildcard Algebra',
          b1: 'Switch = transfer func T(h, port)',
          b2: 'Proves loop-freedom & reachability',
          b3: 'Verifies slice isolation across hops',
          tone: 'purple' as const,
        },
        {
          x: 560,
          title: '3. VeriFlow (Live <1 ms)',
          sub: 'Controller <-> Switch Proxy',
          b1: 'Slices header space into ECs',
          b2: 'Incremental graph check per rule',
          b3: 'Blocks bad FlowMod in <1 ms!',
          tone: 'ok' as const,
        },
      ].map((c, idx) => (
        <g key={c.title}>
          <rect x={c.x} y={48} width="248" height="128" rx="8" fill={`var(--${c.tone}-soft)`} stroke={`var(--${c.tone})`} strokeWidth="1.6" />
          <text x={c.x + 124} y={70} textAnchor="middle" fontSize="10.4" fontWeight="700" fill={`var(--${c.tone})`}>
            {c.title}
          </text>
          <text x={c.x + 124} y={88} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.sub}
          </text>
          <text x={c.x + 124} y={114} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            • {c.b1}
          </text>
          <text x={c.x + 124} y={132} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            • {c.b2}
          </text>
          <text x={c.x + 124} y={150} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${c.tone})`}>
            • {c.b3}
          </text>
          {idx < 2 && (
            <line x1={c.x + 248} y1={112} x2={c.x + 262} y2={112} stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fv-arr)" />
          )}
        </g>
      ))}
    </svg>
  );
}

export const virtualSwitchingWanTeAndP4Topic: Topic = {
  id: 'virtual-switching-wan-te-and-p4',
  number: '8.2',
  title: 'Virtual Switching, WAN Traffic Engineering, Cloud SDN, P4 & Verification',
  summary:
    'Master Open vSwitch (OVS) Megaflow caches, OVS-DPDK Poll Mode Drivers, and SmartNIC TC flower offload; derive Google B4 & Microsoft SWAN WAN Traffic Engineering; dissect Andromeda/Nitro Cloud VPCs, RMT/PISA/P4_16 programmable pipelines + INT, and formal verification.',
  status: 'ready',
  sections: [
    {
      id: 'ovs-datapaths-and-smartnic-offload',
      number: '8.2.1',
      title: 'Host Virtual Switching: OVS Megaflows, DPDK PMDs & SmartNIC Offload',
      depth: 'internals',
      summary:
        'Trace packets through Open vSwitch (OVS): userspace ovs-vswitchd Tuple Space Search (TSS), kernel Megaflow wildcard caches, OVS-DPDK Poll Mode Drivers (PMDs), and SmartNIC/DPU TC flower hardware offload.',
      prerequisites: ['Section 8.1.2 (OpenFlow Multi-Table Match–Action)'],
      terms: [
        'Open vSwitch (OVS) Megaflow Cache',
        'Tuple Space Search (TSS)',
        'OVS-DPDK Poll Mode Driver (PMD)',
        'TC flower SmartNIC Offload',
      ],
      slides: [
        {
          id: 'ovs-architecture-slow-vs-fast',
          title: 'Open vSwitch (OVS) Internals: Slow-Path ovs-vswitchd vs. Kernel Megaflows',
          subtitle:
            'How Tuple Space Search (TSS) wildcard masking collapses millions of microflows into one kernel openvswitch.ko cache entry',
          tag: 'Internals · Virtual Switching',
          fragments: 2,
          takeaway:
            'OVS avoids per-packet userspace hops by caching minimal wildcard bitmasks (Megaflows) in the Linux kernel after packet #1 triggers a Netlink upcall to ovs-vswitchd.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <OvsDatapathEvolutionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. Exact Microflows vs. Megaflow Wildcard Masks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Early OVS (v1.x) cached exact 5-tuple <strong>microflows</strong> in the kernel: every
                      new ephemeral source port missed and stalled on a <strong>Netlink upcall</strong> (a
                      kernel-to-userspace socket message asking <code>ovs-vswitchd</code> how to handle the new
                      flow)! Modern OVS tracks which header bits <code>ovs-vswitchd</code> actually inspected during
                      OpenFlow <strong>Tuple Space Search (TSS</strong> — grouping wildcard rules by bitmask into
                      separate hash tables)—emitting a <strong>Megaflow mask</strong> (e.g.,{' '}
                      <code>tp_src=0x0000</code> wildcarded) so 1 entry serves millions of connections.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Failure Mode: TSS Tuple Explosion &amp; Upcall Storms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If an OpenFlow security group matches exact source ports or arbitrary masks,{' '}
                      <code>ovs-vswitchd</code> must probe dozens of TSS hash tables per miss AND install
                      narrow Megaflows. Under a SYN/port-scan flood, Netlink upcalls saturate userspace CPU
                      and drop legitimate flows (diagnose via <code>ovs-appctl upcall/show</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Tuple Space Search (TSS)</strong> works for software wildcard classification:
                rules sharing the exact same bitmask (e.g., all <code>/24</code> destination routes) are grouped into
                one hash table. To classify an arriving packet, <code>ovs-vswitchd</code> hashes the masked packet
                against each active mask tuple—paying O(T) hash lookups where T is the number of distinct masks,
                independently of the number of rules N!
              </p>
              <Callout kind="pitfall" title="Megaflow Cache Invalidation on Port/ACL Edits">
                Every time Kubernetes/OpenStack mutates a security group or OVS bridge, <code>ovs-vswitchd</code>{' '}
                revalidator threads scan and evict affected kernel Megaflows. Keep security groups aggregated via
                IP sets / prefix CIDR ranges rather than per-IP rules to prevent revalidator CPU spikes!
              </Callout>
            </>
          ),
          terms: ['Open vSwitch (OVS) Megaflow Cache', 'Tuple Space Search (TSS)'],
          references: [
            {
              label: 'The Design and Implementation of Open vSwitch',
              authors: 'Pfaff, B., Pettit, J., Koponen, T., Jackson, E., Zhou, A., Rajahalme, J., Gross, J., Wang, A., Stringer, J., Shelar, P., Amidon, K., & Casado, M.',
              venue: 'USENIX NSDI',
              year: 2015,
            },
          ],
        },
        {
          id: 'ovs-dpdk-and-tc-flower-offload',
          title: 'Breaking the Kernel Ceiling: OVS-DPDK & SmartNIC TC flower Offload',
          subtitle:
            'Comparing Kernel OVS, Data Plane Development Kit (DPDK) Poll Mode Drivers (PMDs), and Data Processing Unit (DPU) Traffic Control (TC) flower hardware offload',
          tag: 'Internals · Acceleration',
          fragments: 2,
          takeaway:
            'OVS-DPDK hits ~15+ Mpps/core by polling NIC rings in userspace (burning CPU cores), while SmartNIC TC flower offloads Megaflows into NIC hardware eSwitches for 40–400 Gbps at ~0% host CPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Host Virtual Switch Datapath Throughput per Core (64–256 B Packets)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Userspace Upcall (ovs-vswitchd)',
                    sublabel: 'Netlink copy + full TSS per packet',
                    value: 0.35,
                    displayValue: '~0.35 Mpps/core',
                    tone: 'danger',
                  },
                  {
                    label: 'Kernel OVS (openvswitch.ko)',
                    sublabel: 'Interrupts + sk_buff + Megaflow hit',
                    value: 2.0,
                    displayValue: '~2.0 Mpps/core',
                    tone: 'warn',
                  },
                  {
                    label: 'OVS-DPDK (PMD Polling)',
                    sublabel: 'Kernel bypass + hugepages (100% core burn)',
                    value: 16.0,
                    displayValue: '~16 Mpps/core',
                    tone: 'accent',
                  },
                  {
                    label: 'SmartNIC / DPU TC flower Offload',
                    sublabel: 'HW eSwitch -> SR-IOV Virtual Function (~0% CPU)',
                    value: 60.0,
                    displayValue: '60+ Mpps (Line Rate)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: 40 Gbps at 64-byte Ethernet frames = 59.5 Mpps; 100 Gbps = 148.8 Mpps."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. OVS-DPDK Poll Mode Drivers (PMDs): Speed vs. Core Burn
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Data Plane Development Kit (DPDK)</strong> replaces Linux kernel interrupts and{' '}
                      <code>sk_buff</code> (the Linux kernel per-packet socket buffer struct) allocations with
                      userspace <strong>Poll Mode Drivers (PMDs)</strong> spinning in a tight loop over{' '}
                      <strong>hugepage rings</strong> (large 2 MiB / 1 GiB pinned memory pages avoiding
                      virtual-memory TLB translation misses). Throughput jumps ~8x over kernel OVS, but pinned PMD
                      cores sit at <strong>100% CPU utilization</strong> even at 0% traffic!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. SmartNIC / Data Processing Unit (DPU) TC flower Offload
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Modern SmartNICs/DPUs (NVIDIA BlueField, Intel Infrastructure Processing Unit [IPU]) embed a
                      hardware <strong>eSwitch</strong> (an embedded switch inside the NIC silicon). When{' '}
                      <code>hw-offload=true</code>, <code>ovs-vswitchd</code> translates Megaflows into Linux{' '}
                      <strong>Traffic Control (TC)</strong> <code>flower</code> rules pushed straight into NIC
                      silicon—delivering packets via{' '}
                      <strong>Single-Root I/O Virtualization (SR-IOV) Virtual Functions (VFs)</strong> with zero
                      host CPU overhead.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to verify hardware offload live on Linux:</strong>
              </p>
              <ul>
                <li>
                  Enable NIC offload: <code>ethtool -K ens1f0np0 hw-tc-offload on</code> and set{' '}
                  <code>ovs-vsctl set Open_vSwitch . other_config:hw-offload=true</code>.
                </li>
                <li>
                  Inspect active hardware rules: <code>tc -s filter show dev ens1f0np0 ingress</code>. Look for
                  the <code>in_hw</code> flag (vs. <code>not_in_hw</code> if an unsupported action like complex
                  fragmented conntrack forces fallback to kernel software!).
                </li>
              </ul>
              <Callout kind="production" title="Watch the Stateful Conntrack + Live Migration Trap">
                Simple stateless 5-tuple + VXLAN encap rules offload effortlessly into SmartNIC <code>TC flower</code>.
                However, stateful security groups (<code>ct_state=+trk+est</code>) require hardware connection-tracking
                tables on the DPU—and if a VM live-migrates, the offloaded conntrack state must be drained or synced
                back to software to avoid dropping established TCP flows!
              </Callout>
            </>
          ),
          terms: ['OVS-DPDK Poll Mode Driver (PMD)', 'TC flower SmartNIC Offload'],
        },
      ],
    },
    {
      id: 'wan-te-and-cloud-vpc-sdn',
      number: '8.2.2',
      title: 'Hyperscale SDN: WAN Traffic Engineering (B4/SWAN) & Cloud VPCs',
      depth: 'sota',
      summary:
        'Derive Multi-Commodity Flow (MCF) Linear Programming (LP) in Google B4 and Microsoft SWAN (>95% WAN utilization) and dissect hierarchical Google Andromeda Hoverboards vs. AWS Nitro VPC hardware offload.',
      prerequisites: ['Section 8.1.3 (Distributed Controllers)', 'Chapter 7 (Clos & VXLAN)'],
      terms: [
        'Multi-Commodity Flow (MCF) Linear Program',
        'Weighted Equal-Cost Multi-Path (WCMP)',
        'Google B4 & Microsoft SWAN',
        'Google Andromeda & AWS Nitro',
      ],
      slides: [
        {
          id: 'wan-te-b4-and-swan',
          title: 'SDN WAN Traffic Engineering: Google B4 & Microsoft SWAN',
          subtitle:
            'Using Multi-Commodity Flow (MCF) Linear Programming (LP) and Weighted Equal-Cost Multi-Path (WCMP) to jump from 35% to >95% Wide Area Network (WAN) utilization',
          tag: 'SOTA · WAN TE',
          fragments: 0,
          takeaway:
            'Google B4 and Microsoft SWAN replace myopic shortest-path ECMP with centralized Multi-Commodity Flow optimization and capacity-preserving two-phase updates, driving WAN utilization past 95%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.6rem 0.85rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                <strong>Context — Google B4 &amp; Microsoft SWAN:</strong> <strong>Google B4</strong> (Google&apos;s
                global inter-datacenter WAN SDN) and <strong>Microsoft SWAN</strong> (Microsoft&apos;s Software-Driven
                WAN controller) replaced traditional <strong>IGP (Interior Gateway Protocol</strong> — distributed
                shortest-path routing like OSPF/IS-IS) with centralized{' '}
                <strong>Linear Programming (LP</strong> — mathematical optimization maximizing link utilization subject
                to physical edge capacity constraints).
              </div>
              <B4UtilizationSvg />
              <Derivation
                title="B4 / SWAN Multi-Commodity Flow (MCF) Linear Program & Zero-Transient Updates"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Maximize priority-weighted satisfied flow demand across commodities k',
                    tex: '\\max \\sum_{k \\in K} w_k \\sum_{p \\in P_k} f_{k,p} \\quad \\text{subject to } \\sum_{p \\in P_k} f_{k,p} \\le d_k',
                    note: 'Each commodity k is a (src, dst, service_priority) pair with demand d_k and weight w_k (interactive RPC > replication > bulk backup).',
                  },
                  {
                    label: 'Enforce physical edge capacity across all candidate tunnel paths',
                    tex: '\\forall e \\in E: \\quad \\sum_{k \\in K} \\sum_{p \\in P_k : e \\in p} f_{k,p} \\le (1 - \\alpha) \\cdot C_e',
                    note: 'Every link e cannot exceed capacity C_e (minus safety headroom α ≈ 5% in SWAN) — shifting elastic flows onto longer 2-hop/3-hop paths when direct paths fill!',
                  },
                  {
                    label: 'Compile tunnel rates into switch OpenFlow WCMP group weights',
                    tex: 'W_{k,p} = \\text{quantize}\\!\\left(\\frac{f_{k,p}}{\\sum_{q} f_{k,q}}\\right) \\quad \\text{with } \\sum_i \\Delta f_i \\text{ staged across } T_1 \\to T_2',
                    note: 'To avoid transient congestion while routers update asynchronously, SWAN/B4 break big shifts into small headroom-preserving stages (leaving α headroom free at each step).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why did <strong>Google B4 (2013)</strong> and <strong>Microsoft SWAN (2013)</strong> reshape cloud
                infrastructure economics? Transoceanic submarine cables cost hundreds of millions of dollars. Traditional
                Interior Gateway Protocol (IGP) shortest-path routing + ECMP left links averaging 30–40% utilization so
                peaks wouldn&apos;t drop packets.
              </p>
              <ul>
                <li>
                  <strong>Bandwidth Calendaring (SWAN):</strong> Elastic background jobs (search index pushes, cross-region
                  database snapshots) request time-bounded allocations from the SDN broker and pause cleanly during
                  interactive traffic spikes.
                </li>
                <li>
                  <strong>Elastic Scale Without Drops:</strong> B4 allocates max-min fair shares by priority class,
                  pushing links to <strong>&gt;95% sustained utilization</strong> while guaranteeing interactive SLA
                  headroom.
                </li>
              </ul>
              <Callout kind="research" title="B4 Evolution: From OpenFlow Switches to Orion & Jupiter">
                Google later evolved B4&apos;s software-defined TE controller into <strong>Orion</strong> (hierarchical
                distributed SDN architecture for both B4 WAN and Jupiter datacenter fabrics), proving that centralized
                MCF + local BGP survivability handles 100x growth cleanly.
              </Callout>
            </>
          ),
          terms: ['Multi-Commodity Flow (MCF) Linear Program', 'Weighted Equal-Cost Multi-Path (WCMP)', 'Google B4 & Microsoft SWAN'],
          references: [
            {
              label: 'B4: Experience with a Globally-Deployed Software Defined WAN',
              authors: 'Jain, S., Kumar, A., Mandal, S., Ong, J., Poutievski, L., Singh, A., Venkata, S., Wanderer, J., Zhou, J., Zhu, M., Zolla, J., Hölzle, U., Stuart, S., & Vahdat, A.',
              venue: 'ACM SIGCOMM',
              year: 2013,
            },
            {
              label: 'Achieving High Utilization with Software-Driven WAN (SWAN)',
              authors: 'Hong, C.-Y., Kandula, S., Mahajan, R., Zhang, M., Gill, V., Nanduri, M., & Wattenhofer, R.',
              venue: 'ACM SIGCOMM',
              year: 2013,
            },
          ],
        },
        {
          id: 'cloud-vpc-andromeda-nitro',
          title: 'Hyperscale Cloud Virtual Private Cloud (VPC) SDN: Andromeda & AWS Nitro',
          subtitle:
            'Hierarchical Hoverboard gateways vs. on-host fast-path in Google Andromeda and dedicated PCIe ASIC offload in Amazon Web Services (AWS) Nitro',
          tag: 'SOTA · Cloud VPCs',
          fragments: 2,
          takeaway:
            'Google Andromeda keeps O(1) cold flows on Hoverboards while bypassing to direct host fast-paths for hot VM pairs (<10 µs); AWS Nitro offloads the entire VPC datapath onto custom PCIe silicon.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AndromedaNitroVpcSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. Google Andromeda: Hoverboards + On-Host Coprocessor
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Programming full-mesh routes between N=100,000 Virtual Machines (VMs) creates O(N²) flow
                      churn! Andromeda solves this hierarchically: default/cold paths route through shared{' '}
                      <strong>Hoverboard</strong> software gateways; once a VM pair crosses a pps/bandwidth
                      threshold, the controller installs a <strong>direct host-to-host fast-path</strong>{' '}
                      with &lt;10 µs overhead.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. AWS Nitro VPC: Zero-Hypervisor Hardware Offload
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Instead of burning host x86 cores on virtual switching, AWS moved VPC encapsulation via{' '}
                      <strong>Geneve (Generic Network Virtualization Encapsulation</strong> — an extensible UDP
                      tunnel header), security-group <code>conntrack</code> (Linux stateful connection-tracking table),
                      <strong>Elastic Fabric Adapter (EFA</strong> — HPC/ML bypass NIC) with{' '}
                      <strong>Scalable Reliable Datagram (SRD</strong> — multipath out-of-order-tolerant transport),
                      and encryption onto custom <strong>Nitro PCIe (Peripheral Component Interconnect Express)</strong>{' '}
                      ASICs—exposing an SR-IOV <strong>Elastic Network Adapter (ENA)</strong> NIC directly to the
                      guest OS with near-bare-metal jitter.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two converging architectural patterns across hyperscale clouds (GCP Andromeda, AWS Nitro,
                Azure AccelNet/SmartNIC):
              </p>
              <ul>
                <li>
                  <strong>Control-plane sharding by Virtual Private Cloud (VPC):</strong> A VM in VPC Blue only needs
                  reachability state for VPC Blue (not the entire cloud), bounding table size per tenant.
                </li>
                <li>
                  <strong>Two-speed datapath:</strong> Rare/complex packets (ICMP errors, first packet of a new
                  flow, multicast) hit a scalable software slow-path (Hoverboard / Nitro ARM control CPU), while
                  established elephant/RPC flows run on lockless coprocessor threads or dedicated ASIC pipelines.
                </li>
              </ul>
              <Callout kind="invariant" title="VPC Overlay Security Boundary">
                In both Andromeda and Nitro, tenant VMs never touch the physical datacenter underlay IP space:
                hardware/host SDN strips and validates outer encapsulation headers before DMA-ing inner frames into
                guest memory, enforcing strict multi-tenant spoofing immunity.
              </Callout>
            </>
          ),
          terms: ['Google Andromeda & AWS Nitro'],
          references: [
            {
              label: 'Andromeda: Performance, Isolation, and Velocity at Scale in Cloud Network Virtualization',
              authors: 'Dalton, M., Schultz, D., Adriaens, J., Arefin, A., Gupta, A., Fahs, B., Rubinstein, D., Zermeno, E. C., Rubow, E., Docauer, J. A., Alpert, J., Ai, J., Olson, J., DeCabooter, K., de Kruijf, M., Hua, N., Lewis, N., Kasinadhuni, N., Crepaldi, R., Krishnan, S., Venkata, S., Richter, Y., Naik, U., & Vahdat, A.',
              venue: 'USENIX NSDI',
              year: 2018,
            },
          ],
        },
        {
          id: 'wan-te-cloud-sdn-check',
          title: 'Retrieval Check: WAN Traffic Engineering & Cloud VPC SDN',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'B4/SWAN rely on Multi-Commodity Flow LP + headroom-preserving staged updates to saturate WAN paths safely, while Andromeda Hoverboards prevent O(N²) host flow state explosion.',
          visual: (
            <CheckQuestion
              scenario="An engineering team operates a global SDN WAN connecting 12 datacenters. After deploying an initial Multi-Commodity Flow (MCF) Linear Program, utilization rises from 38% to 96%. However, whenever the controller pushes a new set of Weighted-ECMP (WCMP) flow splits every 5 minutes, switches update asynchronously over 400 ms and interactive RPCs suffer brief 2% packet drops."
              prompt="What caused the 400 ms transient drops, and how do Microsoft SWAN and Google B4 eliminate them?"
              options={[
                {
                  id: 'a',
                  label: 'OVS Megaflow masks expired every 5 minutes; fix by enabling OVS-DPDK Poll Mode Drivers',
                  detail: 'B4/SWAN WAN routers are hardware switches running WCMP groups, not host OVS Megaflows.',
                },
                {
                  id: 'b',
                  label: 'TCAM priority inversion dropped RPCs; fix by switching from P4Runtime to OVSDB',
                  detail: 'OVSDB manages virtual switch ports/bridges, not WAN WCMP update atomicity.',
                },
                {
                  id: 'c',
                  label: 'Asynchronous switch updates temporarily oversubscribed links >100%; fix via α-headroom staged updates',
                  detail: 'If ingress switch S1 shifts traffic onto a path before S2 drains old flows off it, total load briefly exceeds 100% capacity.',
                },
                {
                  id: 'd',
                  label: 'Hoverboard gateways saturated host CPU; fix by disabling AWS Nitro SR-IOV',
                  detail: 'Hoverboards belong to datacenter VPC virtualization (Andromeda), not inter-DC WAN updates.',
                },
              ]}
              correctId="c"
              explanation="Even when both the old and new Multi-Commodity Flow solutions respect 100% link capacity, updating switches asynchronously creates transient race windows: Switch A can move 20 Gbps onto Link L before Switch B finishes draining its 20 Gbps off Link L, momentarily hitting 120% load! SWAN and B4 solve this by reserving small link headroom α (e.g., 5–10%) and decomposing large path transitions into a sequence of small capacity-safe steps where flows drain before new ones enter."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why the 400 ms drop spike happens even when both the &ldquo;before&rdquo; and
                &ldquo;after&rdquo; Multi-Commodity Flow (MCF) Linear Program plans are 100% valid:
              </p>
              <ol>
                <li>
                  <strong>Asynchronous update race:</strong> WAN switches cannot apply a global WCMP weight vector
                  atomically on the exact same microsecond. If Switch A shifts 20 Gbps onto Link L before Switch B
                  drains 20 Gbps off Link L, Link L momentarily carries 120% of capacity and tail-drops interactive
                  RPCs during the 400 ms transition window.
                </li>
                <li>
                  <strong>SWAN / B4 staged solution:</strong> Both systems reserve a small safety headroom{' '}
                  <code>α</code> (e.g., 5–10% capacity slack) and break large transitions into small incremental
                  stages where old traffic drains before new splits are raised—guaranteeing every link stays below
                  100% throughout the transition.
                </li>
                <li>
                  <strong>Why the distractors fail:</strong> OVS Megaflows/DPDK (A) and OVSDB (B) operate on host
                  virtual switches, while Andromeda Hoverboards and Nitro SR-IOV (D) belong to intra-datacenter cloud
                  VPCs rather than global WAN updates.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'programmable-asics-p4-and-int',
      number: '8.2.3',
      title: 'Programmable Switch Silicon (RMT/PISA), P4_16 Pipelines & INT',
      depth: 'sota',
      summary:
        'Overcome fixed-function ASIC rigidity with Reconfigurable Match Tables (RMT) and Protocol-Independent Switch Architecture (PISA), walk through P4_16 header parsing and Match-Action Units (MAUs), and implement line-rate In-Band Network Telemetry (INT).',
      prerequisites: ['Section 8.1.2 (OpenFlow Pipeline)'],
      terms: [
        'Reconfigurable Match Tables (RMT)',
        'Protocol-Independent Switch Architecture (PISA)',
        'P4_16 (Programming Protocol-Independent Packet Processors)',
        'Match–Action Unit (MAU)',
        'In-Band Network Telemetry (INT)',
      ],
      slides: [
        {
          id: 'rmt-pisa-architecture',
          title: 'From Fixed-Function Silicon to RMT / PISA Programmable Pipelines',
          subtitle:
            'Decoupling packet header formats and Match–Action Units (MAUs) from Application-Specific Integrated Circuit (ASIC) silicon at Tbps line rate',
          tag: 'SOTA · Programmable Silicon',
          fragments: 2,
          takeaway:
            'RMT / PISA replaces hardwired protocol parsers and fixed L2/L3 tables with a programmable Parser, sequential SRAM/TCAM Match–Action Units, and a Deparser running at deterministic Tbps speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PisaPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. Why PISA Guarantees Deterministic Tbps Line Rate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Unlike an x86 CPU (unpredictable cache misses, loops, branch mispredicts), a{' '}
                      <strong>Protocol-Independent Switch Architecture (PISA)</strong> ASIC extracts fields into a{' '}
                      <strong>Packet Header Vector (PHV</strong> — a fixed-width hardware register bus), routes
                      packets through <strong>Virtual Output Queues (VOQs</strong> — per-egress-port buffer queues
                      preventing head-of-line blocking), and bans arbitrary loops inside{' '}
                      <strong>Match–Action Units (MAUs)</strong>. Every packet marches strictly forward through 12–20
                      pipeline stages in ~1 ns per stage, using dedicated{' '}
                      <strong>Static Random-Access Memory (SRAM)</strong>, TCAM, and stateless/stateful{' '}
                      Arithmetic Logic Units (ALUs)—sustaining 12.8–51.2 Tbps!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. In-Band Network Telemetry (INT) Without CPU Probes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Traditional <code>ping</code>/<code>traceroute</code> probes don&apos;t see microsecond
                      queueing spikes suffered by real production flows! With{' '}
                      <strong>In-Band Network Telemetry (INT)</strong>, every PISA switch&apos;s Egress MAU
                      stamps its exact <code>switch_id</code>, <code>egress_port</code>,{' '}
                      <code>hop_latency_ns</code>, and <code>queue_depth</code> directly into the passing
                      data packet—pinpointing microbursts in real time at zero CPU cost.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did OpenFlow alone hit a wall? OpenFlow 1.0 matched 12 fixed fields; OpenFlow 1.5 grew to 40+
                fields—yet whenever cloud operators invented a new encapsulation (VXLAN, Geneve, NVGRE, SRv6,
                custom AI congestion headers), fixed-function switch ASICs still required a 3-to-4-year silicon
                spin!
              </p>
              <p>
                Bosshart et al. (SIGCOMM 2013) proved via <strong>Reconfigurable Match Tables (RMT)</strong> that
                programmable parsers + generic SRAM/TCAM MAU stages cost &lt;15% area/power overhead while keeping
                identical 640 Gbps–51.2 Tbps wire speed.
              </p>
              <Callout kind="research" title="P4 Compiler Targets Beyond Bare-Metal Switches">
                Today, <strong>Programming Protocol-Independent Packet Processors (P4)</strong> compiles to
                multiple targets: bare-metal switches (Intel Tofino, Cisco Silicon One),{' '}
                <strong>SmartNICs/IPUs</strong> (AMD Pensando, Intel IPU, NVIDIA BlueField), and software kernel
                fast-paths (<strong>P4-to-eBPF/XDP</strong> and <strong>DPDK</strong>)!
              </Callout>
            </>
          ),
          terms: [
            'Reconfigurable Match Tables (RMT)',
            'Protocol-Independent Switch Architecture (PISA)',
            'Match–Action Unit (MAU)',
            'In-Band Network Telemetry (INT)',
          ],
          references: [
            {
              label: 'Forwarding Metamorphosis: Fast Programmable Match-Action Processing in Hardware for SDN (RMT)',
              authors: 'Bosshart, P., Gibb, G., Kim, H.-S., Varghese, G., McKeown, N., Izzard, M., Mujica, F., & Horowitz, M.',
              venue: 'ACM SIGCOMM',
              year: 2013,
            },
            {
              label: 'P4: Programming Protocol-Independent Packet Processors',
              authors: 'Bosshart, P., Daly, D., Gibb, G., Izzard, M., McKeown, N., Rexford, J., Schlesinger, C., Talayco, D., Vahdat, A., Varghese, G., & Walker, D.',
              venue: 'ACM SIGCOMM CCR, 44(3)',
              year: 2014,
            },
          ],
        },
        {
          id: 'p4-16-code-walkthrough',
          title: 'Code Walkthrough: P4_16 Custom INT Header Parser & Pipeline',
          subtitle:
            'Inspecting a minimal P4_16 program defining headers, programmable parser transitions, Ingress LPM forwarding, Egress INT stamping, and Deparser emission',
          tag: 'Internals · P4_16 Code',
          fragments: 0,
          takeaway:
            'P4_16 programs are target-independent pipeline descriptions: Parser populates the Packet Header Vector, Ingress/Egress MAUs run P4Runtime-populated tables, and Deparser re-emits valid headers.',
          visual: (
            <CodeWalkthrough
              title="Minimal P4_16 Pipeline: Custom In-Band Network Telemetry (INT) + IPv4 LPM"
              filename="int_lpm_pipeline.p4"
              language="c"
              code={`header ethernet_t { bit<48> dstAddr; bit<48> srcAddr; bit<16> etherType; }
header ipv4_t     { bit<8> versionIhl; bit<8> tos; bit<16> totalLen; bit<8> ttl; bit<8> proto; bit<32> dstAddr; }
header int_shim_t { bit<8> hopCount; bit<8> nextProto; }
header int_hop_t  { bit<16> switchId; bit<16> egressPort; bit<32> enqQdepth; }

struct headers_t { ethernet_t eth; ipv4_t ipv4; int_shim_t int_shim; int_hop_t[4] int_hops; }

parser MyParser(packet_in pkt, out headers_t hdr) {
    state start { pkt.extract(hdr.eth); transition select(hdr.eth.etherType) { 0x0800: parse_ipv4; default: accept; } }
    state parse_ipv4 { pkt.extract(hdr.ipv4); transition select(hdr.ipv4.proto) { 0xFE: parse_int; default: accept; } }
    state parse_int  { pkt.extract(hdr.int_shim); transition accept; }
}

control MyIngress(inout headers_t hdr, inout standard_metadata_t meta) {
    action forward(bit<48> nhopMac, bit<9> port) { hdr.eth.dstAddr = nhopMac; hdr.ipv4.ttl = hdr.ipv4.ttl - 1; meta.egress_spec = port; }
    table ipv4_lpm {
        key = { hdr.ipv4.dstAddr: lpm; }
        actions = { forward; drop; }
        size = 65536;
    }
    apply { if (hdr.ipv4.isValid()) ipv4_lpm.apply(); }
}

control MyEgress(inout headers_t hdr, inout standard_metadata_t meta) {
    apply {
        if (hdr.int_shim.isValid()) {
            hdr.int_hops.push_front(1);
            hdr.int_hops[0].setValid();
            hdr.int_hops[0] = { meta.switch_id, (bit<16>)meta.egress_port, (bit<32>)meta.deq_qdepth };
            hdr.int_shim.hopCount = hdr.int_shim.hopCount + 1;
            hdr.ipv4.totalLen = hdr.ipv4.totalLen + 8;
        }
    }
}

control MyDeparser(packet_out pkt, in headers_t hdr) {
    apply { pkt.emit(hdr.eth); pkt.emit(hdr.ipv4); pkt.emit(hdr.int_shim); pkt.emit(hdr.int_hops); }
}`}
              steps={[
                {
                  title: '1. Declare Wire Headers & Packet Header Vector (PHV)',
                  lines: [1, 2, 3, 4, 6],
                  tag: 'Header Schema',
                  explanation:
                    'Unlike fixed ASICs, P4_16 lets you declare arbitrary headers (ethernet_t, ipv4_t, custom int_shim_t, and bounded header stack int_hop_t[4]) packed into the switch PHV.',
                },
                {
                  title: '2. Programmable Parser State Machine',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Parser FSM',
                  explanation:
                    'MyParser transitions deterministically on packet bits: Ethernet (0x0800) -> IPv4 -> custom protocol 0xFE -> parse_int. Unknown headers pass untouched into payload.',
                },
                {
                  title: '3. Ingress Match–Action Unit (LPM Table via P4Runtime)',
                  lines: [14, 15, 16, 17, 18, 19, 20, 21, 22],
                  tag: 'Ingress MAU',
                  explanation:
                    'ipv4_lpm defines the match key (dstAddr: lpm) and actions (forward / drop). The P4 compiler auto-generates a P4Info protobuf schema so the SDN controller populates routes via P4Runtime gRPC.',
                },
                {
                  title: '4. Egress INT Telemetry Stamp & Deparser Emit',
                  lines: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 36, 37, 38],
                  tag: 'Egress INT + Deparser',
                  explanation:
                    'After crossing the Traffic Manager, MyEgress reads real queue depth (meta.deq_qdepth), pushes an 8-byte int_hop_t entry onto the packet, updates ipv4.totalLen, and MyDeparser emits only valid headers.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through all four control/parser blocks of <code>int_lpm_pipeline.p4</code>:
              </p>
              <ol>
                <li>
                  <strong><code>MyParser</code> (Lines 8–12):</strong> Starts at <code>state start</code>, extracts the
                  14-byte Ethernet header, branches on <code>hdr.eth.etherType == 0x0800</code> to{' '}
                  <code>parse_ipv4</code>, and then inspects <code>hdr.ipv4.proto == 0xFE</code> to extract{' '}
                  <code>hdr.int_shim</code> into the Packet Header Vector (PHV). Unknown protocols fall through to{' '}
                  <code>accept</code> untouched.
                </li>
                <li>
                  <strong><code>MyIngress</code> (Lines 14–22):</strong> Defines the <code>ipv4_lpm</code> Longest
                  Prefix Match table (populated at runtime by the SDN controller via P4Runtime using the auto-generated{' '}
                  <code>P4Info</code> schema). When matched, <code>forward(nhopMac, port)</code> rewrites the next-hop
                  MAC, decrements IPv4 TTL, and assigns <code>meta.egress_spec</code>.
                </li>
                <li>
                  <strong><code>MyEgress</code> (Lines 24–34):</strong> Runs <em>after</em> the packet traverses the
                  Traffic Manager buffer, so hardware metadata now holds the true dequeue queue depth (
                  <code>meta.deq_qdepth</code>). If <code>hdr.int_shim.isValid()</code>, it shifts{' '}
                  <code>hdr.int_hops.push_front(1)</code>, stamps <code>(switch_id, egress_port, deq_qdepth)</code>,
                  increments <code>hopCount</code>, and adds <code>8</code> bytes to <code>hdr.ipv4.totalLen</code>{' '}
                  (a real program also recomputes IPv4 checksum in <code>MyComputeChecksum</code>).
                </li>
                <li>
                  <strong><code>MyDeparser</code> (Lines 36–38):</strong> Re-emits only valid headers (
                  <code>eth</code>, <code>ipv4</code>, <code>int_shim</code>, <code>int_hops</code>) onto the wire,
                  followed by the original payload. Because INT adds 8 bytes per hop, size path MTU (e.g., 9,000 B
                  jumbo frames) or strip INT at the sink switch before host delivery!
                </li>
              </ol>
              <Callout kind="invariant" title="No Dynamic Loops = Guaranteed Timing Closure">
                Notice <code>int_hop_t[4]</code> has a statically bounded size (4 hops) and <code>MyParser</code>{' '}
                has an acyclic graph without unbounded recursion—guaranteeing the compiler maps every stage onto
                fixed hardware MAU gates with zero pipeline stalls.
              </Callout>
            </>
          ),
          terms: ['P4_16 (Programming Protocol-Independent Packet Processors)', 'In-Band Network Telemetry (INT)'],
          references: [
            {
              label: 'In-band Network Telemetry via Programmable Dataplanes',
              authors: 'Kim, C., Sivaraman, A., Katta, N., Bas, A., Dixit, A., & Wobker, L. J.',
              venue: 'ACM SIGCOMM Symposium on SDN Research (SOSR)',
              year: 2015,
            },
            {
              label: 'P4_16 Language Specification (v1.2.4)',
              authors: 'The P4 Language Consortium',
              venue: 'P4.org Technical Specification',
              year: 2023,
            },
          ],
        },
      ],
    },
    {
      id: 'formal-verification-and-synthesis',
      number: '8.2.4',
      title: 'Formal Network Verification, Staff Diagnostics & Interactive Lab',
      depth: 'sota',
      summary:
        'Prove loop-freedom, reachability, and ACL isolation using Header Space Analysis (HSA), sub-millisecond VeriFlow incremental checks, and Batfish static config simulation; apply Staff SDN diagnostic playbooks and test intuition in the Step-0 POE lab.',
      prerequisites: ['Sections 8.1.1–8.2.3'],
      terms: [
        'Header Space Analysis (HSA)',
        'VeriFlow Equivalence Classes',
        'Batfish Config Verification',
      ],
      slides: [
        {
          id: 'formal-verification-hsa-veriflow-batfish',
          title: 'Formal Network Verification: HSA, VeriFlow & Batfish',
          subtitle:
            'Proving routing loop-freedom, reachability, and Access Control List (ACL) tenant isolation across Header Space Analysis (HSA), VeriFlow, and Batfish',
          tag: 'SOTA · Formal Verification',
          fragments: 2,
          takeaway:
            'Batfish catches control-plane config bugs before rollout, HSA models wildcard forwarding geometrically, and VeriFlow checks Equivalence Classes in <1 ms before live FlowMods touch silicon.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FormalVerificationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. How VeriFlow Achieves Sub-Millisecond (&lt;1 ms) Proofs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Verifying 100% of a network from scratch on every SDN rule edit takes seconds—way too
                      slow! <strong>VeriFlow</strong> partitions the L-bit header space into{' '}
                      <strong>Equivalence Classes (ECs)</strong> (subsets of packets handled identically
                      by every switch) inside a trie. When a controller issues a new <code>FlowMod</code>,
                      VeriFlow checks <em>only</em> the few ECs intersecting that rule&apos;s prefix—proving
                      no loops or blackholes in <strong>~0.4 ms</strong> before forwarding the update!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Production CI/CD: Batfish + HSA + Live Data-Plane Probes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Batfish</strong> simulates BGP/OSPF/ACL configs on Continuous Integration (CI) pull requests
                      (PRs) to catch policy bugs pre-merge (solving the <em>control-to-FIB</em> gap), while{' '}
                      <strong>Header Space Analysis (HSA)</strong> / NetPlumber proves data-plane invariants
                      (<em>no path from Untrusted VLAN to Prod DB</em>). Together, they catch outages before
                      packets drop!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right through all three complementary verification layers in the diagram:
              </p>
              <ol>
                <li>
                  <strong>Layer 1 — Batfish (Pre-Deploy CI / Control Plane):</strong> Runs on pull requests before
                  configs ever touch routers. Batfish parses vendor BGP, OSPF, and ACL configurations, simulates
                  convergence to compute exact per-device FIBs, and catches blackholes or route leaks before merge.
                </li>
                <li>
                  <strong>Layer 2 — Header Space Analysis / HSA (Geometric Data Plane):</strong> Models every packet
                  header as a point in <MathFormula tex="\{0, 1\}^L" /> and each switch as a transfer function{' '}
                  <code>T(h, port)</code> propagating wildcard header cubes across hops—mathematically proving
                  loop-freedom, reachability, and tenant slice isolation across the whole graph.
                </li>
                <li>
                  <strong>Layer 3 — VeriFlow (Live &lt;1 ms Runtime Guard):</strong> Sits inline as a proxy on the
                  Southbound channel between controller and switches. By slicing the header space into Equivalence
                  Classes (ECs) inside a trie, each incoming <code>FlowMod</code> only re-checks the small subset
                  of ECs intersecting that rule—blocking loop-forming or blackhole updates in <code>~0.4 ms</code>{' '}
                  before touching switch silicon!
                </li>
              </ol>
              <p>
                Traditional testing (<code>ping</code>/<code>curl</code>) only probes <em>one concrete IP/port</em>,
                whereas a wildcard ACL bug or BGP leak hides in an untested corner of the{' '}
                <MathFormula tex="2^{104}" /> 5-tuple header space!
              </p>
              <Callout kind="research" title="Data-Plane vs. Control-Plane Verification">
                <strong>HSA &amp; VeriFlow</strong> verify the <em>data plane</em> (given FIB/OpenFlow tables, can
                packet X reach Y?). <strong>Batfish &amp; Minesweeper</strong> verify the <em>control plane</em>{' '}
                (given BGP/OSPF configs across all failure scenarios k-link-cuts, what FIBs will routers generate?).
              </Callout>
            </>
          ),
          terms: ['Header Space Analysis (HSA)', 'VeriFlow Equivalence Classes', 'Batfish Config Verification'],
          references: [
            {
              label: 'Header Space Analysis: Static Checking for Networks',
              authors: 'Kazemian, P., Varghese, G., & McKeown, N.',
              venue: 'USENIX NSDI',
              year: 2012,
            },
            {
              label: 'VeriFlow: Verifying Network-Wide Invariants in Real Time',
              authors: 'Khurshid, A., Zou, X., Zhou, W., Caesar, M., & Godfrey, P. B.',
              venue: 'USENIX NSDI',
              year: 2013,
            },
            {
              label: 'A General Approach to Network Configuration Analysis (Batfish)',
              authors: 'Fogel, A., Fung, S., Pedrosa, L., Walraed-Sullivan, M., Govindan, R., Mahajan, R., & Millstein, T.',
              venue: 'USENIX NSDI',
              year: 2015,
            },
          ],
        },
        {
          id: 'staff-sdn-playbook-and-sota-2026',
          title: 'Staff/Principal SDN Diagnostics, Sizing Math & 2024–2026 Frontier',
          subtitle:
            'Live Command-Line Interface (CLI) triage across Open vSwitch (OVS), Open Virtual Network (OVN), TC flower, and modern eBPF/DPU architectures',
          tag: 'SOTA · Staff Playbook',
          fragments: 2,
          takeaway:
            'Triage SDN datapaths with ovs-appctl, tc -s filter, and ethtool -S; size TCAM/Megaflow tables against port-scan churn; and track 2024–2026 P4 SmartNICs, DASH/SONiC, and Cilium eBPF.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">
                    1. Live Staff SDN &amp; Offload Triage CLI
                  </div>
                  <pre
                    style={{
                      margin: '0 0 0.55rem',
                      padding: '0.55rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.73rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`# Inspect active kernel Megaflows + wildcard masks:
ovs-appctl dpctl/dump-flows -m

# Check Netlink upcall misses & revalidator drops:
ovs-appctl upcall/show

# Verify SmartNIC TC flower HW offload (in_hw vs not_in_hw):
tc -s filter show dev ens1f0np0 ingress
ethtool -K ens1f0np0 hw-tc-offload on

# Trace OVN logical flow compilation on a packet:
ovn-trace --detailed ls0 'inport=="vm1" && ip4.dst==10.2.0.5'

# Inspect SONiC / P4Runtime switch drops & ASIC counters:
ethtool -S eth0 | grep -E "rx_dropped|tcam|drop"`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Always correlate <code>upcall/show</code> (slow-path churn) with <code>tc -s filter</code>{' '}
                    (<code>in_hw</code> byte counters) before blaming physical fabric links!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. 2024–2026 Frontier &amp; Sizing Cliffs
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.45rem' }}>
                    <div>
                      <strong>P4-Programmable SmartNICs / DPUs &amp; DASH:</strong> Microsoft Azure{' '}
                      <strong>DASH</strong> (Disaggregated API for <strong>SONiC</strong> [Software for Open
                      Networking in the Cloud] Hosts) moves millions of stateful VPC/conntrack flows onto
                      P4-programmed DPUs (AMD Pensando, NVIDIA BlueField-3, Intel IPU), scaling to 10M+{' '}
                      <strong>CPS (Connections Per Second)</strong> per server.
                    </div>
                    <div>
                      <strong>Extended Berkeley Packet Filter (eBPF) / XDP Cloud-Native SDN:</strong>{' '}
                      Kubernetes Cilium replaces multi-table OVS/iptables with socket-level{' '}
                      <code>eBPF</code> + <code>XDP</code> (eXpress Data Path){' '}
                      <strong>DSR (Direct Server Return</strong> — backends reply directly to clients, bypassing
                      the load balancer) and BGP <strong>EVPN (Ethernet VPN</strong> — BGP-based VXLAN control
                      plane)—cutting service LB hops entirely.
                    </div>
                    <div>
                      <strong>AI Fabric Telemetry &amp; SRv6:</strong> Programmable ASICs stream nanosecond
                      INT queue-depth telemetry into B4/Orion-style WAN controllers and{' '}
                      <strong>SRv6 (Segment Routing IPv6</strong> — source-routed paths encoded in IPv6 headers)
                      paths to preempt <strong>RoCEv2 (RDMA over Converged Ethernet v2</strong> — lossless Remote
                      Direct Memory Access) tail stalls.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every Staff/Principal SDN sizing calculation comes back to three hard hardware budgets:
              </p>
              <ul>
                <li>
                  <strong>TCAM entry budget (16K–128K wildcard entries):</strong> Never allow unaggregated per-IP
                  cross-product rules in switch silicon; split stages via multi-table pipelines or offload massive
                  conntrack tables (1M–10M flows) to DPU DRAM/SRAM!
                </li>
                <li>
                  <strong>Upcall / Control-channel budget (~100K–500K ops/s):</strong> Keep{' '}
                  <code>ovs-vswitchd</code> Megaflow hit ratios &gt;99.9% and use proactive rule pushing +
                  rate-limited <code>Packet-In</code> CoPP (Control Plane Policing).
                </li>
                <li>
                  <strong>MTU headroom (50 B VXLAN + 8 B/hop INT):</strong> Always verify jumbo path MTU (9,000 B)
                  end-to-end whenever stacking overlay tunnels and In-Band Telemetry.
                </li>
              </ul>
              <Callout kind="production" title="Debugging an Offload Regression in 60 Seconds">
                If host CPU suddenly spikes to 100% on a SmartNIC-equipped node, run{' '}
                <code>tc -s filter show dev eth0 ingress</code>. Finding <code>not_in_hw</code> on high-byte
                flows immediately proves a rule feature (e.g., an unsupported Geneve option or conntrack helper)
                forced OVS to fall back from NIC silicon to kernel <code>ksoftirqd</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'sdn-interactive-poe-lab',
          title: 'Interactive POE Lab: OpenFlow/OVS Megaflows, B4 TE & P4 PISA',
          subtitle:
            'Predict → Observe → Explain across OVS Megaflow misses, Google B4 Multi-Commodity Flow LP, and P4 programmable parser/INT stages',
          tag: 'Interactive Lab · Synthesis',
          fragments: 0,
          takeaway:
            'Hands-on exploration confirms how wildcard masking, centralized LP path splitting, and programmable PISA parsers eliminate software bottlenecks at each SDN layer.',
          visual: <SdnPipelineAndTeLab />,
          notes: (
            <>
              <p>
                Run all three guided experiments in Step-0 POE (Predict → Observe → Explain) order inside the lab:
              </p>
              <ol>
                <li>
                  <strong>Tab 1 (<code>1. OpenFlow &amp; OVS Megaflow</code>):</strong> Commit to a prediction on Step 1,
                  then step through 1 → 4. Toggle the <strong>Datapath</strong> buttons to contrast{' '}
                  <em>Exact Microflow</em> (10,000 misses, 94% Host CPU, 0.4 Mpps/core) against{' '}
                  <em>Megaflow Mask</em> (1 upcall then 9,999 hits via <code>src_port=0x0000</code>, 2.1 Mpps/core)
                  and <em>SmartNIC TC flower</em> (hardware eSwitch hits 59.5 Mpps at &lt;2% CPU).
                </li>
                <li>
                  <strong>Tab 2 (<code>2. Google B4 WAN TE</code>):</strong> Compare{' '}
                  <em>IGP / Shortest-Path ECMP</em> (pins all 14 Gbps onto the 10G <code>S1-&gt;S2</code> link,
                  dropping 4.0 Gbps while <code>S1-&gt;S3-&gt;S2</code> sits idle at 0%) against{' '}
                  <em>Google B4 MCF LP (WCMP)</em> (shifts 4.5 Gbps of App B onto <code>S1-&gt;S3-&gt;S2</code>,
                  delivering 14/14 Gbps with 0 drops and 95% bottleneck utilization).
                </li>
                <li>
                  <strong>Tab 3 (<code>3. P4 PISA &amp; INT Telemetry</code>):</strong> Toggle{' '}
                  <strong>Switch Silicon</strong> between <em>Fixed-Function ASIC</em> (ROM parser stops at{' '}
                  <code>IPv4 proto=0xFE</code>, leaving INT headers opaque) and <em>P4 PISA Programmable</em>{' '}
                  (parser transitions on <code>0xFE</code>, MAU pushes <code>sw_id=7, qdepth=42us</code> at line rate,
                  and Deparser emits the updated packet in ~1 µs).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sdn-sota-synthesis-check',
          title: 'Retrieval Check: OVS Offload, P4 PISA & Formal Verification',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.4',
          fragments: 0,
          takeaway:
            'P4 PISA pipelines process custom INT headers at line rate without CPU traps, while VeriFlow Equivalence Classes catch controller-emitted forwarding loops in sub-millisecond time.',
          visual: (
            <CheckQuestion
              scenario="A cloud provider deploys a P4-programmable top-of-rack switch adding custom 8-byte In-Band Network Telemetry (INT) hop stamps at 100 Gbps, pairs it with SmartNIC TC flower offload on hosts, and runs VeriFlow between its distributed SDN controller cluster and the switches. During a canary rollout, an engineer pushes a misconfigured P4Runtime route entry that would bounce traffic between Leaf-1 and Spine-2."
              prompt="Which combination of behaviors occurs for (1) live INT packets and (2) the buggy P4Runtime route update?"
              options={[
                {
                  id: 'a',
                  label: 'INT packets trap to ovs-vswitchd via Packet-In for parsing; Batfish blocks the route only on the next git commit',
                  detail: 'P4 PISA parses custom INT headers directly in switch hardware, and VeriFlow intercepts live updates.',
                },
                {
                  id: 'b',
                  label: 'PISA parser/egress MAU stamps INT at line rate (~0 CPU); VeriFlow Equivalence Class check blocks the loop in <1 ms',
                  detail: 'Programmable parser + Deparser emit INT stamps in deterministic nanosecond stages, while VeriFlow rejects the loop-forming rule before silicon install.',
                },
                {
                  id: 'c',
                  label: 'SmartNIC TC flower rejects the P4 switch because DPDK PMDs cannot forward IPv4 packets with INT',
                  detail: 'TC flower operates on host NICs; P4 switch ASICs process INT at top-of-rack.',
                },
                {
                  id: 'd',
                  label: 'The switch drops all INT packets as unknown EtherType 0xFE, and Raft forces the loop into fail-standalone mode',
                  detail: 'Fixed-function ASICs ignore unknown custom headers; P4 parsers explicitly match 0xFE via select().',
                },
              ]}
              correctId="b"
              explanation="A P4 PISA switch parses custom INT protocol headers in its programmable parser state machine, stamps switch_id and queue depth in Egress MAU stages, and re-emits the packet in the Deparser at deterministic Tbps line rate (zero CPU involvement). Meanwhile, sitting on the Southbound control channel, VeriFlow slices the affected header prefixes into Equivalence Classes and detects the Leaf-1 <-> Spine-2 forwarding cycle in sub-millisecond time—blocking the buggy update before it ever corrupts switch silicon!"
            />
          ),
          notes: (
            <>
              <p>
                Walk through both halves of this capstone synthesis scenario:
              </p>
              <ol>
                <li>
                  <strong>Live INT data packets (Data Plane):</strong> Because the top-of-rack switch uses a P4 PISA
                  pipeline, its programmable parser explicitly matches <code>IPv4 proto=0xFE</code>, extracts the
                  custom INT shim, stamps <code>switch_id</code> and queue depth in Egress MAU, and re-emits the
                  packet in the Deparser at 100 Gbps line rate (~0 CPU). Fixed-function ASICs (Option D) would treat
                  <code>0xFE</code> as opaque payload, and PISA never traps INT packets to <code>ovs-vswitchd</code>{' '}
                  (ruling out Option A).
                </li>
                <li>
                  <strong>Buggy P4Runtime route (Control Plane):</strong> Sitting inline on the Southbound channel,
                  VeriFlow slices the affected prefix into Equivalence Classes (ECs) in its trie and detects the
                  Leaf-1 ↔ Spine-2 cycle in <code>&lt;1 ms</code>—blocking the update before it hits silicon (whereas
                  Batfish checks configs offline in CI, not live P4Runtime messages).
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
