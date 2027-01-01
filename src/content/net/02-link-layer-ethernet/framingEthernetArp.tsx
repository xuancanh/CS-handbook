import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function LinkLayerOneHopSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="How the Link Layer wraps a Network Layer packet into a Frame inside the NIC to cross a single physical hop"
    >
      {/* Left Host */}
      <rect x="10" y="14" width="212" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="116" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Sending Host (Node A)
      </text>
      <rect x="22" y="48" width="188" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="116" y="64" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        L3 Network (OS Kernel)
      </text>
      <text x="116" y="78" textAnchor="middle" fontSize="9.2" className="mono" fill="var(--text-muted)">
        Builds IP Packet
      </text>

      <line x1="116" y1="84" x2="116" y2="104" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="116,106 111,98 121,98" fill="var(--accent)" />

      <rect x="22" y="106" width="188" height="74" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="116" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        L2 Link Layer (NIC Silicon)
      </text>
      <text x="116" y="142" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1. Add Frame Header (Local Addrs)
      </text>
      <text x="116" y="157" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        2. Append Check-Bits Trailer
      </text>
      <text x="116" y="172" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        3. Drive Copper / Fiber / Radio
      </text>

      {/* Center Wire / Frame */}
      <line x1="222" y1="142" x2="554" y2="142" stroke="var(--border-strong)" strokeWidth="3" />
      <polygon points="558,142 548,136 548,148" fill="var(--accent)" />

      <text x="390" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Single Physical Link (One Hop)
      </text>
      <text x="390" y="51" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--text-muted)">
        Raw Physical Bits: …01010110110010110101…
      </text>

      {/* Encapsulated Frame */}
      <g transform="translate(240, 74)">
        <rect x="0" y="0" width="78" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="39" y="19" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
          L2 Header
        </text>
        <text x="39" y="34" textAnchor="middle" fontSize="8.3" className="mono" fill="var(--text-muted)">
          Local Addrs
        </text>

        <rect x="80" y="0" width="140" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="150" y="19" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
          L3 IP Packet
        </text>
        <text x="150" y="34" textAnchor="middle" fontSize="8.4" className="mono" fill="var(--text-muted)">
          Opaque Payload (bytes)
        </text>

        <rect x="222" y="0" width="78" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="261" y="19" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
          L2 Trailer
        </text>
        <text x="261" y="34" textAnchor="middle" fontSize="8.3" className="mono" fill="var(--text-muted)">
          Check Bits
        </text>
      </g>

      <text x="390" y="166" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        A Frame lives for ONLY ONE HOP — routers strip it and build a brand-new L2 Frame on the next link
      </text>

      {/* Right Node */}
      <rect x="558" y="14" width="212" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="664" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Next-Hop Node (B)
      </text>
      <rect x="570" y="48" width="188" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="664" y="64" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        L3 Network (OS Kernel)
      </text>
      <text x="664" y="78" textAnchor="middle" fontSize="9.2" className="mono" fill="var(--text-muted)">
        Receives Clean IP Packet
      </text>

      <line x1="664" y1="106" x2="664" y2="86" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="664,84 659,92 669,92" fill="var(--ok)" />

      <rect x="570" y="106" width="188" height="74" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="664" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        L2 Link Layer (NIC Silicon)
      </text>
      <text x="664" y="142" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1. Find Frame Start / End
      </text>
      <text x="664" y="157" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        2. Verify Check Bits (Drop if bad!)
      </text>
      <text x="664" y="172" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        3. Check Dest Addr → Deliver to OS
      </text>
    </svg>
  );
}

function CollisionTimingSvg() {
  return (
    <svg
      viewBox="0 0 360 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 360, margin: '0 auto' }}
      role="img"
      aria-label="Space-time diagram showing worst-case CSMA/CD collision detection requiring transmission time at least twice propagation delay"
    >
      {/* Top node labels */}
      <rect x="14" y="10" width="96" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="62" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Host A (x = 0)
      </text>
      <rect x="250" y="10" width="96" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="298" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Host B (x = d)
      </text>

      {/* Distance arrow */}
      <line x1="114" y1="26" x2="246" y2="26" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="180" y="21" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text-muted)">
        d_prop = d / s
      </text>

      {/* Vertical timelines */}
      <line x1="62" y1="44" x2="62" y2="206" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="298" y1="44" x2="298" y2="206" stroke="var(--border-strong)" strokeWidth="2" />

      {/* A starts transmitting at t = 0 */}
      <circle cx="62" cy="58" r="4" fill="var(--accent)" />
      <text x="14" y="61" fontSize="8.8" className="mono" fill="var(--accent)">
        t=0
      </text>
      <line x1="62" y1="58" x2="296" y2="122" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="180" y="82" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)" transform="rotate(15 180 82)">
        A’s first bit travels →
      </text>

      {/* B starts right before A arrives: t = d_prop - ε */}
      <circle cx="298" cy="122" r="5" fill="var(--danger)" />
      <text x="306" y="118" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        ⚡ Collide!
      </text>
      <text x="306" y="131" fontSize="8.3" className="mono" fill="var(--text-muted)">
        t ≈ d_prop
      </text>

      {/* Collision echo returns to A at t = 2*d_prop */}
      <line x1="296" y1="124" x2="64" y2="188" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <polygon points="62,188 73,189 70,180" fill="var(--danger)" />
      <text x="180" y="148" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)" transform="rotate(-15 180 148)">
        ← Collision energy returns
      </text>

      {/* A must still be transmitting at t = 2*d_prop */}
      <rect x="54" y="58" width="16" height="130" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" fillOpacity="0.65" />
      <circle cx="62" cy="188" r="4.5" fill="var(--ok)" />
      <text x="8" y="191" fontSize="8.5" fontWeight="700" className="mono" fill="var(--ok)">
        2·d_prop
      </text>

      {/* Bottom invariant */}
      <rect x="12" y="200" width="336" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="180" y="214" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        A must STILL be sending at t = 2·d_prop to hear the collision!
      </text>
    </svg>
  );
}

function DefaultGatewayHopSvg() {
  return (
    <svg
      viewBox="0 0 780 182"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Off-subnet packet delivery showing Host A ARPing for its local Default Gateway Router while IP addresses stay fixed end-to-end and Ethernet MACs rewrite at each hop"
    >
      {/* Host A */}
      <rect x="12" y="24" width="136" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="80" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Host A (LAN)
      </text>
      <text x="80" y="63" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--accent)">
        IP: 10.0.1.11/24
      </text>
      <text x="80" y="78" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--text-muted)">
        MAC: AA:01
      </text>
      <text x="80" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        ARPs for 10.0.1.1 (GW)!
      </text>

      {/* Router R1 */}
      <rect x="322" y="20" width="144" height="92" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="394" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Default Gateway R1
      </text>
      <text x="394" y="57" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text-secondary)">
        LAN: 10.0.1.1 · RR:01
      </text>
      <text x="394" y="72" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text-secondary)">
        WAN: 203.0.113.1 · RR:02
      </text>
      <text x="394" y="90" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--warn)">
        Strips L2 → Rewrites MACs
      </text>
      <text x="394" y="103" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        IP header stays untouched
      </text>

      {/* Host Z */}
      <rect x="632" y="24" width="136" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="700" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Host Z (google.com)
      </text>
      <text x="700" y="63" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--ok)">
        IP: 142.250.190.46
      </text>
      <text x="700" y="78" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--text-muted)">
        MAC: ZZ:99 (Remote)
      </text>
      <text x="700" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Never sees Host A’s MAC!
      </text>

      {/* Hop 1 arrow */}
      <line x1="148" y1="64" x2="318" y2="64" stroke="var(--accent)" strokeWidth="2.4" />
      <polygon points="321,64 311,59 311,69" fill="var(--accent)" />
      <text x="234" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Hop 1 (Local Ethernet)
      </text>

      {/* Hop 2 arrow */}
      <line x1="466" y1="64" x2="628" y2="64" stroke="var(--ok)" strokeWidth="2.4" />
      <polygon points="631,64 621,59 621,69" fill="var(--ok)" />
      <text x="548" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Next Hop (ISP / Remote Link)
      </text>

      {/* Hop 1 Frame Box */}
      <rect x="144" y="118" width="218" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="253" y="135" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--accent)">
        L2: Src=AA:01 · Dst=RR:01 (Gateway)
      </text>
      <text x="253" y="152" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text)">
        L3: Src=10.0.1.11 · Dst=142.250.190.46
      </text>
      <text x="253" y="166" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Off-subnet → Dst MAC is Gateway, NOT Z
      </text>

      {/* Hop 2 Frame Box */}
      <rect x="424" y="118" width="218" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="533" y="135" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--ok)">
        L2: Src=RR:02 · Dst=ZZ:99 (Rewritten!)
      </text>
      <text x="533" y="152" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text)">
        L3: Src=10.0.1.11 · Dst=142.250.190.46
      </text>
      <text x="533" y="166" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        L3 IP unchanged end-to-end; L2 changes per hop
      </text>
    </svg>
  );
}

