import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { SwitchArpLearningLab } from './labs/SwitchArpLearningLab';

function HubVsSwitchSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a Layer 1 Hub with one shared collision domain versus a Layer 2 Switch with per-port isolated full-duplex links"
    >
      {/* Left: Repeater Hub */}
      <rect x="12" y="10" width="356" height="178" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="190" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Layer 1 Repeater Hub (Obsolete)
      </text>
      <text x="190" y="48" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        1 Shared Collision Domain · Half-Duplex · Dumb Electrical Bus
      </text>

      {/* Hub Box */}
      <rect x="136" y="84" width="108" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="190" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        L1 Hub
      </text>

      {/* Hosts around Hub */}
      <rect x="28" y="64" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="60" y="84" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host A
      </text>
      <rect x="28" y="120" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="60" y="140" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host B
      </text>
      <rect x="288" y="64" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="320" y="84" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host C
      </text>
      <rect x="288" y="120" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="320" y="140" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host D
      </text>

      {/* Colliding signals */}
      <line x1="92" y1="80" x2="136" y2="98" stroke="var(--danger)" strokeWidth="2" />
      <line x1="92" y1="136" x2="136" y2="112" stroke="var(--danger)" strokeWidth="2" />
      <line x1="244" y1="98" x2="288" y2="80" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="244" y1="112" x2="288" y2="136" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />

      <text x="190" y="172" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--danger)">
        If A &amp; B talk together → COLLISION! Shared 1× link
      </text>

      {/* Right: L2 Switch */}
      <rect x="392" y="10" width="376" height="178" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="580" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Layer 2 Self-Learning Switch (Modern Ethernet)
      </text>
      <text x="580" y="48" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Dedicated Collision Domain per Port · Full-Duplex · Non-Blocking Fabric
      </text>

      {/* Switch Box */}
      <rect x="498" y="76" width="164" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="580" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        L2 Switch ASIC
      </text>
      <text x="580" y="116" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--ok)">
        A→P1 · B→P2 · C→P3 · D→P4
      </text>

      {/* Hosts around Switch */}
      <rect x="408" y="64" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="440" y="84" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host A
      </text>
      <rect x="408" y="120" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="440" y="140" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host B
      </text>
      <rect x="688" y="64" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="720" y="84" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host C
      </text>
      <rect x="688" y="120" width="64" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="720" y="140" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Host D
      </text>

      {/* Simultaneous parallel unicast flows */}
      <line x1="472" y1="80" x2="498" y2="94" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="662" y1="94" x2="688" y2="80" stroke="var(--accent)" strokeWidth="2.4" />

      <line x1="472" y1="136" x2="498" y2="116" stroke="var(--purple)" strokeWidth="2.4" />
      <line x1="662" y1="116" x2="688" y2="136" stroke="var(--purple)" strokeWidth="2.4" />

      <text x="580" y="172" textAnchor="middle" fontSize="9.1" fontWeight="650" fill="var(--ok)">
        A→C &amp; B→D run at full 10 Gbps each in parallel! Zero collisions.
      </text>
    </svg>
  );
}

function BroadcastStormSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three switches wired in a physical loop causing an infinite Layer 2 broadcast storm because Ethernet frames have no TTL field"
    >
      {/* Host A */}
      <rect x="18" y="80" width="128" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="82" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Host A (AA:01)
      </text>
      <text x="82" y="122" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--warn)">
        1 ARP Broadcast →
      </text>

      <line x1="146" y1="109" x2="210" y2="109" stroke="var(--warn)" strokeWidth="2.5" />
      <polygon points="212,109 202,104 202,114" fill="var(--warn)" />

      {/* SW-1 */}
      <rect x="212" y="78" width="124" height="62" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="274" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        SW-1
      </text>
      <text x="274" y="119" textAnchor="middle" fontSize="8.6" className="mono" fill="var(--danger)">
        CPU 100% · Flapping!
      </text>
      <text x="274" y="132" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text-muted)">
        AA:01 ↔ P2 / P3
      </text>

      {/* SW-2 (Top Right) */}
      <rect x="440" y="18" width="124" height="56" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="502" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        SW-2
      </text>
      <text x="502" y="59" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--danger)">
        Floods both ways!
      </text>

      {/* SW-3 (Bottom Right) */}
      <rect x="440" y="144" width="124" height="56" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="502" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        SW-3
      </text>
      <text x="502" y="185" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--danger)">
        Floods both ways!
      </text>

      {/* Triangle Loop Links */}
      <line x1="336" y1="92" x2="440" y2="54" stroke="var(--danger)" strokeWidth="2.5" />
      <line x1="336" y1="126" x2="440" y2="164" stroke="var(--danger)" strokeWidth="2.5" />
      <line x1="502" y1="74" x2="502" y2="144" stroke="var(--danger)" strokeWidth="3" strokeDasharray="6 3" />

      {/* Spinning loop badges */}
      <rect x="372" y="96" width="118" height="26" rx="13" fill="var(--danger)" />
      <text x="431" y="113" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
        ∞ LOOP · NO TTL!
      </text>

      {/* Explanation Card on Right */}
      <rect x="574" y="16" width="196" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="672" y="37" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Why a Simple Loop Melts Down
      </text>
      <text x="585" y="59" fontSize="8.5" className="mono" fill="var(--text-secondary)">
        1 ARP → 2 immortal copies
      </text>
      <text x="585" y="75" fontSize="8.5" className="mono" fill="var(--warn)">
        (CW + CCW orbiting forever!)
      </text>
      <text x="585" y="96" fontSize="8.5" className="mono" fill="var(--danger)">
        + MAC flapping → unicast floods
      </text>
      <text x="585" y="113" fontSize="8.5" className="mono" fill="var(--danger)" fontWeight="700">
        + Every new ARP adds +2 copies
      </text>
      <text x="585" y="135" fontSize="8.6" fill="var(--text-muted)">
        Degree ≥ 3 intersecting loops
      </text>
      <text x="585" y="148" fontSize="8.6" fill="var(--text-muted)">
        multiply 2ⁿ per hop; even a
      </text>
      <text x="585" y="161" fontSize="8.6" fill="var(--text-muted)">
        simple triangle hits 100% link
      </text>
      <text x="585" y="176" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        saturation with ZERO TTL!
      </text>
    </svg>
  );
}

function StpTriangleSvg() {
  return (
    <svg
      viewBox="0 0 280 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 280, margin: '0 auto' }}
      role="img"
      aria-label="Three-switch STP triangle topology labeling Root Bridge SW-1, Root Ports, Designated Ports, IEEE 1GbE link cost 4, and Blocked Port on SW-3"
    >
      {/* Root Bridge SW-1 */}
      <rect x="64" y="10" width="152" height="48" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="140" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        SW-1 · ROOT BRIDGE
      </text>
      <text x="140" y="46" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text-secondary)">
        ID 4096:01 · All Ports DP
      </text>

      {/* SW-2 (Bottom Left) */}
      <rect x="10" y="144" width="114" height="50" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="67" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        SW-2
      </text>
      <text x="67" y="179" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text-muted)">
        ID 32768:02
      </text>
      <text x="67" y="190" textAnchor="middle" fontSize="8" fill="var(--accent)">
        Wins tie (MAC 02 &lt; 03)
      </text>

      {/* SW-3 (Bottom Right) */}
      <rect x="156" y="144" width="114" height="50" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="213" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        SW-3
      </text>
      <text x="213" y="179" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text-muted)">
        ID 32768:03
      </text>
      <text x="213" y="190" textAnchor="middle" fontSize="8" fill="var(--danger)">
        Blocks port toward SW-2
      </text>

      {/* Link SW-1 <-> SW-2 (Active) */}
      <line x1="108" y1="58" x2="67" y2="144" stroke="var(--ok)" strokeWidth="2.4" />
      <rect x="85" y="66" width="24" height="15" rx="3" fill="var(--ok)" />
      <text x="97" y="77" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
        DP
      </text>
      <rect x="57" y="122" width="24" height="15" rx="3" fill="var(--accent)" />
      <text x="69" y="133" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
        RP
      </text>
      <text x="48" y="102" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text-muted)">
        Cost 4
      </text>

      {/* Link SW-1 <-> SW-3 (Active) */}
      <line x1="172" y1="58" x2="213" y2="144" stroke="var(--ok)" strokeWidth="2.4" />
      <rect x="171" y="66" width="24" height="15" rx="3" fill="var(--ok)" />
      <text x="183" y="77" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
        DP
      </text>
      <rect x="199" y="122" width="24" height="15" rx="3" fill="var(--accent)" />
      <text x="211" y="133" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
        RP
      </text>
      <text x="232" y="102" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text-muted)">
        Cost 4
      </text>

      {/* Link SW-2 <-> SW-3 (Blocked!) */}
      <line x1="124" y1="168" x2="156" y2="168" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="4 3" />
      <rect x="116" y="149" width="22" height="14" rx="3" fill="var(--ok)" />
      <text x="127" y="159" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#fff">
        DP
      </text>
      <rect x="136" y="172" width="38" height="15" rx="3" fill="var(--danger)" />
      <text x="155" y="183" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#fff">
        BLK ✕
      </text>

      {/* Legend */}
      <rect x="10" y="203" width="260" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="219" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text-secondary)">
        IEEE Cost: 100M=19 · 1G=4 · 10G=2 · DP/RP/BLK
      </text>
    </svg>
  );
}

