import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function CoupledVsSdnPlanesSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy routers coupling control and data planes inside every box versus Software-Defined Networking separating a logically centralized control plane from programmable data-plane switches"
    >
      <defs>
        <marker id="sdn-c-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sdn-c-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Traditional Coupled Boxes */}
      <rect x="12" y="10" width="396" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="210" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Legacy Routing: Control + Data Coupled Per Box
      </text>
      <text x="210" y="48" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Each switch runs OSPF / BGP locally with myopic link-state view
      </text>

      {[
        { x: 30, y: 66, name: 'Router R1' },
        { x: 244, y: 66, name: 'Router R2' },
        { x: 138, y: 140, name: 'Router R3' },
      ].map((r) => (
        <g key={r.name}>
          <rect x={r.x} y={r.y} width="144" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={r.x + 72} y={r.y + 18} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.name}
          </text>
          <rect x={r.x + 8} y={r.y + 24} width="60" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x={r.x + 38} y={r.y + 41} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
            OSPF/BGP
          </text>
          <rect x={r.x + 76} y={r.y + 24} width="60" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={r.x + 106} y={r.y + 41} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
            FIB Table
          </text>
        </g>
      ))}

      <line x1="174" y1="95" x2="240" y2="95" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#sdn-c-warn)" />
      <line x1="112" y1="124" x2="154" y2="140" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="304" y1="124" x2="266" y2="140" stroke="var(--border-strong)" strokeWidth="1.6" />

      <text x="210" y="210" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        ECMP shortest path only (~35% WAN util) · Manual CLI per vendor
      </text>

      {/* Right: SDN Disaggregated */}
      <rect x="422" y="10" width="408" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="626" y="32" textAnchor="middle" fontSize="10.0" fontWeight="700" fill="var(--ok)">
        Software-Defined Networking (SDN): Central Control + Fast Data Plane
      </text>
      <text x="626" y="48" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Software controller computes global graph &amp; pushes Match–Action rules
      </text>

      <rect x="468" y="62" width="316" height="50" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="626" y="83" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Logically Centralized SDN Controller
      </text>
      <text x="626" y="100" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Global Topology + Traffic Matrix + Policy Intent
      </text>

      <line x1="550" y1="112" x2="496" y2="144" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sdn-c-arr)" />
      <line x1="626" y1="112" x2="626" y2="144" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sdn-c-arr)" />
      <line x1="702" y1="112" x2="756" y2="144" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sdn-c-arr)" />

      {[
        { x: 444, label: 'Switch S1', sub: 'Match–Action' },
        { x: 572, label: 'Switch S2', sub: 'Match–Action' },
        { x: 700, label: 'Switch S3', sub: 'Match–Action' },
      ].map((sw) => (
        <g key={sw.label}>
          <rect x={sw.x} y={148} width="108" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={sw.x + 54} y={166} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {sw.label}
          </text>
          <text x={sw.x + 54} y={182} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
            {sw.sub}
          </text>
        </g>
      ))}

      <text x="626" y="210" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Global TE (&gt;95% WAN util) · Multi-tenant overlays · Formal proofs
      </text>
    </svg>
  );
}

function ThreeLayerSdnArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three-layer SDN architecture showing Application Plane, Northbound REST and gRPC APIs, Control Plane with Network Information Base, Southbound Protocols, and Data Plane switches"
    >
      <defs>
        <marker id="sdn-l-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Layer 3: Application / Management Plane */}
      <rect x="20" y="10" width="800" height="52" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="38" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Layer 3 · Application &amp; Management Plane (Operator / Orchestrator Intent)
      </text>
      <text x="38" y="49" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        WAN Traffic Engineering (B4/SWAN) · Cloud Virtual Private Cloud (VPC) Policy · Access Control Lists (ACLs)
      </text>

      {/* Northbound API Band */}
      <line x1="420" y1="62" x2="420" y2="86" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#sdn-l-arr)" />
      <rect x="190" y="64" width="460" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="420" y="78" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Northbound APIs: REST (JSON) · gRPC (Protobuf) · Declarative Intent
      </text>

      {/* Layer 2: Control Plane */}
      <rect x="20" y="90" width="800" height="62" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="38" y="112" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Layer 2 · Logically Centralized Control Plane (Network Operating System)
      </text>
      <text x="38" y="130" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Network Information Base (NIB): Global Graph + Flow State · Path Solvers · Policy Compilers
      </text>
      <text x="38" y="144" fontSize="9" fill="var(--text-muted)">
        Translates declarative intent into concrete per-switch forwarding rules &amp; topology updates
      </text>

      {/* Southbound API Band */}
      <line x1="210" y1="152" x2="210" y2="180" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sdn-l-arr)" />
      <line x1="420" y1="152" x2="420" y2="180" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sdn-l-arr)" />
      <line x1="630" y1="152" x2="630" y2="180" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sdn-l-arr)" />
      <rect x="130" y="155" width="580" height="22" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="420" y="170" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Southbound Protocols: OpenFlow · P4Runtime (gRPC) · gNMI / NETCONF · OVSDB
      </text>

      {/* Layer 1: Programmable Data Plane */}
      <rect x="20" y="184" width="800" height="48" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="38" y="204" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Layer 1 · Programmable Data Plane (Line-Rate Packet Forwarding)
      </text>
      <text x="38" y="221" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Switch Chips (TCAM / Programmable ASICs) · Host Virtual Switches (Open vSwitch) · SmartNICs / DPUs
      </text>
    </svg>
  );
}

function OpenFlowMultiTableSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="OpenFlow multi-table pipeline decomposing N ACL rules and M routing rules across sequential stages to prevent TCAM cross-product explosion"
    >
      <defs>
        <marker id="of-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="of-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        OpenFlow Multi-Table Match–Action Pipeline: O(M + N) Rules Instead of O(M × N) TCAM Explosion
      </text>

      {[
        {
          x: 28,
          title: 'Table 0: Ingress ACL',
          match: 'Match: src_ip, tcp_dst',
          act: 'Write Metadata (Tenant)',
          goto: 'Goto Table 1',
          tone: 'accent' as const,
        },
        {
          x: 228,
          title: 'Table 1: L2 / VXLAN',
          match: 'Match: VNI + dst_MAC',
          act: 'Strip/Push Tunnel Hdr',
          goto: 'Goto Table 2',
          tone: 'purple' as const,
        },
        {
          x: 428,
          title: 'Table 2: L3 LPM Route',
          match: 'Match: Metadata + dst_IP',
          act: 'Set dst_MAC, decr TTL',
          goto: 'Apply Action Set',
          tone: 'teal' as const,
        },
      ].map((tbl, idx) => (
        <g key={tbl.title}>
          <rect
            x={tbl.x}
            y={48}
            width="172"
            height="100"
            rx="8"
            fill={`var(--${tbl.tone}-soft)`}
            stroke={`var(--${tbl.tone})`}
            strokeWidth="1.6"
          />
          <text x={tbl.x + 86} y={68} textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {tbl.title}
          </text>
          <text x={tbl.x + 86} y={88} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {tbl.match}
          </text>
          <text x={tbl.x + 86} y={106} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
            {tbl.act}
          </text>
          <rect x={tbl.x + 22} y={118} width="128" height="22" rx="5" fill="var(--bg-elevated)" stroke={`var(--${tbl.tone})`} />
          <text x={tbl.x + 86} y={133} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${tbl.tone})`}>
            {tbl.goto}
          </text>
          {idx < 2 && (
            <line x1={tbl.x + 172} y1={98} x2={tbl.x + 196} y2={98} stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#of-arr)" />
          )}
        </g>
      ))}

      <line x1="600" y1="98" x2="628" y2="98" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#of-arr-ok)" />

      {/* Egress Execution */}
      <rect x="634" y="48" width="178" height="100" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="723" y="68" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Execute Action Set
      </text>
      <text x="723" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Modify MAC / TTL
      </text>
      <text x="723" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Push VXLAN / VLAN
      </text>
      <text x="723" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Output: Port / Group
      </text>
      <text x="723" y="139" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (or Drop / Controller)
      </text>

      <text x="420" y="172" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Example: 1,000 ACL rules + 1,000 L3 routes = 2,000 multi-table entries vs. 1,000,000 single-table cross-product entries!
      </text>
    </svg>
  );
}

function DistributedControllerClusterSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Physically distributed SDN controller cluster with Raft-replicated Network Information Base and OVN Northbound and Southbound databases managing hypervisor switches"
    >
      <defs>
        <marker id="dc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dc-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="114" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="420" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Physically Distributed Control Cluster: ONOS, OpenDaylight (ODL) &amp; Open Virtual Network (OVN) Raft Quorum
      </text>

      {[
        { x: 34, name: 'Ctrl Node 1 (Leader)', role: 'OVN Northbound/Southbound Raft', sub: 'Master for Rack 1..50', tone: 'ok' as const },
        { x: 304, name: 'Ctrl Node 2 (Follower)', role: 'Raft Quorum Replica', sub: 'Master for Rack 51..100', tone: 'accent' as const },
        { x: 574, name: 'Ctrl Node 3 (Follower)', role: 'Raft Quorum Replica', sub: 'Hot Standby + Read Shard', tone: 'accent' as const },
      ].map((c) => (
        <g key={c.name}>
          <rect x={c.x} y={42} width="232" height="68" rx="8" fill="var(--bg-elevated)" stroke={`var(--${c.tone})`} strokeWidth="1.6" />
          <text x={c.x + 116} y={62} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${c.tone})`}>
            {c.name}
          </text>
          <text x={c.x + 116} y={79} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.role}
          </text>
          <text x={c.x + 116} y={96} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
            {c.sub}
          </text>
        </g>
      ))}

      <line x1="266" y1="76" x2="300" y2="76" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#dc-arr-p)" />
      <line x1="536" y1="76" x2="570" y2="76" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#dc-arr-p)" />

      {/* Connections to Data Plane */}
      <line x1="150" y1="124" x2="150" y2="156" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dc-arr)" />
      <line x1="420" y1="124" x2="420" y2="156" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dc-arr)" />
      <line x1="690" y1="124" x2="690" y2="156" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dc-arr)" />

      {[
        { x: 34, label: 'Rack 1–50 Switches / Hosts', sub: 'OpenFlow Master: Node 1 (gen_id=42)' },
        { x: 304, label: 'Rack 51–100 Switches / Hosts', sub: 'OpenFlow Master: Node 2 (gen_id=42)' },
        { x: 574, label: 'Compute Node ovn-controller', sub: 'Compiles OVN Logical Flows -> OVS' },
      ].map((sw) => (
        <g key={sw.label}>
          <rect x={sw.x} y={160} width="232" height="52" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={sw.x + 116} y={181} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {sw.label}
          </text>
          <text x={sw.x + 116} y={199} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
            {sw.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SplitBrainAndHeadlessSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Controller split-brain fenced by OpenFlow generation IDs on the left, and headless data-plane survivability preserving existing flows during controller loss on the right"
    >
      {/* Left: Split-Brain Generation Fencing */}
      <rect x="14" y="10" width="396" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="212" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Partition / Split-Brain Defense (Generation-ID Fencing)
      </text>

      <rect x="30" y="48" width="166" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="113" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Zombie Old Leader
      </text>
      <text x="113" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        gen_id = 41 (STALE!)
      </text>

      <rect x="228" y="48" width="166" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="311" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        New Quorum Leader
      </text>
      <text x="311" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        gen_id = 42 (ACTIVE)
      </text>

      <rect x="30" y="118" width="364" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="212" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Switch / OVS Rejects Stale Role_Request
      </text>
      <text x="212" y="157" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Zombie gen_id (41) &lt; switch_gen (42) =&gt; OFPRR_STALE error!
      </text>
      <text x="212" y="174" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Prevents conflicting FlowMod writes during asymmetric partitions
      </text>

      {/* Right: Headless Survivability */}
      <rect x="430" y="10" width="396" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="628" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Headless Survivability (All Controllers Unreachable)
      </text>

      <rect x="442" y="48" width="372" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="628" y="69" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Proactive Flows (hard_timeout = 0) Keep Forwarding!
      </text>
      <text x="628" y="88" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Existing VM/Pod &amp; BGP/L3 traffic continues at 100% line rate
      </text>

      <rect x="442" y="118" width="372" height="68" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="628" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        What Fails Without Controller Quorum:
      </text>
      <text x="628" y="157" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • Reactive Packet-In new flows stall • New pods get no rules
      </text>
      <text x="628" y="174" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        • fail-standalone reverts to L2 flooding (breaks ACL isolation!)
      </text>
    </svg>
  );
}

export const sdnArchitectureAndControllersTopic: Topic = {
  id: 'sdn-architecture-and-controllers',
  number: '8.1',
  title: 'SDN Architecture, OpenFlow Match–Action & Distributed Control Planes',
  summary:
    'Decouple control and data planes via 3-layer SDN architecture, trace multi-table OpenFlow Match–Action TCAM rules and reactive Packet-In bottlenecks, and engineer Raft-replicated distributed controllers with headless survivability.',
  status: 'ready',
  sections: [
    {
      id: 'sdn-motivation-and-architecture',
      number: '8.1.1',
      title: 'Why SDN Exists & The 3-Layer Disaggregated Architecture',
      depth: 'concept',
      summary:
        'Contrast coupled per-box OSPF/BGP routing against Software-Defined Networking (SDN): examine the 3-layer stack, Northbound REST/gRPC APIs, and Southbound protocols (OpenFlow, P4Runtime, gNMI/NETCONF, OVSDB).',
      prerequisites: ['Chapters 3 & 7 (OSPF, BGP, ECMP, Clos fabrics, VXLAN overlays)'],
      terms: [
        'Software-Defined Networking (SDN)',
        'Control Plane vs. Data Plane',
        'Northbound API',
        'Southbound Protocol',
      ],
      slides: [
        {
          id: 'why-sdn-coupled-planes',
          title: 'From Coupled Per-Box Routing to Software-Defined Networking (SDN)',
          subtitle:
            'Why traditional Open Shortest Path First (OSPF) & Border Gateway Protocol (BGP) Forwarding Information Bases (FIBs) with Equal-Cost Multi-Path (ECMP) bottleneck global Wide Area Network (WAN) Traffic Engineering (TE)',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Traditional routers bundle control and data planes inside closed vendor boxes with only local topology views; SDN extracts the control plane into software with global visibility.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  Zero-Jargon Intuition &amp; On-Canvas Vocabulary Primer
                </div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.81rem', color: 'var(--text)' }}>
                  <strong>Everyday Problem:</strong> Imagine managing 10,000 datacenter switches by SSH-ing into
                  each switch&apos;s Command-Line Interface (CLI) one by one. It is like programming every city traffic
                  light manually without seeing downtown traffic jams.{' '}
                  <strong>Software-Defined Networking (SDN)</strong> pulls the routing &ldquo;brain&rdquo; out of
                  individual boxes into one software controller that sees the whole network graph and pushes simple
                  rules down to fast switch chips.
                </p>
                <div className="lab-grid-2" style={{ fontSize: '0.77rem', gap: '0.35rem 0.9rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>Control Plane:</strong> Software brain computing routing paths &amp; security policies.
                  </div>
                  <div>
                    <strong>Data Plane:</strong> Hardware chip forwarding packets at line rate (nanoseconds).
                  </div>
                  <div>
                    <strong>FIB (Forwarding Information Base):</strong> Hardware lookup table mapping destinations to ports.
                  </div>
                  <div>
                    <strong>ECMP (Equal-Cost Multi-Path):</strong> Splitting flows across equal-cost shortest links only.
                  </div>
                  <div>
                    <strong>TE (Traffic Engineering):</strong> Steering flows onto spare links to raise{' '}
                    <strong>WAN (Wide Area Network)</strong> utilization.
                  </div>
                  <div>
                    <strong>Match–Action:</strong> Checking packet header fields and applying a forward, drop, or edit rule.
                  </div>
                  <div>
                    <strong>Multi-tenant overlays:</strong> Virtual isolated networks for separate cloud customers sharing one physical fabric.
                  </div>
                  <div>
                    <strong>Formal proofs:</strong> Mathematical verification proving routing rules have no loops or leaks before rollout.
                  </div>
                </div>
              </div>
              <CoupledVsSdnPlanesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Coupled Per-Box Routing Breaks at Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In classical networks, every switch runs distributed{' '}
                      <strong>Open Shortest Path First (OSPF)</strong> or{' '}
                      <strong>Border Gateway Protocol (BGP)</strong> locally to populate its hardware{' '}
                      <strong>Forwarding Information Base (FIB)</strong>. Shortest-path{' '}
                      <strong>Equal-Cost Multi-Path (ECMP)</strong> ignores real-time link demand,
                      leaving Wide Area Network (WAN) links at ~35% average utilization while hot paths drop packets.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. The Core Software-Defined Networking (SDN) Split
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Software-Defined Networking (SDN)</strong> decouples <em>what</em> forwarding
                      state to compute (software control plane) from <em>how</em> packets move at line rate
                      (merchant-silicon data plane). Instead of configuring 10,000 box Command-Line Interfaces (CLIs),
                      engineers program one global network graph in software.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the diagram side by side. On the <strong>left (Legacy Coupled Boxes)</strong>,
                Routers R1, R2, and R3 each run local OSPF/BGP daemons with only a local link-state view; they independently
                compute shortest paths into their own FIB tables, leaving non-shortest fibers underutilized (~35% WAN
                efficiency) and forcing operators to configure vendor-specific CLIs box by box.
              </p>
              <p>
                On the <strong>right (SDN Disaggregated)</strong>, every network device is split into three clean roles:
              </p>
              <ul>
                <li>
                  <strong>Data Plane (Switches S1–S3):</strong> Parses incoming packet headers, matches forwarding
                  tables in nanoseconds using Match–Action rules, rewrites TTL/MAC/tunnel headers, and switches packets
                  out ports at line rate.
                </li>
                <li>
                  <strong>Control Plane (Central SDN Controller):</strong> Learns global topology, solves routing or
                  traffic-engineering graphs using real traffic matrices, enforces tenant Access Control Lists (ACLs),
                  and pushes forwarding entries to every switch.
                </li>
                <li>
                  <strong>Management Plane:</strong> Operator intent, configuration schemas, counters, and telemetry.
                </li>
              </ul>
              <Callout kind="invariant" title="Three Forces That Forced SDN Adoption (2008–2015)">
                (1) <strong>Multi-tenant cloud overlays:</strong> VM/container mobility broke static VLAN limits.{' '}
                (2) <strong>Inter-datacenter WAN cost:</strong> Transoceanic fiber is too expensive to run at 35%
                ECMP utilization. (3) <strong>Velocity:</strong> Compiling policies from software tests and formal
                proofs instead of manual vendor CLI scripts eliminated human misconfiguration outages.
              </Callout>
            </>
          ),
          terms: ['Software-Defined Networking (SDN)', 'Control Plane vs. Data Plane'],
          references: [
            {
              label: 'OpenFlow: Enabling Innovation in Campus Networks',
              authors: 'McKeown, N., Anderson, T., Balakrishnan, H., Parulkar, G., Peterson, L., Rexford, J., Shenker, S., & Turner, J.',
              venue: 'ACM SIGCOMM Computer Communication Review (CCR), 38(2)',
              year: 2008,
            },
            {
              label: 'Software-Defined Networking: A Comprehensive Survey',
              authors: 'Kreutz, D., Ramos, F. M. V., Veríssimo, P. E., Rothenberg, C. E., Azodolmolky, S., & Uhlig, S.',
              venue: 'Proceedings of the IEEE, 103(1)',
              year: 2015,
            },
          ],
        },
        {
          id: 'three-layer-sdn-stack',
          title: 'The 3-Layer SDN Architecture: Northbound & Southbound Interfaces',
          subtitle:
            'Application → Control Plane (Network Information Base [NIB]) → Data Plane via Representational State Transfer (REST) / gRPC Remote Procedure Call (gRPC), gNMI, NETCONF, and Open vSwitch Database (OVSDB)',
          tag: 'Concept · Architecture',
          fragments: 2,
          takeaway:
            'Northbound REST/gRPC APIs express declarative operator intent; Southbound protocols (OpenFlow, P4Runtime, gNMI/NETCONF, OVSDB) program forwarding tables and switch schemas.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ThreeLayerSdnArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. Northbound Application Programming Interfaces (APIs) &amp; Control NIB
                    </div>
                    <p style={{ margin: 0, fontSize: '0.80rem', color: 'var(--text-secondary)' }}>
                      Applications sit <em>above</em> the controller and speak{' '}
                      <strong>Representational State Transfer (REST)</strong> using{' '}
                      <strong>JavaScript Object Notation (JSON)</strong> or{' '}
                      <strong>gRPC Remote Procedure Call (gRPC)</strong> using{' '}
                      <strong>Protocol Buffers (Protobuf</strong> — compact binary serialization). For example, a
                      Kubernetes <strong>Container Network Interface (CNI</strong> — pod networking plugin) declares
                      tenant security <strong>Access Control Lists (ACLs)</strong> and{' '}
                      <strong>Virtual Private Cloud (VPC)</strong> overlays, while global WAN traffic-engineering
                      controllers like Google <strong>B4</strong> and Microsoft <strong>SWAN</strong> (Software-Driven
                      WAN) request &ldquo;steer 40 Gbps from Site A to Site B.&rdquo; The controller stores the
                      global topology and flow graph in its{' '}
                      <strong>Network Information Base (NIB)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Four Southbound Protocols &amp; Layer 1 Data-Plane Targets
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.28rem' }}>
                      <div>
                        <strong>OpenFlow:</strong> Programs Match–Action flow tables, counters, and{' '}
                        <code>Packet-In</code> traps on switches / <strong>Open vSwitch (OVS)</strong>.
                      </div>
                      <div>
                        <strong>P4Runtime:</strong> gRPC runtime for{' '}
                        <strong>P4 (Programming Protocol-independent Packet Processors)</strong> switch chips—table
                        schemas come from <code>P4Info</code> (auto-generated from the P4 code).
                      </div>
                      <div>
                        <strong>gNMI / NETCONF:</strong>{' '}
                        <strong>gRPC Network Management Interface (gNMI)</strong> &amp;{' '}
                        <strong>Network Configuration Protocol (NETCONF)</strong> manage{' '}
                        <strong>YANG (Yet Another Next Generation</strong> — hierarchical config data model)
                        settings and BGP peers.
                      </div>
                      <div>
                        <strong>OVSDB:</strong> <strong>Open vSwitch Database (OVSDB)</strong> configures virtual
                        bridges, ports, queues, and <strong>Virtual Extensible LAN (VXLAN</strong> — UDP-encapsulated
                        virtual network) tunnels.
                      </div>
                      <div style={{ color: 'var(--ok)', paddingTop: '0.1rem' }}>
                        <strong>Data-Plane Hardware:</strong>{' '}
                        <strong>ASICs (Application-Specific Integrated Circuits)</strong> with{' '}
                        <strong>TCAM (Ternary Content-Addressable Memory</strong> — 1-cycle{' '}
                        <code>0</code>/<code>1</code>/<code>*</code> wildcard lookup) plus host{' '}
                        <strong>SmartNICs / DPUs (Data Processing Units</strong> offloading network/crypto from host CPUs).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk top-to-bottom down the 3-layer stack in the diagram: <strong>Layer 3 (Application Plane)</strong>{' '}
                declares <em>what</em> the operator wants via Northbound REST/gRPC APIs; <strong>Layer 2 (Control
                Plane)</strong> maintains the global Network Information Base (NIB) and compiles intent into concrete
                per-switch state; and <strong>Layer 1 (Data Plane)</strong> executes line-rate forwarding on ASICs,
                host OVS bridges, or SmartNIC/DPU chips.
              </p>
              <p>
                A classic Principal-level distinction: <strong>OpenFlow does not create switch ports or VXLAN tunnels</strong>.
                That is why Open vSwitch (OVS) pairs two southbound protocols side-by-side:
              </p>
              <ul>
                <li>
                  <strong>OVSDB (RFC 7047):</strong> Structural management—create bridge <code>br-int</code>,
                  attach port <code>veth0</code>, configure VXLAN remote endpoint IP, set QoS queues.
                </li>
                <li>
                  <strong>OpenFlow:</strong> Forwarding pipeline—match packet headers on <code>br-int</code> and
                  rewrite, encapsulate, drop, or forward out ports.
                </li>
              </ul>
              <Callout kind="production" title="Modern Hybrid SDN: BGP + gNMI + P4Runtime">
                Hyperscalers rarely run pure OpenFlow on top-of-rack Clos switches anymore. Today&apos;s production
                switches commonly pair <strong>eBGP</strong> (underlay reachability) with{' '}
                <strong>gNMI/OpenConfig</strong> (YANG config + 100 ms telemetry streaming) and{' '}
                <strong>P4Runtime</strong> (custom fixed/programmable forwarding tables such as Google&apos;s{' '}
                <strong>PINS</strong> on SONiC).
              </Callout>
            </>
          ),
          terms: ['Northbound API', 'Southbound Protocol'],
          references: [
            {
              label: 'Network Configuration Protocol (NETCONF)',
              authors: 'Enns, R., Bjorklund, M., Schoenwaelder, J., & Bierman, A.',
              venue: 'IETF RFC 6241',
              year: 2011,
            },
            {
              label: 'The Open vSwitch Database Management Protocol',
              authors: 'Pfaff, B., & Davie, B.',
              venue: 'IETF RFC 7047',
              year: 2013,
            },
          ],
        },
        {
          id: 'sdn-end-to-end-worked-trace',
          title: 'Worked Trace: From Northbound Intent to Switch Data-Plane Packet',
          subtitle:
            'Tracing one Kubernetes policy through Northbound REST/gRPC, Controller NIB, Southbound OpenFlow FlowMod, and 1-cycle TCAM forwarding',
          tag: 'Concept · Worked Example',
          fragments: 0,
          takeaway:
            'Control-plane compilation happens once in milliseconds across Layers 3 -> 2 -> 1; once installed, millions of packets per second forward in nanoseconds inside switch silicon with zero controller contact.',
          visual: (
            <StateTrace
              title="End-to-End SDN Trace: Policy Intent -> FlowMod Install -> Line-Rate Data Packet"
              columns={['Layer / Component', 'State / Action', 'Latency & Plane']}
              steps={[
                {
                  label: '1. Northbound Intent (App -> Controller)',
                  summary: 'Kubernetes CNI calls controller REST/gRPC API to allow Tenant Blue TCP:443 traffic from 10.10.0.0/16 to 10.20.0.0/16.',
                  state: {
                    'Layer / Component': 'Layer 3 (CNI / TE App)',
                    'State / Action': 'Intent: allow(src=10.10/16, dst=10.20/16, tcp=443)',
                    'Latency & Plane': '~1 ms (Management/Northbound)',
                  },
                },
                {
                  label: '2. Controller NIB & Path Solver',
                  summary: 'Controller queries its Network Information Base (NIB), sees Spine-1 at 92% load vs. Spine-2 at 30%, and chooses Leaf-1 -> Spine-2 -> Leaf-4.',
                  state: {
                    'Layer / Component': 'Layer 2 (SDN Controller NIB)',
                    'State / Action': 'Selected path: Leaf-1 (port 24) -> Spine-2 -> Leaf-4',
                    'Latency & Plane': '~0.5 ms (Control Plane)',
                  },
                },
                {
                  label: '3. Southbound Rule Install (FlowMod)',
                  summary: 'Controller sends an OpenFlow FlowMod (OFPT_FLOW_MOD rule-install message) to Leaf-1 over TLS/TCP.',
                  status: 'ok',
                  state: {
                    'Layer / Component': 'Southbound (OpenFlow TLS)',
                    'State / Action': 'Match(in=1, dst=10.20/16, tcp=443) -> SetMAC(Spine-2), Out(24)',
                    'Latency & Plane': '~1 ms once at setup (Control Path)',
                  },
                },
                {
                  label: '4. Data-Plane Packet Hit (100 Gbps)',
                  summary: 'Actual HTTPS packet 10.10.1.5 -> 10.20.4.8:443 arrives on Leaf-1 port 1 and hits the TCAM entry in 1 clock cycle.',
                  status: 'ok',
                  state: {
                    'Layer / Component': 'Layer 1 (Leaf-1 ASIC TCAM)',
                    'State / Action': 'Match hit! Rewrite dst_MAC -> Out(port 24) (0 controller hops)',
                    'Latency & Plane': '~100 ns per packet (Data Plane)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Use this 4-step trace to anchor the timescale separation at the heart of SDN:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–3 (Control Path, milliseconds):</strong> Happen <em>proactively</em> when a tenant
                  policy changes or a link fails. The application expresses intent (Step 1), the controller computes
                  the path from its global NIB (Step 2), and the Southbound protocol installs wildcard Match–Action
                  rules into switch hardware (Step 3).
                </li>
                <li>
                  <strong>Step 4 (Data Path, nanoseconds):</strong> Every arriving packet matching{' '}
                  <code>10.20.0.0/16</code> on TCP port <code>443</code> executes directly inside Leaf-1&apos;s ASIC
                  TCAM at 100 Gbps—never waking up the controller!
                </li>
              </ul>
              <Callout kind="invariant" title="Proactive Wildcard Setup vs. Reactive Per-Flow Traps">
                Because Step 3 installs a coarse <code>/16</code> wildcard rule ahead of time, 100,000 concurrent HTTPS
                connections all hit that single Step 4 hardware entry. Next, Section 8.1.2 opens up how multi-table
                TCAM pipelines evaluate those rules and what happens when switches instead trap misses back to the
                controller.
              </Callout>
            </>
          ),
          terms: ['Northbound API', 'Southbound Protocol', 'Network Information Base (NIB)'],
        },
      ],
    },
    {
      id: 'openflow-match-action-internals',
      number: '8.1.2',
      title: 'OpenFlow Match–Action Pipelines, TCAM Rules & Reactive Traps',
      depth: 'mechanism',
      summary:
        'Trace multi-table OpenFlow Match–Action pipelines backed by Ternary Content-Addressable Memory (TCAM), derive reactive Packet-In saturation and cross-product rule-explosion bounds, and debug wildcard priority bugs.',
      prerequisites: ['Section 8.1.1 (3-Layer SDN & OpenFlow)'],
      terms: [
        'OpenFlow Match–Action',
        'Ternary Content-Addressable Memory (TCAM)',
        'Packet-In Reactive Bottleneck',
        'Proactive Rule Installation',
      ],
      slides: [
        {
          id: 'openflow-multi-table-tcam',
          title: 'OpenFlow Multi-Table Match–Action & TCAM Ternary Matching',
          subtitle:
            'Stepping Access Control Lists (ACLs), Virtual Extensible LAN (VXLAN) headers, and Longest Prefix Match (LPM) routes through Ternary Content-Addressable Memory (TCAM) tables',
          tag: 'Mechanism · Pipeline',
          fragments: 0,
          takeaway:
            'OpenFlow pipelines match packets across sequential tables in 1-cycle TCAM hardware, passing cross-stage context via Metadata and deferring packet edits to an accumulated Action Set.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <OpenFlowMultiTableSvg />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.6rem 0.85rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <strong>Hardware Key (SRAM vs. TCAM):</strong> Exact MAC (Media Access Control) lookups use fast{' '}
                <strong>SRAM (Static RAM)</strong> hash tables, while wildcard ACLs and{' '}
                <strong>LPM (Longest Prefix Match)</strong> routes use{' '}
                <strong>TCAM (Ternary Content-Addressable Memory)</strong>—storing <code>0</code>/<code>1</code>/
                <code>*</code> (don&apos;t care) per bit to match every rule in parallel in 1 clock cycle (returning
                the highest numeric priority). Packets carry <strong>VNI (VXLAN Network Identifier)</strong> tunnel
                IDs and decrement <strong>TTL (Time To Live)</strong> in the Action Set.
              </div>
              <StateTrace
                title="Worked Packet Trace: Multi-Table OpenFlow Pipeline (Tenant VXLAN + L3 Route)"
                columns={['Pipeline Register', 'Value After Stage', 'Hardware Effect']}
                steps={[
                  {
                    label: 'Arrival (Port 1)',
                    summary: 'Packet enters ingress port 1 from VM-A (Tenant Blue) destined to 10.20.4.8:443.',
                    state: {
                      'Packet Headers': 'eth(aa:11->gw) | ipv4(10.10.1.5->10.20.4.8) | tcp(443)',
                      'Metadata Reg': '0x0000 (unset)',
                      'Action Set': '[]',
                      'Current Table': 'Table 0 (Ingress ACL)',
                    },
                  },
                  {
                    label: 'Table 0 Match (ACL)',
                    summary: 'TCAM matches in_port=1, tcp_dst=443 at Priority 200; stamps Tenant ID into Metadata.',
                    status: 'ok',
                    state: {
                      'Packet Headers': 'eth(aa:11->gw) | ipv4(10.10.1.5->10.20.4.8) | tcp(443)',
                      'Metadata Reg': '0x0042 (Tenant Blue)',
                      'Action Set': '[Write-Action: allow]',
                      'Current Table': 'Goto Table 1 (L2 / VXLAN)',
                    },
                  },
                  {
                    label: 'Table 1 Match (Overlay)',
                    summary: 'Matches Metadata=0x0042, dst_MAC=gw; queues VXLAN Virtual Network Identifier (VNI) 5001 encap.',
                    state: {
                      'Packet Headers': 'eth(aa:11->gw) | ipv4(10.10.1.5->10.20.4.8) | tcp(443)',
                      'Metadata Reg': '0x0042 (Tenant Blue)',
                      'Action Set': '[Push-VXLAN(VNI=5001)]',
                      'Current Table': 'Goto Table 2 (L3 LPM)',
                    },
                  },
                  {
                    label: 'Table 2 Match (L3 LPM) & Execute',
                    summary: 'TCAM Longest Prefix Match on 10.20.4.0/24 selects nexthop Leaf-9; executes Action Set at egress.',
                    status: 'ok',
                    state: {
                      'Packet Headers': 'OuterEth | OuterIP(->Leaf9) | VXLAN(5001) | InnerPkt',
                      'Metadata Reg': '0x0042 (Tenant Blue)',
                      'Action Set': 'Executed -> Output Port 24 (Uplink)',
                      'Current Table': 'Pipeline Complete (Line Rate)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through the pipeline diagram and packet trace above:
              </p>
              <ol>
                <li>
                  <strong>Table 0 (Ingress ACL):</strong> Matches source IP and destination port in TCAM at Priority
                  200, stamps Tenant Blue (<code>0x0042</code>) into the switch&apos;s internal{' '}
                  <code>Metadata</code> register, and jumps via <code>Goto Table 1</code>.
                </li>
                <li>
                  <strong>Table 1 (L2 / VXLAN):</strong> Matches <code>Metadata=0x0042</code> and gateway MAC, then
                  queues <code>Push-VXLAN(VNI=5001)</code> into the deferred <code>Action Set</code> before jumping to
                  Table 2.
                </li>
                <li>
                  <strong>Table 2 (L3 LPM Route) &amp; Execute:</strong> Matches <code>10.20.4.0/24</code> via
                  Longest Prefix Match (LPM), selects nexthop Leaf-9, and executes the accumulated Action Set at
                  egress (rewrite MAC, decrement TTL, push VXLAN header, output port 24).
                </li>
              </ol>
              <p>
                Why does hardware rely on <strong>Ternary Content-Addressable Memory (TCAM)</strong> for wildcard rules?
                Standard Static RAM (SRAM) hashes exact keys (e.g., an exact MAC address) in O(1), but cannot match
                arbitrary bitmasks like <code>10.20.0.0/16</code> alongside <code>tcp_dst=443</code> in one lookup.
                TCAM stores three states per bit cell—<code>0</code>, <code>1</code>, and <code>*</code> (don&apos;t care)—and
                compares the packet key against <em>every</em> rule in parallel in a single clock cycle, returning the{' '}
                <strong>highest-priority</strong> match. Splitting ACLs and routes across tables yields{' '}
                <code>1,000 + 1,000 = 2,000</code> entries instead of a <code>1,000,000</code>-entry cross-product!
              </p>
              <Callout kind="pitfall" title="TCAM Silicon Tradeoff & Priority Overlap Bugs">
                TCAM requires ~10–16 transistors per bit cell (vs. 6 for SRAM), making it ~10x more expensive, smaller
                (often 16K–128K wildcard entries per switch ASIC), and higher power than SRAM. Worse, if an operator
                inserts a broad allow rule at <code>Priority 500</code> above a specific deny rule at{' '}
                <code>Priority 100</code>, TCAM silently returns the higher priority match—creating subtle ACL bypasses!
              </Callout>
            </>
          ),
          terms: ['OpenFlow Match–Action', 'Ternary Content-Addressable Memory (TCAM)'],
          references: [
            {
              label: 'OpenFlow Switch Specification (Version 1.3 / 1.5 Multi-Table Pipeline)',
              authors: 'Open Networking Foundation (ONF)',
              venue: 'ONF Technical Specification',
              year: 2015,
            },
          ],
        },
        {
          id: 'reactive-vs-proactive-tcam-math',
          title: 'Reactive Packet-In Bottleneck vs. Proactive Rule Installation',
          subtitle:
            'Quantifying control-plane saturation under SYN bursts and single-table cross-product TCAM rule explosion',
          tag: 'Mechanism · Cost Bounds',
          fragments: 0,
          takeaway:
            'Reactive Packet-In traps turn the controller into a per-flow bottleneck vulnerable to Denial-of-Service (DoS); production SDN installs proactive wildcard rules across decomposed multi-table pipelines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Reactive OpenFlow Slow-Path (Packet-In) vs. Proactive Fast-Path"
                actors={[
                  { id: 'host', label: 'Sender VM', sublabel: '10.1.0.5' },
                  { id: 'sw', label: 'OpenFlow Switch', sublabel: 'TCAM Miss' },
                  { id: 'ctrl', label: 'SDN Controller', sublabel: 'TCP / TLS Channel' },
                ]}
                steps={[
                  {
                    from: 'host',
                    to: 'sw',
                    label: '1. SYN Packet (new 5-tuple)',
                    detail: 'Packet arrives at switch ingress; TCAM lookup returns table-miss.',
                    cost: '~100 ns',
                  },
                  {
                    from: 'sw',
                    to: 'ctrl',
                    label: '2. OFPT_PACKET_IN (miss)',
                    detail: 'Switch buffers or truncates packet (e.g., 128 B) and sends OpenFlow Packet-In over TCP/TLS.',
                    cost: '0.5–5 ms',
                    kind: 'fault',
                  },
                  {
                    from: 'ctrl',
                    to: 'ctrl',
                    label: '3. Policy + Shortest Path Compute',
                    detail: 'Controller validates ACLs, resolves destination MAC / VTEP (VXLAN Tunnel Endpoint), and builds FlowMod (OpenFlow rule-install) entries.',
                    cost: '0.2–2 ms',
                  },
                  {
                    from: 'ctrl',
                    to: 'sw',
                    label: '4. OFPT_FLOW_MOD + PACKET_OUT',
                    detail: 'FlowMod installs the rule in switch TCAM and releases the buffered SYN packet; subsequent packets hit TCAM.',
                    cost: '1–10 ms total',
                    kind: 'return',
                  },
                ]}
              />
              <Derivation
                title="Worked Sizing Bounds: Reactive Control-Plane Collapse & Single-Table TCAM Explosion"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Reactive Packet-In control-plane bottleneck (Denial-of-Service [DoS] exposure)',
                    tex: 'R_{\\text{max}} = \\min\\!\\left(\\frac{C_{\\text{ctrl}}}{B_{\\text{pktIn}}},\\; \\mu_{\\text{FlowMod}}\\right) \\ll R_{\\text{line}}',
                    note: 'A 100 Gbps port at 64-byte packets arrives at 148.8 Mpps. A controller handling 200k FlowMods/s saturates at just 0.13% of line rate—making reactive traps an easy Denial-of-Service (DoS) target!',
                  },
                  {
                    label: 'Single-table cross-product rule explosion',
                    tex: 'N_{\\text{single}} = |\\text{SrcACL}| \\times |\\text{DstPrefix}| \\times |\\text{Tenant}|',
                    note: 'With 500 source ACL rules × 2,000 destination L3 prefixes × 10 tenants, a single flat OpenFlow table demands 10,000,000 TCAM entries (impossible on 64K-entry ASICs!).',
                  },
                  {
                    label: 'Multi-table pipeline additive bound',
                    tex: 'N_{\\text{multi}} = |\\text{SrcACL}| + |\\text{DstPrefix}| + |\\text{Tenant}| = 500 + 2{,}000 + 10 = 2{,}510',
                    note: 'Decomposing into Table 0 (Tenant), Table 1 (ACL), Table 2 (L3 LPM) via Metadata reduces rules by 3,984×—fitting cleanly in hardware.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Early academic SDN demos (2008–2011) showcased <strong>reactive</strong> forwarding: install zero rules
                at boot, trap the first packet of every flow to the controller via <code>Packet-In</code>, and let the
                controller install a microflow rule. In production, reactive forwarding fails catastrophically:
              </p>
              <ul>
                <li>
                  <strong>Port scans / SYN floods:</strong> An attacker spoofing 100,000 random source ports/IPs per second
                  triggers 100,000 <code>Packet-In</code> misses/s, pegging the controller CPU and overflowing the switch&apos;s
                  tiny packet-in buffer—starving legitimate control-plane healthchecks!
                </li>
                <li>
                  <strong>Tail latency:</strong> Even without attacks, the first SYN of every RPC pays a 2–15 ms round-trip
                  to the remote controller (1000x slower than a datacenter RTT of 10–50 µs!).
                </li>
              </ul>
              <Callout kind="production" title="How Real Production SDN Solves Both">
                Production SDN platforms (Google B4, AWS Nitro, OVN) run <strong>proactive</strong> rule installation:
                controllers push coarse prefix/tenant wildcard rules <em>before</em> packets arrive, and use local host
                agents (<code>ovn-controller</code>) or hardware flow caches so data-plane packets never wait on a remote WAN
                controller.
              </Callout>
            </>
          ),
          terms: ['Packet-In Reactive Bottleneck', 'Proactive Rule Installation'],
        },
        {
          id: 'tcam-wildcard-priority-check',
          title: 'Retrieval Check: OpenFlow TCAM Priority, Wildcards & Reactive Stalls',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Flat single-table rules multiply TCAM consumption, higher priority wildcards shadow lower-priority rules, and reactive Packet-In traps collapse under spoofed flow floods.',
          visual: (
            <CheckQuestion
              scenario="An operator configures a flat single-table OpenFlow switch with Priority 100: (src_ip=10.0.0.0/8 -> allow & output:2) and Priority 50: (src_ip=10.9.9.9, tcp_dst=22 -> drop). All unmatched flows trigger reactive OFPT_PACKET_IN to a single controller. During a port-scan sending 80,000 random UDP dst_port packets/s from 10.9.9.9, SSH from 10.9.9.9 still succeeds AND legitimate new connections stall."
              prompt="Which pair of mechanisms explains why the SSH drop rule failed AND why legitimate new connections stalled?"
              options={[
                {
                  id: 'a',
                  label: 'TCAM returns highest-priority match (100 shadows 50), and 80k/s misses saturate reactive Packet-In',
                  detail: 'Higher numeric priority wins regardless of prefix specificity; reactive table-miss floods overwhelm the controller channel.',
                },
                {
                  id: 'b',
                  label: 'TCAM always picks longest-prefix match first, and OpenFlow cannot filter TCP port 22',
                  detail: 'OpenFlow matches Layer 4 ports, and priority overrides prefix length in TCAM.',
                },
                {
                  id: 'c',
                  label: 'Multi-table Metadata overflowed, and OVSDB automatically deleted all drop rules',
                  detail: 'OVSDB manages bridges/ports, not per-packet TCAM priority evaluation.',
                },
                {
                  id: 'd',
                  label: 'BGP Resource Public Key Infrastructure (RPKI) invalidated 10.0.0.0/8, forcing switches into headless fail-standalone mode',
                  detail: 'RPKI (Resource Public Key Infrastructure) cryptographically validates internet BGP route origins, not local OpenFlow TCAM priorities.',
                },
              ]}
              correctId="a"
              explanation="Unlike an IP Longest-Prefix-Match (LPM) routing table where /32 beats /8 automatically, an OpenFlow TCAM table evaluates entries strictly by numeric priority: Priority 100 (10.0.0.0/8 -> allow) matched 10.9.9.9 first and shadowed the Priority 50 drop rule! Meanwhile, the 80,000 spoofed UDP flows missed both rules and hammered the single controller with reactive Packet-In traps, starving legitimate flow installations. Fix: decompose ACLs into Table 0 (with higher priority on specific denies) and pre-install proactive default/wildcard drops."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two failure mechanisms step by step:
              </p>
              <ol>
                <li>
                  <strong>Why SSH from 10.9.9.9 was allowed:</strong> Because <code>10.9.9.9</code> falls inside{' '}
                  <code>10.0.0.0/8</code>, both rules match the SSH packet in parallel inside TCAM. Unlike a routing
                  LPM table where <code>/32</code> beats <code>/8</code> automatically, OpenFlow TCAM returns the rule
                  with the highest <em>numeric priority</em>—so <code>Priority 100</code> shadows the specific{' '}
                  <code>Priority 50</code> drop rule!
                </li>
                <li>
                  <strong>Why legitimate new flows stalled:</strong> The 80,000 random UDP packets/s miss both rules
                  and trigger <code>OFPT_PACKET_IN</code> traps up to the single controller, saturating its{' '}
                  <code>FlowMod</code> budget so new legitimate connections time out.
                </li>
                <li>
                  <strong>Why the other options fail:</strong> Option B confuses LPM routing with TCAM priority;
                  Option C confuses OVSDB (port/bridge management) with TCAM rule evaluation; Option D misattributes
                  local switch ACLs to internet BGP RPKI route validation.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'distributed-sdn-controllers',
      number: '8.1.3',
      title: 'Physically Distributed SDN Controllers, Raft NIB & Survivability',
      depth: 'internals',
      summary:
        'Explain why logically centralized SDN controllers must be physically distributed (ONOS, OpenDaylight, OVN), contrast Raft strong consistency vs. gossip eventual consistency on the Network Information Base (NIB), and design headless data-plane survivability.',
      prerequisites: ['Section 8.1.2 (OpenFlow Control Channels)'],
      terms: [
        'Network Information Base (NIB)',
        'Open Network Operating System (ONOS)',
        'Open Virtual Network (OVN)',
        'Headless Data-Plane Survivability',
      ],
      slides: [
        {
          id: 'logically-centralized-physically-distributed',
          title: 'Why "Logically Centralized" Must Be Physically Distributed',
          subtitle:
            'Scaling throughput and fault tolerance across Open Network Operating System (ONOS), OpenDaylight (ODL), and Open Virtual Network (OVN)',
          tag: 'Internals · Distributed Control',
          fragments: 2,
          takeaway:
            'A single SDN controller process is a single point of failure and scale bottleneck; production controllers shard switch mastership across clusters backed by Raft-replicated databases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DistributedControllerClusterSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. ONOS &amp; OpenDaylight (ODL): Sharded Mastership
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In <strong>Open Network Operating System (ONOS)</strong> and{' '}
                      <strong>OpenDaylight (ODL)</strong>, switches connect to multiple controller nodes
                      for redundancy, but <strong>exactly one Master</strong> controls each switch at a
                      time (determined via <strong>Raft</strong> — a distributed consensus protocol ensuring a
                      majority quorum of nodes agree on one authoritative leader and state log). If Node 1
                      crashes, Node 2 promotes from <code>EQUAL/SLAVE</code> to <code>MASTER</code> in &lt;100 ms.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Open Virtual Network (OVN): NB/SB Raft + Local Agents
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Kubernetes/OpenStack SDN (<code>OVN</code>) splits state into a{' '}
                      <strong>Northbound DB</strong> (logical switches, routers, ACLs) and a{' '}
                      <strong>Southbound DB</strong> (compiled logical flows + port bindings), both
                      replicated via <strong>3- or 5-node Raft</strong>. Crucially,{' '}
                      <code>ovn-controller</code> runs on <em>every hypervisor</em> to compile Southbound
                      flows into local OVS OpenFlow rules—offloading flow compilation to the edge!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the architectural elegance of <strong>OVN</strong> (and VMware NSX / Google Andromeda):
                instead of one central controller pushing millions of physical OpenFlow rules over the network to
                every host, the central Raft cluster stores compact <em>logical</em> flows (e.g., &ldquo;Logical
                Switch LS1 routes 10.0.0.0/24&rdquo;), and each compute host&apos;s local{' '}
                <code>ovn-controller</code> daemon expands only the flows relevant to VMs/Pods currently scheduled
                on that host!
              </p>
              <Callout kind="pitfall" title="OVN Southbound DB Scaling Cliff at >1,500 Nodes">
                When 2,000+ Kubernetes nodes subscribe via OVSDB JSON-RPC to one central Raft-replicated Southbound
                DB, every pod churn event broadcasts updates to thousands of clients—causing Raft leader CPU spikes
                and JSON parsing stalls. Production deployments mitigate this with <strong>OVN-IC</strong> (interconnect
                per-AZ shards), <code>monitor-all</code> tuning, or eBPF-native CNIs like Cilium.
              </Callout>
            </>
          ),
          terms: ['Network Information Base (NIB)', 'Open Network Operating System (ONOS)', 'Open Virtual Network (OVN)'],
          references: [
            {
              label: 'ONOS: Towards an Open, Distributed SDN OS',
              authors: 'Berde, P., Gerola, M., Hart, J., Higuchi, Y., Kobayashi, M., Koide, T., Lantz, B., O’Connor, B., Radoslavov, P., Snow, W., & Parulkar, G.',
              venue: 'ACM SIGCOMM Workshop on Hot Topics in Software Defined Networking (HotSDN)',
              year: 2014,
            },
            {
              label: 'Network Virtualization in Multi-tenant Datacenters (VMware NVP)',
              authors: 'Koponen, T., Amidon, K., Balland, P., Casado, M., Chanda, A., Fulton, B., Ganichev, I., Gross, J., Ingram, P., Jackson, E., et al.',
              venue: 'USENIX NSDI',
              year: 2014,
            },
          ],
        },
        {
          id: 'consistency-split-brain-headlessness',
          title: 'Strong vs. Eventual NIB Consistency, Split-Brain & Headless Survivability',
          subtitle:
            'Applying CAP tradeoffs, OpenFlow generation-ID fencing, and fail-secure vs. fail-standalone survival modes',
          tag: 'Internals · Consistency & Faults',
          fragments: 2,
          takeaway:
            'Use Raft strong consistency for ownership/intent, eventual gossip for telemetry, OpenFlow generation_id to fence split-brain zombies, and proactive flows so data planes survive headless.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SplitBrainAndHeadlessSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. Strong vs. Eventual NIB Consistency (CAP Tradeoffs) &amp; Fencing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Under the <strong>CAP (Consistency, Availability, Partition tolerance)</strong> theorem, a
                      partitioned control cluster must choose between strict agreement and accepting writes on both
                      sides. <strong>Strong (Raft):</strong> Mastership, tenant ACLs, and IP allocations require
                      quorum agreement so two controllers never issue contradictory routes. OpenFlow enforces a
                      monotonic <code>generation_id</code> in <code>OFPT_ROLE_REQUEST</code>: switches reject stale
                      zombies immediately! <strong>Eventual (Gossip):</strong> Port byte counters and link telemetry
                      tolerate stale reads to stay available under partitions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Headless Data-Plane Survivability &amp; Fail-Mode Traps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When the controller cluster goes dark, switches retain proactive flows (
                      <code>hard_timeout=0</code>) and forward existing workloads seamlessly—unless
                      misconfigured! In OVS, <code>fail-mode=standalone</code> deletes SDN rules on
                      controller disconnect and reverts to a dumb L2 learning switch (causing broadcast storms
                      and tenant ACL bypasses!). Cloud SDN must always run <code>fail-mode=secure</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think carefully about what happens during a <strong>control-plane blackout</strong>:
              </p>
              <ul>
                <li>
                  <strong>With proactive rules + <code>fail-mode=secure</code>:</strong> Existing VMs, pods, and
                  established BGP/WAN tunnels keep running at 100% line rate for hours while operators repair the
                  controller cluster (&ldquo;headless survivability&rdquo;). Only <em>new</em> topology mutations
                  (booting a new VM, migrating an IP) wait for Raft quorum recovery.
                </li>
                <li>
                  <strong>With <code>fail-mode=standalone</code>:</strong> OVS strips all VXLAN/ACL flows after 3x
                  echo-request probe timeouts (~15 seconds) and floods packets across ports as a normal L2 switch—a
                  catastrophic security breach in multi-tenant clouds!
                </li>
              </ul>
              <Callout kind="invariant" title="Separating Failure Domains (Out-of-Band Control Network)">
                Never let SDN controller traffic share an unprioritized queue with tenant data bursts. If an in-band
                tenant elephant flow drops OpenFlow/OVSDB keepalives, controllers falsely declare healthy switches dead
                and trigger cascading mastership failovers across the cluster!
              </Callout>
            </>
          ),
          terms: ['Headless Data-Plane Survivability', 'Network Information Base (NIB)'],
        },
        {
          id: 'controller-consistency-check',
          title: 'Retrieval Check: Distributed Controller Partitions & Headless Survival',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.3',
          fragments: 0,
          takeaway:
            'Data planes with proactive flows and fail-mode=secure survive controller quorum loss uninterrupted for existing traffic, while Raft minority partitions block new state commits.',
          visual: (
            <CheckQuestion
              scenario="A 3-node OVN Southbound Raft cluster loses 2 nodes during a management-plane switch reboot. Compute Node 7 is running 40 existing pods using proactive OVS rules (hard_timeout=0, fail-mode=secure), and Kubernetes tries to schedule Pod #41 onto Node 7."
              prompt="What happens to traffic for the 40 existing pods vs. Pod #41 during the quorum outage?"
              options={[
                {
                  id: 'a',
                  label: 'All 40 existing pods immediately lose connectivity because OVS deletes rules after 15 seconds',
                  detail: 'Only fail-mode=standalone wipes SDN rules on controller disconnect; fail-mode=secure preserves proactive flows.',
                },
                {
                  id: 'b',
                  label: 'The remaining 1 Raft node elects itself leader and provisions Pod #41 with zero delay',
                  detail: 'A 1-of-3 minority cannot form a Raft majority quorum (requires 2 of 3 nodes).',
                },
                {
                  id: 'c',
                  label: 'OVS switches automatically fall back to OSPF and assign Pod #41 an IP via ARP flooding',
                  detail: 'OVS bridges do not run OSPF or allocate Kubernetes pod IPs independently.',
                },
                {
                  id: 'd',
                  label: 'The 40 existing pods keep forwarding uninterrupted, while Pod #41 blocks waiting for Raft quorum',
                  detail: 'Headless data-plane survivability keeps existing proactive flows alive; new Southbound writes require 2/3 quorum.',
                },
              ]}
              correctId="d"
              explanation="Because Compute Node 7 already holds proactive OpenFlow rules (hard_timeout=0) and runs in fail-mode=secure, existing flows across the 40 running pods continue forwarding at full speed with zero control-plane dependency (headless survivability). However, the surviving 1-of-3 Raft node cannot commit Pod #41's new port-binding and logical flows until at least 2 of 3 nodes reconnect to restore Raft quorum."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the partition scenario cleanly:
              </p>
              <ol>
                <li>
                  <strong>Existing 40 pods (Data Plane):</strong> Node 7 already holds proactive OpenFlow rules with{' '}
                  <code>hard_timeout=0</code> (they do not expire on a timer) and runs in{' '}
                  <code>fail-mode=secure</code>. Even when all controllers vanish, OVS leaves existing rules intact so
                  all 40 pods keep forwarding uninterrupted at line rate (&ldquo;headless survivability&rdquo;).
                  Option A only happens under the dangerous <code>fail-mode=standalone</code> misconfiguration, and
                  Option C is false because OVS bridges do not autonomously run OSPF.
                </li>
                <li>
                  <strong>New Pod #41 (Control Plane):</strong> A 3-node Raft cluster requires a majority quorum of{' '}
                  <code>⌊3/2⌋ + 1 = 2</code> nodes to elect a leader and commit writes. With 2 nodes down, the single
                  surviving node is a 1-of-3 minority (ruling out Option B), so Pod #41&apos;s new port binding and
                  logical flow writes block until at least one peer rejoins.
                </li>
              </ol>
              <Callout kind="invariant" title="Graceful Degradation Under Control Blackout">
                This exact property—<em>control-plane outage degrades agility (new mutations), not availability
                (existing dataplane forwarding)</em>—is the #1 operational invariant distinguishing production cloud SDN
                from fragile reactive prototypes.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