function GratuitousArpSvg() {
  return (
    <svg
      viewBox="0 0 780 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Gratuitous ARP updating switch MAC tables and client ARP caches during high-availability Virtual IP failover"
    >
      {/* Primary (Crashed) */}
      <rect x="18" y="18" width="186" height="82" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="5 4" />
      <text x="111" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        LB-1 (Primary — CRASHED)
      </text>
      <text x="111" y="59" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--text-secondary)">
        Old VIP: 10.0.1.100
      </text>
      <text x="111" y="75" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--text-muted)">
        MAC: 11:AA (Port 1)
      </text>
      <text x="111" y="91" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Keepalived VRRP Heartbeat Lost
      </text>

      {/* Standby (Promoted) */}
      <rect x="18" y="124" width="186" height="86" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="111" y="146" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        LB-2 (New Active!)
      </text>
      <text x="111" y="165" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--text)">
        Claims VIP: 10.0.1.100
      </text>
      <text x="111" y="181" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--text-secondary)">
        MAC: 22:BB (Port 2)
      </text>
      <text x="111" y="199" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--ok)">
        Broadcasts Gratuitous ARP →
      </text>

      {/* Switch */}
      <rect x="292" y="74" width="178" height="80" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="381" y="97" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Top-of-Rack (ToR) Switch
      </text>
      <text x="381" y="116" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--ok)">
        Updates 22:BB → P2 (§2.2)
      </text>
      <text x="381" y="133" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Delivers GARP to all LAN peers
      </text>

      {/* Wire LB-1 to Switch (dead) */}
      <line x1="204" y1="60" x2="292" y2="96" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="248" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        ✕ DOWN
      </text>

      {/* Wire LB-2 to Switch (GARP) */}
      <line x1="204" y1="166" x2="292" y2="126" stroke="var(--ok)" strokeWidth="2.5" />
      <polygon points="292,126 281,125 285,135" fill="var(--ok)" />

      {/* GARP Packet Callout */}
      <rect x="244" y="170" width="276" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="382" y="186" textAnchor="middle" fontSize="9.3" fontWeight="700" className="mono" fill="var(--warn)">
        GARP: Dst=FF:FF:FF:FF:FF:FF · Src=22:BB
      </text>
      <text x="382" y="201" textAnchor="middle" fontSize="9.1" className="mono" fill="var(--text-secondary)">
        &quot;10.0.1.100 is now at 22:BB&quot; (Unsolicited)
      </text>

      {/* Clients / Routers updated */}
      <line x1="470" y1="96" x2="550" y2="62" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="552,61 541,60 545,70" fill="var(--accent)" />

      <line x1="470" y1="130" x2="550" y2="152" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="552,153 544,145 541,155" fill="var(--accent)" />

      <rect x="552" y="24" width="216" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="660" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Upstream Router / Peers
      </text>
      <text x="660" y="64" textAnchor="middle" fontSize="9.5" className="mono" fill="var(--text-muted)" textDecoration="line-through">
        10.0.1.100 → 11:AA
      </text>
      <text x="660" y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" className="mono" fill="var(--ok)">
        10.0.1.100 → 22:BB (Updated!)
      </text>

      <rect x="552" y="118" width="216" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="660" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        App Servers (Same LAN)
      </text>
      <text x="660" y="158" textAnchor="middle" fontSize="9.5" className="mono" fill="var(--text-muted)" textDecoration="line-through">
        10.0.1.100 → 11:AA
      </text>
      <text x="660" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" className="mono" fill="var(--ok)">
        Failover in &lt; 10 ms (No TTL wait)
      </text>
    </svg>
  );
}

function ArpSpoofingSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="ARP Cache Poisoning Man-in-the-Middle attack and Dynamic ARP Inspection switch defense"
    >
      {/* Victim */}
      <rect x="18" y="24" width="184" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="110" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Victim Host A
      </text>
      <text x="110" y="64" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--text-muted)">
        10.0.1.11 · AA:01
      </text>
      <rect x="30" y="74" width="160" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="110" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Poisoned ARP Cache:
      </text>
      <text x="110" y="101" textAnchor="middle" fontSize="9.2" className="mono" fill="var(--danger)">
        10.0.1.1 (GW) → EE:66!
      </text>

      {/* Gateway */}
      <rect x="578" y="24" width="184" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="670" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Gateway Router
      </text>
      <text x="670" y="64" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--text-muted)">
        10.0.1.1 · FF:01
      </text>
      <rect x="590" y="74" width="160" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="670" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Poisoned ARP Cache:
      </text>
      <text x="670" y="101" textAnchor="middle" fontSize="9.2" className="mono" fill="var(--danger)">
        10.0.1.11 (A) → EE:66!
      </text>

      {/* Expected direct path (crossed out) */}
      <line x1="202" y1="54" x2="578" y2="54" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 5" />
      <text x="390" y="45" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
        Normal L2 Path (Bypassed!)
      </text>

      {/* Attacker */}
      <rect x="248" y="128" width="284" height="78" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="390" y="149" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Attacker M (MAC: EE:66)
      </text>
      <text x="390" y="167" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Sends forged unsolicited ARP Replies
      </text>
      <text x="390" y="183" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Silently intercepts &amp; forwards traffic (MitM)
      </text>
      <text x="390" y="198" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Because RFC 826 ARP has zero authentication
      </text>

      {/* Forged Arrows */}
      <path d="M 248 154 Q 170 156 146 116" fill="none" stroke="var(--danger)" strokeWidth="2.2" />
      <polygon points="144,114 146,125 154,119" fill="var(--danger)" />
      <text x="142" y="174" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--danger)">
        &quot;10.0.1.1 is EE:66&quot;
      </text>

      <path d="M 532 154 Q 610 156 634 116" fill="none" stroke="var(--danger)" strokeWidth="2.2" />
      <polygon points="636,114 626,119 634,125" fill="var(--danger)" />
      <text x="638" y="174" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--danger)">
        &quot;10.0.1.11 is EE:66&quot;
      </text>
    </svg>
  );
}

function FramingDelimitersWireSvg() {
  return (
    <svg
      viewBox="0 0 780 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Wire framing comparison: PPP byte stuffing with 0x7D escapes, HDLC/USB bit stuffing inserting 0 after five 1s, and Ethernet physical 7B Preamble, 1B SFD, Frame, and 12B IFG"
    >
      <rect x="8" y="6" width="764" height="144" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Row 1: Byte Stuffing */}
      <text x="22" y="34" fontSize="9.5" fontWeight="750" fill="var(--accent)">1. Byte Stuffing (PPP)</text>
      <rect x="176" y="18" width="66" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="209" y="34" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">FLAG 7E</text>
      <rect x="246" y="18" width="106" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="299" y="34" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data [45 00]</text>
      <rect x="356" y="18" width="62" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="387" y="34" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">ESC 7D</text>
      <rect x="422" y="18" width="76" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="460" y="34" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">7E (data)</text>
      <rect x="502" y="18" width="90" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="547" y="34" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data …</text>
      <rect x="596" y="18" width="66" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="629" y="34" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">FLAG 7E</text>
      <text x="674" y="34" fontSize="8" fill="var(--text-muted)">RX strips 7D</text>

      {/* Row 2: Bit Stuffing */}
      <text x="22" y="78" fontSize="9.5" fontWeight="750" fill="var(--purple)">2. Bit Stuffing (HDLC)</text>
      <rect x="176" y="62" width="78" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="215" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--purple)">01111110</text>
      <rect x="258" y="62" width="128" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="322" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Data: 0 11111</text>
      <rect x="390" y="62" width="38" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="409" y="78" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--ok)">0</text>
      <rect x="432" y="62" width="160" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="512" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">101… (stuffed 0 breaks 6×1)</text>
      <rect x="596" y="62" width="78" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="635" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--purple)">01111110</text>
      <text x="684" y="78" fontSize="8" fill="var(--text-muted)">RX drops 0</text>

      {/* Row 3: Ethernet Physical Framing */}
      <text x="22" y="122" fontSize="9.5" fontWeight="750" fill="var(--ok)">3. Ethernet Physical</text>
      <rect x="176" y="106" width="138" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="245" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">7B Preamble (10101010)</text>
      <rect x="318" y="106" width="84" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="360" y="121" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--ok)">1B SFD (..11)</text>
      <rect x="406" y="106" width="194" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="503" y="121" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">64–1518B Frame (Dst..FCS)</text>
      <rect x="604" y="106" width="150" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="679" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">12B IFG Silence (9.6 ns @10G)</text>
    </svg>
  );
}