function LacpMlagSvg() {
  return (
    <svg
      viewBox="0 0 780 194"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Dual-homed server using LACP 802.1AX bonded active-active across two Top-of-Rack switches joined by an MLAG Peer-Link plus LLDP neighbor discovery"
    >
      {/* Logical MLAG Outer Frame */}
      <rect x="110" y="10" width="560" height="92" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="6 4" fillOpacity="0.45" />
      <text x="390" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        MLAG Pair (Multi-Chassis Link Aggregation) — Appears as 1 Logical Switch (No STP Blocking!)
      </text>

      {/* Leaf-1 */}
      <rect x="134" y="38" width="176" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="222" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        ToR Switch Leaf-1
      </text>
      <text x="222" y="77" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--ok)">
        Port Eth1/1 · ACTIVE (25G)
      </text>

      {/* Leaf-2 */}
      <rect x="470" y="38" width="176" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="558" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        ToR Switch Leaf-2
      </text>
      <text x="558" y="77" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--ok)">
        Port Eth1/1 · ACTIVE (25G)
      </text>

      {/* MLAG Peer-Link */}
      <line x1="310" y1="58" x2="470" y2="58" stroke="var(--purple)" strokeWidth="2.8" />
      <line x1="310" y1="68" x2="470" y2="68" stroke="var(--purple)" strokeWidth="2.8" />
      <text x="390" y="52" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        MLAG Peer-Link
      </text>
      <text x="390" y="83" textAnchor="middle" fontSize="8.1" className="mono" fill="var(--text-muted)">
        Syncs MAC/ARP + Keepalive
      </text>

      {/* Dual-Homed Server */}
      <rect x="218" y="132" width="344" height="52" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="390" y="153" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Dual-Homed Server (Linux bond0 · LACP 802.1AX)
      </text>
      <text x="390" y="171" textAnchor="middle" fontSize="8.4" className="mono" fill="var(--ok)">
        eth0 (25G) + eth1 (25G) = 50G Active-Active · Zero STP Block
      </text>

      {/* LACP Active Links */}
      <line x1="222" y1="90" x2="318" y2="132" stroke="var(--ok)" strokeWidth="2.8" />
      <line x1="558" y1="90" x2="462" y2="132" stroke="var(--ok)" strokeWidth="2.8" />

      {/* LACP Ring Badge */}
      <ellipse cx="390" cy="112" rx="112" ry="12" fill="none" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="5 3" />
      <rect x="328" y="103" width="124" height="17" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="390" y="114.5" textAnchor="middle" fontSize="8.3" fontWeight="700" className="mono" fill="var(--warn)">
        LACPDU + LLDP TLVs
      </text>

      {/* Left/Right LLDP Discovery Badges */}
      <rect x="12" y="124" width="194" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="109" y="142" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        LLDP (802.1AB) Auto-Map
      </text>
      <text x="109" y="157" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text-secondary)">
        eth0 ↔ leaf-01:Eth1/1
      </text>
      <text x="109" y="171" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text-muted)">
        eth1 ↔ leaf-02:Eth1/1
      </text>

      <rect x="574" y="124" width="194" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="671" y="142" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Hitless Maintenance
      </text>
      <text x="671" y="157" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Reboot Leaf-1 for OS upgrade →
      </text>
      <text x="671" y="171" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Leaf-2 carries 100% traffic!
      </text>
    </svg>
  );
}

function VlanAccessTrunkSvg() {
  return (
    <svg
      viewBox="0 0 780 124"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Frame crossing Host A untagged into SW-1 Access Port, pushed with 0x8100 VLAN 10 tag across the Trunk Link to SW-2, then stripped untagged to Host C"
    >
      {/* Host A */}
      <rect x="10" y="28" width="110" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="65" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Host A
      </text>
      <text x="65" y="68" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text-muted)">
        Untagged frame
      </text>
      <text x="65" y="82" textAnchor="middle" fontSize="8.3" fill="var(--accent)">
        Knows 0 about VLANs
      </text>

      {/* Access wire 1 */}
      <line x1="120" y1="60" x2="206" y2="60" stroke="var(--accent)" strokeWidth="2.4" />
      <polygon points="209,60 200,55 200,65" fill="var(--accent)" />
      <text x="163" y="48" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Access Port
      </text>
      <text x="163" y="76" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text-muted)">
        Untagged
      </text>

      {/* SW-1 */}
      <rect x="210" y="22" width="118" height="76" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="269" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        SW-1
      </text>
      <text x="269" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" className="mono" fill="var(--purple)">
        PUSH 0x8100
      </text>
      <text x="269" y="77" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--purple)">
        VID = 10 (+4 B)
      </text>
      <text x="269" y="91" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Recomputes CRC
      </text>

      {/* Trunk Link */}
      <line x1="328" y1="60" x2="448" y2="60" stroke="var(--purple)" strokeWidth="3.2" />
      <polygon points="451,60 441,54 441,66" fill="var(--purple)" />
      <rect x="336" y="18" width="106" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="389" y="32" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        802.1Q TRUNK
      </text>
      <text x="389" y="44" textAnchor="middle" fontSize="8" className="mono" fill="var(--text-secondary)">
        Tagged VID 10, 20…
      </text>
      <text x="389" y="78" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        1 cable carries all VLANs
      </text>

      {/* SW-2 */}
      <rect x="452" y="22" width="118" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="511" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        SW-2
      </text>
      <text x="511" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" className="mono" fill="var(--ok)">
        POP 0x8100 Tag
      </text>
      <text x="511" y="77" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--ok)">
        Match VID = 10
      </text>
      <text x="511" y="91" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Strips 4 B on egress
      </text>

      {/* Access wire 2 */}
      <line x1="570" y1="60" x2="656" y2="60" stroke="var(--ok)" strokeWidth="2.4" />
      <polygon points="659,60 650,55 650,65" fill="var(--ok)" />
      <text x="614" y="48" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Access Port
      </text>
      <text x="614" y="76" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text-muted)">
        Untagged
      </text>

      {/* Host C */}
      <rect x="660" y="28" width="110" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="715" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Host C
      </text>
      <text x="715" y="68" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text-muted)">
        Untagged frame
      </text>
      <text x="715" y="82" textAnchor="middle" fontSize="8.3" fill="var(--ok)">
        VLAN 10 only!
      </text>
    </svg>
  );
}

function HiddenTerminalSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Hidden Terminal Problem in Wi-Fi where Station A and Station C both reach Access Point B but cannot hear each other, causing collisions at B"
    >
      {/* Radio Range Circles */}
      <ellipse
        cx="228"
        cy="110"
        rx="196"
        ry="92"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        fillOpacity="0.45"
      />
      <ellipse
        cx="552"
        cy="110"
        rx="196"
        ry="92"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        fillOpacity="0.45"
      />

      <text x="156" y="42" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Station A’s Radio Range
      </text>
      <text x="624" y="42" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Station C’s Radio Range
      </text>

      {/* Station A */}
      <rect x="64" y="82" width="124" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="126" y="105" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Station A
      </text>
      <text x="126" y="122" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Senses air: &quot;Idle!&quot;
      </text>
      <text x="126" y="135" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Cannot hear C
      </text>

      {/* Station C */}
      <rect x="592" y="82" width="124" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <text x="654" y="105" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Station C
      </text>
      <text x="654" y="122" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Senses air: &quot;Idle!&quot;
      </text>
      <text x="654" y="135" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Cannot hear A
      </text>

      {/* Access Point B (Overlap Zone) */}
      <rect x="322" y="76" width="136" height="68" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="390" y="99" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Access Point (B)
      </text>
      <text x="390" y="117" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        ⚡ COLLISION!
      </text>
      <text x="390" y="134" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        A + C signals garble here
      </text>

      {/* Simultaneous Transmit Arrows */}
      <line x1="188" y1="110" x2="316" y2="110" stroke="var(--accent)" strokeWidth="2.6" />
      <polygon points="320,110 310,105 310,115" fill="var(--accent)" />
      <text x="252" y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Frame A →
      </text>

      <line x1="592" y1="110" x2="464" y2="110" stroke="var(--purple)" strokeWidth="2.6" />
      <polygon points="460,110 470,105 470,115" fill="var(--purple)" />
      <text x="528" y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        ← Frame C
      </text>

      {/* Bottom warning */}
      <rect x="150" y="176" width="480" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="390" y="194" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--warn)">
        Neither A nor C detects the collision — both finish sending wasted frames!
      </text>
    </svg>
  );
}

function OfdmVsOfdmaSvg() {
  return (
    <svg
      viewBox="0 0 780 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Wi-Fi 5 OFDM where even a tiny packet occupies all channel subcarriers while wasting time on fixed preamble and contention overhead, versus Wi-Fi 6 and 7 OFDMA packing multiple users into parallel subcarrier Resource Units"
    >
      {/* Left: Wi-Fi 5 OFDM */}
      <rect x="12" y="10" width="364" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="194" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Wi-Fi 5 (802.11ac) — OFDM (1 User at a Time)
      </text>
      <text x="194" y="46" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Tiny packets still hog ALL 80 MHz → preamble &amp; backoff waste airtime
      </text>

      {/* Axes */}
      <text x="26" y="112" fontSize="9" fill="var(--text-muted)" transform="rotate(-90 26 112)" textAnchor="middle">
        Frequency (80 MHz)
      </text>
      <text x="194" y="182" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Time → (Every device must re-contend + send its own PHY preamble + ACK)
      </text>

      {/* Slot 1: Laptop (full freq) */}
      <rect x="44" y="62" width="18" height="98" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="53" y="111" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)" transform="rotate(-90 53 111)">
        Pre+BO
      </text>
      <rect x="64" y="62" width="70" height="98" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="99" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Laptop
      </text>
      <text x="99" y="121" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        All 80 MHz
      </text>

      {/* Slot 2: Watch (tiny payload across FULL frequency, dominated by fixed overhead!) */}
      <rect x="142" y="62" width="32" height="98" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="3 2" />
      <text x="158" y="111" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)" transform="rotate(-90 158 111)">
        Backoff+Preamble
      </text>
      <rect x="176" y="62" width="24" height="98" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="188" y="111" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)" transform="rotate(-90 188 111)">
        Watch (tiny)
      </text>
      <rect x="202" y="62" width="24" height="98" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="3 2" />
      <text x="214" y="111" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)" transform="rotate(-90 214 111)">
        SIFS + ACK
      </text>

      {/* Slot 3: Phone */}
      <rect x="234" y="62" width="22" height="98" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="245" y="111" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)" transform="rotate(-90 245 111)">
        Pre+BO
      </text>
      <rect x="258" y="62" width="104" height="98" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="310" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Phone
      </text>
      <text x="310" y="121" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Waited 2 turns
      </text>

      {/* Right: Wi-Fi 6/7 OFDMA */}
      <rect x="394" y="10" width="374" height="182" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="581" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Wi-Fi 6 / 7 (802.11ax / be) — OFDMA (Multi-User RUs)
      </text>
      <text x="581" y="46" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Subcarriers split into Resource Units (RUs) → 4 devices share 1 preamble!
      </text>

      {/* Shared Trigger/Preamble bar */}
      <rect x="410" y="62" width="22" height="98" rx="3" fill="var(--ok)" />
      <text x="421" y="111" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#fff" transform="rotate(-90 421 111)">
        1 Trigger/Pre
      </text>

      {/* Parallel RUs in Slot 1 */}
      <rect x="436" y="62" width="144" height="31" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="508" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        RU 1: Laptop (Video)
      </text>

      <rect x="436" y="97" width="144" height="29" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="508" y="115" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        RU 2: Phone (Chat)
      </text>

      <rect x="436" y="130" width="70" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="471" y="149" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        RU 3: Watch
      </text>

      <rect x="510" y="130" width="70" height="30" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="545" y="149" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        RU 4: IoT
      </text>

      {/* Parallel RUs in Slot 2 */}
      <rect x="592" y="62" width="164" height="46" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="674" y="89" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        RU 1: Laptop (Next Frame)
      </text>

      <rect x="592" y="114" width="164" height="46" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="674" y="141" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        RU 2: Phone (Low Latency!)
      </text>

      <text x="581" y="182" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--ok)">
        1 AP Trigger Frame schedules parallel RUs → slashes contention &amp; tail latency
      </text>
    </svg>
  );
}

