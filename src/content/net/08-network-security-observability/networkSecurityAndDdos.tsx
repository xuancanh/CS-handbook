import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function AttackTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 860 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Network attack taxonomy across L3/L4 volumetric floods, protocol state exhaustion, and L7 application floods"
    >
      <defs>
        <marker
          id="secArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Attacker Botnet */}
      <rect
        x="14"
        y="24"
        width="148"
        height="176"
        rx="10"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="88" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Adversary / Botnet
      </text>
      <text x="88" y="68" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Asymmetric leverage
      </text>
      <rect x="28" y="84" width="120" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="88" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Spoofed Src IP
      </text>
      <rect x="28" y="120" width="120" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="88" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Half-Open SYNs
      </text>
      <rect x="28" y="156" width="120" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="88" y="174" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        H2 Stream Floods
      </text>

      {/* Arrows into 3 attack classes */}
      <path d="M 162 98 L 222 52" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#secArrowDanger)" />
      <path d="M 162 134 L 222 114" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#secArrowDanger)" />
      <path d="M 162 170 L 222 176" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#secArrowDanger)" />

      {/* Band 1: Volumetric L3/L4 */}
      <rect x="228" y="16" width="400" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <rect x="236" y="24" width="84" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="278" y="38" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        L3 / L4 VOL
      </text>
      <text x="330" y="38" fontSize="11" fontWeight="700" fill="var(--text)">
        Volumetric Floods (Gbps / Mpps)
      </text>
      <text x="238" y="59" fontSize="9.5" fill="var(--text-muted)">
        DNS / NTP / Memcached UDP Reflection · Raw UDP / IP-tunnel (GRE) floods
      </text>

      {/* Band 2: Protocol State Exhaustion */}
      <rect x="228" y="84" width="400" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <rect x="236" y="92" width="84" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="278" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        L4 STATE
      </text>
      <text x="330" y="106" fontSize="11" fontWeight="700" fill="var(--text)">
        Protocol State Exhaustion (Tables / CPU)
      </text>
      <text x="238" y="127" fontSize="9.5" fill="var(--text-muted)">
        TCP SYN floods · ACK / RST storms · Fragmentation / nf_conntrack table fill
      </text>

      {/* Band 3: L7 Application */}
      <rect x="228" y="152" width="400" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <rect x="236" y="160" width="84" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="278" y="174" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        L7 APP
      </text>
      <text x="330" y="174" fontSize="11" fontWeight="700" fill="var(--text)">
        Application-Layer Floods (RPS / Workers)
      </text>
      <text x="238" y="195" fontSize="9.5" fill="var(--text-muted)">
        HTTP/2 Rapid Reset &amp; CONTINUATION · Slowloris (slow headers) · Heavy APIs
      </text>

      {/* Right: Bottleneck Exhausted */}
      <rect x="652" y="16" width="194" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="749" y="40" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Target Exhausted
      </text>
      <text x="749" y="58" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Transit Links &amp; NIC PPS
      </text>

      <rect x="652" y="84" width="194" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="749" y="108" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Target Exhausted
      </text>
      <text x="749" y="126" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        SYN Queue · Conntrack · SoftIRQ
      </text>

      <rect x="652" y="152" width="194" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="749" y="176" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Target Exhausted
      </text>
      <text x="749" y="194" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Proxy CPU · Worker Pool
      </text>
    </svg>
  );
}

function ReflectionBcp38Svg() {
  return (
    <svg
      viewBox="0 0 860 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="UDP reflection and amplification attack flow versus BCP 38 egress filtering"
    >
      <defs>
        <marker id="refWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="refDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Attacker */}
      <rect x="12" y="18" width="160" height="94" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="92" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Attacker (203.0.113.9)
      </text>
      <text x="92" y="65" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Spoofs Src = Victim!
      </text>
      <text x="92" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        15–60 B UDP req
      </text>

      {/* BCP 38 checkpoint */}
      <rect x="202" y="10" width="168" height="110" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="286" y="32" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        BCP 38 / uRPF Gate
      </text>
      <text x="286" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Origin ISP Edge
      </text>
      <text x="286" y="71" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Src ∈ Customer?
      </text>
      <text x="286" y="91" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        NO → DROP
      </text>
      <text x="286" y="109" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        (~25% ASes missing)
      </text>

      {/* Reflector */}
      <rect x="406" y="18" width="194" height="94" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="503" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Open UDP Reflector
      </text>
      <text x="503" y="62" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        DNS / NTP / Memcached
      </text>
      <text x="503" y="81" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        No 3WHS → blind reply
      </text>
      <text x="503" y="100" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        50× – 51,000× larger!
      </text>

      {/* Victim */}
      <rect x="662" y="18" width="186" height="94" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="755" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Victim (198.51.100.5)
      </text>
      <text x="755" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        100s Gbps – 1.35 Tbps
      </text>
      <text x="755" y="84" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Never sent a query;
      </text>
      <text x="755" y="101" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        transit link saturates
      </text>

      {/* Arrows */}
      <path d="M 172 65 L 198 65" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#refWarn)" />
      <path d="M 370 65 L 402 65" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#refWarn)" />
      <path d="M 600 65 L 656 65" fill="none" stroke="var(--danger)" strokeWidth="4.5" markerEnd="url(#refDanger)" />

      {/* Bottom caption bar */}
      <rect x="12" y="132" width="836" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="430" y="153" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Amplification Factor = Response Bytes / Request Bytes · Why UDP? No TCP 3-way handshake to verify Source IP!
      </text>
    </svg>
  );
}

function QuicAntiAmplificationSvg() {
  return (
    <svg
      viewBox="0 0 860 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="QUIC RFC 9000 anti-amplification 3x byte limit and stateless RETRY token defense against spoofed UDP Initial packet floods"
    >
      <defs>
        <marker id="quicDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="quicOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="quicAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: 3x Anti-Amplification Limit */}
      <rect x="8" y="8" width="416" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="216" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1. Strict 3× Anti-Amplification Cap (RFC 9000 §8.1)
      </text>

      {/* Client / Attacker */}
      <rect x="20" y="44" width="134" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="87" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Unvalidated Peer
      </text>
      <text x="87" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Initial ≥ 1,200 B
      </text>
      <text x="87" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        &lt;1,200 B dropped
      </text>

      {/* QUIC Server */}
      <rect x="262" y="44" width="150" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="337" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        QUIC / HTTP3 Server
      </text>
      <text x="337" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Budget ≤ 3× RX
      </text>
      <text x="337" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Max 3,600 B!
      </text>

      {/* Arrows */}
      <path d="M 154 66 L 258 66" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#quicDanger)" />
      <text x="206" y="59" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        1,200 B pad
      </text>
      <path d="M 262 96 L 158 96" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#quicAccent)" />
      <text x="206" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        ≤ 3,600 B
      </text>

      {/* Bottom bar left */}
      <rect x="20" y="130" width="392" height="56" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="216" y="151" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        No 3× Cap: 100 B spoof → 4 KB Cert = 40× Amplifier!
      </text>
      <text x="216" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        §8.1 + §14.1: Halts sending until peer proves IP ownership.
      </text>

      {/* Right Panel: Stateless RETRY Defense */}
      <rect x="436" y="8" width="416" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="644" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Stateless RETRY Token Under Initial Flood (§8.1.2)
      </text>

      {/* Client */}
      <rect x="448" y="44" width="122" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="509" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Genuine Client
      </text>
      <text x="509" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Owns Src IP
      </text>
      <text x="509" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Spoofer blind
      </text>

      {/* Server */}
      <rect x="706" y="44" width="134" height="72" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="773" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Stateless Edge
      </text>
      <text x="773" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0 B RAM · 0 DH
      </text>
      <text x="773" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        AEAD(k,IP,ts)
      </text>

      {/* Exchange Arrows */}
      <path d="M 570 57 L 702 57" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#quicAccent)" />
      <text x="636" y="51" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Initial
      </text>
      <path d="M 706 81 L 574 81" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#quicOk)" />
      <text x="636" y="75" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        2. RETRY [τ]
      </text>
      <path d="M 570 105 L 702 105" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#quicOk)" />
      <text x="636" y="119" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        3. Initial + τ ✓
      </text>

      {/* Bottom bar right */}
      <rect x="448" y="130" width="392" height="56" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="644" y="151" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        UDP Equivalent of TCP SYN Cookies (0 State Until Valid!)
      </text>
      <text x="644" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Validated client lifts 3× cap &amp; allocates TLS 1.3 state safely.
      </text>
    </svg>
  );
}

function XdpScrubPipelineSvg() {
  return (
    <svg
      viewBox="0 0 860 184"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux packet drop path comparison: XDP_DROP in NIC RX driver ring before sk_buff allocation versus iptables netfilter"
    >
      <defs>
        <marker id="xdpOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="xdpDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="xdpAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Wire & NIC */}
      <rect x="14" y="42" width="128" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="78" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        100 GbE NIC
      </text>
      <text x="78" y="86" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        DMA → RX Ring
      </text>
      <text x="78" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        148.8 Mpps max
      </text>

      {/* XDP Hook */}
      <rect x="174" y="34" width="170" height="100" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="259" y="55" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        eBPF / XDP Hook
      </text>
      <text x="259" y="73" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Inside NIC driver!
      </text>
      <text x="259" y="91" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Raw DMA page · 0 allocs
      </text>
      <text x="259" y="110" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        XDP_DROP: 20–40 Mpps
      </text>
      <text x="259" y="126" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Recycle page directly
      </text>

      {/* XDP Drop branch */}
      <path d="M 259 134 L 259 168" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#xdpOk)" />
      <text x="272" y="162" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Malicious packet dropped BEFORE sk_buff (~100 cycles/pkt)!
      </text>

      {/* sk_buff allocation */}
      <rect x="380" y="42" width="144" height="84" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="452" y="66" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        sk_buff Alloc
      </text>
      <text x="452" y="86" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ~256 B struct
      </text>
      <text x="452" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Slab + cache miss
      </text>

      {/* Netfilter / iptables */}
      <rect x="558" y="42" width="152" height="84" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="634" y="66" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Netfilter / iptables
      </text>
      <text x="634" y="86" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        conntrack + rules
      </text>
      <text x="634" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        ~1–2 Mpps/core
      </text>

      {/* Socket / App */}
      <rect x="742" y="42" width="104" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="794" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        TCP / UDP
      </text>
      <text x="794" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        App Socket
      </text>

      {/* Connecting arrows */}
      <path d="M 142 84 L 170 84" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#xdpAccent)" />
      <path d="M 344 84 L 376 84" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#xdpAccent)" />
      <path d="M 524 84 L 554 84" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#xdpDanger)" />
      <path d="M 710 84 L 738 84" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#xdpAccent)" />

      {/* Top label */}
      <text x="430" y="20" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-secondary)">
        Cost-Per-Drop Rule: Every CPU cycle spent allocating &amp; freeing sk_buff for a forged packet is an attacker victory
      </text>
    </svg>
  );
}

function ZeroTrustSpiffeSvg() {
  return (
    <svg
      viewBox="0 0 860 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Castle-and-moat perimeter VPN versus Zero-Trust mTLS with SPIFFE and SPIRE cryptographic workload identities"
    >
      <defs>
        <marker id="ztArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Legacy Castle and Moat */}
      <rect x="10" y="10" width="394" height="206" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="207" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Legacy: Castle-and-Moat Perimeter + IP Allowlists
      </text>
      <rect x="22" y="50" width="84" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="64" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">VPN Edge</text>
      <text x="64" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Hard shell</text>

      <rect x="118" y="50" width="274" height="122" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="255" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Flat Trusted Subnet (10.0.0.0/16)
      </text>
      <text x="255" y="94" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ALLOW 10.0.4.18 → DB:5432
      </text>
      <text x="255" y="117" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        ✕ Pod IPs churn every minute in K8s
      </text>
      <text x="255" y="138" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        ✕ One phished host = lateral movement
      </text>
      <text x="255" y="159" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        ✕ Plaintext east-west traffic
      </text>
      <text x="207" y="198" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Trust = Network Location (Fragile!)
      </text>

      {/* Right: Zero Trust SPIFFE / SPIRE */}
      <rect x="420" y="10" width="430" height="206" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="635" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Modern: Zero-Trust mTLS + SPIFFE / SPIRE Identity
      </text>

      {/* SPIRE Server / Agent */}
      <rect x="480" y="44" width="310" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="635" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        SPIRE Control Plane (Attestation + CA)
      </text>
      <text x="635" y="79" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Auto-rotates 1 hr X.509 SVID certs
      </text>

      {/* Workload A */}
      <rect x="432" y="100" width="174" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="519" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Payments Pod (SVID A)
      </text>
      <text x="519" y="140" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        spiffe://prod/pay/api
      </text>
      <text x="519" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Presents client cert
      </text>

      {/* Workload B */}
      <rect x="664" y="100" width="174" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="751" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Ledger DB (SVID B)
      </text>
      <text x="751" y="140" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        spiffe://prod/pay/db
      </text>
      <text x="751" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Checks SAN URI, not IP
      </text>

      {/* Mutual TLS bidirectional arrow */}
      <line
        x1="612"
        y1="136"
        x2="658"
        y2="136"
        stroke="var(--ok)"
        strokeWidth="2.4"
        markerStart="url(#ztArrowOk)"
        markerEnd="url(#ztArrowOk)"
      />
      <text x="635" y="125" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        mTLS
      </text>

      <text x="635" y="198" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Trust = Cryptographic Identity Verified on Both Sides
      </text>
    </svg>
  );
}