export const framingEthernetArpTopic: Topic = {
  id: 'framing-ethernet-arp',
  number: '2.1',
  title: 'Framing, Error Detection, Ethernet & ARP',
  summary:
    'How two adjacent NICs turn raw physical bits into verified Ethernet frames using framing delimiters, CRC-32 polynomial division, 48-bit MAC addresses, and ARP resolution.',
  status: 'ready',
  sections: [
    {
      id: 'framing-error-ethernet',
      number: '2.1.1',
      title: 'Framing, Error Detection & Ethernet Frames',
      depth: 'concept',
      summary:
        'First-principles foundations of Layer 2: carving frames out of bit streams, catching burst bit flips with CRC-32, 48-bit flat MAC addressing, and the Ethernet II frame header.',
      prerequisites: [
        'Chapter 1: 5-layer network stack, encapsulation, bits/bytes, transmission & propagation delay',
      ],
      terms: [
        'Link Layer (L2)',
        'Frame',
        'NIC',
        'Framing',
        'Preamble & SFD',
        'Byte & Bit Stuffing',
        'Parity Bit',
        'Internet Checksum',
        'CRC-32',
        'MAC Address',
        'OUI',
        'Ethernet II',
        'EtherType',
        'MTU',
        'FCS',
      ],
      slides: [
        {
          id: 'link-layer-problem',
          title: 'What the Link Layer Solves: One Hop Across a Wire or Radio',
          subtitle:
            'Layer 1 sends undifferentiated voltages and light pulses. Layer 2 turns that raw bit stream into verified, addressed frames between two directly connected nodes.',
          tag: 'Layer 2 Scope',
          fragments: 3,
          takeaway:
            'The Link Layer solves single-hop delivery: framing a packet, checking bit integrity, and addressing the next NIC on the wire.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LinkLayerOneHopSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Framing
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A copper cable or fiber carries an endless stream of raw <code>0</code>s and{' '}
                      <code>1</code>s. <strong>Framing</strong> marks the exact start and end of
                      each discrete <strong>Frame</strong> (a Link-Layer envelope wrapping one L3 IP
                      packet).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Error Detection
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Electromagnetic interference, bent fiber, and radio noise flip bits in flight.
                      The NIC appends mathematical check bits so corrupted frames are silently
                      discarded before polluting OS memory.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Local Addressing &amp; Access
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Every <strong>NIC (Network Interface Card)</strong> has a hardware address so
                      nodes sharing a local link know which neighbor should accept the frame—and, on
                      shared media like Wi-Fi, who gets to speak next.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, we introduced the 5-layer stack and saw that the{' '}
                <strong>Network Layer (Layer 3)</strong> is responsible for end-to-end routing
                across the entire planet. Yet an IP packet cannot teleport across the Earth in one
                leap—it must traverse dozens of individual physical segments: Wi-Fi from your laptop
                to an access point, twisted-pair copper to a switch, optical fiber across an ocean,
                and back onto copper inside a datacenter rack.
              </p>
              <p>
                The <strong>Link Layer (Layer 2)</strong> is responsible strictly for moving a
                packet across <em>one single link</em> between two adjacent <strong>nodes</strong>{' '}
                (hosts, switches, or routers). Because every hop can use a completely different
                physical technology (Wi-Fi on hop 1, Gigabit Ethernet on hop 2, SONET/Optical on hop
                3), a Link-Layer <strong>Frame</strong> exists only for that single hop. Each router
                strips the incoming frame header/trailer and encapsulates the same IP packet inside
                a brand-new frame for the next hop.
              </p>
              <Callout kind="production" title="Where Does Layer 2 Run? Inside NIC Silicon">
                Unlike TCP and IP—which run as software inside the operating system kernel—most of
                the Link Layer runs directly in dedicated hardware on the{' '}
                <strong>Network Interface Card (NIC)</strong>. The NIC handles clock recovery,
                framing, CRC-32 verification, MAC address filtering, and{' '}
                <strong>DMA (Direct Memory Access)</strong> transfers straight into kernel ring
                buffers (e.g., Linux <code>sk_buff</code> / NAPI) without burning CPU cycles on
                every bit.
              </Callout>
            </>
          ),
          terms: ['Link Layer (L2)', 'Frame', 'NIC', 'Node'],
        },
        {
          id: 'framing-delimiters',
          title: 'Framing: Carving Discrete Messages Out of a Raw Bit Stream',
          subtitle:
            'If a wire just carries continuous bits, how does the receiver know where byte 0 of a frame begins—and what if the payload itself contains the magic delimiter?',
          tag: 'Framing Mechanisms',
          fragments: 3,
          takeaway:
            'Stuffing prevents payload data from mimicking frame delimiters; Ethernet uses a physical Preamble + SFD + Interframe Gap instead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FramingDelimitersWireSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Byte Stuffing (Sentinel + Escape)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Wraps each frame in a magic <code>FLAG</code> byte (<strong>PPP</strong> uses{' '}
                      <code>0x7E</code>). Whenever <code>0x7E</code> or <code>ESC (0x7D)</code> appears in user
                      data, the sender prepends <code>0x7D</code>; the receiver strips it cleanly.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Bit Stuffing (HDLC / USB / CAN)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Delimiter is <code>01111110</code> (six <code>1</code>s). After any five consecutive payload{' '}
                      <code>1</code>s, the sender stuffs a <code>0</code> bit so payloads never mimic the flag; the
                      receiver removes any <code>0</code> after five <code>1</code>s.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Ethernet Physical Framing
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      7 bytes of <code>10101010</code> lock the receiver’s <strong>PLL (Phase-Locked Loop) clock</strong>, 1-byte{' '}
                      <strong>SFD (Start Frame Delimiter</strong>, <code>10101011</code>) marks Byte 0 of Dst MAC, and 12 bytes of{' '}
                      <strong>Interframe Gap (IFG)</strong> separate frames (84 B wire total for 64 B min frames).
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="lab-banner" style={{ fontSize: '0.79rem', padding: '0.45rem 0.78rem' }}>
                <div>
                  <strong>Why not a raw Length Prefix?</strong> One bit flip in a length byte misaligns every future
                  frame; sentinels + physical <strong>64B/66B</strong> line coding allow instant re-sync and clock
                  recovery.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A naive idea for framing is to prefix every frame with a 2-byte length count. That
                works when the wire is noiseless, but if a single bit flip corrupts the count, the
                receiver jumps into the middle of a future frame, reads random payload bytes as the
                next length field, and loses synchronization catastrophically. Sentinel-based
                framing (byte/bit stuffing) and physical-layer framing (Ethernet Preamble + SFD +
                Interframe Gap) guarantee that the receiver can always resynchronize cleanly on the
                very next frame.
              </p>
              <Callout kind="production" title="Wire Overhead & 10GbE Line-Rate Math (14.88 Mpps)">
                Even though Wireshark shows a minimum Ethernet frame as <strong>64 bytes</strong>{' '}
                (including the 4-byte FCS), the physical wire actually carries{' '}
                <strong>84 bytes per frame</strong>: <code>7 B Preamble + 1 B SFD + 64 B Frame + 12 B Interframe Gap (IFG)</code>
                . At 10 Gbps (<span className="mono">10¹⁰ bits/s</span>),{' '}
                <code>10,000,000,000 / (84 × 8 bits) = 14,880,952 frames/sec (14.88 Mpps)</code>.
                That gives an HFT kernel-bypass NIC or DPDK/XDP router just{' '}
                <strong>67.2 nanoseconds</strong> per packet at 10GbE—and just{' '}
                <strong>6.72 ns</strong> at 100GbE!
              </Callout>
            </>
          ),
          terms: ['Framing', 'Byte Stuffing', 'Bit Stuffing', 'Preamble', 'SFD', 'Interframe Gap (IFG)'],
        },
        {
          id: 'error-detection-crc32',
          title: 'Error Detection: From Parity Bits to CRC-32 Polynomial Division',
          subtitle:
            'Simple parity and additive checksums are blind to burst errors and byte swaps. Ethernet uses modulo-2 polynomial division (CRC-32) computed at wire speed in hardware.',
          tag: 'CRC Math',
          fragments: 1,
          takeaway:
            'CRC-32 treats a frame as a binary polynomial and appends its XOR remainder—catching 100% of all burst errors up to 32 consecutive bits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {/* Progression strip */}
              <Fragment index={0} focusMode="keep">
                <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      1-Bit Parity (Too Weak)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Adds 1 bit so total <code>1</code>s are even. Catches any odd number of flips,
                      but misses <strong>every 2-bit burst error</strong> (50% blind!).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      16-Bit Checksum (Fast in SW)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Sums 16-bit words (used in IPv4/TCP). Misses swapped words and offsetting{' '}
                      <code>+1 / -1</code> errors in the same column.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.25rem' }}>
                      CRC-32 (Ethernet Standard)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      32-bit XOR polynomial remainder (<strong>Cyclic Redundancy Check</strong>,{' '}
                      <code>0x04C11DB7</code>). Guarantees Hamming distance 4:{' '}
                      <strong>100% of 1-, 2-, 3-bit errors</strong> and{' '}
                      <strong>all ≤ 32-bit burst errors</strong> in single-cycle NIC hardware.
                    </div>
                  </div>
                </div>
              </Fragment>

              {/* Worked XOR Polynomial Division */}
              <Derivation
                title="Worked CRC Example: Data D = 101110, Generator G = 1001 (r = 3 check bits)"
                steps={[
                  {
                    label: 'Shift D left by r = 3 bits (append three 0s)',
                    tex: 'D \\cdot 2^3 = \\texttt{101110}\\,\\color{#1d4ed8}{\\texttt{000}} \\qquad G = \\texttt{1001}\\;(x^3 + 1)',
                    note: 'Uses binary modulo-2 math — GF(2) (Galois Field of 2 elements): addition and subtraction are identical (bitwise XOR with NO carries or borrows).',
                  },
                  {
                    label: 'Divide D·2³ by G via repeated bitwise XOR',
                    tex: '\\texttt{1011}\\oplus\\texttt{1001}=\\texttt{0010} \\;\\to\\; \\texttt{1010}\\oplus\\texttt{1001}=\\texttt{0011} \\;\\to\\; \\texttt{1100}\\oplus\\texttt{1001}=\\texttt{0101} \\;\\to\\; \\texttt{1010}\\oplus\\texttt{1001}=\\color{#047857}{\\texttt{011}}',
                    note: 'Align G beneath the leftmost 1 at each step and XOR. The final 3-bit remainder is R = 011.',
                  },
                  {
                    label: 'Transmit T = D || R and verify at Receiver',
                    tex: 'T = \\texttt{101110}\\,\\color{#047857}{\\texttt{011}} \\implies T \\bmod_{\\oplus} G = \\texttt{000}\\;(\\text{Valid!}) \\quad\\text{vs.}\\quad \\texttt{10}\\color{#b91c1c}{\\texttt{000}}\\texttt{0011} \\bmod_{\\oplus} G = \\color{#b91c1c}{\\texttt{111} \\neq 0}\\;(\\text{Burst Caught!})',
                    note: 'Flipping 3 consecutive bits (burst error) leaves a non-zero remainder (111) — NIC instantly drops the frame!',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <div className="lab-banner" style={{ fontSize: '0.8rem', padding: '0.48rem 0.8rem' }}>
                  <div>
                    <strong>Detection Only (Not Forward Error Correction / FEC):</strong> Ethernet’s
                    CRC-32 does <em>not</em> repair flipped bits—NIC silicon silently drops failed
                    frames before the OS/<code>tcpdump</code> ever sees them and increments{' '}
                    <code>rx_crc_errors</code> (inspect via <code>ethtool -S</code>). Higher layers
                    (TCP) retransmit!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Real-world physical errors rarely flip a single isolated bit. A lightning transient,
                motor switch, or wireless fade typically corrupts a contiguous{' '}
                <strong>burst error</strong> of 4 to 24 bits in a row. Additive checksums (like the
                16-bit 1’s-complement Internet Checksum) are easy to compute in software, but they
                have algebraic blind spots: swapping two adjacent 16-bit words produces the exact
                same sum, and adding <code>+1</code> to one word while subtracting <code>-1</code>{' '}
                from another cancels out completely.
              </p>
              <p>
                <strong>Cyclic Redundancy Checks (CRC)</strong> treat an <em>n</em>-bit frame as
                the coefficients of a polynomial over <strong>GF(2)</strong> (binary modulo-2
                arithmetic) and compute the remainder modulo a carefully chosen degree-<em>r</em>{' '}
                generator polynomial <span className="mono">G(x)</span>. Ethernet’s IEEE 802.3{' '}
                <strong>CRC-32</strong> uses the irreducible degree-32 polynomial{' '}
                <code>0x104C11DB7</code> (15 non-zero terms; written <code>0x04C11DB7</code>{' '}
                omitting the leading <code>x³²</code> term). Over standard Ethernet frames (≤ 1,518
                bytes), it achieves <strong>Hamming distance 4</strong>, mathematically guaranteeing
                detection of:
              </p>
              <ul>
                <li>100% of all 1-bit, 2-bit, and 3-bit errors anywhere in the frame.</li>
                <li>100% of all contiguous burst errors of length ≤ 32 bits.</li>
                <li>
                  <code>1 − 2⁻³² ≈ 99.999999977%</code> of burst errors longer than 32 bits.
                </li>
                <li>
                  <em>Subtle math note:</em> Because <code>0x104C11DB7</code> has an odd number of
                  terms (15), <code>(x + 1)</code> does <strong>not</strong> divide it—so certain
                  rare 5-bit errors can escape! By contrast,{' '}
                  <strong>CRC-32C (Castagnoli, 0x1EDC6F41)</strong>—used in iSCSI, NVMe, SCTP, and
                  Intel/ARM hardware instructions—has 18 terms (divisible by <code>x + 1</code>),
                  catching 100% of odd-bit errors as well.
                </li>
              </ul>
              <Callout kind="invariant" title="Error Detection vs. Error Correction">
                Wired Ethernet performs <strong>error detection only</strong> (not correction): if
                CRC-32 fails, the NIC silently drops the frame and increments an{' '}
                <code>rx_crc_errors</code> hardware counter (visible via <code>ethtool -S</code>).
                Because wired links have bit error rates below 10⁻¹², dropping the rare corrupted
                frame and letting higher layers (like TCP) retransmit is vastly cheaper than paying
                Forward Error Correction (FEC) overhead on every clean frame. (At 100GbE/400GbE
                optical PHYs, Reed–Solomon FEC <em>is</em> added below L2 because signal-to-noise
                margins tighten dramatically.)
              </Callout>
            </>
          ),
          terms: ['Parity Bit', 'Internet Checksum', 'CRC-32', 'Burst Error', 'Generator Polynomial'],
          references: [
            {
              label: 'Cyclic Codes for Error Detection',
              authors: 'W. W. Peterson & D. T. Brown',
              venue: 'Proceedings of the IRE, Vol. 49, No. 1, pp. 228–235',
              year: 1961,
            },
          ],
        },
        {
          id: 'mac-addresses-ethernet-frame',
          title: 'MAC Addresses & The Ethernet II Frame',
          subtitle:
            'Every NIC carries a 48-bit flat hardware identity (MAC). The Ethernet II header wraps your L3 IP packet with Dst MAC, Src MAC, EtherType, and a trailing CRC-32.',
          tag: 'Frame Layout',
          fragments: 1,
          takeaway:
            'MAC addresses form a flat hardware namespace (portable anywhere on Earth); Ethernet II wraps 46–1500 B of payload between 14 B of header and 4 B of CRC-32.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {/* MAC Address Anatomy */}
              <Fragment index={0} focusMode="keep">
                <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
                  <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                    <div className="panel-box-title">48-Bit MAC (Media Access Control) Address Anatomy</div>
                    <div
                      className="mono"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        marginBottom: '0.45rem',
                      }}
                    >
                      <span
                        style={{
                          padding: '0.2rem 0.5rem',
                          borderRadius: 'var(--radius-xs)',
                          background: 'var(--accent-soft)',
                          border: '1px solid var(--accent-border)',
                          color: 'var(--accent)',
                        }}
                      >
                        3C:22:FB
                      </span>
                      <span style={{ color: 'var(--text-faint)' }}>:</span>
                      <span
                        style={{
                          padding: '0.2rem 0.5rem',
                          borderRadius: 'var(--radius-xs)',
                          background: 'var(--purple-soft)',
                          border: '1px solid var(--purple-border)',
                          color: 'var(--purple)',
                        }}
                      >
                        4A:91:08
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong style={{ color: 'var(--accent)' }}>First 24 bits (OUI — Organizationally Unique Identifier):</strong>{' '}
                      Vendor prefix assigned by IEEE (e.g., Apple, Intel).{' '}
                      <strong style={{ color: 'var(--purple)' }}>Last 24 bits (NIC):</strong>{' '}
                      Unique serial assigned by that manufacturer.{' '}
                      <code>FF:FF:FF:FF:FF:FF</code> is the L2 <strong>Broadcast Address</strong>.
                    </div>
                  </div>

                  <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                    <div className="panel-box-title">Why Flat MACs Cannot Replace IPs</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A MAC address is a <strong>flat identity</strong>—like a passport number, not a
                      postal address. You can fly your laptop from <strong>Tokyo to New York</strong>{' '}
                      without ever changing its MAC. Because MACs encode <em>zero geographic or network
                      location</em>, switches cannot aggregate them—so L2 only scales within a local
                      network, while hierarchical IP (Chapter 3) routes globally.
                    </div>
                  </div>
                </div>
              </Fragment>

              {/* Interactive Ethernet II Frame BitField */}
              <Fragment index={1} focusMode="highlight">
                <BitField
                  title="Ethernet II Frame Format (IEEE 802.3)"
                  wordWidthLabel="64–1518 bytes (MTU = Maximum Transmission Unit ≤ 1500 B; FCS = Frame Check Sequence)"
                  defaultSelectedId="eth-type"
                  segments={[
                    {
                      id: 'eth-dst',
                      bits: 'Bytes 0–5 (48b)',
                      name: 'Destination MAC',
                      value: 'CC:03:…',
                      widthWeight: 2,
                      tone: 'accent',
                      description:
                        '48-bit MAC address of the intended next-hop NIC on this link (or FF:FF:FF:FF:FF:FF for broadcast to every NIC in the LAN).',
                      hardwareEffect:
                        'Placed FIRST in the frame so receiving NICs can immediately reject frames not addressed to them—and low-latency switches (§2.2) can start forwarding after reading just 6 bytes.',
                    },
                    {
                      id: 'eth-src',
                      bits: 'Bytes 6–11 (48b)',
                      name: 'Source MAC',
                      value: 'AA:01:…',
                      widthWeight: 2,
                      tone: 'purple',
                      description:
                        '48-bit MAC address of the transmitting NIC. Never a broadcast or multicast address.',
                      hardwareEffect:
                        'Used by Ethernet switches (§2.2) on every arriving frame to automatically learn which physical port reaches this NIC.',
                    },
                    {
                      id: 'eth-type',
                      bits: 'Bytes 12–13 (16b)',
                      name: 'EtherType',
                      value: '0x0800',
                      widthWeight: 1.35,
                      tone: 'warn',
                      description:
                        'Demultiplexing tag telling the receiving OS which Layer 3 protocol sits inside the payload: 0x0800 = IPv4, 0x0806 = ARP, 0x86DD = IPv6, 0x8100 = 802.1Q VLAN Tag.',
                      hardwareEffect:
                        'Allows one NIC to simultaneously carry IPv4, IPv6, ARP, and VLAN-tagged frames without ambiguity.',
                    },
                    {
                      id: 'eth-payload',
                      bits: '46–1500 Bytes',
                      name: 'Payload (L3 Packet)',
                      value: 'MTU ≤ 1500 B',
                      widthWeight: 3.2,
                      tone: 'default',
                      description:
                        'The encapsulated Network Layer packet (e.g., IPv4/IPv6). Maximum Transmission Unit (MTU) is 1500 B on standard Ethernet (9000 B for datacenter Jumbo Frames). If payload < 46 B, NIC pads with zeros to reach the 64-byte minimum frame size.',
                      hardwareEffect:
                        'Why must every Ethernet frame be at least 64 bytes (14 B header + 46 B payload + 4 B FCS)? We derive this exact invariant from wire propagation physics on the next slide!',
                    },
                    {
                      id: 'eth-fcs',
                      bits: 'Last 4 B (32b)',
                      name: 'FCS (CRC-32)',
                      value: '0x9A4F…',
                      widthWeight: 1.5,
                      tone: 'ok',
                      description:
                        'Frame Check Sequence: 32-bit CRC computed over Dst MAC, Src MAC, EtherType, and Payload.',
                      hardwareEffect:
                        'Verified in NIC silicon before notifying the OS CPU. Failed frames are silently dropped and counted in hardware rx_crc_errors.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two special control bits inside Byte 0 of every 48-bit MAC address (in
                wire transmission order, the two least-significant bits of the first octet):
              </p>
              <ul>
                <li>
                  <strong>Bit 0 — I/G (Individual / Group):</strong> <code>0</code> = Unicast
                  (single NIC), <code>1</code> = Multicast/Broadcast (e.g.,{' '}
                  <code>01:00:5E:xx:xx:xx</code> for IPv4 multicast, <code>FF:FF:FF:FF:FF:FF</code>{' '}
                  for broadcast).
                </li>
                <li>
                  <strong>Bit 1 — U/L (Universal / Local):</strong> <code>0</code> = Globally
                  unique IEEE OUI burned into silicon; <code>1</code> = Locally Administered MAC
                  generated in software—heavily used by VM hypervisors, Kubernetes veth pairs, and
                  modern iOS/Android/macOS <strong>Wi-Fi MAC randomization</strong> to prevent
                  physical tracking across coffee shops.
                </li>
              </ul>
              <Callout kind="research" title="Landmark Paper: Ethernet (Metcalfe & Boggs, 1976)">
                Bob Metcalfe and David Boggs invented Ethernet at Xerox PARC in 1973 and published
                its architecture in <em>Communications of the ACM</em> (1976), initially running at
                2.94 Mbps over a shared coaxial cable (&quot;the ether&quot;). While coaxial cables
                and hubs are long gone, the core Ethernet II frame format and 48-bit MAC addressing
                still carry the vast majority of Earth’s datacenter and LAN traffic at 100 Gbps–800
                Gbps today.
              </Callout>
            </>
          ),
          terms: ['MAC Address', 'OUI', 'Flat Namespace', 'Ethernet II', 'EtherType', 'MTU', 'FCS'],
          references: [
            {
              label: 'Ethernet: Distributed Packet Switching for Local Computer Networks',
              authors: 'R. M. Metcalfe & D. R. Boggs',
              venue: 'Communications of the ACM (CACM), Vol. 19, No. 7, pp. 395–404',
              year: 1976,
            },
            {
              label: 'IEEE Std 802.3 — Standard for Ethernet',
              venue: 'IEEE Standards Association',
            },
          ],
        },
        {
          id: 'ethernet-min-frame-csmacd',
          title: 'Shared-Wire Physics: CSMA/CD & Why Ethernet Frames Are ≥ 64 Bytes',
          subtitle:
            'Why does Ethernet pad a tiny 28-byte packet up to 64 bytes? The answer comes straight from Chapter 1’s transmission delay (L/R) and propagation delay (d/s).',
          tag: 'First Principles',
          takeaway:
            'To detect a worst-case collision on a shared half-duplex wire before finishing transmission, L/R ≥ 2·d_prop — fixing classic 10 Mbps Ethernet’s minimum frame at 512 bits (64 bytes).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 0.92fr) minmax(0, 1.35fr)',
                  gap: '0.85rem',
                  alignItems: 'stretch',
                }}
              >
                <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '0.7rem 0.8rem', minWidth: 0 }}>
                  <div>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
                      Worst-Case Collision Round Trip (Half-Duplex)
                    </div>
                    <CollisionTimingSvg />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.44, marginTop: '0.4rem' }}>
                    On original shared-cable Ethernet (<strong>Half-Duplex</strong>: only one node
                    speaks at once), NICs ran{' '}
                    <strong>CSMA/CD (Carrier Sense Multiple Access with Collision Detection)</strong>
                    : listen before talking, and abort if voltages collide while sending.
                  </div>
                </div>

                <div style={{ minWidth: 0 }}>
                  <Derivation
                    title="Deriving Ethernet’s 64-Byte (512-Bit) Minimum Frame Invariant"
                    revealAllByDefault
                    steps={[
                      {
                        label: 'Collision-Detection Invariant (from Chapter 1 delays)',
                        tex: 'd_{\\text{trans}} \\ge 2 \\cdot d_{\\text{prop}} \\iff \\frac{L_{\\min}}{R} \\ge 2 \\cdot \\frac{d}{s}',
                        note: 'If Host A finishes sending before B’s collision wave returns (2·d_prop), A falsely believes its frame succeeded!',
                      },
                      {
                        label: 'Plug in IEEE 802.3 10 Mbps Ethernet Max Span (51.2 µs RTT)',
                        tex: 'R = 10\\text{ Mbps},\\quad 2 \\cdot d_{\\text{prop}} = 51.2\\,\\mu\\text{s} \\;(\\approx 2.5\\text{ km + repeaters})',
                        note: '51.2 µs is classic Ethernet’s "slot time"—the worst-case round-trip propagation time across the network.',
                      },
                      {
                        label: 'Solve for Minimum Frame Length L_min',
                        tex: 'L_{\\min} = R \\cdot (2 \\cdot d_{\\text{prop}}) = 10^7\\,\\text{bps} \\times 51.2 \\times 10^{-6}\\,\\text{s} = \\color{#047857}{512\\text{ bits} = 64\\text{ bytes}}',
                        note: '64 B − 14 B header − 4 B FCS = 46 B minimum payload! Today’s full-duplex switches (§2.2) have zero collisions, yet kept 64 B for backward compatibility.',
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Chapter 1’s core equation (<code>d_trans = L / R</code> vs.{' '}
                <code>d_prop = d / s</code>) explains a real-world constant you see in every{' '}
                <code>tcpdump</code> capture: why Ethernet pads short frames (like 28-byte ARP
                packets or 40-byte TCP ACKs) with trailing zeros up to <strong>64 bytes</strong>!
              </p>
              <Callout kind="invariant" title="Why Increasing Speed R Forced Switches (Full-Duplex)">
                Look at <code>L_min / R ≥ 2 · d / s</code>: if you increase line rate{' '}
                <code>R</code> by 100× (from 10 Mbps to 1 Gbps) while keeping{' '}
                <code>L_min = 64</code> bytes, the maximum cable length <code>d</code> shrinks by
                100× (to ~20 meters—impractical for buildings!). Modern Ethernet escaped this
                physics trap entirely by replacing shared half-duplex cables with{' '}
                <strong>Full-Duplex point-to-point switches</strong> (§2.2), where separate
                transmit and receive wire pairs eliminate collisions so CSMA/CD is turned off
                completely.
              </Callout>
            </>
          ),
          terms: ['Half-Duplex', 'Full-Duplex', 'CSMA/CD', 'Minimum Frame Size (64 B)', 'Slot Time'],
        },
        {
          id: 'framing-ethernet-check',
          title: 'Retrieval Check: Corrupted Frame on a Noisy Copper Link',
          subtitle: 'Apply your Layer 2 mental model to diagnose what happens on a real Linux host.',
          tag: 'Check 2.1.1',
          visual: (
            <CheckQuestion
              scenario="Host A sends a 1,518-byte Ethernet II frame to Host B over a damaged Cat6 cable. A nearby power spike flips 16 consecutive bits inside the IP payload mid-flight. You are running `tcpdump` on Host B's OS kernel."
              prompt="What happens when those corrupted bits arrive at Host B's NIC, and what will you observe?"
              options={[
                {
                  id: 'a',
                  label: 'Host B’s NIC computes CRC-32, detects the mismatch, and drops the frame in hardware',
                  detail: 'tcpdump never sees the frame; `ethtool -S` increments rx_crc_errors.',
                },
                {
                  id: 'b',
                  label: 'Host B’s NIC passes the frame to the kernel, and the 16-bit IP checksum catches it',
                  detail: 'CRC-32 is only checked by routers, not end-host NICs.',
                },
                {
                  id: 'c',
                  label: 'Host B’s NIC automatically repairs all 16 flipped bits using the 4-byte FCS field',
                  detail: 'CRC-32 is a Forward Error Correction code.',
                },
                {
                  id: 'd',
                  label: 'The 16-bit burst bypasses CRC-32 because it only catches odd counts of bit flips',
                  detail: 'Only parity bits catch burst errors.',
                },
              ]}
              correctId="a"
              explanation="CRC-32 is mathematically guaranteed to catch 100% of all burst errors up to 32 consecutive bits. Host B's NIC verifies the 4-byte FCS in silicon before DMAing the frame into kernel memory—so corrupted frames are dropped in hardware (never reaching tcpdump unless hardware FCS filtering is explicitly disabled), and the NIC increments its hardware `rx_crc_errors` counter."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 options using what you learned about Layer 2 NIC hardware:
              </p>
              <ul>
                <li>
                  <strong>Why B is wrong:</strong> End-host NICs <em>always</em> verify the 4-byte
                  CRC-32 FCS in hardware before raising an interrupt or DMAing the packet into
                  kernel memory.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> Ethernet’s CRC-32 is strictly{' '}
                  <strong>error detection</strong>, never error correction (repairing bits is done
                  at Layer 1 by FEC on high-speed PAM4/wireless links, not by L2 CRC-32).
                </li>
                <li>
                  <strong>Why D is wrong:</strong> 1-bit parity only catches odd numbers of flips,
                  whereas CRC-32 achieves Hamming distance 4 and catches{' '}
                  <strong>100% of all burst errors ≤ 32 bits</strong>—a 16-bit burst is always
                  caught!
                </li>
                <li>
                  <strong>Why A is right:</strong> Host B’s NIC computes CRC-32 in silicon, sees
                  the mismatch, increments <code>rx_crc_errors</code>, and drops the frame before{' '}
                  <code>tcpdump</code> ever sees it.
                </li>
              </ul>
              <Callout kind="production" title="Debugging Silent Packet Drops in Linux">
                If a server has a bad optical transceiver or crimped patch cable,{' '}
                <code>tcpdump</code> will show missing packets with <em>no</em> visibly corrupted
                payloads. Always check{' '}
                <code>ethtool -S eth0 | grep -iE &quot;crc|err|drop&quot;</code> when hunting
                mysterious local packet loss.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'arp-resolution-security',
      number: '2.1.2',
      title: 'ARP: Bridging Network IPs to Link MACs',
      depth: 'mechanism',
      summary:
        'How hosts discover next-hop MAC addresses on a LAN via Address Resolution Protocol (RFC 826), on-subnet vs. default-gateway forwarding, Gratuitous ARP VIP failover, and ARP spoofing defenses.',
      prerequisites: ['Section 2.1.1: Ethernet II frames, 48-bit MAC addresses, Broadcast address'],
      terms: [
        'ARP (Address Resolution Protocol)',
        'ARP Request (Broadcast)',
        'ARP Reply (Unicast)',
        'Default Gateway ARP',
        'ARP Cache & TTL',
        'Gratuitous ARP (GARP)',
        'ARP Spoofing / Cache Poisoning',
        'Dynamic ARP Inspection (DAI)',
      ],
      slides: [
        {
          id: 'arp-protocol-sequence',
          title: 'ARP (RFC 826): You Know the IP, But You Need the Next-Hop MAC',
          subtitle:
            'Applications speak Layer 3 IP addresses, yet Ethernet NICs only understand 48-bit MAC addresses. ARP dynamically translates a local next-hop IP into its MAC.',
          tag: 'RFC 826',
          takeaway:
            'ARP Request is an L2 broadcast ("Who has IP X?"); ARP Reply is a unicast ("I have IP X at MAC Y") cached with a finite TTL.',
          visual: (
            <SequenceDiagram
              title="ARP Resolution: Host A (10.0.1.11) Resolving Local Peer Host C (10.0.1.13)"
              actors={[
                { id: 'a', label: 'Host A', sublabel: '10.0.1.11 · AA:01' },
                { id: 'lan', label: 'Local Ethernet LAN', sublabel: 'Shared Link / Switch (§2.2)' },
                { id: 'b', label: 'Host B', sublabel: '10.0.1.12 · BB:02' },
                { id: 'c', label: 'Host C', sublabel: '10.0.1.13 · CC:03' },
              ]}
              steps={[
                {
                  from: 'a',
                  to: 'a',
                  label: 'ARP Cache Lookup → MISS',
                  detail:
                    'Host A has an IP packet destined for 10.0.1.13 (on the same local subnet). It cannot construct the Ethernet II header without Dst MAC, so it buffers the IP packet and triggers ARP.',
                  cost: '~0 µs',
                },
                {
                  from: 'a',
                  to: 'lan',
                  label: 'ARP Request (Dst = FF:FF:FF:FF:FF:FF)',
                  detail:
                    'Host A wraps an ARP Request (EtherType 0x0806) in an Ethernet Broadcast frame: "Who has 10.0.1.13? Tell 10.0.1.11 (AA:01)."',
                  cost: 'Broadcast',
                },
                {
                  from: 'lan',
                  to: 'b',
                  label: 'Broadcast Reaches Host B (Dropped)',
                  detail:
                    'Because Dst MAC is all-ones broadcast, every NIC on the local LAN receives a copy. Host B compares Target IP 10.0.1.13 against its own IP (10.0.1.12) and silently discards it.',
                  cost: 'Dropped by B',
                },
                {
                  from: 'lan',
                  to: 'c',
                  label: 'Broadcast Reaches Host C (Match!)',
                  detail:
                    'Host C matches Target IP 10.0.1.13! As a free optimization, Host C immediately caches Host A’s mapping (10.0.1.11 → AA:01) from the request payload.',
                  cost: 'Match!',
                },
                {
                  from: 'c',
                  to: 'lan',
                  label: 'ARP Reply (Unicast → Dst = AA:01)',
                  detail:
                    'Host C sends a UNICAST Ethernet frame (not broadcast!) addressed directly to AA:01: "10.0.1.13 is at CC:03."',
                  cost: 'Unicast',
                  kind: 'return',
                },
                {
                  from: 'lan',
                  to: 'a',
                  label: 'Delivered to A → Cache (TTL) + Send IPv4 Data',
                  detail:
                    'Only Host A accepts Dst = AA:01 (Host B is untouched). Host A stores (10.0.1.13 → CC:03) with a Time-to-Live (TTL, e.g., 30–60 s in Linux) and sends the queued IPv4 Data Frame unicast across the LAN!',
                  cost: 'Fast Path',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>ARP (Address Resolution Protocol, RFC 826)</strong> sits right at the seam
                between Layer 2 and Layer 3. It is strictly a <strong>local-link protocol</strong>:
                an ARP broadcast never crosses a router. What if Host A wants to reach{' '}
                <code>142.250.190.46</code> (google.com) on the far side of the Internet? Host A’s
                routing table sees that the destination is <em>off-subnet</em>, so Host A ARPs for
                the MAC address of its <strong>local default gateway router</strong> (e.g.,{' '}
                <code>10.0.1.1</code>)—never for Google’s MAC! The Ethernet Dst MAC changes at every
                router hop, while the IP Dst address stays <code>142.250.190.46</code> end-to-end.
              </p>
              <Callout kind="production" title="ARP Cache TTL & Linux Neighbor State Machine">
                Why do ARP cache entries expire? If a server’s NIC is replaced or a Virtual IP
                migrates to a backup machine, stale <code>IP → MAC</code> mappings would blackhole
                traffic forever. On Linux (inspect with <code>ip neigh show</code>), neighbor
                entries transition from <code>REACHABLE</code> (default{' '}
                <code>base_reachable_time_ms = 30000</code>, jittered 15–45 s) → <code>STALE</code>{' '}
                → <code>DELAY</code> → <code>PROBE</code> (unicast ARP re-verification) before
                eviction, keeping broadcast noise tiny while adapting quickly to MAC changes.
              </Callout>
              <Callout kind="invariant" title="IPv6 Replaced ARP with NDP (ICMPv6)">
                IPv6 has no ARP protocol and no L2 broadcast storms for address resolution: it uses{' '}
                <strong>Neighbor Discovery Protocol (NDP, RFC 4861)</strong> over targeted{' '}
                <em>solicited-node multicast</em> addresses, waking up only the NICs whose last 24
                bits of IPv6 match.
              </Callout>
            </>
          ),
          terms: ['ARP (Address Resolution Protocol)', 'ARP Request', 'ARP Reply', 'ARP Cache TTL'],
          references: [
            {
              label: 'An Ethernet Address Resolution Protocol (RFC 826)',
              authors: 'D. C. Plummer',
              venue: 'IETF',
              year: 1982,
            },
          ],
        },
        {
          id: 'arp-gateway-packet-anatomy',
          title: 'Off-Subnet Delivery (Default Gateway) & 28-Byte ARP Packet Anatomy',
          subtitle:
            'ARP never crosses a router! To reach google.com, Host A ARPs for its local Default Gateway—rewriting Ethernet MACs at every hop while IP addresses stay constant end-to-end.',
          tag: 'L2 / L3 Boundary',
          takeaway:
            'Layer 3 IP Src/Dst stay fixed from source to destination; Layer 2 MAC Src/Dst rewrite on every single router hop using ARP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DefaultGatewayHopSvg />
              <BitField
                title="28-Byte ARP Payload Inside Ethernet II (EtherType = 0x0806, Padded to 46 B)"
                wordWidthLabel="28 bytes (IPv4 over Ethernet)"
                defaultSelectedId="arp-op"
                segments={[
                  {
                    id: 'arp-htype',
                    bits: '4 B',
                    name: 'HTYPE / PTYPE',
                    value: '1 / 0x0800',
                    widthWeight: 1.25,
                    tone: 'default',
                    description:
                      'Hardware Type (1 = Ethernet) + Protocol Type (0x0800 = IPv4), followed by 2-byte address lengths (HLEN = 6 B MAC, PLEN = 4 B IP).',
                  },
                  {
                    id: 'arp-len',
                    bits: '2 B',
                    name: 'HLEN / PLEN',
                    value: '6 / 4',
                    widthWeight: 0.9,
                    tone: 'default',
                    description: '6-byte hardware (MAC) addresses and 4-byte protocol (IPv4) addresses.',
                  },
                  {
                    id: 'arp-op',
                    bits: '2 B',
                    name: 'Opcode',
                    value: '1=Req · 2=Rep',
                    widthWeight: 1.25,
                    tone: 'warn',
                    description:
                      'Operation code: 1 = ARP Request ("Who has Target IP?"), 2 = ARP Reply ("Sender IP is at Sender MAC"). Both Gratuitous ARP and ARP Spoofing abuse these exact fields!',
                  },
                  {
                    id: 'arp-smac',
                    bits: '6 B',
                    name: 'Sender MAC',
                    value: 'AA:01',
                    widthWeight: 1.4,
                    tone: 'accent',
                    description: 'Transmitter’s 48-bit MAC address (cached by peers receiving the request or reply).',
                  },
                  {
                    id: 'arp-sip',
                    bits: '4 B',
                    name: 'Sender IP',
                    value: '10.0.1.11',
                    widthWeight: 1.2,
                    tone: 'accent',
                    description: 'Transmitter’s 32-bit IPv4 address. In Gratuitous ARP, Sender IP equals Target IP.',
                  },
                  {
                    id: 'arp-tmac',
                    bits: '6 B',
                    name: 'Target MAC',
                    value: '00:00… (Req)',
                    widthWeight: 1.4,
                    tone: 'purple',
                    description: 'Zeroed (00:00:00:00:00:00) in an ARP Request because the sender is asking to discover it; filled in on an ARP Reply.',
                  },
                  {
                    id: 'arp-tip',
                    bits: '4 B',
                    name: 'Target IP',
                    value: '10.0.1.1 (GW)',
                    widthWeight: 1.25,
                    tone: 'ok',
                    description:
                      'The local next-hop IP being resolved: either a peer on the same subnet (10.0.1.13) or the local Default Gateway (10.0.1.1) for off-subnet destinations!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                This is the single most important boundary invariant between Chapter 2 (Link Layer)
                and Chapter 3 (Network Layer):
              </p>
              <ul>
                <li>
                  <strong>On-Subnet Destination:</strong> Host A compares its subnet mask (e.g.,{' '}
                  <code>10.0.1.0/24</code>) with <code>10.0.1.13</code> → same LAN → Host A ARPs
                  directly for <code>10.0.1.13</code>.
                </li>
                <li>
                  <strong>Off-Subnet Destination:</strong> Host A compares <code>10.0.1.0/24</code>{' '}
                  with <code>142.250.190.46</code> → different network → Host A checks its routing
                  table, finds Default Gateway <code>10.0.1.1</code>, and ARPs for{' '}
                  <code>10.0.1.1</code>.
                </li>
              </ul>
              <Callout kind="invariant" title="Notice the 28-Byte Padding Connection!">
                An ARP payload is only <strong>28 bytes</strong> long—smaller than Ethernet’s
                46-byte minimum payload we just derived! So every Ethernet NIC appends{' '}
                <strong>18 bytes of zero padding</strong> after the ARP payload to reach the
                64-byte minimum frame length on the wire.
              </Callout>
            </>
          ),
          terms: ['Default Gateway', 'On-Subnet vs. Off-Subnet', 'ARP Opcode', 'Hop-by-Hop MAC Rewrite'],
        },
        {
          id: 'gratuitous-arp-failover',
          title: 'Gratuitous ARP: Zero-Downtime Virtual IP Failover',
          subtitle:
            'What if nobody asked "Who has IP X?", yet a standby load balancer just took over that IP? It broadcasts an unsolicited Gratuitous ARP to rewrite every cache instantly.',
          tag: 'Production HA',
          fragments: 2,
          takeaway:
            'Gratuitous ARP broadcasts an unsolicited IP→MAC announcement, letting Keepalived and Kubernetes MetalLB fail over a Virtual IP in milliseconds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GratuitousArpSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How Gratuitous ARP Works
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A <strong>Gratuitous ARP (GARP)</strong> is an unsolicited ARP packet where{' '}
                      <code>Sender IP == Target IP</code>, broadcast to{' '}
                      <code>FF:FF:FF:FF:FF:FF</code>. In one broadcast frame it simultaneously: (1)
                      updates the local Top-of-Rack (ToR) switch’s port mapping for{' '}
                      <code>22:BB</code> (§2.2.1), and (2) overwrites every peer’s cached{' '}
                      <code>10.0.1.100 → 11:AA</code> entry without waiting 30+ seconds for ARP
                      cache <strong>TTL (Time-to-Live)</strong> timers to expire!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Real-World Production Uses
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>1. Keepalived / VRRP (Virtual Router Redundancy Protocol):</strong>{' '}
                      Active/standby transport-layer (L4, Ch 4) load balancers floating a Virtual IP
                      (VIP).<br />
                      <strong>2. Kubernetes MetalLB (L2 Mode):</strong> Bare-metal{' '}
                      <code>LoadBalancer</code> Services elect a leader node that sends GARP to
                      claim the service IP.<br />
                      <strong>3. Duplicate IP Detection (RFC 5227):</strong> On boot, an OS sends
                      an ARP probe for its own IP to catch IP conflicts before coming online.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the failover diagram above from left to right to see how Gratuitous ARP
                eliminates a 30-second to 20-minute ARP-timeout blackout:
              </p>
              <ol>
                <li>
                  <strong>Primary Crash (top-left):</strong> <code>LB-1</code> (MAC{' '}
                  <code>11:AA</code> on Port 1) loses power and stops sending Keepalived VRRP
                  heartbeats. Upstream routers and app servers still cache{' '}
                  <code>10.0.1.100 → 11:AA</code>, so frames sent to the VIP now hit a dead port.
                </li>
                <li>
                  <strong>Standby Promotion &amp; GARP Broadcast (bottom-left):</strong>{' '}
                  <code>LB-2</code> (MAC <code>22:BB</code> on Port 2) claims VIP{' '}
                  <code>10.0.1.100</code> and immediately emits an unsolicited broadcast ARP (
                  <code>Dst = FF:FF:FF:FF:FF:FF</code>, <code>Src = 22:BB</code>) with{' '}
                  <code>Sender IP == Target IP == 10.0.1.100</code>.
                </li>
                <li>
                  <strong>Switch &amp; Peer Cache Rewrite (center → right):</strong> The ToR switch
                  learns <code>22:BB → Port 2</code> from the incoming frame’s Source MAC and floods
                  the broadcast to all LAN peers. Upstream routers and app servers overwrite{' '}
                  <code>10.0.1.100 → 11:AA</code> with <code>22:BB</code> immediately—completing
                  failover in &lt; 10 ms without waiting for ARP cache TTL expiration.
                </li>
              </ol>
              <Callout kind="pitfall" title="Silent Linux Gotcha: arp_accept & Dropped GARP">
                By default on Linux, if a host already has an entry for <code>10.0.1.100</code>,
                a Gratuitous ARP updates it; however, some hardened firewalls and switches throttle
                or ignore unsolicited GARPs (<code>net.ipv4.conf.all.arp_accept</code>). Production
                Keepalived/MetalLB deployments transmit a burst of 3–5 GARP frames spaced 100 ms
                apart to ensure switch CAM tables and router caches converge even if one broadcast
                is dropped.
              </Callout>
            </>
          ),
          terms: ['Gratuitous ARP (GARP)', 'Virtual IP (VIP)', 'VRRP / Keepalived', 'MetalLB'],
        },
        {
          id: 'arp-spoofing-dai',
          title: 'Security Hazard: ARP Spoofing (Cache Poisoning) & DAI Defense',
          subtitle:
            'The exact same feature that enables Gratuitous ARP creates a devastating Layer 2 vulnerability: RFC 826 ARP has zero cryptographic authentication.',
          tag: 'L2 Security',
          fragments: 2,
          takeaway:
            'Because classic ARP blindly trusts unsolicited replies, any host on a LAN can poison neighbor caches for Man-in-the-Middle unless switches enforce Dynamic ARP Inspection (DAI).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ArpSpoofingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why ARP Cache Poisoning Works
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      ARP is <strong>stateless and unauthenticated</strong>: hosts accept ARP
                      Replies even when they never sent a matching Request. Attacker M sends forged
                      replies every second to Victim A (<em>&quot;Gateway is at EE:66&quot;</em>)
                      and to the Gateway (<em>&quot;Host A is at EE:66&quot;</em>), turning on{' '}
                      <strong>IP forwarding</strong> (passing packets onward to the real destination)
                      so both sides notice zero outage while M inspects or alters unencrypted data.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Enterprise &amp; Cloud Defenses
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>1. Dynamic ARP Inspection (DAI):</strong> The switch snoops{' '}
                      <strong>DHCP (Dynamic Host Configuration Protocol) leases</strong> (automatic IP
                      assignments, Ch 3) into a trusted <code>(Port, IP, MAC)</code> table and drops
                      forged ARP replies.<br />
                      <strong>2. Cloud Virtual Switches:</strong> AWS Nitro &amp; Cilium/eBPF
                      (hypervisor/kernel virtual networks, Ch 7–8) never flood ARP—they synthesize
                      verified replies from the central <strong>control plane</strong> directory.<br />
                      <strong>3. End-to-End TLS (Ch 6):</strong> Encrypts application traffic even
                      on hostile Wi-Fi LANs!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the architectural trade-off: in 1982 (RFC 826), LANs were trusted academic
                and corporate rooms, so ARP prioritized simplicity and zero configuration over
                cryptographic verification. That single design choice makes every unguarded public
                Wi-Fi network or flat corporate VLAN vulnerable to trivial Layer-2 interception
                tools (<code>arpspoof</code>, <code>bettercap</code>).
              </p>
              <Callout kind="production" title="How Enterprise Switches Deploy DAI">
                On Cisco/Arista enterprise switches, <strong>DAI (Dynamic ARP Inspection)</strong>{' '}
                pairs with <strong>DHCP Snooping</strong>: uplink ports to the legitimate DHCP
                server and router are marked <code>trusted</code>, while all user-facing ports are{' '}
                <code>untrusted</code>. Every ARP packet arriving on an untrusted port is
                intercepted by switch hardware and checked against the DHCP binding database—if a
                compromised laptop claims the gateway’s IP, the switch drops the frame and can
                automatically shut down the offending port (<code>err-disable</code>).
              </Callout>
            </>
          ),
          terms: ['ARP Spoofing', 'ARP Cache Poisoning', 'Man-in-the-Middle (MitM)', 'Dynamic ARP Inspection (DAI)'],
        },
        {
          id: 'arp-mechanism-check',
          title: 'Retrieval Check: Debugging a Bare-Metal VIP Failover Blackout',
          subtitle: 'Predict why traffic keeps hitting a dead load balancer after failover.',
          tag: 'Check 2.1.2',
          visual: (
            <CheckQuestion
              scenario="Your team runs Active/Standby Keepalived load balancers (LB-1 MAC 11:AA, LB-2 MAC 22:BB) sharing Virtual IP 10.0.1.100 on the same Ethernet LAN. LB-1 loses power. LB-2 successfully assigns 10.0.1.100 to its NIC, but a firewall rule accidentally blocks outbound Gratuitous ARP from LB-2."
              prompt="What will clients and the upstream router on the LAN experience right after LB-1 dies?"
              options={[
                {
                  id: 'a',
                  label: 'The L2 switch immediately reads the IP header and redirects 10.0.1.100 packets to LB-2',
                  detail: 'L2 switches route by destination IP when a port goes down.',
                },
                {
                  id: 'b',
                  label: 'Traffic blackholes until cached ARP entries (10.0.1.100 → 11:AA) expire and re-ARP',
                  detail: 'Peers keep sending Ethernet frames addressed to dead MAC 11:AA.',
                },
                {
                  id: 'c',
                  label: 'Clients fail over at once because Ethernet broadcasts whenever a target MAC stops replying',
                  detail: 'Hosts automatically fall back to FF:FF:FF:FF:FF:FF.',
                },
                {
                  id: 'd',
                  label: 'LB-2 can never receive traffic again until the upstream switch is physically power-cycled',
                  detail: 'ARP caches are permanent until power-cycle.',
                },
              ]}
              correctId="b"
              explanation="Until their ARP cache TTL expires (or neighbor probing marks 11:AA unreachable), peers continue encapsulating packets to 10.0.1.100 inside Ethernet frames with Dst MAC = 11:AA. An L2 switch only inspects MAC headers—never IP headers—so it cannot know 10.0.1.100 moved to 22:BB. Sending Gratuitous ARP eliminates this blackout by updating both peer ARP caches and switch MAC tables in milliseconds."
            />
          ),
          notes: (
            <>
              <p>
                Step through each option against the Layer 2 / Layer 3 boundary:
              </p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> A pure Layer 2 switch inspects only Ethernet MAC
                  headers (Dst/Src MAC + VLAN)—it never reads Layer 3 IP headers to detect that{' '}
                  <code>10.0.1.100</code> moved.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> Hosts do not fall back to Ethernet broadcast (
                  <code>FF:FF:FF:FF:FF:FF</code>) when a unicast MAC goes silent; Ethernet is
                  fire-and-forget.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> ARP cache entries have a finite TTL (typically
                  15–60 s on Linux before <code>STALE → PROBE</code> re-ARPs) and switch CAM tables
                  age out too—no switch power-cycle is needed.
                </li>
                <li>
                  <strong>Why B is right:</strong> With outbound GARP blocked, peers keep sending
                  Ethernet frames with <code>Dst MAC = 11:AA</code> (dead LB-1), causing traffic to
                  blackhole until their ARP caches expire and re-ARP for <code>10.0.1.100</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Production Verification Tip">
                This exact failure mode happens frequently in bare-metal Kubernetes (MetalLB) and
                Keepalived rollouts when overly strict <code>ebtables</code> / switch security
                policies drop Gratuitous ARP frames. Always verify failover with{' '}
                <code>tcpdump -ni any arp</code> while pulling the plug on the primary node.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