export const switchingVlansWifiTopic: Topic = {
  id: 'switching-vlans-wifi',
  number: '2.2',
  title: 'L2 Switching, VLANs, STP & Wireless (Wi-Fi)',
  summary:
    'How self-learning switches scale local Ethernet, why loops trigger fatal broadcast storms (and how STP vs. modern L3 Clos prevent them), 802.1Q VLAN isolation, and Wi-Fi CSMA/CA + OFDMA.',
  status: 'ready',
  sections: [
    {
      id: 'switching-stp-vlans',
      number: '2.2.1',
      title: 'L2 Switching, Broadcast Storms, STP & VLANs',
      depth: 'mechanism',
      summary:
        'From hubs to cut-through L2 switches, the physics of infinite L2 broadcast storms, Radia Perlman’s Spanning Tree Protocol, LACP/MLAG active-active racks, 802.1Q VLAN tagging, and interactive switch simulation.',
      prerequisites: [
        'Topic 2.1: Ethernet II frames, 48-bit MAC addresses, Broadcast address (FF:FF:FF:FF:FF:FF), ARP',
      ],
      terms: [
        'Collision Domain',
        'Broadcast Domain',
        'L2 Switch & CAM Table',
        'Store-and-Forward vs. Cut-Through',
        'Broadcast Storm',
        'MAC Table Flapping',
        'Spanning Tree Protocol (STP / RSTP)',
        'Root Bridge & BPDU',
        'LACP (802.1AX) & MLAG',
        'LLDP (802.1AB)',
        '802.1Q VLAN Tag',
        'Access vs. Trunk Port',
      ],
      slides: [
        {
          id: 'hub-vs-self-learning-switch',
          title: 'Hubs vs. Self-Learning L2 Switches (and Cut-Through HFT Latency)',
          subtitle:
            'A hub turns every port into one shared collision domain. An L2 switch isolates every port on its own full-duplex wire and learns MAC→Port locations in hardware silicon.',
          tag: 'L2 Switching',
          fragments: 3,
          takeaway:
            'Self-learning switches isolate collision domains per port and forward unicast at line rate; cut-through L2 ASIC switches begin forwarding after just 6 bytes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <HubVsSwitchSvg />
              <div className="lab-banner" style={{ fontSize: '0.78rem', padding: '0.42rem 0.78rem' }}>
                <div>
                  <strong>Key Terms:</strong> <strong>Collision Domain</strong> = ports whose signals
                  can collide on a shared wire. <strong>Half-Duplex</strong> = 1 speaker at a time;{' '}
                  <strong>Full-Duplex</strong> = simultaneous send + receive on separate wire pairs.{' '}
                  <strong>Switch ASIC</strong> (Application-Specific Integrated Circuit) +{' '}
                  <strong>Non-Blocking Fabric</strong> = dedicated chip moving all ports at full
                  speed simultaneously.
                </div>
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Plug-and-Play Learning (CAM)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Zero manual setup! On every arriving frame, the switch writes{' '}
                      <code>(Src MAC → Ingress Port)</code> into hardware{' '}
                      <strong>CAM (Content-Addressable Memory)</strong> with an aging TTL (~300 s).{' '}
                      <code>Dst MAC</code> hit → unicast out 1 port; miss/broadcast → flood all
                      other ports.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Store-and-Forward <span style={{ textTransform: 'none' }}>(~1–3 µs)</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Standard datacenter switches buffer the <em>entire</em> incoming frame (up to
                      1,518 B), verify its trailing <strong>CRC-32 FCS</strong>, and drop corrupted
                      frames before transmitting a single bit out the egress port.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Cut-Through L2 (~190–450 ns)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      HFT L2 ASIC switches (e.g., <strong>Cisco Nexus 3548 / Arista 7150S</strong>)
                      read just the first <strong>6 B (Dst MAC)</strong> and start forwarding while
                      the rest arrives—saving ~1.2 µs on 1500 B at 10GbE! (Layer-1/FPGA optical
                      switches like Arista 7130 hit ~5–90 ns.)
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Destination MAC</strong> was placed as Bytes 0–5 of the Ethernet
                II header (and <strong>CRC-32 FCS</strong> at the very end): that exact layout makes{' '}
                <strong>cut-through switching</strong> physically possible! On a 10 Gbps link,
                receiving a full 1,500-byte frame takes{' '}
                <code>(1500 × 8) / 10¹⁰ = 1.2 µs</code> of <strong>serialization delay</strong>{' '}
                (the production networking synonym for Chapter 1’s <em>transmission delay</em>{' '}
                <span className="mono">L/R</span>) before a store-and-forward switch can even start
                forwarding it. A cut-through L2 ASIC switch checks Bytes 0–5 in 4.8 ns and streams
                the frame out the destination port immediately (~190–450 ns port-to-port, vs. ~5–90
                ns for Layer-1/FPGA optical switches like the Arista 7130 MetaConnect).
              </p>
              <Callout kind="pitfall" title="Trade-Off of Cut-Through Switching">
                Because a cut-through switch starts forwarding before the trailing 4-byte FCS has
                arrived, if the frame turns out to be corrupted, the switch cannot retract the bits
                already sent—it stomps the trailing CRC so the receiving host’s NIC drops it. Also,
                cut-through only works when ingress and egress ports run at the <em>same</em> line
                rate (e.g., 10G → 10G; a 1G → 10G mismatch must buffer the frame first to avoid
                under-running the faster wire).
              </Callout>
              <Callout kind="production" title="Software L2 Switches Inside Linux: docker0 & Kubernetes veth">
                The exact same self-learning bridge algorithm runs inside the Linux kernel! Every
                time you run Docker containers on a host, Linux creates virtual Ethernet cables (
                <code>veth</code> pairs) plugged into a software L2 switch called{' '}
                <code>docker0</code> (or <code>br0</code>). Inspect its live software CAM table on
                any Linux host via <code>bridge fdb show</code>.
              </Callout>
              <Callout kind="pitfall" title="Security Attack: CAM Table Exhaustion (MAC Flooding)">
                Because hardware CAM memory is finite (e.g., 32k–128k entries), an attacker can
                blast tens of thousands of frames with randomized Source MACs (<code>macof</code>).
                Once the CAM table fills, the switch cannot learn legitimate hosts and{' '}
                <strong>fails open</strong> into flooding unicast frames out every port like a hub,
                letting the attacker sniff traffic! Defense: enable{' '}
                <strong>Switch Port Security (<code>max-mac</code>)</strong> to cap MACs per access
                port.
              </Callout>
            </>
          ),
          terms: [
            'Collision Domain',
            'L2 Switch',
            'CAM Table',
            'Store-and-Forward',
            'Cut-Through Switching',
            'MAC Flooding',
          ],
        },
        {
          id: 'l2-broadcast-storm',
          title: 'The L2 Broadcast Storm Disaster: Why One Extra Cable Melts a LAN',
          subtitle:
            'Redundant cables sound great for reliability—until you plug switches in a physical loop and watch immortal broadcasts saturate every link in milliseconds.',
          tag: 'Failure Mode',
          fragments: 3,
          takeaway:
            'Ethernet frames have NO Time-to-Live (TTL) counter: any physical loop turns broadcasts into immortal orbiting copies, triggers MAC flapping, and saturates the entire Broadcast Domain.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <BroadcastStormSvg />
              <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.79rem', padding: '0.42rem 0.78rem' }}>
                <div>
                  <strong>Broadcast Domain</strong> = the set of all NICs that receive each other’s{' '}
                  <code>FF:FF:FF:FF:FF:FF</code> L2 broadcasts. Switches isolate{' '}
                  <em>collision domains</em> per port, yet all connected switches in the same{' '}
                  <strong>VLAN (Virtual LAN)</strong> share <strong>one Broadcast Domain</strong>.
                </div>
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Immortal Orbit &amp; Pile-Up
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      On a simple 3-switch triangle (degree 2), <strong>1</strong> ARP Request
                      splits into <strong>2 immortal copies</strong> (CW + CCW) orbiting at 500k+
                      fps forever. Every new ARP adds +2 more copies—and intersecting loops (degree
                      ≥ 3 ports/switch) multiply <code>2ⁿ</code> exponentially!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. MAC Table Flapping
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      When Host A’s echoed frame returns to SW-1 from SW-2, SW-1 overwrites{' '}
                      <code>AA:01 → Port 1</code> with <code>Port 2</code>, then microseconds later
                      with <code>Port 3</code>! Even <em>unicast</em> traffic gets misrouted or
                      flooded into the loop.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Why It Never Stops
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      In Chapter 3 we will see Layer 3 IP headers include a <strong>TTL</strong>{' '}
                      (hop limit) decremented at every router so looping packets die after 64 hops.
                      Ethernet II frames have <strong>NO TTL field</strong>—the storm runs until a
                      cable is unplugged or a switch crashes!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the exact graph-theory physics of a Broadcast Storm: on a pure cycle where
                every switch has only 2 loop ports (such as a 3-switch triangle or two switches
                joined by 2 parallel cables), a single broadcast splits into 2 counter-rotating
                copies that orbit forever without per-hop duplication—yet the link still hits 100%
                saturation within milliseconds because those 2 copies orbit at line rate, MAC table
                flapping converts unicast traffic into floods, and every subsequent ARP/DHCP/mDNS
                broadcast adds 2 more immortal copies. Once a topology has intersecting loops
                (switches with ≥ 3 loop ports), a single frame genuinely duplicates exponentially (
                <code>2ⁿ</code>) per round-trip!
              </p>
              <Callout kind="pitfall" title="Classic Datacenter Outage: The Stray Patch Cable">
                Plugging both ends of a single Ethernet patch cord into two wall jacks—or connecting
                a tiny unmanaged desk switch with two uplinks—has caused famous hospital and
                enterprise-wide outages. Enterprise switches defend against this with{' '}
                <strong>BPDU Guard</strong> (auto-shutting down any host access port that hears a
                Spanning Tree BPDU control message, defined on the next slide) and{' '}
                <strong>Storm Control</strong> (rate-limiting broadcast PPS per port).
              </Callout>
            </>
          ),
          terms: ['Broadcast Domain', 'Broadcast Storm', 'MAC Table Flapping', 'Time-to-Live (TTL)'],
        },
        {
          id: 'spanning-tree-protocol',
          title: 'Spanning Tree Protocol (STP / RSTP) & Modern Datacenter Clos',
          subtitle:
            'In 1985 Radia Perlman solved L2 loops in one afternoon: automatically elect a cycle-free spanning tree while keeping backup links on hot standby.',
          tag: 'IEEE 802.1D / 802.1w',
          takeaway:
            'STP eliminates L2 loops by blocking redundant ports—safe for campus LANs, but modern hyperscalers replace it with L3 Clos + ECMP to use 100% of links.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.35fr)',
                  gap: '0.75rem',
                  alignItems: 'stretch',
                }}
              >
                <div className="panel-box" style={{ padding: '0.6rem 0.7rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.3rem', textAlign: 'center' }}>
                    Converged Spanning Tree Roles
                  </div>
                  <StpTriangleSvg />
                </div>

                <div style={{ minWidth: 0 }}>
                  <StateTrace
                    title="STP Convergence on 3-Switch Triangle (1 GbE Links = IEEE Cost 4)"
                    columns={['Switch / Link', 'STP State', 'Transition']}
                    steps={[
                      {
                        label: 'Boot: Everyone Claims Root',
                        summary:
                          'On power-up, switches exchange BPDUs (Bridge Protocol Data Units) advertising Bridge ID = (Priority, MAC). Initially each switch thinks it is the Root Bridge.',
                        state: {
                          'SW-1 (4096:01)': 'Claims Root · Listening',
                          'SW-2 (32768:02)': 'Claims Root · Listening',
                          'SW-3 (32768:03)': 'Claims Root · Listening',
                          'SW-2 ↔ SW-3': 'Not forwarding yet (preventing boot loop)',
                        },
                      },
                      {
                        label: 'Root Bridge Elected (Lowest ID)',
                        summary:
                          'SW-1 has the lowest Bridge ID (Priority 4096) and wins Root Bridge! SW-2 and SW-3 compute shortest path cost to SW-1 (1 GbE link = IEEE Cost 4).',
                        state: {
                          'SW-1 (4096:01)': 'ROOT BRIDGE · All ports Designated (DP)',
                          'SW-2 (32768:02)': 'Port→SW-1 = Root Port (RP, Cost 4)',
                          'SW-3 (32768:03)': 'Port→SW-1 = Root Port (RP, Cost 4)',
                          'SW-2 ↔ SW-3': 'Tie-break: SW-2 (MAC 02) beats SW-3 (MAC 03)',
                        },
                      },
                      {
                        label: 'Loop Broken! Backup Port Blocked',
                        summary:
                          'SW-3 puts its port toward SW-2 into BLOCKING (Discarding) state: it drops all data/broadcast frames (loop broken!) while still listening for BPDUs.',
                        status: 'ok',
                        state: {
                          'SW-1 (4096:01)': 'ROOT BRIDGE · Forwarding P1, P2',
                          'SW-2 (32768:02)': 'Forwarding toward SW-1 (RP) & SW-3 (DP)',
                          'SW-3 (32768:03)': 'RP→SW-1 Forwarding · Port→SW-2 BLOCKED',
                          'SW-2 ↔ SW-3': 'BLOCKED (0% data traffic · Standby failover)',
                        },
                      },
                      {
                        label: 'Fiber Cut Failover (RSTP 802.1w)',
                        summary:
                          'If link SW-1 ↔ SW-3 is cut, SW-3 unblocks its standby port to SW-2. Classic 802.1D took 30–50 s; modern RSTP (802.1w) reconverges in < 1 second!',
                        status: 'ok',
                        state: {
                          'SW-1 (4096:01)': 'ROOT BRIDGE · Forwarding via SW-2',
                          'SW-2 (32768:02)': 'Forwarding SW-1 ↔ SW-3 transit',
                          'SW-3 (32768:03)': 'Port→SW-2 promoted to Root Port (Forwarding!)',
                          'SW-2 ↔ SW-3': 'ACTIVE · Connectivity restored in < 1 s',
                        },
                      },
                    ]}
                  />
                </div>
              </div>

              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.8rem', padding: '0.48rem 0.8rem' }}>
                <div>
                  <strong>Why Hyperscale Datacenters Replaced STP:</strong> Blocking redundant
                  links wastes <strong>50%+ of paid cross-rack capacity (bisection bandwidth)</strong>!
                  Cloud fabrics run Layer 3 routing across a two-tier{' '}
                  <strong>Clos Leaf-Spine</strong> topology with{' '}
                  <strong>ECMP (Equal-Cost Multi-Path)</strong> so <em>every</em> link carries
                  active traffic (Chapters 3 &amp; 7).
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Radia Perlman</strong> designed the Spanning Tree Protocol at Digital
                Equipment Corporation (DEC) in 1985—famously writing the algorithm in a single day
                and summarizing its proof in a poem called <em>Algorhyme</em>:
              </p>
              <blockquote>
                <em>
                  &quot;I think that I shall never see / A graph more lovely than a tree... / A tree
                  that must be sure to span / So packets can reach every LAN.&quot;
                </em>
              </blockquote>
              <Callout kind="research" title="Landmark Paper: Perlman (SIGCOMM 1985)">
                STP (IEEE 802.1D) gave Ethernet plug-and-play loop safety for four decades. Rapid
                Spanning Tree Protocol (<strong>RSTP, IEEE 802.1w</strong>) slashed failover time
                from 30–50 seconds down to sub-second by replacing passive timer waits with active
                Proposal/Agreement handshakes between neighboring switches.
              </Callout>
              <Callout kind="production" title="From STP to L3 Clos Fabrics">
                STP still thrives in enterprise office closets and campus switches where simplicity
                rules. Inside multi-rack datacenters, however, forcing all cross-rack traffic
                through one Root Bridge bottleneck and leaving half the fiber dark is unacceptable—so
                modern datacenter architectures confine L2 to a single rack (or eliminate shared L2
                entirely) and use BGP + ECMP multi-path routing across a Leaf-Spine Clos fabric.
              </Callout>
            </>
          ),
          terms: ['Spanning Tree Protocol (STP)', 'RSTP (802.1w)', 'Root Bridge', 'BPDU', 'Clos / ECMP'],
          references: [
            {
              label: 'An Algorithm for Distributed Computation of a Spanning Tree in an Extended LAN',
              authors: 'R. Perlman',
              venue: 'ACM SIGCOMM',
              year: 1985,
            },
            {
              label: 'IEEE Std 802.1D / 802.1w — Media Access Control (MAC) Bridges & Rapid STP',
              venue: 'IEEE Standards Association',
            },
          ],
        },
        {
          id: 'lacp-mlag-lldp',
          title: 'Production Rack Redundancy: LACP (802.1AX), MLAG & LLDP',
          subtitle:
            'STP leaves half your uplinks dark. Real datacenter racks bond dual-homed servers active-active across two Top-of-Rack switches with LACP + MLAG, and verify wiring via LLDP.',
          tag: 'Production L2',
          fragments: 2,
          takeaway:
            'LACP + MLAG let dual-homed servers use 100% of redundant uplinks across two physical switches without STP blocking; LLDP auto-maps every physical cable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LacpMlagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      LACP (IEEE 802.1AX) + MLAG Active-Active
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>LACP (Link Aggregation Control Protocol)</strong> negotiates a bonded
                      logical link (<code>bond0</code> / Port-Channel) and drops miswired cables
                      before they blackhole traffic. <strong>MLAG (Multi-Chassis Link Aggregation)</strong> syncs
                      two physical ToR switches over a Peer-Link so they look like{' '}
                      <em>one logical switch</em>—giving 2× bandwidth, zero STP blocking, and
                      hitless switch upgrades!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      LLDP (IEEE 802.1AB) Neighbor Discovery
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Every 30 s, switches and servers broadcast one-hop{' '}
                      <strong>LLDP (Link Layer Discovery Protocol)</strong> frames (multicast{' '}
                      <code>01:80:C2:00:00:0E</code>, never forwarded) carrying Chassis ID, Port ID,
                      Switch Name, and VLAN/MTU. Running <code>lldpctl</code> on a server instantly
                      tells you the exact switch and port each NIC plugs into!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk into any modern datacenter rack and almost every production server is{' '}
                <strong>dual-homed</strong> (one fiber to Top-of-Rack Switch A, one fiber to
                Top-of-Rack Switch B) so a single switch failure or firmware reboot never takes the
                server offline. Without MLAG, STP would block one of those two cables, leaving 50%
                of your NIC bandwidth idle.
              </p>
              <Callout kind="production" title="LACP Flow Hashing: Why 2×25G ≠ 50G for One TCP Stream">
                LACP does <em>not</em> spray consecutive packets of the same TCP flow round-robin
                across two cables—doing so would cause out-of-order packet arrivals and trigger TCP
                fast retransmits! Instead, NICs hash the L3+L4 5-tuple (<code>xmit_hash_policy=layer3+4</code>)
                so each TCP flow stays pinned to one wire, while hundreds of concurrent flows spread
                evenly across the full 50 Gbps aggregate.
              </Callout>
              <Callout kind="pitfall" title="MLAG Split-Brain Hazard">
                If the MLAG Peer-Link between Leaf-1 and Leaf-2 breaks while both switches remain
                powered on, both switches may think the other died and independently forward
                conflicting traffic (<strong>split-brain</strong>). Production MLAG pairs always add
                a dedicated out-of-band <strong>Keepalive heartbeat</strong> so the secondary switch
                cleanly shuts down its MLAG ports if the Peer-Link fails while the primary is alive.
              </Callout>
            </>
          ),
          terms: ['LACP (IEEE 802.1AX)', 'MLAG (Multi-Chassis LAG)', 'LLDP (IEEE 802.1AB)', 'Flow Hashing'],
          references: [
            {
              label: 'IEEE Std 802.1AX — Link Aggregation (LACP)',
              venue: 'IEEE Standards Association',
            },
            {
              label: 'IEEE Std 802.1AB — Station and Media Access Control Connectivity Discovery (LLDP)',
              venue: 'IEEE Standards Association',
            },
          ],
        },
        {
          id: 'vlan-8021q-tagging',
          title: '802.1Q VLAN Tagging: Slicing One Switch Into Isolated Broadcast Domains',
          subtitle:
            'Instead of buying separate physical switches for Prod, Finance, and Guest Wi-Fi, IEEE 802.1Q inserts a 4-byte VLAN tag inside the Ethernet header.',
          tag: 'IEEE 802.1Q',
          takeaway:
            'An 802.1Q tag splits one physical Ethernet switch into up to 4,094 isolated L2 broadcast domains—pushed on ingress, carried across trunks, and stripped at access ports.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <BitField
                title="IEEE 802.1Q Tagged Ethernet Frame (4-Byte Tag Inserted After Src MAC)"
                wordWidthLabel="68–1522 bytes (adds 4 bytes between Src MAC and EtherType)"
                defaultSelectedId="q-vid"
                segments={[
                  {
                    id: 'q-dst',
                    bits: '6 B',
                    name: 'Dst MAC',
                    widthWeight: 1.5,
                    tone: 'default',
                    description: 'Standard 48-bit destination MAC address.',
                  },
                  {
                    id: 'q-src',
                    bits: '6 B',
                    name: 'Src MAC',
                    widthWeight: 1.5,
                    tone: 'default',
                    description: 'Standard 48-bit source MAC address.',
                  },
                  {
                    id: 'q-tpid',
                    bits: '16 bits',
                    name: 'TPID',
                    value: '0x8100',
                    widthWeight: 1.35,
                    tone: 'warn',
                    description:
                      'Tag Protocol Identifier set to 0x8100. Sits where EtherType normally lives so the receiving switch/NIC immediately knows: "A 4-byte 802.1Q VLAN tag follows before the real EtherType!"',
                    hardwareEffect:
                      'Switch silicon inspects 0x8100 at byte offset 12 to parse the VLAN ID before looking up (MAC, VLAN) in its CAM table.',
                  },
                  {
                    id: 'q-pcp',
                    bits: '3 bits',
                    name: 'PCP',
                    value: '0–7',
                    widthWeight: 0.9,
                    tone: 'teal',
                    description:
                      'Priority Code Point (IEEE 802.1p): 8 hardware QoS (Quality of Service) priority queues—e.g., voice/control frames or lossless RoCEv2 (RDMA over Converged Ethernet v2; RDMA = Remote Direct Memory Access) AI GPU traffic (Ch 7) beat bulk backups.',
                  },
                  {
                    id: 'q-dei',
                    bits: '1 bit',
                    name: 'DEI',
                    value: '0/1',
                    widthWeight: 0.7,
                    tone: 'default',
                    description:
                      'Drop Eligible Indicator: marks lower-priority frames eligible to be dropped first during switch buffer congestion.',
                  },
                  {
                    id: 'q-vid',
                    bits: '12 bits',
                    name: 'VID (VLAN ID)',
                    value: '1–4094',
                    widthWeight: 1.55,
                    tone: 'purple',
                    description:
                      '12-bit Virtual LAN identifier (0 and 4095 are reserved → 4,094 usable VLANs). Switches partition their MAC forwarding table and broadcast flooding strictly per VID.',
                    hardwareEffect:
                      'Why multi-tenant clouds outgrew VLANs: 4,094 isolated customer networks is nowhere near enough for AWS/GCP/Azure—motivating 24-bit VXLAN (Virtual Extensible LAN) virtual tunnel overlays (16.7 million networks, Ch 7).',
                  },
                  {
                    id: 'q-type',
                    bits: '2 B',
                    name: 'EtherType',
                    value: '0x0800',
                    widthWeight: 1.2,
                    tone: 'accent',
                    description: 'The original EtherType (e.g., 0x0800 IPv4 or 0x0806 ARP), shifted 4 bytes right.',
                  },
                  {
                    id: 'q-pay',
                    bits: '46–1500B + 4B',
                    name: 'Payload + FCS',
                    widthWeight: 1.8,
                    tone: 'ok',
                    description:
                      'Encapsulated L3 packet plus recomputed 4-byte CRC-32 FCS (since inserting the 4-byte tag changes the frame’s CRC!). Max frame size grows from 1,518 B to 1,522 B.',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.3rem' }}>
                  Access Port (Untagged Host) → Tagged Trunk (Switch-to-Switch) → Access Port Flow
                </div>
                <VlanAccessTrunkSvg />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                VLANs solve two critical engineering problems simultaneously:
              </p>
              <ol>
                <li>
                  <strong>Broadcast Scalability:</strong> A single flat L2 network with 10,000 hosts
                  drowns every NIC in thousands of ARP, DHCP, and mDNS (multicast DNS service
                  discovery) broadcasts per second. Slicing it into smaller VLANs keeps broadcast
                  traffic localized.
                </li>
                <li>
                  <strong>Logical Security &amp; Blast-Radius Containment:</strong> Hosts in VLAN 10
                  (e.g., corporate Wi-Fi) cannot send L2 frames—or launch ARP spoofing attacks—against
                  hosts in VLAN 20 (e.g., payment databases), even when both plug into the exact same
                  physical switch chassis! Communication between VLANs <em>must</em> traverse a Layer
                  3 router or firewall enforcing ACL (Access Control List) policies.
                </li>
              </ol>
              <Callout kind="production" title="AI GPU Fabrics: 802.1Q PCP & Priority Flow Control (PFC)">
                Modern AI training clusters running <strong>RoCEv2</strong> (RDMA over Converged
                Ethernet, Chapter 7) cannot tolerate packet drops. They use the 3-bit{' '}
                <strong>PCP</strong> field in the 802.1Q header together with{' '}
                <strong>IEEE 802.1Qbb Priority Flow Control (PFC)</strong> so a congested switch
                sends L2 <code>PAUSE</code> frames for <em>only</em> the lossless GPU priority class
                without freezing SSH or control traffic—though misconfigured PFC can propagate
                pause-frame deadlocks across the entire fabric!
              </Callout>
              <Callout kind="pitfall" title="Security Pitfall: Native VLAN & Double-Tagging Hopping">
                On a Trunk port, the <strong>Native VLAN</strong> carries untagged frames for legacy
                compatibility. If an attacker’s access port shares the same VLAN ID as the trunk’s
                Native VLAN, the attacker can craft a <strong>double-tagged</strong> (outer + inner
                802.1Q) frame: the first switch strips the outer native tag and forwards the inner
                tag across the trunk into a victim VLAN! Best practice: dedicate an unused dummy
                VLAN as the Native VLAN and never assign user ports to VLAN 1.
              </Callout>
            </>
          ),
          terms: ['VLAN (Virtual LAN)', 'IEEE 802.1Q', 'TPID (0x8100)', 'VID (12-bit)', 'Access Port', 'Trunk Port', 'PFC (802.1Qbb)'],
          references: [
            {
              label: 'IEEE Std 802.1Q — Bridges and Bridged Networks (VLAN Tagging)',
              venue: 'IEEE Standards Association',
            },
          ],
        },
        {
          id: 'switch-arp-learning-lab',
          title: 'Interactive Lab: Switch Self-Learning, ARP, Aged CAM & VLAN Containment',
          subtitle:
            'Now that you know ARP, CAM tables, and 802.1Q VLANs, trace all four live workflows: Cold ARP, Cached Fast Path, Aged-Out CAM Unicast Flooding, and VLAN Isolation.',
          tag: 'Interactive Lab',
          visual: <SwitchArpLearningLab />,
          notes: (
            <>
              <p>
                Experiment with all four workflows in the simulator:
              </p>
              <ol>
                <li>
                  <strong>Cold Path (Send Packet A → C):</strong> Watch how ONE initial packet
                  triggers an ARP Broadcast flood to B, C, and D—yet the ARP Reply and subsequent IPv4
                  Data Frame are both <strong>pure unicast</strong> because SW-1 learned{' '}
                  <code>AA:01 → Port 1</code> during the request and <code>CC:03 → Port 3</code>{' '}
                  during the reply!
                </li>
                <li>
                  <strong>Cached Fast Path:</strong> Zero broadcasts, zero ARP frames, and Hosts B
                  &amp; D never see a single bit.
                </li>
                <li>
                  <strong>Aged-Out CAM (Unknown Unicast Flood):</strong> A classic production
                  asymmetric-routing puzzle—Host A still has <code>10.0.1.13 → CC:03</code> in its
                  ARP cache, so it sends a <em>unicast</em> frame, yet SW-1’s CAM entry expired so
                  the switch floods that unicast frame out every VLAN 10 port until Host C speaks
                  again!
                </li>
                <li>
                  <strong>VLAN Isolation (A = VLAN 10, C = VLAN 20):</strong> Even though A and C
                  plug into the <em>exact same physical switch</em>, SW-1 confines VLAN 10
                  broadcasts strictly to VLAN 10 ports. L2 reachability ends at the VLAN boundary.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'switching-vlans-check',
          title: 'Retrieval Check: Redundant Cable Outage & VLAN Containment',
          subtitle: 'Diagnose a classic L2 loop incident across two VLANs.',
          tag: 'Check 2.2.1',
          visual: (
            <CheckQuestion
              scenario="An engineer connects a second redundant 10GbE fiber cable between Switch A and Switch B where STP was accidentally disabled on VLAN 10 ports. Within milliseconds, all hosts in VLAN 10 drop offline and `tcpdump` shows millions of identical ARP Request frames per second. Hosts in VLAN 20 on those same switches see zero ARP flood (until switch control-plane CPU starves)."
              prompt="Why did VLAN 10’s 10GbE links saturate with millions of frames per second, and why did VLAN 20 hosts not receive the flooded ARP frames?"
              options={[
                {
                  id: 'a',
                  label: 'ARP carries TTL = 255 which takes minutes to expire, while VLAN 20 uses different MAC lengths',
                  detail: 'Ethernet frames decrement TTL on each switch hop.',
                },
                {
                  id: 'b',
                  label: 'Ethernet lacks TTL so broadcasts orbit endlessly, while 802.1Q VIDs isolate floods to VLAN 10',
                  detail: 'Each VLAN is a separate L2 broadcast domain.',
                },
                {
                  id: 'c',
                  label: 'Switches fell back to Cut-Through mode which clones broadcasts, while VLAN 20 stayed Store-Forward',
                  detail: 'Cut-through switching causes broadcast storms.',
                },
                {
                  id: 'd',
                  label: 'STP automatically isolated VLAN 20 ports while forwarding VLAN 10 frames across the redundant link',
                  detail: 'VLAN 20 was disconnected by STP.',
                },
              ]}
              correctId="b"
              explanation="Ethernet II headers have no TTL or hop-limit field, so without STP blocking the redundant cable, every L2 broadcast splits into 2 immortal orbiting copies circling between Switch A and Switch B at wire speed—while MAC table flapping converts unicast into floods and every new ARP adds 2 more immortal copies until the 10GbE link saturates. Because 802.1Q switches scope MAC learning and broadcast flooding strictly by VLAN ID (VID), frames in VLAN 10 are never flooded out VLAN 20 ports."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 options using Ethernet header and 802.1Q VLAN isolation rules:
              </p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> Layer 3 IP headers carry a TTL/Hop Limit, but
                  Layer 2 Ethernet II and ARP frames have <em>zero</em> TTL field—so looping L2
                  frames never expire.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> Cut-through vs. store-and-forward only changes
                  per-switch latency, not broadcast replication; any switch floods broadcasts out
                  all ports in the same VLAN.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> STP was disabled on VLAN 10 ports (causing the
                  loop); VLAN 20 didn’t see the ARP flood because 802.1Q isolates broadcast domains
                  by VID, not because STP blocked VLAN 20.
                </li>
                <li>
                  <strong>Why B is right:</strong> With STP disabled on VLAN 10, every L2 broadcast
                  splits into immortal orbiting copies across the Switch A ↔ Switch B loop while MAC
                  table flapping floods unicast too—saturating the 10GbE links. Because switches
                  scope MAC learning and flooding strictly per 802.1Q VLAN ID, VLAN 20 hosts never
                  receive VLAN 10’s flooded frames.
                </li>
              </ul>
              <Callout kind="pitfall" title="Shared Control-Plane Blast Radius">
                Notice the subtle systems nuance: VLANs provide clean <em>logical</em> broadcast
                domain isolation, but if two VLANs share the same physical switch backplane or
                control-plane CPU, an unchecked storm in VLAN 10 can still starve the switch’s
                management plane. Production switches combine RSTP/BPDU Guard, per-port Storm
                Control, and L3 Clos designs.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'wireless-wifi-internals',
      number: '2.2.2',
      title: 'Wireless Link Layer: Wi-Fi (IEEE 802.11)',
      depth: 'internals',
      summary:
        'Multiple-access taxonomy, why radio physics breaks Ethernet CSMA/CD, the Hidden Terminal Problem, Wi-Fi CSMA/CA + RTS/CTS + Link-Layer ACKs, 802.11 3-address frames & WPA3 security, and Wi-Fi 6/7 OFDMA, MU-MIMO & MLO.',
      prerequisites: [
        'Section 2.1.1 & 2.2.1: Ethernet framing, CRC-32, collision domains, broadcast media',
      ],
      terms: [
        'Multiple Access Protocols',
        'CSMA/CD',
        'CSMA/CA',
        'Hidden Terminal Problem',
        'DIFS & SIFS',
        'Exponential Backoff',
        'RTS / CTS',
        'NAV (Network Allocation Vector)',
        'Link-Layer ACK',
        '802.11 3-Address Frame',
        'WPA2 KRACK & WPA3-SAE',
        '802.11w PMF',
        'OFDM vs. OFDMA',
        'Resource Unit (RU)',
        'MU-MIMO',
        'Target Wake Time (TWT)',
        'Wi-Fi 7 MLO (STR / NSTR)',
        'Preamble Puncturing',
      ],
      slides: [
        {
          id: 'aloha-and-dcf-capacity-bounds',
          title: 'Random Access Capacity & Stability: Pure ALOHA, Slotted ALOHA & 802.11 DCF',
          subtitle:
            'Before seeing why Wi-Fi replaced Ethernet’s CSMA/CD, derive the exact throughput limits and bistability cliff of uncoordinated random access.',
          tag: 'Derivation',
          takeaway:
            'Pure ALOHA peaks at 1/(2e) ≈ 18.4% and Slotted ALOHA at 1/e ≈ 36.8%; unstabilized random access collapses above peak load unless adaptive backoff (like Bianchi’s 802.11 DCF Markov model) regulates offered traffic G.',
          visual: (
            <Derivation
              title="From Abramson’s ALOHA Bounds (1970) to Kleinrock–Lam Stability & Bianchi 802.11 DCF"
              steps={[
                {
                  label: 'Pure ALOHA Throughput (Poisson Offered Load G frames/frame-time)',
                  tex: 'S_{\\text{pure}} = G e^{-2G} \\implies \\max_{G=0.5} S_{\\text{pure}} = \\frac{1}{2e} \\approx 18.4\\%',
                  note: 'Any transmission at t₀ collides if another frame starts anywhere inside the 2-frame-wide vulnerable window (t₀ − T, t₀ + T).',
                },
                {
                  label: 'Slotted ALOHA Throughput (Synchronized Slot Boundaries)',
                  tex: 'S_{\\text{slotted}} = G e^{-G} \\implies \\max_{G=1} S_{\\text{slotted}} = \\frac{1}{e} \\approx 36.8\\%',
                  note: 'Forcing stations to start only on slot ticks halves the vulnerable window from 2T to T, doubling peak channel efficiency.',
                },
                {
                  label: 'Kleinrock & Lam (1975) Instability / Bistability Theorem',
                  tex: 'G > 1 \\implies \\text{retransmissions snowball} \\implies S \\to 0 \\text{ (drift collapse)}',
                  note: 'Without dynamic backoff control, an unstabilized infinite-population ALOHA channel is inherently unstable: a transient burst pushes backlog past the unstable equilibrium, trapping the channel in perpetual collisions.',
                },
                {
                  label: 'Bianchi (IEEE JSAC 2000) 802.11 DCF 2D Markov Throughput Model',
                  tex: '\\tau = \\frac{2(1 - 2p)}{(1 - 2p)(W + 1) + pW(1 - (2p)^m)}, \\qquad p = 1 - (1 - \\tau)^{n-1}',
                  note: 'Binary Exponential Backoff (window W doubling up to 2ᵐW on conditional collision probability p) stabilizes n contending stations; Carrier Sensing shrinks collision duration from full frames to short idle/DIFS slots.',
                },
              ]}
            />
          ),
          terms: ['Pure ALOHA', 'Slotted ALOHA', 'ALOHA Bistability', 'Bianchi 802.11 DCF Model'],
          notes: (
            <>
              <p>
                Walk step-by-step through the four equations in the derivation above to see why Wi-Fi
                needs both carrier sensing and exponential backoff:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Pure ALOHA (18.4% ceiling):</strong> When stations transmit
                  immediately without slotting or listening, any frame sent at <code>t₀</code> of
                  length <code>T</code> collides if another node starts anywhere in{' '}
                  <code>(t₀ − T, t₀ + T)</code>—a <code>2T</code> vulnerable window. Under Poisson
                  load <code>G</code>, zero collisions occur with probability{' '}
                  <code>e⁻²ᴳ</code>, giving <code>S = G·e⁻²ᴳ</code> which peaks at{' '}
                  <code>G = 0.5</code> (<code>1/(2e) ≈ 18.4%</code>).
                </li>
                <li>
                  <strong>Step 2 — Slotted ALOHA (36.8% ceiling):</strong> Synchronizing starts to
                  discrete slot ticks halves the vulnerable window from <code>2T</code> to{' '}
                  <code>T</code>, giving <code>S = G·e⁻ᴳ</code> peaking at <code>G = 1</code> (
                  <code>1/e ≈ 36.8%</code>).
                </li>
                <li>
                  <strong>Step 3 — Kleinrock &amp; Lam Bistability (1975):</strong> Without
                  adaptive backoff, pushing offered load past <code>G = 1</code> triggers a runaway
                  backlog: collisions force retransmissions, which raise <code>G</code> further,
                  driving throughput <code>S → 0</code> (drift collapse).
                </li>
                <li>
                  <strong>Step 4 — Bianchi’s 802.11 DCF Markov Model (2000):</strong> Real Wi-Fi
                  avoids drift collapse in two ways: Carrier Sensing shrinks collision intervals
                  from full data frames to short idle/DIFS slots, and Binary Exponential Backoff
                  doubles the contention window <code>W</code> up to <code>2ᵐW</code> on collision
                  probability <code>p</code>, automatically lowering per-slot attempt rate{' '}
                  <code>τ</code> as active stations <code>n</code> grow!
                </li>
              </ol>
              <Callout kind="invariant" title="Why Carrier Sensing & Adaptive Backoff Are Essential">
                Pure and Slotted ALOHA transmit blindly without listening first, capping efficiency at{' '}
                <strong>18.4%</strong> and <strong>36.8%</strong>. Sensing the medium first (CSMA)
                plus <strong>Binary Exponential Backoff</strong> keeps 802.11 DCF throughput stable
                under heavy contention instead of collapsing to zero.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Packet Switching in a Multiaccess Broadcast Channel: Performance Evaluation',
              authors: 'Leonard Kleinrock & Simon S. Lam',
              venue: 'IEEE Transactions on Communications, Vol. COM-23, No. 4, pp. 410–423',
              year: 1975,
              note: 'Proved ALOHA bistability and dynamic channel stabilization conditions.',
            },
            {
              label: 'Performance Analysis of the IEEE 802.11 Distributed Coordination Function',
              authors: 'Giuseppe Bianchi',
              venue: 'IEEE Journal on Selected Areas in Communications (JSAC), Vol. 18, No. 3, pp. 535–547',
              year: 2000,
              note: 'Canonical 2D Markov chain model predicting 802.11 DCF saturation throughput.',
            },
          ],
        },
        {
          id: 'why-csmacd-fails-radio',
          title: 'Multiple Access & Why Ethernet’s CSMA/CD Fails on Radio',
          subtitle:
            'Radio is an open shared medium. Classic Ethernet listened WHILE transmitting to abort collisions—two laws of RF physics make that impossible over Wi-Fi.',
          tag: 'RF Physics',
          fragments: 2,
          takeaway:
            'Shared links use Partitioning, Random Access, or Taking Turns. On Wi-Fi, 10⁸× self-interference and Hidden Terminals break CSMA/CD completely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.78rem', padding: '0.42rem 0.78rem' }}>
                <div>
                  <strong>Multiple Access Taxonomy (Sharing One Wire or Radio Channel):</strong>{' '}
                  <strong>1. Partitioning</strong> (slice frequency/time: FDMA, TDMA, OFDMA) ·{' '}
                  <strong>2. Random Access</strong> (contend dynamically: ALOHA → CSMA/CD → CSMA/CA) ·{' '}
                  <strong>3. Taking Turns</strong> (coordinator schedules speakers: Polling / Wi-Fi 6 Trigger Frames).
                </div>
              </div>
              <HiddenTerminalSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Law 1: Cannot Listen While Transmitting
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Classic Ethernet used{' '}
                      <strong>CSMA/CD (Carrier Sense Multiple Access with Collision Detection)</strong>
                      : listen before talking, and listen <em>while</em> talking to abort on voltage
                      spikes. On Wi-Fi, your antenna transmits at ~100 mW while a peer arrives at ~1
                      nW (<strong>100,000,000× weaker!</strong>)—self-interference blinds your
                      receiver while transmitting.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Law 2: The Hidden Terminal Problem
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Radio power attenuates rapidly with distance and walls. Station A and Station C
                      both reach Access Point B, yet are <strong>out of range of each other</strong>.
                      Even if A senses the carrier before sending, A cannot hear C already
                      talking—so A and C transmit simultaneously and destroy each other’s frames at B!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Wired links have a uniform electrical medium: if two hosts transmit on a legacy
                coaxial bus, every host on that wire sees the voltage collision. Radio waves decay
                roughly with <code>1/r²</code> in free space (and <code>1/r³</code> to{' '}
                <code>1/r⁴</code> indoors through walls and furniture), creating asymmetric hearing
                graphs.
              </p>
              <Callout kind="invariant" title="Companion Anomaly: The Exposed Terminal Problem">
                The mirror image of the Hidden Terminal Problem is the{' '}
                <strong>Exposed Terminal Problem</strong>: suppose Station B is transmitting to A
                (to its left), and nearby Station C wants to transmit to D (far to its right). C
                hears B’s radio energy and needlessly stays silent—even though B’s signal wouldn’t
                interfere at D and C’s signal wouldn’t interfere at A! Wi-Fi 6’s{' '}
                <strong>BSS Coloring</strong> (Spatial Reuse) mitigates this by tagging frames with
                a 6-bit color ID so neighboring cells can safely transmit concurrently if signal
                interference is below threshold.
              </Callout>
            </>
          ),
          terms: ['CSMA/CD', 'Self-Interference', 'Hidden Terminal Problem', 'Exposed Terminal Problem'],
        },
        {
          id: 'wifi-csmaca-rts-cts',
          title: 'Wi-Fi (802.11) CSMA/CA: Exponential Backoff, RTS/CTS & Link-Layer ACKs',
          subtitle:
            'Since radio stations cannot abort mid-collision, IEEE 802.11 avoids collisions up front (CSMA/CA), reserves the channel around the AP (RTS/CTS), and ACKs every frame at Layer 2.',
          tag: 'IEEE 802.11 MAC',
          takeaway:
            'Wi-Fi replaces collision detection with Collision Avoidance: random backoff + RTS/CTS virtual reservation (NAV) + mandatory Link-Layer ACKs.',
          visual: (
            <SequenceDiagram
              title="802.11 CSMA/CA with RTS/CTS Reservation & Mandatory L2 ACK"
              actors={[
                { id: 'a', label: 'Station A', sublabel: 'Sender' },
                { id: 'ap', label: 'Access Point (B)', sublabel: 'Hears both A & C' },
                { id: 'c', label: 'Hidden Station C', sublabel: 'Hears AP, NOT A' },
              ]}
              steps={[
                {
                  from: 'a',
                  to: 'a',
                  label: 'Sense Idle (DIFS) + Random Backoff Countdown',
                  detail:
                    'Station A senses the radio channel idle for DIFS (Distributed Inter-Frame Space), then picks a random slot count from [0, CW] (Contention Window) and counts down while idle so multiple waiting stations don’t collide immediately.',
                  cost: 'DIFS + Backoff',
                },
                {
                  from: 'a',
                  to: 'ap',
                  label: 'RTS (Request to Send, Duration = T_total)',
                  detail:
                    'Station A transmits a tiny 20-byte RTS frame asking to reserve the air for the full Data + ACK duration. Even if an RTS collides, losing 20 bytes is vastly cheaper than losing a 1,500-byte data frame!',
                  cost: '20 B',
                },
                {
                  from: 'ap',
                  to: 'a',
                  label: 'CTS (Clear to Send) after short SIFS',
                  detail:
                    'After SIFS (Short Inter-Frame Space — shorter than DIFS so no newcomer can barge in!), AP B broadcasts a 14-byte CTS granting A the floor.',
                  cost: 'SIFS + 14 B',
                  kind: 'return',
                },
                {
                  from: 'ap',
                  to: 'c',
                  label: 'Hidden Station C Hears CTS → Sets NAV Timer!',
                  detail:
                    'Crucial trick: Hidden Station C couldn’t hear A’s RTS, but C DOES hear AP B’s CTS! C reads the duration field, sets its NAV (Network Allocation Vector — virtual carrier sense), and stays strictly silent until A’s ACK finishes.',
                  cost: 'Hidden Terminal Solved',
                },
                {
                  from: 'a',
                  to: 'ap',
                  label: '802.11 Data Frame (Collision-Free)',
                  detail:
                    'Station A sends the full data frame while C’s NAV keeps the air quiet around AP B.',
                  cost: 'Up to 1500+ B',
                },
                {
                  from: 'ap',
                  to: 'a',
                  label: 'Mandatory Link-Layer ACK (after SIFS)',
                  detail:
                    'AP B verifies CRC-32 and replies immediately with an L2 ACK. If NO ACK arrives, A assumes collision/noise, DOUBLES its Contention Window (Binary Exponential Backoff: 15 → 31 → 63 → … → 1023), and retries!',
                  cost: 'L2 Reliability',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare wired Ethernet vs. Wi-Fi on <strong>Link-Layer ACKs</strong>:
              </p>
              <ul>
                <li>
                  <strong>Wired Full-Duplex Ethernet:</strong> Zero L2 ACKs. Bit errors are rarer
                  than 1 in 10¹² and switches eliminate collisions, so delegating loss recovery to
                  Layer 4 (TCP) keeps L2 ultra-simple and fast.
                </li>
                <li>
                  <strong>Wi-Fi (802.11):</strong> High RF bit-error rates (10⁻⁴–10⁻³) plus unseen
                  collisions make waiting hundreds of milliseconds for TCP timeouts catastrophic.
                  Immediate microsecond-scale <strong>L2 ACKs</strong> (and{' '}
                  <strong>Block ACKs</strong> for aggregated A-MPDU bursts in modern Wi-Fi) hide
                  wireless loss from TCP!
                </li>
              </ul>
              <Callout kind="production" title="When Is RTS/CTS Actually Enabled in Practice?">
                Because RTS + CTS adds extra airtime overhead on every frame, most Wi-Fi routers
                keep RTS/CTS disabled for short packets and enable it above a configurable{' '}
                <strong>RTS Threshold</strong> (e.g., frames &gt; 500–2,347 bytes) or dynamically
                via <strong>CTS-to-Self</strong> protection when legacy clients or high retry rates
                appear.
              </Callout>
            </>
          ),
          terms: [
            'CSMA/CA',
            'DIFS & SIFS',
            'Binary Exponential Backoff',
            'RTS / CTS',
            'NAV (Network Allocation Vector)',
            'Link-Layer ACK',
          ],
          references: [
            {
              label: 'IEEE Std 802.11 — Wireless LAN Medium Access Control (MAC) and Physical Layer (PHY)',
              venue: 'IEEE Standards Association',
            },
          ],
        },
        {
          id: 'wifi-frame-format-security',
          title: 'IEEE 802.11 3-Address Bridging Frame & Wireless L2 Security',
          subtitle:
            'Wi-Fi frames carry 3 (or 4) MAC addresses so Access Points bridge wireless clients onto wired 2-MAC Ethernet—and because anyone in range hears the air, L2 encryption is mandatory.',
          tag: '802.11 Frame & Security',
          fragments: 2,
          takeaway:
            '802.11 adds a 3rd MAC (BSSID/AP) to bridge radio onto wired Ethernet; WPA3-SAE (Dragonfly) + 802.11w PMF eliminate WPA2’s offline cracking, KRACK nonce reuse, and spoofed deauth floods.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <BitField
                title="IEEE 802.11 Data Frame (Uplink: Station A → Access Point → Wired Gateway Router)"
                wordWidthLabel="24–30 B MAC header + Payload + 4 B FCS (vs. 14 B wired Ethernet)"
                defaultSelectedId="w-a3"
                segments={[
                  {
                    id: 'w-fc',
                    bits: '2 B',
                    name: 'Frame Ctrl',
                    value: 'ToDS=1',
                    widthWeight: 1.05,
                    tone: 'default',
                    description:
                      'Protocol version, frame type (Management / Control / Data), Protected (encrypted) bit, and ToDS/FromDS direction bits telling how to interpret Address 1–4.',
                  },
                  {
                    id: 'w-dur',
                    bits: '2 B',
                    name: 'Duration',
                    value: 'NAV µs',
                    widthWeight: 0.95,
                    tone: 'warn',
                    description:
                      'Remaining transmission time in microseconds. Every overhearing station loads this value into its NAV (Network Allocation Vector) virtual carrier-sense timer!',
                  },
                  {
                    id: 'w-a1',
                    bits: '6 B',
                    name: 'Addr 1 (RA)',
                    value: 'AP BSSID',
                    widthWeight: 1.45,
                    tone: 'accent',
                    description:
                      'Receiver Address: the immediate wireless NIC receiving this radio frame (on uplink, the Access Point’s radio MAC / BSSID).',
                  },
                  {
                    id: 'w-a2',
                    bits: '6 B',
                    name: 'Addr 2 (TA)',
                    value: 'Host A MAC',
                    widthWeight: 1.45,
                    tone: 'purple',
                    description:
                      'Transmitter Address: the immediate wireless NIC sending this radio frame (so the AP knows where to send the microsecond Link-Layer ACK!).',
                  },
                  {
                    id: 'w-a3',
                    bits: '6 B',
                    name: 'Addr 3 (DA/SA)',
                    value: 'Router MAC',
                    widthWeight: 1.65,
                    tone: 'ok',
                    description:
                      'Why Ethernet only needs 2 MACs while Wi-Fi needs 3: the AP is a Layer 2 bridge, NOT a router! Addr 3 holds the ultimate wired-LAN Destination MAC (e.g., Default Gateway Router) so the AP can translate the 802.11 frame directly into a 2-MAC Ethernet II frame (Src=Addr2, Dst=Addr3).',
                    hardwareEffect:
                      'Wireless mesh/WDS backhaul links (AP-to-AP, ToDS=1 & FromDS=1) add an optional 4th MAC address (Addr 4) so both wireless hops AND both wired endpoints are preserved.',
                  },
                  {
                    id: 'w-seq',
                    bits: '2 B',
                    name: 'Seq Ctrl',
                    value: 'Dedup',
                    widthWeight: 0.9,
                    tone: 'default',
                    description:
                      'Sequence & fragment numbers allowing the receiver to deduplicate retransmitted frames when an L2 ACK was lost in flight.',
                  },
                  {
                    id: 'w-pay',
                    bits: 'Encrypted + 4 B',
                    name: 'AES Payload + FCS',
                    widthWeight: 1.65,
                    tone: 'teal',
                    description:
                      'AES-CCMP / GCMP encrypted IP packet + Message Integrity Code (MIC) + 4-byte CRC-32 FCS.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderColor: 'var(--danger-border)', padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      WPA2 Flaws: Offline Cracking &amp; KRACK (CVE-2017-13077)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Wired Ethernet assumes physical cable security; Wi-Fi broadcasts to everyone in
                      range. <strong>WPA2-PSK</strong> suffered two major flaws: (1) passive capture
                      of its 4-Way Handshake enabled offline GPU password cracking, and (2){' '}
                      <strong>KRACK (Key Reinstallation Attack)</strong> replayed Message 3 to reset
                      the encryption nonce to zero—breaking AES-CCMP confidentiality!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderColor: 'var(--ok-border)', padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      WPA3-SAE (Dragonfly) &amp; 802.11w Protected Management
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>WPA3-Personal</strong> replaces PSK with{' '}
                      <strong>SAE (Simultaneous Authentication of Equals / Dragonfly)</strong>—an
                      interactive zero-knowledge handshake blocking offline dictionary attacks and
                      providing <strong>Forward Secrecy</strong>. It also mandates{' '}
                      <strong>802.11w PMF (Protected Management Frames)</strong>, cryptographically
                      signing Deauth frames to stop Wi-Fi jam/kick attacks!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>3-Address 802.11 header</strong> connects wired and
                wireless Layer 2: when your laptop sends a packet to your home router via a ceiling
                Access Point, the radio frame carries <code>Addr 1 = AP BSSID</code>,{' '}
                <code>Addr 2 = Laptop MAC</code>, and <code>Addr 3 = Router MAC</code>. The AP
                terminates the radio hop, verifies the CRC-32, sends an immediate 802.11 L2 ACK back
                to <code>Addr 2</code>, and emits a standard 2-MAC wired Ethernet II frame with{' '}
                <code>Dst = Addr 3</code> and <code>Src = Addr 2</code> onto the switch port!
              </p>
              <Callout kind="research" title="KRACK: Key Reinstallation Attacks (Vanhoef & Piessens, CCS 2017)">
                In 2017, Mathy Vanhoef and Frank Piessens proved that the IEEE 802.11i (WPA2)
                4-Way Handshake state machine allowed an active Man-in-the-Middle to block Message 4
                and replay Message 3—forcing the client to reinstall an already-in-use Pairwise
                Transient Key (PTK) and reset its packet nonce counter to zero. Reusing a stream
                cipher nonce lets attackers recover XORed keystream bytes and decrypt/inject packets
                without ever knowing the Wi-Fi password.
              </Callout>
            </>
          ),
          terms: ['802.11 3-Address Frame', 'BSSID', 'WPA2 KRACK (CVE-2017-13077)', 'WPA3-SAE (Dragonfly)', '802.11w PMF'],
          references: [
            {
              label: 'Key Reinstallation Attacks: Forcing Nonce Reuse in WPA2',
              authors: 'M. Vanhoef & F. Piessens',
              venue: 'ACM Conference on Computer and Communications Security (CCS)',
              year: 2017,
            },
            {
              label: 'IEEE Std 802.11w — Protected Management Frames (PMF)',
              venue: 'IEEE Standards Association',
              year: 2009,
            },
          ],
        },
        {
          id: 'wifi-6-7-ofdma-mumimo',
          title: 'Modern Wi-Fi 6 & 7 (802.11ax / 802.11be): OFDMA, MU-MIMO & MLO',
          subtitle:
            'Legacy Wi-Fi collapsed in crowded offices because only ONE device could hold the channel per turn. Wi-Fi 6 and 7 turn Wi-Fi into a scheduled, multi-user, multi-band fabric.',
          tag: 'Wi-Fi 6 / 7',
          fragments: 3,
          takeaway:
            'Wi-Fi 6/7 slash dense-network latency via OFDMA Resource Units and MU-MIMO beams, while Wi-Fi 7 adds Multi-Link Operation (STR/NSTR) and Preamble Puncturing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OfdmVsOfdmaSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. OFDMA Resource Units (RUs)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <strong>OFDM</strong> (Orthogonal Frequency-Division Multiplexing) gave all
                      subcarriers to 1 device per turn—so tiny packets wasted most airtime on fixed
                      preambles and backoff. <strong>OFDMA</strong> (…Multiple Access) uses an AP{' '}
                      <strong>Trigger Frame</strong> to schedule parallel narrow{' '}
                      <strong>Resource Units (RUs)</strong> for many users at once!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. UL/DL MU-MIMO &amp; TWT
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <strong>UL/DL MU-MIMO</strong> (Uplink / Downlink Multi-User Multiple-Input
                      Multiple-Output) steers phased antenna beams at separate clients on the same
                      frequency simultaneously (up to 16×16 in Wi-Fi 7).{' '}
                      <strong>TWT (Target Wake Time)</strong> schedules exact IoT/phone wake slots
                      to save battery.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Wi-Fi 7: MLO (STR/NSTR) &amp; Puncturing
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Adds 320 MHz channels, <strong>4096-QAM</strong> (12 bits/symbol modulation),{' '}
                      <strong>Preamble Puncturing</strong> (carving out narrow interference notches
                      without dropping the whole wide channel), and{' '}
                      <strong>MLO (Multi-Link Operation)</strong> bonding 5 + 6 GHz in{' '}
                      <strong>STR</strong> (Simultaneous TX+RX) or <strong>NSTR</strong> (sync TX/RX)
                      mode!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the architectural evolution: classic 802.11a/g/n/ac relied purely on
                decentralized random contention (CSMA/CA), which works fine with 3 laptops at home
                but suffers severe collision overhead with 80 devices in a lecture hall or airport.
                <strong>Wi-Fi 6 (802.11ax, 2021)</strong> borrowed cellular LTE/5G’s best idea:
                AP-coordinated <strong>Trigger Frames</strong> that synchronize multiple clients to
                transmit uplink OFDMA Resource Units at the exact same microsecond!
              </p>
              <Callout kind="production" title="Wi-Fi 7 Deep Dive: MLO (STR vs. NSTR) & Preamble Puncturing">
                <ul>
                  <li>
                    <strong>STR (Simultaneous Transmit &amp; Receive):</strong> High-end APs and
                    wide-band pairs (e.g., 5 GHz + 6 GHz with sufficient frequency separation) can
                    transmit on one band while simultaneously receiving on the other—slashing
                    jitter for AR/VR and cloud gaming.
                  </li>
                  <li>
                    <strong>NSTR (Non-Simultaneous TX/RX):</strong> Compact phones or adjacent bands
                    lack antenna isolation (TX on Link 1 would deafen RX on Link 2), so both links
                    synchronize their TX/RX boundaries—still bonding throughput and seamlessly
                    steering around congested bands.
                  </li>
                  <li>
                    <strong>Preamble Puncturing:</strong> Previously, if a single 20 MHz slice of a
                    160 MHz channel suffered radar or neighbor interference, Wi-Fi had to shrink the
                    entire channel down to 20/40 MHz. Wi-Fi 7 &quot;punctures&quot; out just the
                    noisy 20/40 MHz notch and keeps transmitting across the remaining 120–280 MHz!
                  </li>
                </ul>
              </Callout>
              <Callout kind="production" title="Why Real Wi-Fi Throughput Is ~50–65% of PHY Rate (+ Linux Wireless CLI)">
                Even if macOS shows a <code>1,200 Mbps</code> Wi-Fi 6 link rate, expect roughly{' '}
                <code>650–800 Mbps</code> of real TCP throughput. Unlike full-duplex wired
                Ethernet, a single Wi-Fi band is still half-duplex and pays continuous MAC overhead
                for management beacons, DIFS/SIFS gaps, random backoff, Block ACKs, and
                retransmission of noisy subframes. On Linux hosts, inspect live PHY modulation and
                retry storms with <code>iw dev wlan0 station dump</code> (check <code>tx bitrate</code>,{' '}
                <code>rx bitrate</code>, <code>signal</code> dBm, <code>tx retries</code>, and{' '}
                <code>tx failed</code>) alongside <code>iw dev wlan0 link</code>.
              </Callout>
            </>
          ),
          terms: [
            'OFDM',
            'OFDMA',
            'Resource Unit (RU)',
            'MU-MIMO',
            'Target Wake Time (TWT)',
            'Wi-Fi 7 MLO (STR / NSTR)',
            'Preamble Puncturing',
            '4096-QAM',
          ],
          references: [
            {
              label: 'IEEE Std 802.11ax-2021 — High-Efficiency WLAN (Wi-Fi 6)',
              venue: 'IEEE Standards Association',
              year: 2021,
            },
            {
              label: 'IEEE Std 802.11be — Extremely High Throughput WLAN (Wi-Fi 7)',
              venue: 'IEEE Standards Association',
              year: 2024,
            },
          ],
        },
        {
          id: 'wifi-internals-check',
          title: 'Retrieval Check: Diagnosing a Concrete-Pillar Wi-Fi Collapse',
          subtitle: 'Identify the physical-layer root cause and the 802.11 protocol defense.',
          tag: 'Check 2.2.2',
          visual: (
            <CheckQuestion
              scenario="Two engineers sit on opposite sides of a thick concrete elevator shaft in an open office. Both laptops show a strong -55 dBm signal to the ceiling Access Point in the hallway, and each gets 450 Mbps alone. Whenever BOTH upload large Docker images simultaneously, throughput collapses by 5× with massive L2 retransmission spikes."
              prompt="What is causing the throughput collapse, and which 802.11 mechanism specifically prevents it?"
              options={[
                {
                  id: 'a',
                  label: 'Hidden Terminal collisions at the AP; RTS/CTS solves it via CTS setting each peer’s NAV',
                  detail: 'Both sense "idle" air and collide blindly at the AP.',
                },
                {
                  id: 'b',
                  label: 'A Layer 2 Broadcast Storm across the shaft; Spanning Tree Protocol on laptops fixes it',
                  detail: 'STP breaks wireless upload loops.',
                },
                {
                  id: 'c',
                  label: 'CSMA/CD collision detection misfires because radio propagates slower than copper wire',
                  detail: 'Wi-Fi uses CSMA/CD with longer slot times.',
                },
                {
                  id: 'd',
                  label: 'Conflicting 48-bit MAC addresses across the AP; ARP cache poisoning resolves conflicts',
                  detail: 'Duplicate OUIs cause signal cancellation.',
                },
              ]}
              correctId="a"
              explanation="The concrete shaft attenuates radio signals between the two laptops so neither can sense the other's carrier—classic Hidden Terminal Problem! Both sense an idle channel and transmit large 1,500-byte frames simultaneously, colliding at the Access Point and triggering repeated binary exponential backoff retries. Enabling RTS/CTS (or Wi-Fi 6 AP-scheduled uplink OFDMA) lets the Access Point broadcast a CTS/Trigger Frame that BOTH laptops hear, setting the rival station's NAV so uploads no longer collide."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 options to connect RF physics to 802.11 MAC behavior:
              </p>
              <ul>
                <li>
                  <strong>Why B is wrong:</strong> STP resolves loops between wired Layer 2
                  switches, not simultaneous wireless uploads to one Access Point.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> Wi-Fi does <em>not</em> use CSMA/CD—a radio
                  cannot hear collisions while transmitting due to 10⁸× self-interference, and
                  radio waves actually travel <em>faster</em> in air (~300,000 km/s) than signals
                  in copper/glass!
                </li>
                <li>
                  <strong>Why D is wrong:</strong> Two laptops from the same vendor share an OUI
                  prefix, not a full 48-bit MAC, and ARP poisoning steals L2 traffic rather than
                  causing RF collisions.
                </li>
                <li>
                  <strong>Why A is right:</strong> The concrete shaft blocks radio waves between the
                  two laptops, creating a textbook <strong>Hidden Terminal Problem</strong>: both
                  sense idle air, send full 1,500-byte frames simultaneously, and collide blindly at
                  the AP. RTS/CTS (or Wi-Fi 6 Trigger-Frame OFDMA) solves this because the AP
                  broadcasts CTS/Trigger to <em>both</em> laptops, setting the rival’s NAV timer.
                </li>
              </ul>
              <p>
                This completes Layer 2! Notice the exact open problem Chapter 2 leaves behind:
                <strong>MAC addresses are flat and L2 broadcasts only scale inside one VLAN/LAN.</strong>{' '}
                How do we connect millions of separate Ethernet LANs and Wi-Fi cells across the
                entire planet without flooding the world or storing 50 billion flat MAC entries in
                every switch? That is the exact problem solved by <strong>Chapter 3: IP, CIDR
                Subnetting, OSPF &amp; BGP Routing</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