function ThreatModelDropPipelineSvg() {
  return (
    <svg
      viewBox="0 0 860 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Network threat models comparing off-path, on-path passive, and active MITM adversaries above the Linux packet-drop pipeline"
    >
      <defs>
        <marker id="tmArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Band: 3 Adversary Positions */}
      <text x="14" y="18" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        A. NETWORK ADVERSARY THREAT MODELS (WHAT CAN THE ATTACKER SEE &amp; DO?)
      </text>

      <rect x="12" y="26" width="268" height="74" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="146" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        1. Off-Path Adversary
      </text>
      <text x="146" y="65" textAnchor="middle" fontSize="9.5" fill="var(--text)">
        Cannot read replies · Injects spoofed IPs
      </text>
      <text x="146" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        UDP Amp · SYN Flood · L7 Botnets
      </text>

      <rect x="296" y="26" width="268" height="74" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="430" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. On-Path Passive Observer
      </text>
      <text x="430" y="65" textAnchor="middle" fontSize="9.5" fill="var(--text)">
        Taps fiber / Wi-Fi / ISP · Reads traffic
      </text>
      <text x="430" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sniffs plaintext · Harvest-now-decrypt-later
      </text>

      <rect x="580" y="26" width="268" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="714" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        3. Active MITM (In-Path)
      </text>
      <text x="714" y="65" textAnchor="middle" fontSize="9.5" fill="var(--text)">
        Drops, injects, modifies, hijacks routes
      </text>
      <text x="714" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        BGP Hijack · Rogue Wi-Fi · RST Inject
      </text>

      {/* Bottom Band: Linux Packet-Drop Pipeline */}
      <text x="14" y="126" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        B. LINUX PACKET-RX &amp; DROP PIPELINE (EARLIER DROP = HIGHER SURVIVAL RATE)
      </text>

      {[
        { x: 12, w: 146, title: 'NIC DMA Ring', sub: 'Wire → RAM ring', sub2: 'Zero CPU yet', tone: 'accent' },
        { x: 184, w: 154, title: 'XDP Hook (Driver)', sub: 'eBPF in SoftIRQ', sub2: 'Drop: 20–40 Mpps', tone: 'ok' },
        { x: 364, w: 144, title: 'sk_buff Alloc', sub: '~256 B kernel struct', sub2: 'Per-pkt CPU cost', tone: 'warn' },
        { x: 534, w: 162, title: 'Netfilter / conntrack', sub: 'Stateful 5-tuple table', sub2: 'iptables: ~1–2 Mpps', tone: 'danger' },
        { x: 722, w: 126, title: 'TCP / UDP Socket', sub: 'TLS / HTTP / App', sub2: 'Worker pool', tone: 'purple' },
      ].map((st, idx, arr) => {
        const colors = {
          accent: { bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)' },
          ok: { bg: 'var(--ok-soft)', bd: 'var(--ok)', fg: 'var(--ok)' },
          warn: { bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)' },
          danger: { bg: 'var(--danger-soft)', bd: 'var(--danger-border)', fg: 'var(--danger)' },
          purple: { bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)' },
        }[st.tone as 'accent' | 'ok' | 'warn' | 'danger' | 'purple'];
        return (
          <g key={st.title}>
            <rect x={st.x} y="136" width={st.w} height="78" rx="8" fill={colors.bg} stroke={colors.bd} strokeWidth="1.6" />
            <text x={st.x + st.w / 2} y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill={colors.fg}>
              {st.title}
            </text>
            <text x={st.x + st.w / 2} y="178" textAnchor="middle" fontSize="9.5" fill="var(--text)">
              {st.sub}
            </text>
            <text x={st.x + st.w / 2} y="198" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {st.sub2}
            </text>
            {idx < arr.length - 1 && (
              <path
                d={`M ${st.x + st.w + 2} 175 L ${arr[idx + 1].x - 3} 175`}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                markerEnd="url(#tmArrow)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function SynSlowlorisSvg() {
  return (
    <svg
      viewBox="0 0 860 194"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Layer 4 TCP SYN flood exhausting half-open SYN queue versus Layer 7 HTTP/1.1 Slowloris exhausting server worker threads"
    >
      <defs>
        <marker id="ssDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ssWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: L4 TCP SYN Flood */}
      <rect x="10" y="10" width="414" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="217" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. L4 TCP SYN Flood (Half-Open State Fill)
      </text>

      <rect x="24" y="48" width="124" height="66" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="86" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Spoofed SYNs
      </text>
      <text x="86" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        60 B · No ACK
      </text>
      <text x="86" y="105" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Forged Src IP
      </text>

      <path d="M 148 81 L 214 81" fill="none" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#ssDanger)" />
      <text x="181" y="73" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        SYN×100k
      </text>

      <rect x="218" y="48" width="192" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="314" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Kernel SYN Queue (FULL!)
      </text>
      <text x="314" y="87" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~256 B request_sock / SYN
      </text>
      <text x="314" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Real users cannot connect
      </text>

      <rect x="24" y="128" width="386" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="217" y="147" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Defense: Stateless TCP SYN Cookies (Ch. 4)
      </text>
      <text x="217" y="164" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Encodes MSS + timestamp into SYN-ACK ISN → 0 B kernel RAM until ACK!
      </text>

      {/* Right: L7 HTTP/1.1 Slowloris */}
      <rect x="436" y="10" width="414" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="643" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. L7 HTTP/1.1 Slowloris (Worker Thread Pinning)
      </text>

      <rect x="450" y="48" width="132" height="66" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="516" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Single Laptop
      </text>
      <text x="516" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Real 3WHS + TLS
      </text>
      <text x="516" y="105" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        1 header / 10 s
      </text>

      <path d="M 582 81 L 642 81" fill="none" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 3" markerEnd="url(#ssWarn)" />
      <text x="612" y="73" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        No \r\n\r\n
      </text>

      <rect x="646" y="48" width="190" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="741" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Apache prefork Pool (FULL!)
      </text>
      <text x="741" y="87" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 OS process/thread per conn
      </text>
      <text x="741" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        All 512 workers idle-blocked!
      </text>

      <rect x="450" y="128" width="386" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="643" y="147" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Defense: Event-Driven epoll Proxies + Header Timeouts
      </text>
      <text x="643" y="164" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        NGINX/Envoy multiplex 100k+ sockets per thread + drop slow headers.
      </text>
    </svg>
  );
}

function LinuxRxNapiCycleSvg() {
  const steps = [
    { x: 10, w: 146, title: '1. NIC DMA Ring', s1: 'Writes frame to RAM', s2: 'No CPU touched yet', tone: 'accent' },
    { x: 180, w: 150, title: '2. RSS Hash', s1: '5-tuple → RX queue N', s2: 'Spreads across cores', tone: 'purple' },
    { x: 354, w: 168, title: '3. IRQ → NAPI Poll', s1: 'SoftIRQ / ksoftirqd/N', s2: 'Batched drain (64 pkts)', tone: 'warn' },
    { x: 546, w: 136, title: '4. XDP Hook', s1: 'Runs on raw DMA page', s2: '~100 cycles to drop!', tone: 'ok' },
    { x: 706, w: 144, title: '5. sk_buff + Stack', s1: 'Slab alloc (~256 B)', s2: '~2,000+ cycles/pkt', tone: 'danger' },
  ] as const;

  const palette = {
    accent: { bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)' },
    purple: { bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)' },
    warn: { bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)' },
    ok: { bg: 'var(--ok-soft)', bd: 'var(--ok)', fg: 'var(--ok)' },
    danger: { bg: 'var(--danger-soft)', bd: 'var(--danger-border)', fg: 'var(--danger)' },
  };

  return (
    <svg
      viewBox="0 0 860 156"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux packet receive datapath from NIC DMA RX ring through RSS hashing, hardware IRQ, NAPI SoftIRQ ksoftirqd polling, XDP hook, to sk_buff slab allocation"
    >
      <defs>
        <marker id="rxArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {steps.map((st, idx) => {
        const c = palette[st.tone];
        return (
          <g key={st.title}>
            <rect x={st.x} y="16" width={st.w} height="92" rx="8" fill={c.bg} stroke={c.bd} strokeWidth="1.6" />
            <text x={st.x + st.w / 2} y="40" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={c.fg}>
              {st.title}
            </text>
            <text x={st.x + st.w / 2} y="64" textAnchor="middle" fontSize="9.5" fill="var(--text)">
              {st.s1}
            </text>
            <text x={st.x + st.w / 2} y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {st.s2}
            </text>
            {idx < steps.length - 1 && (
              <path
                d={`M ${st.x + st.w + 2} 62 L ${steps[idx + 1].x - 3} 62`}
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="2"
                markerEnd="url(#rxArrow)"
              />
            )}
          </g>
        );
      })}

      <rect x="10" y="120" width="840" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="430" y="138" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Under sustained high-Mpps load, Linux moves NET_RX SoftIRQ work into per-core ksoftirqd/N kernel threads — the CPU bottleneck!
      </text>
    </svg>
  );
}

function StatelessVsStatefulSvg() {
  return (
    <svg
      viewBox="0 0 860 186"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Why stateless packet ACLs struggle with ephemeral return ports and how Linux stateful nf_conntrack solves it using a bounded hash table"
    >
      <defs>
        <marker id="sfDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sfOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Stateless ACL Dilemma */}
      <rect x="10" y="10" width="412" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="216" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Stateless ACL (Inspects Each Packet Alone)
      </text>
      <rect x="18" y="46" width="396" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="216" y="65" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Out: 10.0.1.5:51422 → 93.184.216.34:443 (ALLOW)
      </text>
      <text x="216" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Return: 93.184.216.34:443 → 10.0.1.5:51422 (???)
      </text>

      <path d="M 216 92 L 216 112" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#sfDanger)" />

      <rect x="18" y="116" width="396" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="216" y="136" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Ephemeral Port Dilemma (32768–60999)
      </text>
      <text x="216" y="154" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Allow ALL ephemeral ports (unsafe) or break valid replies!
      </text>

      {/* Right: Stateful Firewall (nf_conntrack) */}
      <rect x="438" y="10" width="412" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="644" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Stateful Firewall (Linux nf_conntrack Table)
      </text>
      <rect x="446" y="46" width="396" height="46" rx="6" fill="var(--bg-code)" stroke="var(--ok-border)" />
      <text x="644" y="65" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Track 5-tuple: (10.0.1.5:51422 ↔ 93.184.216.34:443)
      </text>
      <text x="644" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        State: ESTABLISHED · TTL: 30s UDP / 5d TCP · ~320 B RAM
      </text>

      <path d="M 644 92 L 644 112" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#sfOk)" />

      <rect x="446" y="116" width="396" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="644" y="136" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Auto-Permits Matching Replies + Consistent NAT
      </text>
      <text x="644" y="154" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Trade-off: Fixed cap → Little&apos;s Law churn fills &amp; drops!
      </text>
    </svg>
  );
}

export const networkSecurityAndDdosTopic: Topic = {
  id: 'network-security-ddos-wireguard',
  number: '9.1',
  title: 'Packet Attacks, DDoS Defense, Zero Trust & WireGuard',
  summary:
    'Network threat models (off-path, on-path, active MITM), layer-by-layer DDoS taxonomy (UDP amplification, BCP 38/uRPF, RTBH & BGP FlowSpec, SYN floods, HTTP/2 Rapid Reset & CONTINUATION Flood), Linux packet RX (NAPI/ksoftirqd) & 100 Gbps eBPF/XDP scrubbing, stateless vs. stateful firewalls & nf_conntrack Little\'s Law, SPIFFE/SPIRE Zero-Trust mTLS, and WireGuard kernel internals.',
  status: 'ready',
  sections: [
    {
      id: 'ddos-taxonomy-and-xdp-scrubbing',
      number: '9.1.1',
      title: 'Threat Models, DDoS Taxonomy, HTTP/2 Floods, Linux RX & XDP Scrubbing',
      depth: 'mechanism',
      summary:
        'Network threat models, how adversaries exploit protocol asymmetry at L3–L7 (UDP reflection, SYN floods, HTTP/2 Rapid Reset & CONTINUATION Flood, QUIC Initial floods), how Linux receives packets (DMA → RSS → NAPI/ksoftirqd → sk_buff), and how BCP 38, RTBH/FlowSpec, Anycast, and eBPF/XDP defend at line rate.',
      prerequisites: [
        'Chapters 1–7 (IP headers, UDP, TCP 3WHS & SYN Cookies, HTTP/2 multiplexing, QUIC, Anycast, eBPF/XDP)',
      ],
      terms: [
        'Off-Path / On-Path / MITM',
        'DDoS',
        'IP Source Spoofing',
        'Reflection & Amplification',
        'BCP 38 / uRPF',
        'RTBH & BGP FlowSpec (RFC 8955)',
        'SYN Flood',
        'Slowloris',
        'HTTP/2 Rapid Reset (CVE-2023-44487)',
        'HTTP/2 CONTINUATION Flood (CVE-2024-27316)',
        'QUIC 3× Anti-Amplification',
        'NAPI / SoftIRQ / ksoftirqd',
        'sk_buff',
        'XDP_DROP',
      ],
      slides: [
        {
          id: 'threat-model-primer',
          title: 'Zero-Jargon Primer: Threat Models, Vocabulary & Packet-Rate Math',
          subtitle: 'Plain-English definitions and a 10 Gbps line-rate timing trace before diving into the Linux kernel RX path',
          tag: 'Chapter 9 On-Ramp',
          fragments: 2,
          takeaway:
            'At 10 Gbps line rate (14.88 Mpps = 67.2 ns per packet), allocating an OS packet struct + running Netfilter (~1,000 ns) falls 15× behind wire speed—so survival demands dropping floods earlier via BCP 38/uRPF, stateless SYN Cookies/QUIC RETRY, or eBPF/XDP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <div className="panel-box" style={{ padding: '0.52rem 0.72rem', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.28rem' }}>
                    Everyday Adversary Models (Who Can Touch the Wire?)
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                    <div>
                      <strong>• Off-Path Spoofing:</strong> Attacker elsewhere on the Internet forges source IPs without seeing replies.
                    </div>
                    <div>
                      <strong>• On-Path Eavesdropper:</strong> Passively taps fiber, Wi-Fi, or an <strong>IXP</strong> (<em>Internet Exchange Point</em>, where networks interconnect); stopped by <strong>AEAD</strong> (<em>Authenticated Encryption with Associated Data</em>, encrypting + verifying integrity).
                    </div>
                    <div>
                      <strong>• In-Path MITM (Man-in-the-Middle):</strong> Intercepts/alters live packets or BGP routes; stopped by <strong>RPKI ROV</strong> (<em>Resource Public Key Infrastructure Route Origin Validation</em>) &amp; mutual TLS.
                    </div>
                    <div>
                      <strong>• Volumetric DDoS (Distributed Denial-of-Service):</strong> Botnets saturate links in Gbps or <strong>Mpps</strong> (<em>Million Packets Per Second</em>).
                    </div>
                  </div>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.28rem' }}>
                      Zero-Lookup Linux &amp; Defense Vocabulary
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <div>
                        <strong>• NIC Ring &amp; DMA:</strong> Network card writes frames directly into RAM via <em>Direct Memory Access</em> without waking the CPU.
                      </div>
                      <div>
                        <strong>• SoftIRQ (<code>ksoftirqd</code>):</strong> Deferred Linux software interrupt loop draining NIC rings.
                      </div>
                      <div>
                        <strong>• eBPF &amp; XDP:</strong> <em>Extended Berkeley Packet Filter</em> (sandboxed kernel bytecode) running at <em>eXpress Data Path</em> (earliest NIC-driver hook before OS allocation).
                      </div>
                      <div>
                        <strong>• <code>sk_buff</code> &amp; Netfilter / <code>nf_conntrack</code>:</strong> Kernel packet metadata struct + stateful firewall connection-tracking table.
                      </div>
                      <div>
                        <strong>• BCP 38 / uRPF, SYN Cookies &amp; QUIC RETRY:</strong> ISP source-IP anti-spoofing filters, and stateless tokens proving return-routability before allocating RAM.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.52rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                    Worked Line-Rate Example: Why 10 Gbps Small-Packet Floods Break OS Kernels
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      background: 'var(--bg-code)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-xs)',
                      padding: '0.44rem 0.65rem',
                      lineHeight: 1.55,
                      color: 'var(--text)',
                    }}
                  >
                    <div>
                      <span style={{ color: 'var(--accent)', fontWeight: 700 }}>1. Wire Budget (10 Gbps, 64 B frames):</span>{' '}
                      64 B + 20 B Ethernet gap = 84 B (672 bits) → 10×10⁹ ÷ 672 = <strong>14.88 Mpps</strong> →{' '}
                      <strong style={{ color: 'var(--warn)' }}>67.2 ns / packet</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--danger)', fontWeight: 700 }}>2. OS Stack Cost (sk_buff + Netfilter):</span>{' '}
                      ~<strong>1,000 ns / packet</strong> (~1 Mpps/core) → <strong>15× slower than wire!</strong> (ksoftirqd hits 100% CPU)
                    </div>
                    <div>
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>3. XDP Early Drop (NIC DMA ring):</span>{' '}
                      ~<strong>30–50 ns / packet</strong> (~20–33 Mpps/core) → <strong>Beats the 67.2 ns wire budget!</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before inspecting every attack layer and Linux kernel hook, establish the physical clock math that drives all
                network security engineering. A 10 Gbps fiber link carrying tiny 64-byte attack packets (plus 20 bytes of
                Ethernet preamble and inter-frame gap = 84 bytes = 672 bits per frame) delivers{' '}
                <strong>14.88 million packets per second (Mpps)</strong>—giving a server just <strong>67.2 nanoseconds</strong>{' '}
                between consecutive packet arrivals.
              </p>
              <p>
                If Linux lets every forged packet reach the standard kernel network stack, allocating a{' '}
                <code>struct sk_buff</code> metadata object, hashing into <code>nf_conntrack</code>, and evaluating{' '}
                <code>iptables</code> costs roughly <strong>1,000 ns</strong> (~2,000–3,000 CPU cycles)—about 15× too slow
                per core, immediately pinning the kernel&apos;s <code>ksoftirqd</code> SoftIRQ threads at 100% CPU.
                Every defense in Section 9.1 aims to push verification earlier: stop spoofed sources upstream (<strong>BCP 38 / uRPF</strong>),
                verify return-routability with zero state (<strong>SYN Cookies</strong>, <strong>QUIC RETRY</strong>), or
                drop bad frames inside the NIC driver via <strong>eBPF / XDP</strong> before <code>sk_buff</code> is ever allocated.
              </p>
            </>
          ),
          terms: ['Off-Path / On-Path / MITM', 'DDoS', 'Mpps', 'DMA / SoftIRQ', 'eBPF / XDP', 'AEAD', 'IXP', 'RPKI ROV'],
        },
        {
          id: 'network-threat-models-packet-pipeline',
          title: 'Network Threat Models & The Linux Packet-Drop Pipeline',
          subtitle: 'Classify what the adversary controls on the wire—and how early the Linux kernel can drop forged packets',
          tag: 'Security Foundations',
          fragments: 3,
          takeaway:
            'Security design starts with the adversary\'s wire position (off-path, on-path passive, or active MITM), while DDoS survival depends on dropping malicious packets as early as possible in the Linux RX pipeline (XDP before sk_buff and nf_conntrack).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ThreatModelDropPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Off-Path → Spoofing &amp; Floods
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Attacker sits elsewhere on the Internet and <em>cannot see return packets</em>. Defended by{' '}
                      <strong>BCP 38 / uRPF</strong>, stateless proof-of-return-routability (SYN Cookies, QUIC RETRY),
                      and early <strong>XDP</strong> dropping.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      On-Path Passive → Eavesdropping
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Taps transit fiber, IXP spans, or Wi-Fi to read payloads &amp; metadata. Defeated by end-to-end
                      forward-secret encryption (<strong>TLS 1.3</strong>, <strong>QUIC</strong>,{' '}
                      <strong>WireGuard</strong>) and post-quantum hybrid key exchange.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Active MITM → Hijack &amp; Tamper
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Controls a router, BGP path, or proxy to modify/drop/inject frames. Defeated by cryptographic
                      authentication on both sides (<strong>Zero-Trust mTLS</strong>, <strong>RPKI ROV</strong>,{' '}
                      <strong>AEAD</strong>).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before dissecting individual attacks, anchor two foundational mental models that recur throughout Chapter 9:
              </p>
              <ol>
                <li>
                  <strong>Threat Model (Adversary Position):</strong> An <em>off-path</em> attacker can inject packets
                  (including spoofed source IPs) but cannot observe the victim&apos;s replies; an <em>on-path passive</em>{' '}
                  observer can read wire traffic; an <em>active Man-in-the-Middle (MITM)</em> sits inline (via BGP hijack,
                  rogue Wi-Fi, or compromised switch) and can drop, replay, or tamper with packets in real time.
                </li>
                <li>
                  <strong>The Linux Packet-Drop Pipeline:</strong> Every packet arriving at a Linux host moves from the{' '}
                  <strong>NIC DMA ring</strong> → software-interrupt context (<strong>SoftIRQ</strong>) where the{' '}
                  <strong>XDP</strong> eBPF hook runs → kernel packet wrapper allocation (<code>sk_buff</code>) →{' '}
                  <strong>Netfilter</strong> (which runs <code>iptables</code> and the stateful{' '}
                  <code>nf_conntrack</code> connection-tracking table) → the TCP/UDP socket. Dropping a flood packet at
                  XDP costs ~100 CPU cycles; dropping it at Netfilter costs ~2,000+ cycles!
                </li>
              </ol>
            </>
          ),
          terms: ['Off-Path / On-Path / MITM', 'SoftIRQ', 'nf_conntrack', 'sk_buff', 'XDP_DROP'],
        },
        {
          id: 'attack-taxonomy-by-layer',
          title: 'Taxonomy of Network Attacks by Layer (L3 → L7)',
          subtitle: 'Every Denial-of-Service attack exploits an asymmetric cost ratio between attacker and defender',
          tag: 'DDoS Fundamentals',
          fragments: 3,
          takeaway:
            'Effective defense must match the exhausted resource: bandwidth (L3/L4 volumetric), kernel state tables (L4 protocol), or worker/stream CPU (L7 application).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AttackTaxonomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Volumetric (L3 / L4)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Saturates transit links (Gbps) or NIC packet-per-second budgets (Mpps) using raw UDP / IP-tunnel
                      (<strong>GRE — Generic Routing Encapsulation</strong>) floods or{' '}
                      <strong>reflection/amplification</strong>. Once the pipe fills, host firewalls cannot help.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Protocol State Exhaustion (L4)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Exploits stateful tables inside firewalls, load balancers, or TCP stacks: <strong>SYN floods</strong>{' '}
                      (filling the half-open <strong>SYN Queue</strong>), ACK/RST storms, and <code>nf_conntrack</code>{' '}
                      (connection-tracking table) exhaustion at modest bandwidth.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Application Floods (L7)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Completes full TCP + TLS handshakes, then triggers disproportionate backend work:{' '}
                      <strong>HTTP/2 Rapid Reset &amp; CONTINUATION floods</strong>, <strong>Slowloris</strong> (trickled
                      HTTP headers), or uncached search/auth queries.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Distributed Denial-of-Service (DDoS)</strong> attack renders a service unreachable to legitimate
                users by exhausting a bounded bottleneck resource faster than the system can replenish it. From first
                principles, every DDoS attack succeeds because of an <strong>asymmetry</strong>: the attacker spends 1 unit
                of bandwidth, memory, or CPU to force the defender to spend 10×–50,000× as much.
              </p>
              <p>
                Terminology note: <strong>GRE (Generic Routing Encapsulation)</strong> is a lightweight IP-in-IP tunneling
                protocol (IP protocol 47) often abused in raw volumetric floods because legacy firewalls rarely rate-limit
                non-TCP/UDP protocols. <strong>SoftIRQ</strong> (Linux deferred software interrupt processing) and{' '}
                <code>nf_conntrack</code> (Netfilter&apos;s stateful connection-tracking table) are dissected in detail in
                the upcoming slides.
              </p>
              <Callout kind="invariant" title="Match the Defense Layer to the Exhausted Resource">
                No host-level firewall rule can rescue a 10 Gbps transit uplink flooded with 80 Gbps of volumetric UDP
                traffic—the congestion drop happens upstream at the ISP router before packets ever touch your NIC.
                Volumetric floods require <strong>upstream scrubbing / BGP Anycast / RTBH &amp; BGP FlowSpec</strong>,
                whereas L4 state and L7 floods require <strong>stateless packet parsing, XDP dropping, and protocol-aware
                rate limits</strong>.
              </Callout>
            </>
          ),
          terms: ['DDoS', 'Volumetric Flood', 'Protocol State Exhaustion', 'L7 Flood'],
        },
        {
          id: 'udp-reflection-amplification-bcp38',
          title: 'UDP Reflection & Amplification — BCP 38, RTBH & BGP FlowSpec',
          subtitle: 'Source IP spoofing turns open UDP servers into 50×–51,000× multipliers (e.g., Feb 2018 GitHub 1.35 Tbps)',
          tag: 'L3/L4 Volumetric',
          fragments: 2,
          takeaway:
            'Because UDP has no 3-way handshake, networks lacking BCP 38 / uRPF let spoofers turn UDP servers into amplifiers; victims counter upstream link saturation using Anycast, RTBH, and BGP FlowSpec (RFC 8955).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ReflectionBcp38Svg />
              <Fragment index={1}>
                <MetricChart
                  title="Real-World UDP Amplification Factors (Response Bytes / Request Bytes)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'DNS (ANY / DNSSEC)',
                      sublabel: 'Open resolvers (~60 B → ~3,200 B)',
                      value: 54,
                      displayValue: '28× – 54×',
                      tone: 'accent',
                    },
                    {
                      label: 'CLDAP (Connectionless LDAP, UDP/389)',
                      sublabel: 'Exposed directory services',
                      value: 70,
                      displayValue: '56× – 70×',
                      tone: 'warn',
                    },
                    {
                      label: 'NTP (Network Time Protocol — monlist cmd)',
                      sublabel: 'Legacy ntpd returns last 600 peers',
                      value: 556,
                      displayValue: '~556×',
                      tone: 'danger',
                    },
                    {
                      label: 'Memcached (in-memory cache, UDP/11211)',
                      sublabel: '15 B "stats" → ~750 KB (Feb 2018 GitHub 1.35 Tbps!)',
                      value: 51000,
                      displayValue: '10,000× – 51,000×',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Log₁₀ scale: Feb 28, 2018 GitHub hit 1.35 Tbps (126.9 Mpps) from exposed Memcached UDP servers before rerouting to Akamai Prolexic."
                />
              </Fragment>
              <Fragment index={2}>
                <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                  <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.78rem', padding: '0.45rem 0.65rem' }}>
                    <div>
                      <strong>Origin Hygiene — BCP 38 (RFC 2827) &amp; uRPF:</strong> Access ISPs drop outbound packets
                      whose <code>src_ip</code> falls outside the customer&apos;s CIDR prefix via hardware{' '}
                      <strong>Unicast Reverse Path Forwarding (uRPF)</strong> (stopping spoofed UDP that lacks a TCP{' '}
                      <strong>3WHS — 3-Way Handshake</strong>).
                    </div>
                  </div>
                  <div className="lab-banner" style={{ fontSize: '0.78rem', padding: '0.45rem 0.65rem' }}>
                    <div>
                      <strong>Upstream Transit Defense — RTBH &amp; BGP FlowSpec (RFC 8955):</strong> Signal upstream ISPs
                      via BGP to route an attacked <code>/32</code> to Null0 via{' '}
                      <strong>RTBH (Remotely Triggered Black Hole)</strong> or install surgical L3/L4 filters (e.g., drop{' '}
                      <code>udp/11211</code>) via <strong>FlowSpec</strong> before your link fills!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>IP Source Spoofing</strong> works because IP routers forward packets strictly on the{' '}
                <em>destination</em> IP address (Chapter 3) and do not verify the <em>source</em> IP field by default.
                In a <strong>reflection attack</strong>, the attacker sends small UDP requests to thousands of public
                servers (<em>reflectors</em>) with <code>src_ip = victim_ip</code>. Because UDP is connectionless (no TCP
                3-way handshake proves the sender actually receives packets at <code>src_ip</code>), every reflector
                obediently blasts a much larger response straight to the victim.
              </p>
              <p>
                <strong>Landmark Event — Feb 28, 2018 GitHub 1.35 Tbps Memcached Attack:</strong> Attackers exploited
                ~1,000+ Internet-exposed Memcached servers listening on UDP port 11211 with zero authentication. Sending a
                forged 15-byte <code>stats</code> or <code>get</code> query triggered up to ~750 KB of cached payload back
                at GitHub—peaking at <strong>1.35 Tbps and 126.9 Mpps</strong> until GitHub rerouted BGP prefixes through
                Akamai Prolexic scrubbing centers ~10 minutes later.
              </p>
              <Callout kind="production" title="Upstream Volumetric Defenses: RTBH vs. BGP FlowSpec (RFC 8955)">
                When a volumetric flood exceeds your transit link capacity, dropping packets on your own host is useless—you
                must instruct upstream ISP routers to drop them first:
                <ul>
                  <li>
                    <strong>RTBH (Remotely Triggered Black Hole, RFC 5635):</strong> Announce the attacked victim{' '}
                    <code>/32</code> with an ISP blackhole BGP community. Upstream routers route that IP to{' '}
                    <code>Null0</code>—sacrificing one IP to save the rest of your network.
                  </li>
                  <li>
                    <strong>BGP FlowSpec (RFC 8955):</strong> Distributes granular L3/L4 firewall rules over BGP (e.g.,{' '}
                    <code>dst=198.51.100.5/32 AND proto=UDP AND src_port=11211 → DROP</code>) into upstream carrier ASICs,
                    surgically dropping the amplification signature while keeping legitimate HTTPS alive!
                  </li>
                </ul>
              </Callout>
              <Callout kind="pitfall" title="Strict vs. Feasible-Path vs. Loose uRPF">
                <ul>
                  <li>
                    <strong>Strict uRPF:</strong> Best route to <code>src_ip</code> must exit the <em>exact</em> interface
                    the packet arrived on—ideal for single-homed customer edges (BCP 38), but drops legitimate traffic on
                    asymmetric multi-homed BGP links.
                  </li>
                  <li>
                    <strong>Feasible-Path uRPF (RFC 3704 / RFC 8704):</strong> Accepts the packet if <em>any</em> feasible
                    alternate BGP path to <code>src_ip</code> points out that ingress interface—safe for multi-homed peers.
                  </li>
                  <li>
                    <strong>Loose uRPF:</strong> Checks only that <em>some</em> route to <code>src_ip</code> exists anywhere
                    in the routing table (catches bogon/unallocated IPs, not spoofed valid public IPs).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['IP Source Spoofing', 'Reflection & Amplification', 'BCP 38 / uRPF', 'RTBH & BGP FlowSpec (RFC 8955)'],
          references: [
            {
              label: 'Network Ingress Filtering (BCP 38 / RFC 2827)',
              authors: 'P. Ferguson & D. Senie',
              venue: 'IETF BCP 38 / RFC 2827',
              year: 2000,
              note: 'Defeating Denial of Service attacks that employ IP source address spoofing',
            },
            {
              label: 'Dissemination of Flow Specification Rules (BGP FlowSpec)',
              authors: 'C. Loibl, S. Hares, R. Raszuk, D. McPherson & M. Bacher',
              venue: 'IETF RFC 8955',
              year: 2020,
              note: 'BGP extension for pushing surgical L3/L4 DDoS drop/rate-limit rules to upstream transit routers',
            },
            {
              label: 'February 28th DDoS Incident Report (1.35 Tbps Memcached Amplification)',
              authors: 'S. Kottler',
              venue: 'GitHub Engineering Blog',
              year: 2018,
            },
          ],
        },
        {
          id: 'protocol-state-exhaustion-syn-slowloris',
          title: 'Protocol State Exhaustion: TCP SYN Floods & HTTP/1.1 Slowloris',
          subtitle: 'Exhausting bounded kernel half-open tables (L4) or blocking worker pools (L7) on tiny bandwidth',
          tag: 'L4 & L7 State',
          fragments: 2,
          takeaway:
            'SYN floods fill the kernel half-open queue (~256 B request_sock per SYN) and are defeated by stateless SYN Cookies; Slowloris pins blocking worker threads with trickled HTTP headers and is defeated by event-driven epoll proxies + header timeouts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SynSlowlorisSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      L4 SYN Flood: Kernel Memory Asymmetry
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Each forged 60 B <code>SYN</code> forces Linux to allocate a <strong><code>request_sock</code></strong>{' '}
                      (~256 B half-open entry—a lightweight precursor to a full TCP Control Block, or <strong>TCB</strong>)
                      and retransmit <code>SYN-ACK</code>s for seconds. Enabling <strong>TCP SYN Cookies</strong> (Ch. 4)
                      stores <strong>MSS (Maximum Segment Size)</strong> &amp; timestamp cryptographically inside the 32-bit{' '}
                      <code>ISN</code> (<strong>Initial Sequence Number</strong>)—allocating <strong>0 bytes</strong> until a
                      genuine client returns the final <code>ACK</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      L7 Slowloris: Blocking Process/Thread Exhaustion
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Slowloris completes real TCP handshakes, then sends 1 incomplete HTTP header every 10 s (never
                      sending <code>\r\n\r\n</code>). Legacy process-per-connection servers (e.g.,{' '}
                      <strong>Apache <code>prefork</code></strong>) dedicate one OS process per socket and instantly hit{' '}
                      <code>MaxClients</code>. Modern proxies (NGINX, Envoy) use Linux{' '}
                      <strong><code>epoll</code></strong> (non-blocking event loop monitoring 100k+ idle sockets on 1 thread)
                      plus strict header read timeouts.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why both attacks succeed with minimal attacker bandwidth (a single DSL line or laptop): neither
                tries to fill the 10 GbE fiber. Instead, each exploits a <strong>bounded concurrency table</strong>:
              </p>
              <ul>
                <li>
                  <strong>TCP SYN Queue (L4):</strong> Before a connection completes its 3-way handshake, Linux stores it
                  in the half-open SYN queue as a <code>struct request_sock</code> (~256 B; once the final ACK arrives it
                  promotes to a full ~2 KB <code>struct tcp_sock</code> / TCB). With <code>tcp_syncookies=1</code>, Linux
                  automatically switches to stateless SYN Cookies whenever the SYN queue fills.
                </li>
                <li>
                  <strong>Server Worker Pool (L7):</strong> A blocking thread/process-per-connection architecture (such as
                  Apache <code>prefork</code>) ties a multi-megabyte OS worker to an idle client socket. Event-driven
                  I/O multiplexing via Linux <strong><code>epoll</code></strong> decouples open sockets from OS threads,
                  and a reverse proxy in front of app servers buffers complete requests before waking backend workers.
                </li>
              </ul>
            </>
          ),
          terms: ['SYN Flood', 'request_sock / TCB', 'Slowloris', 'epoll'],
          references: [
            {
              label: 'TCP SYN Flooding Attacks and Common Mitigations',
              authors: 'W. Eddy',
              venue: 'IETF RFC 4987',
              year: 2007,
            },
          ],
        },
        {
          id: 'http2-rapid-reset-continuation-flood',
          title: 'HTTP/2 Rapid Reset (CVE-2023-44487) & CONTINUATION Flood (CVE-2024-27316)',
          subtitle: 'Weaponizing HTTP/2 stream cancellation (398M RPS) and endless header blocks to melt L7 proxies',
          tag: 'Modern L7 DDoS',
          takeaway:
            'HTTP/2 Rapid Reset bypassed MAX_CONCURRENT_STREAMS via HEADERS + immediate RST_STREAM (398M RPS from ~20k bots), while CONTINUATION Flood abuses unterminated header blocks (no END_HEADERS) to trigger OOM/CPU collapse before a request is even logged.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="HTTP/2 Rapid Reset (CVE-2023-44487) vs. CONTINUATION Flood (CVE-2024-27316)"
                actors={[
                  { id: 'atk', label: 'Attacker Bot', sublabel: '1 TLS 1.3 + H2 conn' },
                  { id: 'edge', label: 'Edge Proxy / LB', sublabel: 'H2 MAX_STREAMS=100' },
                  { id: 'app', label: 'Backend Pool', sublabel: 'Workers / CPU' },
                ]}
                steps={[
                  {
                    from: 'atk',
                    to: 'edge',
                    label: '1. Rapid Reset: Burst HEADERS (streams 1, 3, 5 … 199)',
                    detail:
                      'Over a single legitimate TLS 1.3 + HTTP/2 connection, attacker pipelines ~100 compressed HEADERS frames inside a single 1,500 B TCP packet—launching 100 HTTP requests at once.',
                    cost: '~100 reqs / packet',
                    kind: 'fault',
                  },
                  {
                    from: 'atk',
                    to: 'edge',
                    label: '2. Immediate RST_STREAM (streams 1, 3, 5 … 199)',
                    detail:
                      'Without waiting for any response, client sends RST_STREAM for every stream. Per RFC 9113 (HTTP/2 spec), cancelled streams immediately free MAX_CONCURRENT_STREAMS slots—letting the bot launch another 100 streams milliseconds later!',
                    cost: 'Bypasses stream cap!',
                    kind: 'fault',
                  },
                  {
                    from: 'edge',
                    to: 'app',
                    label: '3. Proxy Decodes HPACK & Dispatches Backend Work',
                    detail:
                      'Before cancellation finishes, the proxy has decrypted TLS, decoded HPACK (HTTP/2 header compression), allocated spans, and often already forwarded work downstream—hitting 398M RPS from just ~20k bots!',
                    cost: '20k bots × ~20k RPS ≈ 398M RPS',
                    kind: 'fault',
                  },
                  {
                    from: 'atk',
                    to: 'edge',
                    label: '4. Sibling Bug — CONTINUATION Flood (CVE-2024-27316)',
                    detail:
                      'Client opens 1 stream with HEADERS (END_HEADERS=0) followed by an endless stream of CONTINUATION frames—never finishing the header block! Unpatched servers buffer GBs of headers (OOM — Out-Of-Memory) or spin 100% CPU decoding HPACK while logging 0 completed requests.',
                    cost: '1 TCP conn → OOM / 100% CPU',
                    kind: 'fault',
                  },
                  {
                    from: 'edge',
                    to: 'atk',
                    label: '5. Hardening: Reset-Rate Caps + Max CONTINUATION Frames → GOAWAY',
                    detail:
                      'Patched proxies (Envoy, NGINX, Cloudflare, Go net/http) bound cancelled streams per window AND cap consecutive CONTINUATION frames / header-block bytes—immediately terminating abusive peers with GOAWAY + TCP close.',
                    cost: 'Connection terminated',
                    kind: 'return',
                  },
                ]}
              />
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.78rem', padding: '0.42rem 0.7rem' }}>
                <div>
                  <strong>Worked 398M RPS Math (Oct 2023):</strong> Just{' '}
                  <code className="mono">20,000 bots × ~200 bursts/s × 100 pipelined HEADERS+RST_STREAM/burst ≈ 400M RPS</code>{' '}
                  (Google recorded 398M RPS)—achieved over modest bandwidth because both frames are tiny (~15–30 B)!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Disclosed jointly in October 2023 by Google Cloud, Cloudflare, and AWS,{' '}
                <strong>HTTP/2 Rapid Reset (CVE-2023-44487)</strong> shattered every prior L7 DDoS record—reaching{' '}
                <strong>398 million requests per second</strong> from a botnet of only ~20,000 compromised machines.
                In HTTP/2 (<strong>RFC 9113</strong>, the current HTTP/2 specification), multiplexing relies on{' '}
                <code>SETTINGS_MAX_CONCURRENT_STREAMS</code> (typically 100) to cap in-flight concurrency. Rapid Reset
                exploited the fact that a client can unilaterally cancel a stream via <code>RST_STREAM</code> immediately
                after <code>HEADERS</code>, making the concurrency limit useless for bounding <em>request creation rate</em>.
              </p>
              <p>
                Six months later (April 2024), researcher Bartek Nowotarski disclosed a closely related HTTP/2 framing
                vulnerability: the <strong>HTTP/2 <code>CONTINUATION</code> Flood (CVE-2024-27316</strong> and sibling CVEs
                across NGINX, Envoy, Node.js, Apache httpd, and Go). Because RFC 9113 allows a header block to span an
                unbounded sequence of <code>CONTINUATION</code> frames until a frame carries the <code>END_HEADERS</code>{' '}
                flag, a single TCP connection sending endless <code>CONTINUATION</code> frames can exhaust server RAM (OOM)
                or burn 100% CPU in HPACK decoding—completely invisible to standard HTTP access logs because no request
                ever finishes!
              </p>
              <Callout kind="production" title="Defense Principle: Bound Framing Work, Not Just Completed Requests">
                Both Rapid Reset and CONTINUATION Flood prove the same Staff-level L7 rule: rate-limiting completed HTTP
                requests is insufficient for multiplexed protocols (HTTP/2 &amp; HTTP/3). Edge proxies must enforce strict
                per-connection budgets on <strong>stream resets/sec</strong>, <strong>consecutive CONTINUATION frames</strong>,
                and <strong>total uncompressed header bytes</strong>, issuing <code>GOAWAY</code> + TCP teardown on violation.
              </Callout>
            </>
          ),
          terms: [
            'HTTP/2 Rapid Reset (CVE-2023-44487)',
            'HTTP/2 CONTINUATION Flood (CVE-2024-27316)',
            'RST_STREAM',
            'RFC 9113',
          ],
          references: [
            {
              label: 'CVE-2023-44487: HTTP/2 Rapid Reset Attack',
              authors: 'Google Cloud, Cloudflare & AWS Security Advisories',
              venue: 'NVD / Industry Joint Disclosure',
              year: 2023,
              note: 'Peak 398M RPS L7 DDoS exploiting HTTP/2 HEADERS + RST_STREAM stream cancellation asymmetry',
            },
            {
              label: 'HTTP/2 CONTINUATION Flood (VU#421644 / CVE-2024-27316)',
              authors: 'B. Nowotarski & CERT/CC',
              venue: 'CERT/CC Vulnerability Note VU#421644',
              year: 2024,
              note: 'Unbounded CONTINUATION frames without END_HEADERS causing OOM/CPU DoS across HTTP/2 stacks',
            },
            {
              label: 'HTTP/2 (RFC 9113)',
              authors: 'M. Thomson & C. Benfield',
              venue: 'IETF RFC 9113',
              year: 2022,
            },
          ],
        },
        {
          id: 'quic-amplification-and-initial-flooding',
          title: 'QUIC Amplification & Initial-Packet Flooding (RFC 9000 Defense)',
          subtitle:
            'How HTTP/3 over UDP prevents 40× reflection attacks and state exhaustion without a TCP 3-way handshake',
          tag: 'QUIC / HTTP/3 Security',
          fragments: 3,
          takeaway:
            'Because QUIC runs over connectionless UDP, RFC 9000 mandates ≥1,200 B padded client Initials, a hard 3× anti-amplification byte cap before address validation, and stateless RETRY tokens to defeat Initial-packet floods.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QuicAntiAmplificationSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The UDP / HTTP3 DDoS Threat
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A QUIC server&apos;s first reply carries a TLS 1.3 <code>ServerHello</code> + X.509 certificate chain
                      (~3–4.5 KB). Without protocol guardrails, spoofed UDP/443 <code>Initial</code> packets would turn every
                      HTTP/3 edge into both a <strong>UDP reflector</strong> and a <strong>handshake CPU sink</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1,200 B Padding + 3× Byte Limit (§8.1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Clients MUST pad every <code>Initial</code> datagram to <strong>≥1,200 bytes</strong> (RFC 9000 §14.1),
                      and servers MUST NEVER transmit more than <strong>3× the bytes received</strong> from an unvalidated IP
                      (≤3,600 B) until the peer proves <strong>return-routability</strong> (receiving packets at its claimed
                      IP)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Stateless RETRY Validation (§8.1.2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Under an Initial-packet flood, the server skips expensive <strong>Diffie-Hellman (DH)</strong> key
                      exchange (<strong>ECDHE</strong> — Elliptic-Curve DH Ephemeral) and emits a compact{' '}
                      <strong><code>RETRY</code></strong> packet carrying an <strong>AEAD</strong> (Authenticated Encryption
                      with Associated Data) token bound to <code>client_IP</code> with <strong>0 bytes of server RAM</strong>—dropping
                      spoofed floods just like TCP SYN Cookies!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Moving HTTP/3 from TCP to UDP (Chapter 6) eliminated TCP head-of-line blocking and enabled 1-RTT/0-RTT
                handshakes, but it also inherited UDP&apos;s classic DDoS hazard: <strong>no TCP 3-way handshake proves the
                client actually controls its source IP address</strong>. Left unchecked, an attacker spoofing a victim&apos;s
                IP could fire tiny QUIC <code>Initial</code> packets at thousands of HTTP/3 servers, triggering 4 KB TLS
                certificate chains back at the victim (reflection/amplification) while simultaneously burning server CPU on
                initial packet decryption and ECDHE/X25519 key generation (Initial-packet flooding).
              </p>
              <p>
                <strong>RFC 9000</strong> bakes three interlocking defenses directly into the wire protocol:
              </p>
              <ol>
                <li>
                  <strong>Mandatory 1,200-Byte Client Initial Padding (§14.1):</strong> Servers silently discard any UDP
                  datagram carrying an <code>Initial</code> packet smaller than 1,200 bytes, raising attacker bandwidth cost
                  and verifying path MTU simultaneously.
                </li>
                <li>
                  <strong>Strict 3× Anti-Amplification Limit (§8.1):</strong> Prior to validating the client&apos;s address,
                  a server tracks exact bytes received and sent, halting transmission once{' '}
                  <code>bytes_sent ≥ 3 × bytes_received</code>.
                </li>
                <li>
                  <strong>Stateless <code>RETRY</code> Address-Validation Tokens (§8.1.2):</strong> When detecting an
                  Initial flood, edge servers avoid allocating connection structs or performing TLS cryptography; instead
                  they return a tiny <code>RETRY</code> packet containing an AEAD-encrypted token binding{' '}
                  <code>(client_IP, timestamp, original_DCID)</code> under a rotating server key. Only a legitimate client
                  capable of receiving packets at <code>client_IP</code> echoes the token back—lifting the 3× cap and proving
                  return-routability with zero per-attacker state.
                </li>
              </ol>
              <Callout kind="pitfall" title="Production Trap: Bloated Cert Chains & Post-Quantum Key Shares vs. the 3× Cap">
                Because <code>3 × 1,200 B = 3,600 B</code>, a server serving a 4.5 KB TLS certificate chain (or a large
                post-quantum hybrid handshake without careful compression) hits the RFC 9000 3× ceiling mid-flight and
                freezes until the client&apos;s <strong>PTO (Probe Timeout)</strong> loss-recovery timer fires and sends
                another probe—adding a full extra RTT to every HTTP/3 page load! Keep leaf+intermediate chains compact
                (ECDSA P-256 + <strong>RFC 8879 TLS Certificate Compression</strong>, which Brotli/Zstd-compresses the
                certificate chain on the wire).
              </Callout>
            </>
          ),
          terms: ['QUIC 3× Anti-Amplification', 'QUIC RETRY Token', 'Initial-Packet Flooding'],
          references: [
            {
              label: 'RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport (§8.1 & §14.1)',
              authors: 'J. Iyengar & M. Thomson',
              venue: 'IETF',
              year: 2021,
              note: 'Specifies the 1,200-byte minimum Initial datagram size, 3× anti-amplification limit, and stateless RETRY tokens',
            },
          ],
        },
        {
          id: 'linux-packet-rx-napi-ksoftirqd',
          title: 'How Linux Receives a Packet: NIC DMA Ring, IRQ, NAPI SoftIRQ (ksoftirqd) & sk_buff',
          subtitle: 'Building the kernel RX datapath and per-packet CPU-cycle budget from first principles',
          tag: 'Linux RX Foundation',
          fragments: 2,
          takeaway:
            'At 100 GbE line rate (148.8 Mpps = 6.7 ns/pkt), each 3.0 GHz core has only ~300 cycles/pkt at 10 Mpps—explaining why allocating sk_buff (~2,000+ cycles) pins ksoftirqd at 100% CPU while XDP_DROP (~100 cycles) survives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LinuxRxNapiCycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Key Kernel Mechanisms (No Jargon Mysteries)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <div>
                        <strong>• DMA RX Ring:</strong> Circular RAM buffer filled directly by NIC hardware without CPU
                        copies.
                      </div>
                      <div>
                        <strong>• RSS (Receive Side Scaling):</strong> NIC hashes each packet&apos;s 5-tuple to distribute
                        flows across per-core RX queues.
                      </div>
                      <div>
                        <strong>• NAPI &amp; <code>ksoftirqd/N</code>:</strong> Hardware IRQ wakes{' '}
                        <strong>NAPI</strong> (batched polling inside <code>NET_RX</code> SoftIRQ); under sustained load
                        Linux offloads it to the per-core <code>ksoftirqd/N</code> kernel thread so IRQs don&apos;t starve
                        the OS.
                      </div>
                      <div>
                        <strong>• <code>sk_buff</code> (Slab Allocator):</strong> ~256 B kernel metadata struct allocated
                        per packet from the kernel object cache (slab) before Netfilter/TCP can inspect it.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Worked CPU-Cycle Budget: Why iptables Melts at 100 GbE
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.76rem',
                        background: 'var(--bg-code)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-xs)',
                        padding: '0.5rem 0.65rem',
                        lineHeight: 1.65,
                        color: 'var(--text)',
                      }}
                    >
                      <div>
                        <span style={{ color: 'var(--accent)', fontWeight: 700 }}>1. 100 GbE 64 B Line Rate:</span> 64 B
                        + 20 B preamble/IFG = 84 B
                      </div>
                      <div style={{ paddingLeft: '0.8rem', color: 'var(--text-secondary)' }}>
                        100×10⁹ b/s ÷ (84 × 8 b) = <strong>148.8 Mpps</strong> (<strong>6.7 ns/pkt</strong>!)
                      </div>
                      <div>
                        <span style={{ color: 'var(--warn)', fontWeight: 700 }}>2. Per-Core Budget @ 10 Mpps:</span>{' '}
                        3.0 GHz ÷ 10⁷ = <strong>300 cycles/pkt</strong>
                      </div>
                      <div style={{ color: 'var(--danger)' }}>
                        <strong>3a. sk_buff + iptables:</strong> ~2,000+ cycles → caps ~1–2 Mpps (ksoftirqd 100%!)
                      </div>
                      <div style={{ color: 'var(--ok)' }}>
                        <strong>3b. XDP_DROP (raw DMA):</strong> ~80–120 cycles → sustains 20–40 Mpps/core!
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
                Every network performance and DDoS mystery on Linux reduces to this 5-stage RX pipeline. When packets
                arrive slowly, a NIC raises a hardware interrupt (<strong>IRQ</strong>) for each burst. Under a 10+ Mpps
                flood, taking one hardware interrupt per packet would freeze the CPU in interrupt livelock—so Linux uses{' '}
                <strong>NAPI (New API)</strong>: the first IRQ disables further RX interrupts on that queue and schedules
                a <code>NET_RX</code> <strong>SoftIRQ</strong> poll loop that drains packets in batches (default 64 per
                poll). If polling exceeds its time budget (<code>netdev_budget</code>), Linux yields to a dedicated
                per-core kernel thread called <strong><code>ksoftirqd/N</code></strong>.
              </p>
              <Callout kind="invariant" title="Why Packet Rate (Mpps) Kills CPUs Long Before Bandwidth (Gbps)">
                A 25 Mpps flood of minimum-sized 64-byte UDP frames uses only <strong>~13 Gbps</strong> on a 100 GbE
                link—leaving 87% of the fiber empty! Yet allocating, initializing, and freeing 25 million{' '}
                <code>struct sk_buff</code> metadata structs per second across 16 cores (~1.56 Mpps/core × ~2,000 cycles)
                exhausts every core&apos;s <code>ksoftirqd</code> thread at 100% CPU.
              </Callout>
            </>
          ),
          terms: ['NAPI / SoftIRQ / ksoftirqd', 'RSS', 'sk_buff', 'DMA RX Ring'],
        },
        {
          id: 'ebpf-xdp-line-rate-ddos-scrubbing',
          title: 'Line-Rate 100 Gbps DDoS Scrubbing with eBPF / XDP',
          subtitle: 'Drop malicious packets inside the NIC RX driver ring before Linux allocates sk_buff',
          tag: 'XDP Defense',
          fragments: 2,
          takeaway:
            'Dropping a packet in iptables wastes ~2,000+ CPU cycles allocating sk_buff and running Netfilter; XDP_DROP operates directly on the NIC DMA ring inside NAPI to sustain 20–40 Mpps per core.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <XdpScrubPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <MetricChart
                    title="Single-Core Packet Drop Throughput (64 B Flood)"
                    defaultScale="linear"
                    items={[
                      {
                        label: 'iptables (raw / filter)',
                        sublabel: 'After sk_buff alloc + Netfilter hooks',
                        value: 1.5,
                        displayValue: '~1–2 Mpps',
                        tone: 'danger',
                      },
                      {
                        label: 'tc eBPF (Traffic Control ingress)',
                        sublabel: 'clsact hook — fast BPF, still after sk_buff',
                        value: 5.5,
                        displayValue: '~4–6 Mpps',
                        tone: 'warn',
                      },
                      {
                        label: 'XDP_DROP (Native Driver)',
                        sublabel: 'Zero sk_buff · NIC DMA ring recycle',
                        value: 24,
                        displayValue: '20–40 Mpps',
                        tone: 'ok',
                      },
                    ]}
                    footnote="Per CPU core (Høiland-Jørgensen et al., CoNEXT 2018); multi-core RSS scales linearly past 100 Gbps."
                  />
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Layered Edge Defense: Anycast + FlowSpec + XDP
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <div style={{ marginBottom: '0.32rem' }}>
                        <strong>1. BGP Anycast + FlowSpec / RTBH:</strong> Hundreds of global edge PoPs advertise the same IP
                        prefix via <strong>Anycast</strong> (routing each attacker to the nearest scrubbing site to absorb
                        Tbps floods), while upstream BGP FlowSpec drops giant UDP reflection signatures before transit links
                        fill.
                      </div>
                      <div style={{ marginBottom: '0.32rem' }}>
                        <strong>2. Stateless XDP Scrubbing (Cloudflare L4Drop):</strong> Verified eBPF runs inside the NIC
                        driver&apos;s NAPI poll loop, matches BPF signature maps on raw DMA pages, and returns{' '}
                        <code>XDP_DROP</code> in ~40–80 ns.
                      </div>
                      <div>
                        <strong>3. Clean Pass-Through:</strong> Legitimate packets return <code>XDP_PASS</code> into the
                        standard Linux TCP/TLS stack with zero disruption.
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
                Notice the sharp architectural boundary between <strong>XDP</strong> and <strong><code>tc</code> eBPF</strong>:
                Linux&apos;s Traffic Control (<code>tc</code>) subsystem provides a programmable <code>clsact</code>{' '}
                ingress/egress eBPF hook that is far faster than linear <code>iptables</code> rules, <em>but</em> it still
                runs <strong>after</strong> the kernel has allocated a <code>struct sk_buff</code> from the slab allocator.
                <strong>XDP (eXpress Data Path)</strong> runs <em>before</em> <code>sk_buff</code> exists—directly on the
                raw DMA page inside the NIC driver&apos;s NAPI poll loop. Returning <code>XDP_DROP</code> recycles the page
                descriptor straight back to the NIC RX ring in ~100 CPU cycles.
              </p>
              <Callout kind="research" title="Landmark Paper: XDP (CoNEXT 2018)">
                Høiland-Jørgensen et al. demonstrated up to <strong>24 Mpps per CPU core</strong> for{' '}
                <code>XDP_DROP</code> on commodity hardware—an order-of-magnitude speedup over Linux&apos;s traditional
                RX path—while retaining full compatibility with the kernel networking stack (unlike full kernel-bypass
                frameworks like DPDK that detach the NIC from Linux).
              </Callout>
            </>
          ),
          terms: ['sk_buff', 'XDP_DROP', 'Anycast Scrubbing', 'NAPI'],
          references: [
            {
              label: 'The eXpress Data Path: Fast Programmable Packet Processing in the Operating System Kernel',
              authors: 'T. Høiland-Jørgensen, J. D. Brouer, D. Borkmann, J. Fastabend, T. Herbert, D. Ahern & D. Miller',
              venue: 'ACM CoNEXT',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-ddos-xdp',
          title: 'Retrieval Check — High-Mpps UDP Flood Collapse',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check 9.1.1',
          visual: (
            <CheckQuestion
              scenario="A 100 Gbps Linux edge server (16 cores) is hit by a 25 Mpps flood of 64-byte forged UDP packets (~13 Gbps — only 13% of link capacity). Operators add `iptables -A INPUT -p udp --dport 9999 -j DROP`, yet all 16 cores stay pinned at 100% ksoftirqd CPU and legitimate HTTPS requests time out."
              prompt="Why did adding the iptables DROP rule fail to save the server, and what mechanism resolves it on the same host?"
              options={[
                {
                  id: 'a',
                  label: 'UDP packets bypass iptables INPUT; move the rule to the Netfilter OUTPUT chain',
                  detail: 'Netfilter only inspects TCP in the INPUT chain.',
                },
                {
                  id: 'b',
                  label: 'iptables runs after sk_buff alloc & Netfilter; drop early with eBPF XDP_DROP',
                  detail: 'Dropping inside the NIC RX driver ring avoids allocating/freeing 25M sk_buff structs per second.',
                },
                {
                  id: 'c',
                  label: '13 Gbps exceeds PCIe Gen4 DMA bandwidth from the NIC ring buffer to RAM',
                  detail: 'Hardware DMA cannot transfer 13 Gbps.',
                },
                {
                  id: 'd',
                  label: 'Enable TCP SYN Cookies via sysctl to rate-limit all incoming UDP flood packets',
                  detail: 'SYN Cookies drop all unauthenticated L4 floods.',
                },
              ]}
              correctId="b"
              explanation="At 25 Mpps across 16 cores (~1.56 Mpps/core), the Linux kernel spends 100% of ksoftirqd SoftIRQ CPU allocating, initializing, routing, and freeing sk_buff structs (~2,000+ cycles each) just to execute `iptables -j DROP`. Moving the filter to an eBPF program returning `XDP_DROP` at the NIC driver ring drops 20–40 Mpps per single core (~100 cycles/pkt) with zero sk_buff allocations, immediately restoring headroom for legitimate HTTPS traffic."
            />
          ),
          notes: (
            <>
              <p>
                Why did <code>iptables -A INPUT -p udp --dport 9999 -j DROP</code> fail here? Because Netfilter hooks run
                deep inside the kernel network stack—<em>after</em> the NIC driver and NAPI poll loop have already allocated a{' '}
                <code>struct sk_buff</code> metadata descriptor (~256 B), run <strong>GRO (Generic Receive Offload</strong>,
                which tries to coalesce packets), and performed L3 routing lookup. At 25 Mpps across 16 cores (~1.56 Mpps/core),
                spending ~2,000+ CPU cycles per dropped packet saturates every core&apos;s <code>ksoftirqd</code> thread at 100%.
              </p>
              <p>
                Even moving the rule into the <code>iptables -t raw -j NOTRACK</code> table to bypass{' '}
                <code>nf_conntrack</code> still pays the full <code>sk_buff</code> allocation and GRO tax (~4–6 Mpps max).
                Moving the filter to <code>XDP_DROP</code> executes directly on the raw NIC DMA page inside NAPI (~100 cycles
                per packet, 20–40 Mpps/core) with zero slab allocations—or, where supported, <code>ethtool -N</code> (NIC
                hardware flow-steering classification) drops matching tuples in NIC silicon before DMA even fires!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'stateful-firewalls-zero-trust-wireguard',
      number: '9.1.2',
      title: 'Stateful Firewalls (nf_conntrack), Zero-Trust mTLS & WireGuard Internals',
      depth: 'internals',
      summary:
        'Why Linux nf_conntrack silently breaks high-churn Kubernetes clusters, how SPIFFE/SPIRE replaces IP allowlists with short-lived mTLS identities, and how WireGuard achieves 4,000-line kernel VPN security with Noise_IKpsk2 and stateless cookies.',
      prerequisites: [
        'Section 9.1.1 (DDoS state exhaustion, XDP)',
        'Chapters 3, 6 & 7 (NAT, TLS 1.3 ECDHE, Kubernetes/Cilium)',
      ],
      terms: [
        'Stateful Firewall',
        'nf_conntrack',
        'NOTRACK',
        'Zero-Trust Architecture',
        'mTLS',
        'SPIFFE / SPIRE',
        'SVID',
        'WireGuard',
        'Noise_IKpsk2',
        'Cryptokey Routing',
        'Stateless Cookie Reply',
      ],
      slides: [
        {
          id: 'stateless-vs-stateful-firewalls-littles-law',
          title: 'Stateless ACLs vs. Stateful Firewalls — And Little\'s Law on nf_conntrack',
          subtitle: 'Why stateful connection tracking was invented—and how Little\'s Law predicts Kubernetes table exhaustion',
          tag: 'Firewall Foundations',
          fragments: 2,
          takeaway:
            'Stateless ACLs cannot safely allow return traffic to random ephemeral ports; stateful nf_conntrack solves this by tracking 5-tuples—subject directly to Little\'s Law (L = λ·W).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StatelessVsStatefulSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Stateful Tracking Exists (ESTABLISHED, RELATED)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      When a host opens an outbound HTTPS connection from ephemeral port <code>51422</code>, a{' '}
                      <strong>stateless ACL</strong> cannot tell if an incoming packet to <code>51422</code> is a valid
                      reply or an attack. A <strong>stateful firewall</strong> (<code>nf_conntrack</code>) records the
                      flow&apos;s 5-tuple so replies matching <strong><code>ESTABLISHED</code></strong> (active flow) or{' '}
                      <strong><code>RELATED</code></strong> (e.g., an ICMP error belonging to that flow) pass automatically.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Worked Little&apos;s Law Sizing{' '}
                      <span style={{ textTransform: 'none' }}>(N = λ · W → K8s Outage!)</span>
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.76rem',
                        background: 'var(--bg-code)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-xs)',
                        padding: '0.48rem 0.65rem',
                        lineHeight: 1.6,
                        color: 'var(--text)',
                      }}
                    >
                      <div>
                        <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Little&apos;s Law:</span>{' '}
                        N = λ × W (Mean entries = Arrival Rate × Residence Timeout)
                      </div>
                      <div>
                        λ = <strong>40,000 UDP DNS/s</strong> · W = <strong>30 s</strong> (<code>udp_timeout</code>)
                      </div>
                      <div style={{ color: 'var(--danger)', fontWeight: 700 }}>
                        N = 40,000 × 30 = 1,200,000 slots ≫ 131,072 default!
                      </div>
                      <div style={{ color: 'var(--text-muted)' }}>
                        RAM: 131,072 × ~320 B ≈ 42 MB non-swappable kernel slab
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
                Walk through the two panels in the diagram above from left to right to see why modern Linux hosts rely on
                stateful connection tracking—and where it breaks:
              </p>
              <ol>
                <li>
                  <strong>Left Panel — The Ephemeral Port Dilemma (Stateless ACLs):</strong> When a pod opens an outbound
                  HTTPS request from random source port <code>51422</code> (chosen from Linux&apos;s ephemeral range{' '}
                  <code>32768–60999</code>) to <code>93.184.216.34:443</code>, a stateless packet filter inspecting one
                  packet in isolation has no memory of that outbound SYN. To let the return packet back in, an operator
                  would have to open all inbound ports <code>32768–60999</code>—exposing every local socket!
                </li>
                <li>
                  <strong>Right Panel — Stateful Firewall (<code>nf_conntrack</code>):</strong> Linux solves this by
                  recording each flow&apos;s 5-tuple in a bounded hash table (~320 B per entry), automatically permitting
                  inbound packets whose reverse tuple matches an <strong><code>ESTABLISHED</code></strong> flow (or{' '}
                  <strong><code>RELATED</code></strong> ICMP control errors) and applying consistent NAT.
                </li>
                <li>
                  <strong>Bottom Sizing — Little&apos;s Law (<code>N = λ · W</code>):</strong> In queueing theory, mean
                  table occupancy <code>N</code> equals arrival rate <code>λ</code> multiplied by average residence time{' '}
                  <code>W</code> (also written <code>L = λ · W</code>). Even if a UDP DNS lookup finishes in 1 ms,{' '}
                  <code>nf_conntrack_udp_timeout</code> holds the slot for <strong>30 seconds</strong> (or 120–180 s for
                  replied streams). At 40,000 queries/sec, <code>N = 40,000 × 30 = 1.2M</code> slots—overflowing the
                  131,072 default cap by ~10× and silently dropping packets!
                </li>
              </ol>
            </>
          ),
          terms: ['Stateful Firewall', 'Stateless ACL', 'ESTABLISHED,RELATED', "Little's Law"],
        },
        {
          id: 'nf-conntrack-internals-pitfalls',
          title: 'Stateful Firewalls & Linux nf_conntrack Exhaustion',
          subtitle: 'How connection tracking works—and why high-QPS Kubernetes worker nodes silently drop packets',
          tag: 'Linux Netfilter',
          takeaway:
            'Stateful NAT/firewalls store every active 5-tuple in a bounded nf_conntrack hash table; high short-lived UDP/TCP churn fills nf_conntrack_max and triggers silent drops until bypassed with NOTRACK or Cilium eBPF.',
          visual: (
            <StateTrace
              title="Step-by-Step: How a High-Churn Kubernetes Node Exhausts nf_conntrack"
              columns={['Kernel State / Counter', 'Live Value', 'Transition']}
              steps={[
                {
                  label: '1. Steady State',
                  summary:
                    'A stateful firewall tracks every flow\'s 5-tuple (src_ip, dst_ip, proto, src_port, dst_port) plus its expected NAT reply tuple inside an in-kernel hash table (nf_conntrack_buckets × 4 = nf_conntrack_max).',
                  status: 'ok',
                  state: {
                    'nf_conntrack_max': '131,072 entries (~40 MB RAM)',
                    'nf_conntrack_count': '28,400 (21.6% used)',
                    'kube-proxy mode': 'iptables DNAT (stateful)',
                    'UDP DNS timeout': '30 s (nf_conntrack_udp_timeout)',
                    'dmesg / Packet action': 'Clean — all packets forwarded',
                  },
                },
                {
                  label: '2. Microservice QPS Burst',
                  summary:
                    'A traffic surge triggers 40k DNS lookups/sec (UDP :53) + short-lived TCP API calls via kube-proxy iptables DNAT. Even after a 1 ms DNS reply finishes, its conntrack slot lingers for 30 s (and TCP TIME_WAIT lingers 120 s)!',
                  status: 'normal',
                  state: {
                    'nf_conntrack_max': '131,072 entries (~40 MB RAM)',
                    'nf_conntrack_count': '124,900 (95.3% used — climbing!)',
                    'kube-proxy mode': 'iptables DNAT (stateful)',
                    'UDP DNS timeout': '30 s (unreclaimed DNS slots!)',
                    'dmesg / Packet action': 'Hash bucket chains lengthening',
                  },
                },
                {
                  label: '3. Table Full — Silent Drops!',
                  summary:
                    'nf_conntrack_count hits 131,072 (100%). Netfilter cannot allocate a slot for incoming SYNs or outbound DNS queries and silently drops packets (causing random 1-second SYN/DNS timeouts across unrelated pods!).',
                  status: 'fault',
                  state: {
                    'nf_conntrack_max': '131,072 entries (~40 MB RAM)',
                    'nf_conntrack_count': '131,072 (100% FULL!)',
                    'kube-proxy mode': 'iptables DNAT (stateful)',
                    'UDP DNS timeout': '30 s',
                    'dmesg / Packet action': 'nf_conntrack: table full, dropping packet',
                  },
                },
                {
                  label: '4. Mitigation: Resize + NOTRACK / Cilium eBPF',
                  summary:
                    'Raise nf_conntrack_max (and hashsize at 4:1 ratio), deploy NodeLocal DNSCache (a per-node local DNS DaemonSet bypassing conntrack via raw NOTRACK), or replace kube-proxy with Cilium eBPF socket-level LB.',
                  status: 'ok',
                  state: {
                    'nf_conntrack_max': '524,288 (hashsize=131,072)',
                    'nf_conntrack_count': '41,200 (7.9% used)',
                    'kube-proxy mode': 'Cilium eBPF socket-LB (bypasses Netfilter)',
                    'UDP DNS timeout': 'NOTRACK via NodeLocal DNSCache (local pod cache)',
                    'dmesg / Packet action': '0 drops · p99 DNS back to 1.5 ms',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A <strong>stateful firewall</strong> records active flows in Linux&apos;s <code>nf_conntrack</code> hash
                table so return packets matching an existing <code>ESTABLISHED,RELATED</code> 5-tuple (either part of an
                already-seen connection, or a related control packet such as an ICMP Fragmentation Needed error) are
                permitted automatically and NAT translations are reversed consistently.
              </p>
              <Callout kind="pitfall" title="The Conntrack Memory, Timeout & Lock Trap">
                Each <code>nf_conntrack</code> entry consumes ~300–350 bytes of non-swappable kernel <strong>slab RAM</strong>{' '}
                (pre-allocated kernel object-cache memory that cannot be paged to disk). Worse, default Linux timeouts keep
                idle <code>TCP_ESTABLISHED</code> entries for <strong>5 days</strong> (432,000 s), <code>TIME_WAIT</code>{' '}
                for 120 s, and replied UDP flows for 120–180 s (<code>udp_timeout_stream</code>). Raising{' '}
                <code>nf_conntrack_max</code> without also raising <code>hashsize</code> (number of hash buckets) forces
                CPUs to walk long linked lists while battling over per-bucket locks (<strong>spinlock contention</strong>)!
                Keep <code>nf_conntrack_max / hashsize ≈ 4</code>.
              </Callout>
              <Callout kind="production" title="Bypassing Conntrack Completely (NodeLocal DNSCache & Cilium)">
                <strong>NodeLocal DNSCache</strong> runs a lightweight DNS cache DaemonSet on every Kubernetes node bound
                to a link-local IP with <code>iptables -t raw -j NOTRACK</code> rules, eliminating both DNAT and conntrack
                entries for cluster DNS! Modern Kubernetes clusters (Cilium) eliminate Netfilter kube-proxy altogether by
                translating ClusterIPs at the <code>connect()</code> / <code>sendmsg()</code> eBPF socket hook (Chapter 7).
              </Callout>
            </>
          ),
          terms: ['Stateful Firewall', 'nf_conntrack', 'NOTRACK', 'NodeLocal DNSCache'],
        },
        {
          id: 'zero-trust-mtls-spiffe-spire',
          title: 'From Castle-and-Moat VPNs to Zero-Trust Identity (mTLS & SPIFFE/SPIRE)',
          subtitle: 'Replacing fragile IP allowlists with short-lived cryptographic workload certificates',
          tag: 'Zero Trust',
          fragments: 3,
          takeaway:
            'In ephemeral cloud fleets where pod IPs churn every minute, network location is not identity—Zero Trust authenticates every east-west connection with short-lived mTLS workload certificates (SPIFFE SVIDs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ZeroTrustSpiffeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Mutual TLS (mTLS)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Unlike browser HTTPS (where only the server proves identity), <strong>mTLS</strong> requires{' '}
                      <em>both</em> client and server to present X.509 certificates during the TLS 1.3 handshake—encrypting
                      and authenticating every east-west RPC.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. SPIFFE ID &amp; SVID
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>SPIFFE</strong> (<em>Secure Production Identity Framework for Everyone</em>) defines a universal
                      workload URI (<code className="mono">spiffe://trust-domain/workload</code>) embedded in the certificate&apos;s{' '}
                      <strong>Subject Alternative Name (SAN)</strong> extension. A <strong>SVID</strong> (<em>SPIFFE Verifiable
                      Identity Document</em>) is the short-lived X.509 cert or <strong>JWT</strong> (<em>JSON Web Token</em>)
                      proving that URI.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. SPIRE Attestation
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>SPIRE</strong> (<em>SPIFFE Runtime Environment</em>) verifies host hardware{' '}
                      <strong>Trusted Platform Module (TPM)</strong> / cloud metadata + Linux kernel / K8s pod UID (<em>attestation</em>),
                      then mints and auto-rotates 1-hour SVIDs over a local Unix socket—zero static secrets baked into images!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional enterprise networking followed a <strong>castle-and-moat</strong> model: place a hard VPN and
                firewall at the corporate perimeter, then trust everything inside the private <code>10.0.0.0/8</code>{' '}
                network. That assumption fails in modern cloud architectures for two independent reasons:
              </p>
              <ol>
                <li>
                  <strong>Lateral Movement:</strong> Once a single web pod or developer laptop is phished, an attacker
                  inside the moat can reach databases, caches, and control planes freely.
                </li>
                <li>
                  <strong>Ephemeral IP Addresses:</strong> In Kubernetes or autoscaling cloud VPCs, IP addresses are
                  reassigned across unrelated services within seconds—static IP firewall rules drift and become either
                  broken or dangerously over-permissive.
                </li>
              </ol>
              <Callout kind="production" title="Service Mesh & Ambient (Sidecarless) Identity in Production">
                Systems like Istio, Envoy, and Cilium Mutual Authentication integrate directly with the{' '}
                <strong>SPIFFE Workload API</strong> (CNCF graduated standard) so applications never manually manage
                private keys on disk. Newer <strong>Ambient Mesh / Sidecarless Identity</strong> models (Istio Ambient
                <code>ztunnel</code>, Cilium SPIRE integration) terminate L4 mTLS at a shared per-node agent instead of
                injecting an Envoy sidecar into every pod—cutting memory overhead by ~5–10× while keeping 1-hour SVID
                rotation.
              </Callout>
            </>
          ),
          terms: ['Zero-Trust Architecture', 'mTLS', 'SPIFFE / SPIRE', 'SVID'],
        },
        {
          id: 'inside-mtls-spire-attestation-flow',
          title: 'Inside mTLS & SPIRE Attestation Step-by-Step',
          subtitle: 'How a newly spawned pod obtains a cryptographic identity without pre-shared secrets—and authenticates over TLS 1.3',
          tag: 'mTLS Protocol',
          takeaway:
            'SPIRE eliminates the "secret zero" bootstrap problem via two-tier Node + Workload attestation, then TLS 1.3 CertificateRequest + client CertificateVerify proves both peers\' SPIFFE SAN URIs on every connection.',
          visual: (
            <SequenceDiagram
              title="SPIRE Node/Workload Attestation & Mutual TLS 1.3 Handshake"
              actors={[
                { id: 'pod', label: 'Payments Pod', sublabel: 'No secrets on disk!' },
                { id: 'agent', label: 'SPIRE Agent', sublabel: 'Host node daemon' },
                { id: 'server', label: 'SPIRE Server', sublabel: 'Cluster CA' },
                { id: 'db', label: 'Ledger DB', sublabel: 'Requires pay/api' },
              ]}
              steps={[
                {
                  from: 'agent',
                  to: 'server',
                  label: '1. Node Attestation (TPM Quote / Cloud IID)',
                  detail:
                    'At boot, SPIRE Agent proves the host VM/bare-metal identity using a hardware TPM cryptographic quote or signed AWS/GCP Instance Identity Document (IID)—receiving a node SVID.',
                  cost: 'Solves "Secret Zero"',
                  kind: 'normal',
                },
                {
                  from: 'pod',
                  to: 'agent',
                  label: '2. Workload Attestation (Unix Socket + Kernel SO_PEERCRED)',
                  detail:
                    'Payments Pod connects to the local Unix domain socket. SPIRE Agent asks the Linux kernel (SO_PEERCRED) for the caller\'s PID/UID and checks kubelet for its exact K8s Namespace + ServiceAccount—zero passwords passed!',
                  cost: 'Kernel-verified PID',
                  kind: 'normal',
                },
                {
                  from: 'agent',
                  to: 'pod',
                  label: '3. Mint 1-Hour X.509 SVID (SAN URI = spiffe://prod/pay/api)',
                  detail:
                    'SPIRE Agent streams a short-lived X.509 certificate + ephemeral private key into pod RAM (auto-rotated every 30 min before 1 hr expiry).',
                  cost: 'In-memory · 1 hr TTL',
                  kind: 'return',
                },
                {
                  from: 'db',
                  to: 'pod',
                  label: '4. TLS 1.3 ServerHello + Server Cert + CertificateRequest',
                  detail:
                    'When Payments Pod connects to Ledger DB, the DB sends its own SVID AND an encrypted TLS 1.3 CertificateRequest asking the client to prove its workload identity.',
                  cost: '0.5 RTT',
                  kind: 'normal',
                },
                {
                  from: 'pod',
                  to: 'db',
                  label: '5. Client Certificate (SVID A) + CertificateVerify + Finished',
                  detail:
                    'Payments Pod sends its X.509 SVID and signs the TLS handshake transcript with its private key (CertificateVerify). Ledger DB verifies the CA chain + checks policy: allow spiffe://prod/pay/api → SQL!',
                  cost: '1 RTT · Mutual Auth ✓',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>mTLS over TLS 1.3 (RFC 8446 §4.3.2 &amp; §4.4.3)</strong> extends standard
                browser HTTPS without adding a single extra round-trip: the server bundles <code>CertificateRequest</code>{' '}
                inside its encrypted <code>ServerHello</code> flight, and the client replies with its own{' '}
                <code>Certificate</code> + <code>CertificateVerify</code> in the very next flight. Because both sides
                verify signatures over the full handshake transcript, an active MITM cannot replay or splice certificates.
              </p>
              <Callout kind="production" title="AI/GPU & Multi-Tenant Cloud Scale: Hardware-Offloaded Encryption (PSP / Inline IPsec)">
                Software TLS/mTLS across 400G/800G east-west links in multi-tenant cloud VPCs and AI/GPU clusters can burn
                10–25% of host CPU cores just on AES-GCM/ChaCha20 crypto. Hyperscalers offload transport encryption straight
                into <strong>SmartNIC / DPU silicon</strong> using <strong>Google PSP Security Protocol</strong> (open-sourced
                UDP-encapsulated per-connection hardware encryption, scaling to millions of flows without IPsec state-table
                limits) or <strong>inline NIC IPsec / kTLS hardware offload</strong>—giving line-rate wire encryption at
                zero host CPU cost!
              </Callout>
            </>
          ),
          terms: ['SPIRE Attestation', 'TLS 1.3 CertificateRequest', 'CertificateVerify', 'Google PSP / SmartNIC Offload'],
        },
        {
          id: 'wireguard-architecture-cryptokey-routing',
          title: 'WireGuard Internals — 4,000 Lines of Kernel C & Cryptokey Routing',
          subtitle: 'Why radical simplicity and opinionated cryptography obsoleted 400k+ lines of IPsec/OpenVPN',
          tag: 'WireGuard Design',
          fragments: 3,
          takeaway:
            'WireGuard eliminates cipher negotiation and unifies routing with ACLs via Cryptokey Routing—binding each peer\'s static Curve25519 key directly to its AllowedIPs CIDR prefixes inside ~4,000 lines of audited kernel C.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                <Fragment index={1}>
                  <MetricChart
                    title="Attack Surface: Core VPN Codebase Size (Trusted Computing Base)"
                    defaultScale="log"
                    items={[
                      {
                        label: 'WireGuard (Linux kernel)',
                        sublabel: 'Auditable by a single engineer',
                        value: 4000,
                        displayValue: '~4,000 LOC (Lines of Code)',
                        tone: 'ok',
                      },
                      {
                        label: 'OpenVPN + OpenSSL',
                        sublabel: 'User-space TUN (virtual L3 NIC) + TLS',
                        value: 450000,
                        displayValue: '~450k+ LOC',
                        tone: 'warn',
                      },
                      {
                        label: 'IPsec (strongSwan + XFRM)',
                        sublabel: 'IKE (Internet Key Exchange) + ASN.1 parser + XFRM (kernel IPsec)',
                        value: 500000,
                        displayValue: '~500k+ LOC',
                        tone: 'danger',
                      },
                    ]}
                    footnote="Donenfeld (NDSS 2017): Smaller Trusted Computing Base (TCB = security-critical code) slashes parsing CVEs."
                  />
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: 0 }}>
                      Opinionated Crypto Suite (Zero Cipher Agility)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.76rem', gap: '0.24rem' }}>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Key Exchange</span>
                        <span className="mono" style={{ fontWeight: 600 }}>Curve25519 (X25519 ECDH curve)</span>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>AEAD Encryption</span>
                        <span className="mono" style={{ fontWeight: 600 }}>ChaCha20-Poly1305</span>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Hash &amp; KDF</span>
                        <span className="mono" style={{ fontWeight: 600 }}>BLAKE2s + HKDF (HMAC Key Derivation)</span>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Table DoS Guard</span>
                        <span className="mono" style={{ fontWeight: 600 }}>SipHash-2-4 (keyed anti-collision)</span>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Handshake</span>
                        <span className="mono" style={{ fontWeight: 600 }}>Noise_IKpsk2 (1-RTT)</span>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                      No negotiation = zero downgrade attacks (no ASN.1 / Abstract Syntax Notation One binary X.509 parser bugs). Upgrades bump a protocol version instead.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.35rem' }}>
                    Cryptokey Routing Table (Interface wg0 — Routing + Reverse-Path ACL Unified)
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                    <thead>
                      <tr>
                        <th>Peer Static Public Key (32 B Curve25519)</th>
                        <th>AllowedIPs (Inner Tunnel CIDR)</th>
                        <th>Last Observed UDP Endpoint (Auto-Roaming!)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>HIgo9xNzJMWLKASddb...=</td>
                        <td className="mono">10.200.0.2/32, 10.201.0.0/24</td>
                        <td className="mono">198.51.100.14:51820 (updates on valid AEAD)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ color: 'var(--purple)', fontWeight: 600 }}>xTIBA5rboUvnH4htod...=</td>
                        <td className="mono">10.200.0.3/32</td>
                        <td className="mono">203.0.113.88:41209 (roams Wi-Fi → 5G)</td>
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
                Designed by Jason A. Donenfeld (NDSS 2017) and merged into mainline Linux 5.6, <strong>WireGuard</strong>{' '}
                is a Layer-3 UDP-encapsulated VPN that exposes a plain kernel network interface (<code>wg0</code>). Unlike
                OpenVPN—which copies every packet across the kernel↔user-space boundary via a virtual L3{' '}
                <code>TUN</code> (or L2 <code>TAP</code>) device—or legacy IPsec—which splits complex{' '}
                <strong>IKEv1/v2</strong> key negotiation and <strong>ASN.1</strong> X.509 certificate parsing across
                user space and Linux&apos;s massive <strong><code>XFRM</code></strong> kernel IPsec transform framework—WireGuard
                encrypts directly inside the kernel with ~4,000 lines of C.
              </p>
              <p>
                Its signature abstraction is <strong>Cryptokey Routing</strong>:
              </p>
              <ul>
                <li>
                  <strong>Outbound (TX):</strong> Look up the inner destination IP in the Cryptokey Routing table (LPM) to
                  find the peer&apos;s public key, encrypt with that peer&apos;s session key, and transmit UDP to its last
                  known external endpoint.
                </li>
                <li>
                  <strong>Inbound (RX):</strong> Decrypt and authenticate the UDP packet to prove <em>which</em> peer key
                  sent it, then verify that the decrypted inner source IP falls within that peer&apos;s{' '}
                  <code>AllowedIPs</code> (strict reverse-path check). If authenticated, update the peer&apos;s external
                  endpoint IP/port automatically—giving effortless mobile roaming across Wi-Fi and 5G!
                </li>
              </ul>
              <Callout kind="production" title="Post-Quantum WireGuard: psk2 + Rosenpass">
                While Curve25519 (X25519) alone is vulnerable to future quantum computers (harvest-now, decrypt-later),
                WireGuard natively mixes an optional 256-bit pre-shared symmetric key (<code>psk</code>) into its handshake
                keys. Production tools like <strong>Rosenpass</strong> run alongside WireGuard to continuously exchange
                post-quantum KEM keys (Classic McEliece + ML-KEM/Kyber) and rotate WireGuard&apos;s <code>psk</code> every
                2 minutes—complementing hybrid TLS 1.3 key exchange like <code>X25519MLKEM768</code> (which combines
                classical elliptic-curve X25519 with post-quantum lattice key encapsulation ML-KEM-768 so an attacker must
                break both)!
              </Callout>
            </>
          ),
          terms: ['WireGuard', 'Cryptokey Routing', 'Curve25519', 'ChaCha20-Poly1305', 'BLAKE2s'],
          references: [
            {
              label: 'WireGuard: Next Generation Kernel Network Tunnel',
              authors: 'J. A. Donenfeld',
              venue: 'NDSS Symposium',
              year: 2017,
            },
          ],
        },
        {
          id: 'wireguard-noise-handshake-stateless-cookies',
          title: 'WireGuard Noise_IKpsk2 Handshake, Silent Drop & Stateless Cookie DoS Defense',
          subtitle: '1-RTT forward-secret key agreement that refuses to speak to unauthenticated scanners',
          tag: 'WireGuard Crypto',
          takeaway:
            'WireGuard silently drops any packet lacking a valid MAC1 (zero oracle to scanners) and under CPU overload offloads verification to a stateless Cookie Reply (τ encrypted via XChaCha20-Poly1305) before running Curve25519 DH.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="WireGuard 1-RTT Noise_IKpsk2 Handshake & Under-Load Stateless Cookie Reply"
                actors={[
                  { id: 'init', label: 'Initiator (Peer A)', sublabel: 'Knows Peer B pubkey' },
                  { id: 'resp', label: 'Responder (Peer B)', sublabel: 'UDP :51820 (Silent!)' },
                ]}
                steps={[
                  {
                    from: 'init',
                    to: 'resp',
                    label: '1. Handshake Initiation [ephemeral, enc(static + TAI64N), MAC1, MAC2=0]',
                    detail:
                      'Initiator performs 2 Curve25519 DH ops, encrypts its static key + strictly monotonic TAI64N timestamp (anti-replay), and appends MAC1 = keyed BLAKE2s using Responder\'s static public key.',
                    cost: '148 bytes · 0.5 RTT',
                    kind: 'normal',
                  },
                  {
                    from: 'resp',
                    to: 'resp',
                    label: '2. Stealth Check: Verify MAC1 (Fast Hash) — Else SILENT DROP!',
                    detail:
                      'Before touching Curve25519, Responder checks MAC1. Scanners lacking Responder\'s public key get ZERO bytes back—a "zero oracle" that makes UDP :51820 look completely closed/dead!',
                    cost: 'Stealth · 0 B reply',
                    kind: 'normal',
                  },
                  {
                    from: 'resp',
                    to: 'init',
                    label: '3a. [Normal Load] Handshake Response (1-RTT Complete!)',
                    detail:
                      'Responder verifies TAI64N freshness, finishes ephemeral-ephemeral DH (Forward Secrecy), derives ChaCha20-Poly1305 transport keys (rotated every 120 s!), and replies.',
                    cost: '92 bytes · 1 RTT total',
                    kind: 'return',
                  },
                  {
                    from: 'resp',
                    to: 'init',
                    label: '3b. [Under DoS Overload] Stateless Cookie Reply (XChaCha20-Poly1305)!',
                    detail:
                      'If flooded with valid-MAC1 packets, Responder skips DH, computes τ = MAC(2min_secret, client_IP || port) with 0 B state, and sends τ encrypted via XChaCha20-Poly1305.',
                    cost: 'Stateless · 0 B RAM',
                    kind: 'fault',
                  },
                  {
                    from: 'init',
                    to: 'resp',
                    label: '4. Retry Initiation with Valid MAC2 = MAC(τ, msg)',
                    detail:
                      'Genuine client decrypts τ and resends Initiation with valid MAC2—proving source IP ownership (defeating spoofed floods) before Responder executes Curve25519 DH.',
                    cost: 'Proof of IP ownership',
                    kind: 'normal',
                  },
                ]}
              />
              <div
                className="lab-banner"
                style={{ fontSize: '0.75rem', padding: '0.38rem 0.65rem', gap: '0.8rem', flexWrap: 'wrap' }}
              >
                <span>
                  <strong className="mono" style={{ color: 'var(--accent)' }}>Noise_IKpsk2:</strong>{' '}
                  <strong>I</strong>=Initiator static sent encrypted · <strong>K</strong>=Responder static pre-known ·{' '}
                  <strong>psk2</strong>=optional 256-bit pre-shared key
                </span>
                <span>
                  <strong className="mono" style={{ color: 'var(--ok)' }}>TAI64N:</strong> 12-byte monotonic nanosecond
                  timestamp (O(1) replay guard)
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                WireGuard implements the <strong>Noise_IKpsk2</strong> pattern from Trevor Perrin&apos;s{' '}
                <em>Noise Protocol Framework</em>: <code>I</code> means the initiator&apos;s static key is transmitted
                immediately (encrypted), <code>K</code> means the responder&apos;s static key is pre-known, and{' '}
                <code>psk2</code> mixes an optional 256-bit pre-shared symmetric key into the handshake hash.
              </p>
              <Callout kind="invariant" title="Three Security Properties Achieved Simultaneously">
                <ul>
                  <li>
                    <strong>Identity Hiding &amp; Zero-Oracle Stealth:</strong> Unauthenticated packets produce zero bytes
                    on the wire (immune to UDP reflection amplification and invisible to Internet port scanners).
                  </li>
                  <li>
                    <strong>Replay Protection Without Persistent State:</strong> Every initiation embeds a{' '}
                    <code>TAI64N</code> (12-byte nanosecond) timestamp; Responder only tracks the greatest timestamp seen
                    per configured peer, rejecting replays in O(1).
                  </li>
                  <li>
                    <strong>CPU DoS Resistance via Stateless Cookies:</strong> Just as TCP SYN Cookies protect the TCP
                    SYN queue and QUIC <code>RETRY</code> protects HTTP/3, WireGuard computes{' '}
                    <code>τ = MAC(rotating_2min_secret, client_IP || port)</code> and encrypts it with{' '}
                    <strong>XChaCha20-Poly1305</strong> (keyed by Responder&apos;s static public key + MAC1) before running
                    expensive Curve25519 scalar multiplications.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Noise_IKpsk2', 'Silent Drop', 'Stateless Cookie Reply', 'TAI64N'],
          references: [
            {
              label: 'WireGuard: Next Generation Kernel Network Tunnel',
              authors: 'J. A. Donenfeld',
              venue: 'NDSS Symposium',
              year: 2017,
            },
            {
              label: 'The Noise Protocol Framework (Revision 34)',
              authors: 'T. Perrin',
              venue: 'noiseprotocol.org',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-conntrack-wireguard-zerotrust',
          title: 'Retrieval Check — Stateful Exhaustion vs. Stateless Protocol Design',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check 9.1.2',
          visual: (
            <CheckQuestion
              scenario="An attacker obtains a WireGuard VPN gateway's static public key and launches a 500 kpps flood of WireGuard Handshake Initiation packets with randomly spoofed source IPs (each containing a valid MAC1) to exhaust the gateway's CPU doing Curve25519 Diffie-Hellman scalar multiplications."
              prompt="How does WireGuard defend its CPU against this spoofed-IP handshake flood without allocating per-attacker memory?"
              options={[
                {
                  id: 'a',
                  label: 'It falls back to TCP port 443 and enables kernel TCP SYN Cookies to absorb floods',
                  detail: 'WireGuard dynamically switches from UDP to TCP under attack.',
                },
                {
                  id: 'b',
                  label: 'It inserts every spoofed source IP into Linux nf_conntrack to drop repeat packets',
                  detail: 'Stateful Netfilter tracking absorbs the flood.',
                },
                {
                  id: 'c',
                  label: 'Under load it skips Curve25519 DH and replies with a stateless MAC2 IP+port cookie',
                  detail: 'Only real peers that receive the Cookie Reply at their true IP can compute a valid MAC2 and proceed to DH.',
                },
                {
                  id: 'd',
                  label: 'It switches from Curve25519 to unencrypted plaintext headers until load subsides',
                  detail: 'Cipher negotiation downgrades crypto cost under load.',
                },
              ]}
              correctId="c"
              explanation="When under heavy handshake load, WireGuard switches to stateless Cookie Reply mode: it skips expensive Curve25519 operations, computes a short-lived cookie τ = MAC(2min_secret, src_ip || port) without storing any state, encrypts it with XChaCha20-Poly1305, and returns it. Attackers using spoofed source IPs never receive the Cookie Reply, cannot construct a valid MAC2, and are dropped cheaply via fast symmetric hashing."
            />
          ),
          notes: (
            <>
              <p>
                Notice how the exact same systems principle recurs across TCP SYN Cookies, QUIC <code>RETRY</code> tokens,
                and WireGuard Cookie Replies: <strong>never allocate kernel memory or burn asymmetric public-key CPU for an
                unverified source IP</strong>. Under normal load, WireGuard authenticates <code>MAC1</code> in nanoseconds
                using a keyed BLAKE2s hash of the responder&apos;s public key, then proceeds to Curve25519 Diffie-Hellman.
              </p>
              <p>
                When a botnet floods valid-<code>MAC1</code> initiations with spoofed IPs, switching to{' '}
                <strong>Stateless Cookie Reply</strong> mode shifts verification onto a rotating 2-minute MAC bound to{' '}
                <code>client_IP || port</code> and encrypted via XChaCha20-Poly1305. Spoofed packets never see the reply so
                they can never produce a valid <code>MAC2</code>—whereas inserting spoofed tuples into{' '}
                <code>nf_conntrack</code> would hand the attacker a stateful table-exhaustion victory!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
