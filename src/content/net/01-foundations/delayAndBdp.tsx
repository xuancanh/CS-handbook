import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { PacketDelayBdpLab } from './labs/PacketDelayBdpLab';

function FourNodalDelaysSvg() {
  return (
    <svg
      viewBox="0 0 780 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram of a single router hop showing the four components of nodal delay: Processing, Queueing, Transmission L_pkt divided by R, and Propagation d divided by s"
    >
      {/* Incoming link */}
      <line x1="16" y1="106" x2="76" y2="106" stroke="var(--border-strong)" strokeWidth="3" />
      <polygon points="74,100 84,106 74,112" fill="var(--border-strong)" />
      <rect x="20" y="90" width="44" height="12" rx="3" fill="var(--accent)" />
      <text x="42" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Packet
      </text>

      {/* Router Shell */}
      <rect x="82" y="30" width="336" height="150" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="250" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Inside Router A (Store-and-Forward Hop)
      </text>

      {/* 1. Processing */}
      <rect x="94" y="64" width="90" height="74" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="139" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        1. Processing
      </text>
      <text x="139" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        d_proc
      </text>
      <text x="139" y="118" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Check errors &amp;
      </text>
      <text x="139" y="130" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        lookup next hop
      </text>

      {/* Arrow 1->2 */}
      <line x1="184" y1="101" x2="198" y2="101" stroke="var(--border-strong)" strokeWidth="1.8" />
      <polygon points="196,96 204,101 196,106" fill="var(--border-strong)" />

      {/* 2. Queueing */}
      <rect x="204" y="64" width="90" height="74" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="249" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. Queueing
      </text>
      <text x="249" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        d_queue
      </text>
      <text x="249" y="118" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Wait in buffer
      </text>
      <text x="249" y="130" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        behind bursts
      </text>

      {/* Arrow 2->3 */}
      <line x1="294" y1="101" x2="308" y2="101" stroke="var(--border-strong)" strokeWidth="1.8" />
      <polygon points="306,96 314,101 306,106" fill="var(--border-strong)" />

      {/* 3. Transmission */}
      <rect x="314" y="64" width="92" height="74" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="360" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        3. Trans.
      </text>
      <text x="360" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        L_pkt / R
      </text>
      <text x="360" y="116" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Push L_pkt bits
      </text>
      <text x="360" y="128" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        at rate R
      </text>

      <text x="250" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tollbooth = bandwidth / capacity R (decimal SI bps)
      </text>

      {/* 4. Propagation Pipe */}
      <rect x="418" y="80" width="238" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="537" y="99" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        4. Propagation: d / s (s = c / n)
      </text>
      <text x="537" y="115" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Dist d ÷ speed s (~2×10⁸ m/s fiber)
      </text>

      {/* Light pulse arrow inside pipe */}
      <line x1="428" y1="142" x2="642" y2="142" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <polygon points="640,137 650,142 640,147" fill="var(--accent)" />
      <text x="535" y="161" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Highway length = d meters (NOT bandwidth R!)
      </text>

      {/* Next Router */}
      <rect x="656" y="62" width="108" height="80" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="710" y="97" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Next Router B
      </text>
      <text x="710" y="115" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Receives last bit
      </text>

      {/* Bottom Total Formula Box */}
      <rect x="44" y="194" width="692" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="390" y="216" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        d_nodal  =  d_proc  +  d_queue  +  (L_pkt / R)  +  (d / s)
      </text>
      <text x="390" y="235" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Highway Analogy: Transmission (L_pkt/R) = caravan passing a tollbooth · Propagation (d/s) = driving the highway
      </text>
      <text x="390" y="252" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        Units reminder: L_pkt in bits (Bytes × 8) · Bandwidth R in decimal SI bps (1 Gbps = 10⁹ bps, 100 Gbps = 10¹¹ bps)
      </text>
    </svg>
  );
}

function PipeliningThreeHopSvg() {
  return (
    <svg
      viewBox="0 0 780 288"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Timeline comparing sending one giant 9 MB packet across three 100 Mbps links in 2.16 seconds versus splitting into 6000 exact 1500 byte pipelined packets finishing in 0.72024 seconds"
    >
      {/* Top: Unsplit Single Giant Packet */}
      <rect x="14" y="10" width="752" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="12" fontWeight="700" fill="var(--danger)">
        Case A: Send 9 MB as ONE Giant Packet (3 × 100 Mbps Links) — Total = 2.16 seconds!
      </text>

      {/* Hop Labels */}
      <text x="28" y="57" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hop 1 (A→R1)</text>
      <text x="28" y="83" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hop 2 (R1→R2)</text>
      <text x="28" y="109" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hop 3 (R2→B)</text>

      {/* Time Grid */}
      <line x1="126" y1="42" x2="126" y2="118" stroke="var(--border-strong)" strokeWidth="1" />
      <line x1="316" y1="42" x2="316" y2="118" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="506" y1="42" x2="506" y2="118" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="696" y1="42" x2="696" y2="118" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />

      {/* 3 Serial Blocks */}
      <rect x="126" y="45" width="190" height="18" rx="4" fill="var(--danger)" opacity="0.88" />
      <text x="221" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        9 MB (0.72 s)
      </text>
      <text x="411" y="58" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Hop 1 sits idle!
      </text>

      <rect x="316" y="71" width="190" height="18" rx="4" fill="var(--warn)" opacity="0.92" />
      <text x="411" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        Wait for full 9 MB → 0.72 s
      </text>

      <rect x="506" y="97" width="190" height="18" rx="4" fill="var(--purple)" opacity="0.88" />
      <text x="601" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        0.72 s → Done @ 2.16 s
      </text>

      {/* Bottom: Pipelined 1,500 B Packets */}
      <rect x="14" y="144" width="752" height="134" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="28" y="165" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        Case B: Split 9 MB into 6,000 Exact Packets (1,500 B, 0.12 ms/hop) — Exact Total = 0.72024 s (3× Faster!)
      </text>

      <text x="28" y="191" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hop 1 (A→R1)</text>
      <text x="28" y="217" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hop 2 (R1→R2)</text>
      <text x="28" y="243" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hop 3 (R2→B)</text>

      {/* Same Time Scale Grid */}
      <line x1="126" y1="176" x2="126" y2="254" stroke="var(--border-strong)" strokeWidth="1" />
      <line x1="316" y1="176" x2="316" y2="254" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="506" y1="176" x2="506" y2="254" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="696" y1="176" x2="696" y2="254" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />

      {/* Pipelined Packets (stagger visually exaggerated for clarity) */}
      <rect x="126" y="179" width="190" height="18" rx="4" fill="var(--accent)" />
      <text x="221" y="192" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        P1 | P2 | P3 | … | P6000 (0.72 s)
      </text>

      <rect x="134" y="205" width="190" height="18" rx="4" fill="var(--teal)" />
      <text x="229" y="218" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        +0.12 ms → P1 | P2 | … | P6000
      </text>

      <rect x="142" y="231" width="190" height="18" rx="4" fill="var(--ok)" />
      <text x="237" y="244" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        +0.24 ms → P1 | P2 | … | P6000
      </text>

      {/* Saved time annotation */}
      <rect x="352" y="182" width="388" height="64" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="546" y="202" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1.44 Seconds Saved by Pipelining!
      </text>
      <text x="546" y="220" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (6,000 + 2) × 0.12 ms = 0.72024 s · All 3 links run in parallel
      </text>
      <text x="546" y="236" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (0.12 ms hop stagger exaggerated visually for clarity)
      </text>

      {/* Shared Time Axis */}
      <text x="126" y="270" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.00 s</text>
      <text x="316" y="270" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">0.72 s</text>
      <text x="506" y="270" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.44 s</text>
      <text x="696" y="270" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">2.16 s</text>
    </svg>
  );
}

function BottleneckPipeSvg() {
  return (
    <svg
      viewBox="0 0 780 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="A 3-link network path from 10 Gbps datacenter through a 100 Mbps bottleneck link to 1 Gbps home Wi-Fi demonstrating that end-to-end throughput equals the minimum link rate"
    >
      {/* Server */}
      <rect x="18" y="54" width="102" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="69" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Server</text>
      <text x="69" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Sends stream</text>

      {/* Link 1: 10 Gbps (very tall pipe) */}
      <rect x="120" y="52" width="160" height="88" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="200" y="89" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        R₁ = 10 Gbps
      </text>
      <text x="200" y="108" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Datacenter Fiber
      </text>

      {/* Router 1 */}
      <circle cx="298" cy="96" r="18" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="298" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">R1</text>

      {/* Link 2: 100 Mbps (narrow BOTTLENECK pipe) */}
      <rect x="316" y="82" width="174" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="403" y="100" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        R₂ = 100 Mbps
      </text>
      <text x="403" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        BOTTLENECK LINK
      </text>
      <text x="403" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Caps the entire transfer!
      </text>

      {/* Router 2 */}
      <circle cx="508" cy="96" r="18" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="508" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">R2</text>

      {/* Link 3: 1 Gbps (medium pipe) */}
      <rect x="526" y="68" width="134" height="56" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="593" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R₃ = 1 Gbps
      </text>
      <text x="593" y="109" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Home Link
      </text>

      {/* Client */}
      <rect x="660" y="54" width="102" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="711" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Client</text>
      <text x="711" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Gets ≤ 100 Mbps
      </text>

      {/* Bottom Summary Cards */}
      <rect x="30" y="164" width="350" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="205" y="186" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Single Flow: Throughput = min(R₁, R₂, R₃)
      </text>
      <text x="205" y="206" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        min(10 Gbps, 100 Mbps, 1 Gbps) = <tspan fontWeight="700" fill="var(--danger)">100 Mbps</tspan>
      </text>

      <rect x="400" y="164" width="350" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="575" y="186" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Link (N equal flows on rate R_shared)
      </text>
      <text x="575" y="206" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Per-flow rate = min(R_client, R_server, R_shared / N)
      </text>
    </svg>
  );
}

function StopAndWaitToWindowSvg() {
  return (
    <svg
      viewBox="0 0 780 288"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Timeline comparing Stop-and-Wait sending one packet per RTT and leaving the 10 Gbps wire 99.999 percent idle versus a Pipelined In-Flight Window keeping W bytes continuously in flight until ACKs return"
    >
      {/* Top Panel: Stop-and-Wait */}
      <rect x="14" y="8" width="752" height="126" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="12" fontWeight="700" fill="var(--danger)">
        1. Stop-and-Wait (1 Packet in Flight) — Send 1 Packet, Wait 1 Full RTT for an ACK
      </text>
      <text x="752" y="29" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Utilization ≈ 0.0012% (Starved!)
      </text>

      {/* Sender & Receiver tracks */}
      <text x="28" y="56" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Sender</text>
      <line x1="92" y1="52" x2="554" y2="52" stroke="var(--border-strong)" strokeWidth="1.5" />

      <text x="28" y="114" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Receiver</text>
      <line x1="92" y1="110" x2="554" y2="110" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* P1 send burst (tiny 1.2 us) */}
      <rect x="96" y="42" width="18" height="20" rx="3" fill="var(--accent)" />
      <text x="105" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">P1</text>

      {/* P1 travel arrow */}
      <line x1="114" y1="62" x2="274" y2="106" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="268,108 278,107 271,100" fill="var(--accent)" />
      <text x="190" y="79" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        50 ms flight (d/s)
      </text>

      {/* Receiver gets P1 & sends ACK 1 */}
      <rect x="278" y="100" width="38" height="20" rx="3" fill="var(--ok)" />
      <text x="297" y="113" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">ACK 1</text>

      <line x1="316" y1="100" x2="474" y2="56" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" />
      <polygon points="468,54 478,55 471,62" fill="var(--ok)" />
      <text x="412" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        50 ms ACK return
      </text>

      {/* Idle bracket on Sender */}
      <rect x="122" y="43" width="348" height="18" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="3 2" />
      <text x="296" y="55" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Sender sits IDLE for ~100 ms RTT waiting for ACK 1!
      </text>

      {/* P2 finally sent */}
      <rect x="478" y="42" width="18" height="20" rx="3" fill="var(--accent)" />
      <text x="487" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">P2</text>

      {/* Right Summary Box Top */}
      <rect x="570" y="42" width="182" height="78" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="661" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Why So Slow?
      </text>
      <text x="661" y="77" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1,500 B takes only 1.2 µs
      </text>
      <text x="661" y="91" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        to push onto 10 Gbps, then
      </text>
      <text x="661" y="106" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        waits 100,000 µs for ACK!
      </text>

      {/* Bottom Panel: Pipelined In-Flight Window */}
      <rect x="14" y="146" width="752" height="134" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="28" y="167" fontSize="12" fontWeight="700" fill="var(--ok)">
        2. Pipelined In-Flight Window (W Bytes Unacknowledged) — Keep Pumping Until ACK 1 Returns!
      </text>
      <text x="752" y="167" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        100% Full when W ≥ R × RTT
      </text>

      {/* Sender & Receiver tracks */}
      <text x="28" y="196" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Sender</text>
      <line x1="92" y1="192" x2="554" y2="192" stroke="var(--border-strong)" strokeWidth="1.5" />

      <text x="28" y="256" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Receiver</text>
      <line x1="92" y1="252" x2="554" y2="252" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Continuous train of packets P1..P10 filling the entire RTT */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => {
        const x = 96 + idx * 31;
        const isAfterAck = idx >= 10;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="182"
              width="28"
              height="20"
              rx="3"
              fill={isAfterAck ? 'var(--teal)' : 'var(--accent)'}
            />
            <text
              x={x + 14}
              y="195"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="#fff"
            >
              {idx < 9 ? `P${idx + 1}` : idx === 9 ? '…' : `P${idx + 80}`}
            </text>
          </g>
        );
      })}

      {/* Diagonal arrows for P1, P2, P3 and ACK 1 returning right as Window fills */}
      <line x1="110" y1="202" x2="250" y2="246" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="141" y1="202" x2="281" y2="246" stroke="var(--accent)" strokeWidth="1.2" opacity="0.65" />
      <line x1="172" y1="202" x2="312" y2="246" stroke="var(--accent)" strokeWidth="1.2" opacity="0.45" />

      <rect x="250" y="242" width="38" height="20" rx="3" fill="var(--ok)" />
      <text x="269" y="255" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">ACK 1</text>
      <rect x="292" y="242" width="38" height="20" rx="3" fill="var(--ok)" opacity="0.82" />
      <text x="311" y="255" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">ACK 2</text>
      <rect x="334" y="242" width="38" height="20" rx="3" fill="var(--ok)" opacity="0.64" />
      <text x="353" y="255" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">ACK 3</text>

      <line x1="288" y1="242" x2="404" y2="202" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" />
      <polygon points="398,200 408,201 402,208" fill="var(--ok)" />
      <text x="374" y="232" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ACK 1 arrives @ t = RTT → slide window!
      </text>

      {/* Window Bracket */}
      <path d="M 96 208 L 96 216 L 404 216 L 404 208" fill="none" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="250" y="229" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        In-Flight Window W (unacknowledged bytes)
      </text>

      {/* Right Summary Box Bottom */}
      <rect x="570" y="182" width="182" height="84" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="661" y="201" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        The Pipelining Rule
      </text>
      <text x="661" y="219" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rate = min(R, W / RTT)
      </text>
      <text x="661" y="237" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        If W &lt; R × RTT, sender pauses
      </text>
      <text x="661" y="252" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        waiting for ACKs to return!
      </text>
    </svg>
  );
}

// Mathematically proportional M/M/1 curve: x = 48 + rho*282, y = 180 - (rho/(1-rho) / 50)*154
function buildProportionalHockeyPath(): string {
  const pts: string[] = [];
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const rho = (i / steps) * 0.98;
    const mult = rho / (1 - rho); // 0 to 49
    const x = 48 + rho * 282;
    const y = 180 - (Math.min(mult, 50) / 50) * 154;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const PROPORTIONAL_HOCKEY_PATH = buildProportionalHockeyPath();

function HockeyStickDiagramSvg() {
  const xAt = (rho: number) => 48 + rho * 282;
  const yAt = (rho: number) => 180 - (Math.min(rho / (1 - rho), 50) / 50) * 154;

  return (
    <svg
      viewBox="0 0 360 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 360, margin: '0 auto' }}
      role="img"
      aria-label="Mathematically proportional M/M/1 queueing delay curve from 0x to 50x transmission time showing flat low latency below 70 percent utilization and a steep vertical cliff near 100 percent"
    >
      {/* Axes */}
      <line x1="48" y1="24" x2="48" y2="180" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="48" y1="180" x2="338" y2="180" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* Linear Y-axis reference ticks */}
      <line x1="44" y1="103" x2="330" y2="103" stroke="var(--border)" strokeWidth="0.8" strokeDasharray="3 3" />
      <line x1="44" y1="26" x2="330" y2="26" stroke="var(--border)" strokeWidth="0.8" strokeDasharray="3 3" />
      <text x="42" y="183" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0×</text>
      <text x="42" y="106" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">25×</text>
      <text x="42" y="29" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">50×</text>

      {/* Danger zone > 85% */}
      <rect x={xAt(0.85)} y="24" width={330 - xAt(0.85)} height="156" fill="var(--danger-soft)" opacity="0.62" />
      <line x1="330" y1="24" x2="330" y2="180" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="308" y="38" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        CLIFF
      </text>

      {/* Safe zone label */}
      <text x="144" y="138" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--ok)">
        Safe operating zone (ρ &lt; 0.7)
      </text>

      {/* True linear-scale curve for rho / (1 - rho) */}
      <path
        d={PROPORTIONAL_HOCKEY_PATH}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Exact proportional callout dots */}
      <circle cx={xAt(0.5)} cy={yAt(0.5)} r="3.8" fill="var(--ok)" />
      <text x={xAt(0.5)} y={yAt(0.5) - 9} textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        50%: 1×
      </text>

      <circle cx={xAt(0.8)} cy={yAt(0.8)} r="4" fill="var(--warn)" />
      <text x={xAt(0.8) - 24} y={yAt(0.8) - 9} textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        80%: 4×
      </text>

      <circle cx={xAt(0.9)} cy={yAt(0.9)} r="4.2" fill="var(--warn)" />
      <text x={xAt(0.9) - 34} y={yAt(0.9) - 4} textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        90%: 9×
      </text>

      <circle cx={xAt(0.98)} cy={yAt(0.98)} r="4.8" fill="var(--danger)" />
      <text x={xAt(0.98) - 42} y={yAt(0.98) + 6} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        98%: 49×
      </text>

      {/* Axis labels */}
      <text x="48" y="196" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>
      <text x={xAt(0.5)} y="196" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">50%</text>
      <text x="330" y="196" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">100%</text>
      <text x="192" y="213" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Traffic Intensity ρ = Arrival Rate / Link Rate (Linear Y-Scale)
      </text>

      <text x="14" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)" transform="rotate(-90 14 102)">
        Avg Wait (× E[S] = L̄/R)
      </text>
    </svg>
  );
}

function HftMicrowaveVsFiberSvg() {
  return (
    <svg
      viewBox="0 0 360 104"
      style={{ width: '100%', height: 'auto', display: 'block', margin: '0 auto 0.45rem' }}
      role="img"
      aria-label="Map comparison between straight-line 1180 km air microwave relay towers taking 4.1 ms versus curved 1350 km underground glass fiber trench taking 6.8 ms between Chicago and New Jersey"
    >
      <rect x="2" y="2" width="356" height="100" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Straight geodesic Microwave path (top) */}
      <line x1="54" y1="34" x2="306" y2="34" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="5 3" />
      {/* 3 tiny relay towers */}
      {[124, 180, 236].map((tx) => (
        <g key={tx}>
          <polygon points={`${tx - 4},42 ${tx},30 ${tx + 4},42`} fill="var(--ok)" opacity="0.85" />
          <circle cx={tx} cy="29" r="2.2" fill="var(--ok)" />
        </g>
      ))}
      <text x="180" y="20" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Microwave (Air): ~1,180 km straight → ~4.1 ms
      </text>

      {/* Curved underground fiber trench (bottom) */}
      <path
        d="M 54 58 Q 116 96, 180 78 T 306 58"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.4"
      />
      <text x="180" y="95" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fiber Trench (Glass): ~1,350 km curved → ~6.8 ms
      </text>

      {/* Chicago endpoint */}
      <rect x="10" y="34" width="48" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="34" y="48" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">CHI</text>
      <text x="34" y="59" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">CME</text>

      {/* New Jersey endpoint */}
      <rect x="302" y="34" width="48" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="326" y="48" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">NJ</text>
      <text x="326" y="59" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">NYSE</text>
    </svg>
  );
}

export const delayAndBdpTopic: Topic = {
  id: 'delay-and-bdp',
  number: '1.2',
  title: 'Delay Anatomy, Throughput & Bandwidth–Delay Product',
  summary:
    'Decompose packet latency into processing, queueing, transmission, and speed-of-light propagation; derive pipelining, Little’s Law, Goodput, in-flight windows, and Bandwidth–Delay Product (BDP) with an interactive physics simulator.',
  status: 'ready',
  sections: [
    {
      id: 'four-components-of-delay',
      number: '1.2.1',
      title: 'The Four Components of Packet Delay',
      depth: 'concept',
      summary:
        'Processing, Queueing, Transmission (L_pkt/R), and Propagation (d/s) delay; speed-of-light fiber math & K-hop RTT; 3-hop store-and-forward pipelining; queueing hockey-stick blowup, Jitter, Tail Drop, P99 tail latency, and Little’s Law.',
      prerequisites: [
        'Topic 1.1 (Hosts, links, routers, packet switching, and decimal SI bit rates)',
      ],
      terms: [
        'Processing Delay',
        'Queueing Delay',
        'Transmission Delay',
        'Propagation Delay',
        'End-to-End Delay',
        'Round-Trip Time (RTT)',
        'Pipelining',
        'Traffic Intensity (ρ)',
        'Jitter',
        'Tail Drop',
        'P99 Tail Latency',
        "Little's Law",
      ],
      slides: [
        {
          id: 'four-nodal-delays',
          title: 'Anatomy of a Single Hop: The Four Components of Delay',
          subtitle:
            'Every millisecond a packet spends crossing a hop comes from exactly four physically distinct sources.',
          tag: 'Mental Model',
          takeaway:
            'Transmission delay (L_pkt/R) depends on packet size and bandwidth R; propagation delay (d/s) depends on distance and physics — never confuse the two!',
          visual: <FourNodalDelaysSvg />,
          terms: ['Processing Delay', 'Queueing Delay', 'Transmission Delay', 'Propagation Delay'],
          notes: (
            <>
              <p>
                When a packet arrives at a router and travels across the next link to its neighbor, its total
                single-hop delay splits cleanly into four additive components:
              </p>
              <ol>
                <li>
                  <strong>Processing Delay (<code>d_proc</code>):</strong> Time for router silicon to read the
                  header, verify error-check bits, and decide which outgoing port to use. On modern hardware
                  routers, this is typically a few <strong>microseconds</strong> (or sub-microsecond in
                  datacenter switches).
                </li>
                <li>
                  <strong>Queueing Delay (<code>d_queue</code>):</strong> Time sitting in the router’s output
                  memory buffer waiting for earlier packets ahead of it to finish transmitting. Zero on an idle
                  link; tens of milliseconds (or dropped!) under heavy load.
                </li>
                <li>
                  <strong>Transmission / Serialization Delay (<code>d_trans = L_pkt / R</code>):</strong> Time to
                  push all <code>L_pkt</code> bits of the packet onto the wire at link bandwidth (capacity){' '}
                  <code>R</code> bits/sec. Doubling link bandwidth cuts <code>d_trans</code> in half, regardless
                  of wire length.
                </li>
                <li>
                  <strong>Propagation Delay (<code>d_prop = d / s</code>):</strong> Time for a single bit
                  (light pulse or electrical wave) to physically travel across distance <code>d</code> at
                  signal speed <code>s</code>. Upgrading bandwidth <code>R</code> does <em>not</em> change{' '}
                  <code>d_prop</code>!
                </li>
              </ol>
              <Callout kind="invariant" title="Networking Units: Decimal SI Bits vs. Bytes">
                As introduced in Section 1.1.1, networking bandwidth <code>R</code> always uses{' '}
                <strong>decimal SI bits per second</strong>: <code>1 kbps = 10³ bps</code>,{' '}
                <code>1 Mbps = 10⁶ bps</code>, <code>1 Gbps = 10⁹ bps</code>, <code>100 Gbps = 10¹¹ bps</code>.
                Packet sizes are given in <strong>bytes</strong> (<code>1 B = 8 bits</code>). Always multiply
                bytes by 8 before dividing by link rate <code>R</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'speed-of-light-worked-math',
          title: 'Speed-of-Light Physics, Multi-Hop Sums & Round-Trip Time (RTT)',
          subtitle:
            'Toggle Log₁₀ vs. Linear scale: upgrading 1 Gbps → 100 Gbps shrinks transmission by 12 µs, while fiber propagation stays locked at 28 ms.',
          tag: 'Worked Math',
          takeaway:
            'Light travels in glass fiber at ~2×10⁸ m/s (~5 µs/km), imposing an unbreakable ~28 ms one-way (~56 ms Round-Trip Time) floor between New York and London.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Transmission Delay (1,500 B Packet) vs. Physical Propagation Delay (Microseconds)"
                defaultScale="log"
                items={[
                  {
                    label: '1,500 B @ 100 Gbps (L_pkt/R)',
                    sublabel: '12,000 bits ÷ 10¹¹ bps — tiny serialization time',
                    value: 0.12,
                    displayValue: '0.12 µs',
                    tone: 'ok',
                  },
                  {
                    label: '1,500 B @ 10 Gbps (L_pkt/R)',
                    sublabel: '12,000 bits ÷ 10¹⁰ bps',
                    value: 1.2,
                    displayValue: '1.2 µs',
                    tone: 'teal',
                  },
                  {
                    label: '1,500 B @ 1 Gbps (L_pkt/R)',
                    sublabel: '12,000 bits ÷ 10⁹ bps',
                    value: 12,
                    displayValue: '12 µs',
                    tone: 'accent',
                  },
                  {
                    label: 'NYC ↔ London Fiber (One-Way)',
                    sublabel: '5,570 km ÷ 200 km/ms (glass speed ≈ 2×10⁸ m/s)',
                    value: 28000,
                    displayValue: '28 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'NYC ↔ London Fiber (RTT Floor)',
                    sublabel: '2 × 28 ms Round-Trip Time floor (~66–75 ms real subsea)',
                    value: 56000,
                    displayValue: '56 ms',
                    tone: 'danger',
                  },
                ]}
                footnote="1 ms = 1,000 µs. Vacuum light speed c ≈ 3×10⁸ m/s (3.33 µs/km); optical glass (n ≈ 1.5) slows light to s ≈ 2×10⁸ m/s (5.0 µs/km)."
              />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    Multi-Hop End-to-End Delay (K Hops)
                  </div>
                  <MathFormula tex="d_{\text{e2e}} = \sum_{i=1}^{K}\!\left(d_{\text{proc},i} + d_{\text{queue},i} + \frac{L_{\text{pkt}}}{R_i} + \frac{d_i}{s_i}\right)" />
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                    Round-Trip Time (RTT)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong className="mono" style={{ color: 'var(--text)' }}>RTT = d_forward + d_reverse</strong>{' '}
                    (time for a packet to reach the receiver <em>and</em> a reply to return). Equals{' '}
                    <code>2 × d_e2e</code> on symmetric paths; real Internet routes can be asymmetric!
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Propagation Delay', 'Transmission Delay', 'End-to-End Delay', 'Round-Trip Time (RTT)', 'Fiber Optics'],
          notes: (
            <>
              <p>
                Work through the exact numbers for a standard <strong>1,500-byte packet</strong> (
                <code>1,500 × 8 = 12,000 bits</code>) flying from New York to London (~5,570 km great-circle
                distance):
              </p>
              <ul>
                <li>
                  <strong>Propagation Delay:</strong> Optical glass slows light by its refractive index (
                  <code>n ≈ 1.47–1.5</code>), giving signal speed <code>s ≈ 2.0 × 10⁸ m/s = 200 km/ms</code>{' '}
                  (equivalently <strong>5 µs per km</strong>). Thus{' '}
                  <code>d_prop = 5,570 km ÷ 200 km/ms ≈ 27.9 ms</code> one-way, or{' '}
                  <strong>~56 ms Round-Trip Time (RTT)</strong> even on an impossibly straight cable with zero
                  routers! Real undersea cables follow ocean terrain (~6,000+ km) and cross routers, so real
                  NYC↔London RTT is ~66–75 ms.
                </li>
                <li>
                  <strong>Transmission Delay:</strong> On a <code>1 Gbps</code> link,{' '}
                  <code>d_trans = 12,000 ÷ 10⁹ = 12 µs = 0.012 ms</code>. On a <code>100 Gbps</code> link,{' '}
                  <code>d_trans = 0.12 µs</code>.
                </li>
                <li>
                  <strong>Multi-Hop Composition &amp; Asymmetric RTT:</strong> Across <code>K</code> hops, one-way
                  delay sums all four terms at every hop. Because Internet routing protocols (Chapter 3) can send
                  forward packets along one ISP backbone and return packets along another, <code>d_forward</code>{' '}
                  and <code>d_reverse</code> are not always identical — so <code>RTT / 2</code> is only an
                  estimate of one-way delay!
                </li>
              </ul>
              <Callout kind="production" title="Bandwidth Does Not Beat Speed of Light">
                Buying a 100× wider fiber circuit from New York to London saves just{' '}
                <strong>0.0119 milliseconds</strong> on a single 1,500-byte request — less than 0.05% of the
                one-way flight time! Bandwidth lets you carry <em>more concurrent data</em>, not break
                Einstein’s speed limit.
              </Callout>
            </>
          ),
        },
        {
          id: 'three-hop-pipelining',
          title: 'Why Chop Files into Small Packets? Store-and-Forward Pipelining',
          subtitle:
            'Watch what happens when you send a 9 MB file across 3 identical 100 Mbps links with Store-and-Forward routers.',
          tag: 'Worked Example',
          takeaway:
            'Splitting a 9 MB transfer into 6,000 exact 1,500 B packets lets all 3 hops transmit in parallel — finishing nearly 3× faster (0.72024 s vs. 2.16 s).',
          visual: <PipeliningThreeHopSvg />,
          terms: ['Pipelining', 'Store-and-Forward', 'Packetization'],
          notes: (
            <>
              <p>
                Suppose Host A sends a <strong>9 MB file</strong> (<code>9,000,000 B = 72,000,000 bits</code>) to
                Host B through 2 routers (<strong>3 links</strong>, each <code>R = 100 Mbps = 10⁸ bps</code>).
                Ignore propagation and queueing delay to isolate exact Store-and-Forward transmission math:
              </p>
              <ul>
                <li>
                  <strong>Without splitting (1 giant 9 MB packet):</strong> Router 1 must receive all 72 Mbits (
                  <code>0.72 s</code>) before forwarding bit 1 to Router 2 (<code>+0.72 s</code>), which then
                  forwards to Host B (<code>+0.72 s</code>). Total = <strong>2.16 seconds</strong> — two of the
                  three links sit idle at any instant!
                </li>
                <li>
                  <strong>Split into 1,500 B packets (exact 6,000 packets):</strong> Each packet takes{' '}
                  <code>t = 12,000 bits ÷ 10⁸ bps = 0.12 ms</code> per hop. Packet 1 reaches Host B at{' '}
                  <code>3 × 0.12 ms = 0.36 ms</code>. While Host A sends Packet 3, Router 1 simultaneously sends
                  Packet 2, and Router 2 simultaneously sends Packet 1! Total time is exact:{' '}
                  <code>(N + K − 1) · t = (6,000 + 3 − 1) × 0.12 ms = 6,002 × 0.00012 s = 0.72024 s</code> —
                  nearly <strong>3× faster</strong>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Not Use 1-Byte Packets Then?">
                Every packet requires headers (typically 40–66 bytes of Link + Network + Transport metadata). If
                you chopped a file into 1-byte packets, 98% of your wire would be wasted sending headers instead
                of payload, and routers would drown processing billions of tiny headers per second. Standard
                ~1,500-byte packets strike the sweet spot between fast pipelining, low header overhead (~3–4%),
                and fast error recovery if a packet drops.
              </Callout>
            </>
          ),
        },
        {
          id: 'queueing-hockey-stick-littles-law',
          title: 'Queueing Blowup (The Hockey Stick), Jitter & Little’s Law',
          subtitle:
            'Step through why pushing a shared link from 80% to 98% utilization turns smooth traffic into a latency cliff.',
          tag: 'Queueing Theory',
          fragments: 2,
          takeaway:
            'Under M/M/1 (Poisson arrivals, exponential service E[S] = L̄/R, stability ρ < 1), queueing delay grows as ρ/(1 − ρ); Little’s Law (N = λW) holds for any stable G/G/1 queue.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'center' }}>
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.1rem' }}>
                    The M/M/1 Queueing Cliff
                  </div>
                  <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
                    M/M/1 = Poisson arrivals (Cₐ²=1), exponential service (mean L̄/R, Cₛ²=1), 1 server, ρ &lt; 1
                  </div>
                  <HockeyStickDiagramSvg />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <Fragment index={0} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                        1. Traffic Intensity &amp; Stability (<span style={{ textTransform: 'none' }}>ρ</span> &lt; 1)
                      </div>
                      <p style={{ margin: '0 0 0.25rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        With arrival rate <code>λ</code> and mean service rate <code>μ = R / L̄</code> (mean packet
                        size <code>L̄</code>, <code>E[S] = L̄/R</code>):
                      </p>
                      <MathFormula tex="\rho = \frac{\lambda}{\mu} = \lambda \cdot E[S] < 1 \quad (\text{stability})" display />
                    </div>
                  </Fragment>

                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--danger)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                        2. M/M/1 Wait vs. Fixed-Size M/D/1 (<span style={{ textTransform: 'none' }}>ρ</span> &lt; 1)
                      </div>
                      <MathFormula tex="W_q = \frac{\rho}{1 - \rho} \cdot \frac{\bar{L}}{R}, \qquad W = \frac{1}{1 - \rho} \cdot \frac{\bar{L}}{R}" display />
                      <p style={{ margin: '0.2rem 0 0', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                        From <strong>80% → 98%</strong> load, <code>W_q</code> leaps from <strong>4×</strong> to{' '}
                        <strong style={{ color: 'var(--danger)' }}>49×</strong> <code>E[S]</code> (fixed-size{' '}
                        <strong>M/D/1</strong> halves <code>W_q</code>).
                      </p>
                    </div>
                  </Fragment>

                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                        3. Little’s Law (Holds for ANY Stable G/G/1)
                      </div>
                      <MathFormula tex="N_q = \lambda \cdot W_q \qquad (N = \lambda \cdot W)" display />
                      <p style={{ margin: '0.2rem 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        Unlike M/M/1 (which needs Poisson + exp service), <code>N = λW</code> holds for any steady-state
                        queue: <code>10k pkts/s × 2 ms = 20 pkts</code>.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          terms: ['Queueing Delay', 'Traffic Intensity (ρ)', 'Jitter', 'Tail Drop', 'P99 Tail Latency', "Little's Law"],
          notes: (
            <>
              <p>
                Why do packets wait in line even when average arrival rate is <em>below</em> 100% of link speed
                (say <code>ρ = 90%</code>)? Because network arrivals are random and bursty — five packets arrive
                in the same millisecond, followed by an idle gap. Those transient clusters form queues whose
                average wait grows nonlinearly as <code>ρ / (1 − ρ)</code>, provided the system satisfies the
                stability prerequisite <code>ρ &lt; 1</code> (if <code>ρ ≥ 1</code>, the queue grows without bound
                until finite buffers Tail-Drop).
              </p>
              <p>
                <strong>Decoding “M/M/1” vs. “M/D/1” vs. “G/G/1” (Kendall’s Notation):</strong> The first letter
                specifies the arrival process (<strong>M</strong> = memoryless Poisson; <strong>G</strong> = general
                arbitrary distribution), the second specifies service time (<strong>M</strong> = exponential with mean{' '}
                <code>E[S] = L̄/R</code>; <strong>D</strong> = deterministic fixed packet size{' '}
                <code>L_pkt/R</code>; <strong>G</strong> = general), and <strong>1</strong> means one outgoing
                link. Fixed-size packets (<strong>M/D/1</strong>) cut mean wait in half:{' '}
                <code>W_q = ½ · [ρ/(1−ρ)] · (L_pkt/R)</code>.
              </p>
              <p>
                <strong>Symbol hygiene:</strong> Little’s classic 1961 paper writes <code>L = λW</code>. Here we
                write <code>N_q = λ · W_q</code> (and <code>N = λ · W</code> for the whole router) so queue
                occupancy <code>N</code> never collides with packet size in bits <code>L_pkt</code> or mean size{' '}
                <code>L̄</code>. Unlike the M/M/1 wait formula (which strictly assumes Poisson arrivals and
                exponential service times), <strong>Little’s Law holds universally for any stable G/G/1 system</strong>.
              </p>
              <Callout kind="invariant" title="Little’s Law (John D. C. Little, 1961)">
                <code>N = λW</code> (classically <code>L = λW</code>) holds for <strong>any</strong> stable
                queueing system in steady state, regardless of arrival pattern, packet size distribution, or
                scheduling order! You can apply it to a single router buffer, a web server’s request pool, or an
                entire global network pipe (as we will see in Section 1.2.2 when deriving Bandwidth–Delay
                Product!).
              </Callout>
              <Callout kind="production" title="Why Production Backbone Links Target 50–70% Peak Load">
                Major cloud providers and Internet backbones deliberately provision capacity so links stay well
                below 70–80% utilization during normal peaks. That headroom keeps links off the steep edge of the{' '}
                <code>1/(1 − ρ)</code> cliff, bounds <strong>jitter</strong> and <strong>P99 tail latency</strong>{' '}
                during microbursts, prevents <strong>tail-drop</strong> buffer overflows, and leaves room to
                absorb rerouted traffic if a neighboring fiber cable gets cut.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λW',
              authors: 'John D. C. Little',
              venue: 'Operations Research, Vol. 9, No. 3, pp. 383–387',
              year: 1961,
              note: 'Proved the universal conservation law linking queue occupancy, arrival rate, and latency.',
            },
            {
              label: 'Queueing Systems, Volume 1: Theory',
              authors: 'Leonard Kleinrock',
              venue: 'Wiley-Interscience',
              year: 1975,
              note: 'Canonical textbook derivation of M/M/1 and M/D/1 queueing delay and utilization cliffs.',
            },
          ],
        },
        {
          id: 'pollaczek-khinchine-self-similar',
          title: 'Beyond M/M/1: Pollaczek–Khinchine, Kingman & Self-Similar Traffic',
          subtitle:
            'Real Internet traffic is neither Poisson nor exponential—variance in arrivals (Cₐ²) and heavy-tailed packet/flow sizes (Cₛ²) amplify delay beyond M/M/1.',
          tag: 'Queueing Theory',
          takeaway:
            'Pollaczek–Khinchine (M/G/1) and Kingman (G/G/1) show delay scales linearly with arrival and service squared coefficients of variation (Cₐ² + Cₛ²), explaining why self-similar Internet bursts wreck naive Poisson buffer sizing.',
          visual: (
            <Derivation
              title="From M/M/1 to M/G/1 (Pollaczek–Khinchine) and G/G/1 (Kingman Heavy-Traffic Bound)"
              steps={[
                {
                  label: 'Pollaczek–Khinchine Exact Formula (M/G/1, ρ < 1)',
                  tex: 'W_q^{\\text{M/G/1}} = \\frac{\\rho}{1 - \\rho} \\cdot \\frac{1 + C_s^2}{2} \\cdot E[S], \\qquad C_s^2 = \\frac{\\mathrm{Var}(S)}{(E[S])^2}',
                  note: 'Poisson arrivals (Cₐ² = 1), general service time S with mean E[S] = L̄/R. Fixed packets (M/D/1) give Cₛ² = 0 → ½× M/M/1; exponential (M/M/1) gives Cₛ² = 1 → 1×; bimodal 64 B / 1,500 B or heavy-tailed RPCs raise Cₛ² > 1.',
                },
                {
                  label: 'Kingman’s Heavy-Traffic Bound (G/G/1, ρ → 1⁻)',
                  tex: 'W_q^{\\text{G/G/1}} \\approx \\frac{\\rho}{1 - \\rho} \\cdot \\frac{C_a^2 + C_s^2}{2} \\cdot E[S], \\qquad C_a^2 = \\frac{\\mathrm{Var}(A)}{(E[A])^2}',
                  note: 'Generalizes arrival variance via Cₐ² (inter-arrival squared coefficient of variation). Bursty arrivals (Cₐ² ≫ 1) multiply mean wait directly—even if packet sizes are fixed!',
                },
                {
                  label: 'Leland, Taqqu, Willinger & Wilson (SIGCOMM 1993): Self-Similar Ethernet/IP Traffic',
                  tex: '\\text{Poisson smoothing: } \\mathrm{Var}(\\bar{X}_m) \\propto m^{-1} \\quad \\text{vs.} \\quad \\text{Self-similar: } \\mathrm{Var}(\\bar{X}_m) \\propto m^{-\\beta},\\; 0 < \\beta < 1',
                  note: 'Measured Ethernet traces proved real traffic exhibits long-range dependence (Hurst parameter H = 1 − β/2 ∈ (0.5, 1)) driven by heavy-tailed file/flow sizes: aggregating flows does NOT smooth bursts like Poisson assumes.',
                },
              ]}
            />
          ),
          terms: ['Pollaczek-Khinchine', 'Kingman G/G/1 Bound', 'Self-Similar Traffic', 'Coefficient of Variation'],
          notes: (
            <>
              <p>
                Undergrads often memorize <code>W_q = [ρ/(1−ρ)] · E[S]</code> and mistakenly treat it as a universal
                law. In reality, M/M/1 relies on two delicate memoryless assumptions (<code>Cₐ² = 1</code> and{' '}
                <code>Cₛ² = 1</code>). The <strong>Pollaczek–Khinchine (P-K)</strong> formula shows that any
                variance in service times immediately inflates queueing delay via <code>(1 + Cₛ²)/2</code>.
              </p>
              <Callout kind="research" title="Why 1990s Telecom Sizing Collapsed on the Internet (SIGCOMM 1993)">
                Leland, Taqqu, Willinger, and Wilson analyzed hundreds of millions of Ethernet packets at Bellcore
                and proved that packet traffic is <strong>self-similar (fractal)</strong> across scales from
                milliseconds to hours—a result of multiplexing heavy-tailed (Pareto) user sessions. Unlike
                Poisson processes whose bursts average out over longer intervals (<code>m⁻¹</code>), self-similar
                traffic stays bursty across scales (<code>Cₐ² ≫ 1</code>), causing far heavier tail drops and
                queueing blowups at moderate utilizations (<code>ρ ≈ 0.5–0.7</code>) than M/M/1 predicts.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On the Self-Similar Nature of Ethernet Traffic (Extended Version)',
              authors: 'Will E. Leland, Murad S. Taqqu, Walter Willinger, Daniel V. Wilson',
              venue: 'ACM SIGCOMM 1993 / IEEE/ACM Transactions on Networking, Vol. 2, No. 1, pp. 1–15',
              year: 1994,
              note: 'Shattered Poisson traffic assumptions and explained heavy-tailed Internet burstiness.',
            },
            {
              label: 'On the Approximation of Queues with Heavy Traffic (G/G/1)',
              authors: 'J. F. C. Kingman',
              venue: 'Mathematical Proceedings of the Cambridge Philosophical Society, Vol. 57, No. 4',
              year: 1961,
              note: 'Derived the canonical (Cₐ² + Cₛ²)/2 heavy-traffic delay bound for general G/G/1 queues.',
            },
          ],
        },
        {
          id: 'delay-anatomy-check',
          title: 'Retrieval Check: Upgrading Bandwidth to Fix Transatlantic Latency',
          subtitle: 'Predict what happens when you throw 100× more bandwidth at a small cross-ocean API call.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An API client in New York sends a 200-byte request to a server in London and waits for a 200-byte JSON reply. Measured round-trip time is 72 ms. An engineer proposes upgrading the office fiber uplink from 1 Gbps to 100 Gbps to make the API call 100× faster."
              prompt="What happens to the 72 ms round-trip time after upgrading the link to 100 Gbps?"
              options={[
                {
                  id: 'a',
                  label: 'It stays near ~72 ms because Atlantic fiber propagation (~56+ ms RTT) dominates while 200 B serialization is under 2 µs',
                  detail: 'Bandwidth shrinks L_pkt/R, not the speed-of-light flight time d/s',
                },
                {
                  id: 'b',
                  label: 'It drops to ~0.72 ms because upgrading a link by 100× scales both transmission and propagation delays down by 100×',
                  detail: 'Propagation delay scales inversely with link bandwidth',
                },
                {
                  id: 'c',
                  label: 'It drops in half (~36 ms) because 100 Gbps coherent lasers propagate optical pulses twice as fast through glass fiber',
                  detail: 'Higher link rates increase signal speed s inside optical glass',
                },
                {
                  id: 'd',
                  label: 'It roughly doubles (~144 ms) because 100 Gbps line cards incur 100× higher per-packet header processing latency',
                  detail: 'Faster links require proportionally slower header inspection',
                },
              ]}
              correctId="a"
              explanation="A 200-byte message is only 1,600 bits. At 1 Gbps, its transmission delay L_pkt/R is just 1.6 µs (0.0016 ms). Upgrading to 100 Gbps trims that to 0.016 µs — saving 1.58 µs per 200 B message (~3.17 µs round-trip across both the 200 B request and 200 B reply) out of 72,000 µs RTT! Nearly the entire 72 ms is physical speed-of-light propagation across the Atlantic plus router hops. To make that call faster, you must move data closer (caching/regional replicas) or eliminate extra round trips."
            />
          ),
          terms: ['Propagation Delay', 'Transmission Delay', 'Round-Trip Time (RTT)'],
          notes: (
            <p>
              Confusing <strong>bandwidth</strong> (how wide the pipe is) with <strong>latency</strong> (how
              long one bit takes to cross the pipe) is one of the most expensive mistakes in systems
              engineering. Bandwidth helps bulk downloads and concurrency; proximity and fewer round trips fix
              interactive latency.
            </p>
          ),
        },
      ],
    },
    {
      id: 'throughput-and-bdp',
      number: '1.2.2',
      title: 'Throughput, Goodput, Windows & Bandwidth–Delay Product',
      depth: 'mechanism',
      summary:
        'Throughput vs. Goodput and Jumbo frames, the bottleneck link, Stop-and-Wait to pipelined in-flight windows, formal derivation of Bandwidth–Delay Product (BDP = R × RTT), interactive live pipe simulator, and real-world HFT, cloud, overlay, and AI fabric physics.',
      prerequisites: [
        'Section 1.2.1 (Transmission L_pkt/R, Propagation d/s, RTT, Little’s Law)',
      ],
      terms: [
        'Throughput',
        'Goodput',
        'Jumbo Frame',
        'Bottleneck Link',
        'Acknowledgment (ACK)',
        'Stop-and-Wait',
        'In-Flight Window',
        'Bandwidth-Delay Product (BDP)',
        'Long Fat Pipe',
        'Microwave vs. Fiber',
        'RTT Budget',
      ],
      slides: [
        {
          id: 'throughput-and-bottleneck',
          title: 'Throughput vs. Goodput, Bottlenecks & Packet Overhead',
          subtitle:
            'Latency is how fast ONE packet arrives; throughput is raw bits/sec on the wire, and Goodput is the useful application payload that survives headers.',
          tag: 'Core Mechanism',
          takeaway:
            'End-to-end throughput is capped by the bottleneck link min(R₁..Rₖ), and useful application Goodput is ~94–96% of wire rate due to L2/L3/L4 headers (rising to >99% with 9,000 B datacenter Jumbo frames).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BottleneckPipeSvg />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', borderLeft: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem' }}>
                    Wire Throughput vs. Application Goodput
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>Goodput</strong> excludes protocol headers (L2/L3/L4 ≈ 54–66 B per 1,500 B packet, ~4%)
                    and retransmissions. That is why a <code>10 Gbps</code> Ethernet link tops out near{' '}
                    <strong className="mono" style={{ color: 'var(--text)' }}>~9.4–9.6 Gbps</strong> of app payload!
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', borderLeft: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                    Standard (1,500 B) vs. 9,000 B Jumbo Frames
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    The public Internet standardizes on <code>1,500 B</code> packets; private datacenters enable{' '}
                    <strong>9,000 B Jumbo Frames</strong> to shrink header overhead from ~4% to{' '}
                    <strong className="mono" style={{ color: 'var(--ok)' }}>&lt; 0.8%</strong> and cut CPU packet
                    processing 6×.
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Throughput', 'Goodput', 'Jumbo Frame', 'Latency', 'Bottleneck Link'],
          notes: (
            <>
              <p>
                Think of a water pipe made of three welded sections: a firehose (<code>10 Gbps</code>), a
                drinking straw (<code>100 Mbps</code>), and a garden hose (<code>1 Gbps</code>). No matter how
                wide the firehose is, water can only exit the garden hose at the rate of the drinking straw.
              </p>
              <p>
                In networking, that narrowest segment is the <strong>Bottleneck Link</strong>. For a single
                uncontested flow crossing <code>k</code> links of rates <code>R₁, R₂, …, Rₖ</code>, maximum raw
                wire throughput is strictly <code>min(R₁, R₂, …, Rₖ)</code>.
              </p>
              <p>
                <strong>Throughput vs. Goodput:</strong> Every packet carries L2 Link framing + checksum (~18–38 B
                including wire framing gaps), L3 Network header (20 B), and L4 Transport header (20–32 B). On a
                standard 1,500-byte packet, roughly 1,448–1,460 bytes are useful application payload (~94–96%
                efficiency). Inside controlled datacenter fabrics, engineers enable{' '}
                <strong>9,000-byte Jumbo Frames</strong> (a frame larger than the 1,500 B Ethernet default) to
                amortize headers across 6× more payload and cut per-packet interrupt overhead — which you can
                experiment with directly in the BDP Lab shortly!
              </p>
              <Callout kind="production" title="Shared Bottlenecks in Real Networks">
                If <code>N = 10</code> active downloads all share a <code>1 Gbps</code> backbone link in the
                middle, each download sees an effective bottleneck share of <code>1 Gbps / 10 = 100 Mbps</code>{' '}
                — even if every server has a 10 Gbps card and every customer has a 1 Gbps fiber home line.
              </Callout>
            </>
          ),
        },
        {
          id: 'stop-and-wait-to-pipelined-window',
          title: 'From Stop-and-Wait to In-Flight Windows: Why ACKs Create BDP',
          subtitle:
            'Before deriving Bandwidth–Delay Product, see why waiting for one acknowledgment (ACK) per packet starves a fast link — and how pipelining fixes it.',
          tag: 'Core Intuition',
          takeaway:
            'Stop-and-Wait leaves the wire idle for a full RTT after every packet; keeping a window W of unacknowledged bytes in flight pipelines ACKs until W = R × RTT.',
          visual: <StopAndWaitToWindowSvg />,
          terms: ['Acknowledgment (ACK)', 'Stop-and-Wait', 'In-Flight Window', 'Pipelining'],
          notes: (
            <>
              <p>
                How does a sending host know its packets actually arrived safely across a best-effort network?
                The receiver sends back a tiny confirmation packet called an{' '}
                <strong>Acknowledgment (ACK)</strong>.
              </p>
              <ul>
                <li>
                  <strong>Stop-and-Wait (1 packet at a time):</strong> If the sender pushes one 1,500 B packet
                  onto a 10 Gbps wire (taking just <code>1.2 µs</code>) and refuses to send Packet 2 until{' '}
                  <code>ACK 1</code> returns <code>100 ms</code> later, the wire sits empty 99.999% of the time!
                  Sustained rate collapses to <code>12,000 bits / 0.1 s = 120 kbps</code> on a 10 Gbps fiber!
                </li>
                <li>
                  <strong>Pipelined In-Flight Window (<code>W</code> bytes):</strong> Instead of stopping, the
                  sender keeps transmitting packets back-to-back up to a cap of <code>W</code> unacknowledged
                  bytes in flight (bounded so the sender doesn’t overflow the receiver’s memory or lose track of
                  unconfirmed data; Chapter 4 covers exact transport window protocols). Every time an{' '}
                  <code>ACK</code> returns, the window slides forward so a new packet can enter the pipe.
                </li>
              </ul>
              <Callout kind="invariant" title="The Exact Bridge to Bandwidth–Delay Product">
                If the sender can put at most <code>W</code> bytes in flight before pausing to wait for{' '}
                <code>ACK 1</code> (which takes <code>RTT</code> seconds to return), its sustained throughput is
                capped at <code>min(R, W / RTT)</code>. Setting <code>W / RTT = R</code> yields the exact volume
                needed to fill the pipe: <code>W = R × RTT</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'bdp-derivation',
          title: 'Bandwidth–Delay Product (BDP): The Volume of the Pipe',
          subtitle:
            'Step through the exact derivation explaining why a 10 Gbps 100 ms cross-ocean link needs 125 MB in flight — and why a tiny 64 KB window wastes 99.95% of it!',
          tag: 'Derivation',
          takeaway:
            'BDP = R × RTT is the exact volume of unacknowledged data you must keep in flight simultaneously to keep a link 100% full.',
          visual: (
            <Derivation
              title="Deriving Bandwidth–Delay Product & In-Flight Starvation"
              steps={[
                {
                  label: 'Define the Pipe Volume via Little’s Law (N = λW, classically L = λW)',
                  tex: '\\text{BDP} = R \\times \\text{RTT}',
                  note: 'Bandwidth R (bits/sec) is the cross-sectional area of the pipe; RTT (seconds) is its round-trip length. By Little’s Law, sustaining rate R while waiting RTT for ACKs requires R × RTT bits in flight at all times.',
                },
                {
                  label: 'Worked Flagship Example: 10 Gbps Link over 100 ms Cross-Ocean RTT',
                  tex: '\\text{BDP} = (10 \\times 10^9\\text{ bit/s}) \\times 0.1\\text{ s} = 10^9\\text{ bits} = \\frac{10^9}{8}\\text{ B} = 125\\text{ MB}',
                  note: 'To saturate a 10 Gbps cross-ocean wire, the sender must have 125,000,000 bytes continuously in flight (already sent, not yet acknowledged).',
                },
                {
                  label: 'Convert BDP to Packets in Flight (L_pkt = 1,500 B)',
                  tex: '\\text{Packets in Flight} = \\frac{125{,}000{,}000\\text{ B}}{1{,}500\\text{ B/pkt}} \\approx 83{,}333\\text{ packets}',
                  note: 'Over 83,000 separate packets must be flying through optical fibers and routers simultaneously just to keep the pipe full!',
                },
                {
                  label: 'The 64 KB "Fat Pipe" Trap: What If the Sender Limits In-Flight Data?',
                  tex: '\\text{Max Throughput} = \\min\\!\\left(R,\\; \\frac{W_{\\text{in-flight}}}{\\text{RTT}}\\right) = \\frac{64{,}000 \\times 8\\text{ bits}}{0.1\\text{ s}} = 5.12\\text{ Mbps}',
                  note: 'If a sender pauses after putting only 64 KB in flight (waiting 100 ms for ACKs), throughput collapses to 5.12 Mbps — wasting 99.95% of the 10 Gbps link!',
                },
              ]}
            />
          ),
          terms: ['Bandwidth-Delay Product (BDP)', 'Long Fat Pipe', 'In-Flight Window', "Little's Law"],
          notes: (
            <>
              <p>
                Notice how <strong>Little’s Law (<code>N = λW</code>)</strong> from Section 1.2.1 directly proves
                the BDP formula! If you want a delivery rate of <code>λ = R</code> bits/sec, and every bit remains
                unacknowledged in the system for <code>W = RTT</code> seconds before the sender hears back via an
                ACK, then the number of unacknowledged bits sitting in the network at any instant <em>must</em>{' '}
                equal <code>N = R × RTT</code>.
              </p>
              <p>
                <strong>Decimal vs. 16-bit Binary Window Note:</strong> Above we use decimal{' '}
                <code>64,000 B</code> (<code>64 KB</code>) for crisp mental math (<code>5.12 Mbps</code>). In
                classic 1981 TCP (Chapter 4), the 16-bit receive window field maxed out at{' '}
                <code>65,535 B</code> (<code>64 KiB − 1</code>), which yields{' '}
                <code>65,535 × 8 ÷ 0.1 s = 5.24 Mbps</code> — the exact same ~99.95% link starvation!
              </p>
              <Callout kind="pitfall" title="Real-World Production Surprise: 'Why Is My 10 Gbps Link Only Doing 5 Mbps?'">
                Engineers frequently provision expensive 10 Gbps cross-region cloud links only to watch file
                transfers crawl at 5–10 Mbps. Almost every time, the root cause is an undersized sender or
                receiver buffer (e.g., an old 64 KB limit or an application doing synchronous 1-request-at-a-time
                round trips) that cannot hold one full <strong>BDP</strong> in flight. Chapter 4 shows how modern
                transport layers scale in-flight windows to tens of megabytes to fill these{' '}
                <em>Long Fat Pipes</em>.
              </Callout>
            </>
          ),
        },
        {
          id: 'packet-delay-bdp-lab',
          title: 'Interactive Lab: Packet Delay Anatomy & BDP Pipe Simulator',
          subtitle:
            'Dial Bandwidth (R), Distance (RTT), Packet Size (L_pkt), and Utilization (ρ) to watch serialization, propagation, queueing blowup, and BDP update live.',
          tag: 'Interactive Lab',
          takeaway:
            'Try both presets above: (1) 10 Gbps × 100 ms reveals the 125 MB BDP pipe; (2) 98% utilization reveals the 49× queueing delay cliff.',
          visual: <PacketDelayBdpLab />,
          terms: ['Transmission Delay', 'Propagation Delay', 'Queueing Delay', 'Bandwidth-Delay Product (BDP)'],
          notes: (
            <>
              <p>Try these three quick experiments in the live simulator:</p>
              <ol>
                <li>
                  <strong>Click "10G × 100ms (125 MB)":</strong> Observe how tiny transmission delay is (
                  <code>1.2 µs</code>) next to propagation delay (<code>50 ms</code> one-way) and the fixed{' '}
                  <code>10 µs</code> hardware processing delay, while the pipe holds{' '}
                  <strong>125 MB (83,333 packets)</strong> in flight!
                </li>
                <li>
                  <strong>Toggle Packet Size from 64 B → 9,000 B Jumbo at 10 Mbps:</strong> Watch transmission
                  delay jump from <code>51.2 µs</code> to <code>7.2 ms</code> — and notice how datacenter jumbo
                  frames cut the number of packets needed to fill the pipe by 140×!
                </li>
                <li>
                  <strong>Click "98% Queue Blowup":</strong> Watch the dot rocket up the vertical hockey-stick
                  cliff — queueing wait leaps to <strong>49× transmission delay</strong> (~58.8 ms at 10 Mbps)
                  with ~48 packets backed up in the router buffer!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'production-physics-bridge',
          title: 'Production Bridge: HFT Physics, Cloud RTT Budgets & Modern Fabrics',
          subtitle:
            'First-principles delay, encapsulation, and queueing physics drive billion-dollar decisions across trading, cloud, security, and AI clusters.',
          tag: 'Production Lens',
          fragments: 1,
          takeaway:
            'You cannot out-code the speed of light: HFT buys straight-line air waves, cloud designs cut round trips, and 400–800G AI fabrics live or die by queueing tail latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="keep">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. HFT Ultra-Low-Latency: Microwave vs. Fiber (Chicago ↔ NJ)
                    </div>
                    <HftMicrowaveVsFiberSvg />
                    <div className="kv-list" style={{ marginBottom: '0.4rem' }}>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Glass Fiber (~1,350 km, s ≈ 2×10⁸ m/s)</span>
                        <strong className="mono" style={{ color: 'var(--danger)' }}>~6.8 ms one-way</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Air Microwave (~1,180 km, s ≈ 3×10⁸ m/s)</span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>~4.1 ms one-way</strong>
                      </div>
                    </div>
                    <div className="lab-banner lab-banner--warn" style={{ padding: '0.38rem 0.6rem', fontSize: '0.76rem' }}>
                      <strong>~2.7 ms one-way win (~5.4 ms RTT):</strong> Tiny price ticks need low bandwidth, so
                      straight-line air waves beat 10,000× wider glass fiber.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Cloud Cross-Region RTT Budgets &amp; Round-Trip Multipliers
                    </div>
                    <div className="kv-list" style={{ marginBottom: '0.45rem' }}>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Same Availability Zone (same datacenter)</span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>~0.2–0.5 ms RTT</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>Cross-AZ (same cloud region)</span>
                        <strong className="mono" style={{ color: 'var(--teal)' }}>~1–2 ms RTT</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>US-East ↔ US-West (cross-country)</span>
                        <strong className="mono" style={{ color: 'var(--warn)' }}>~65–75 ms RTT</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>US-East ↔ Europe (trans-Atlantic)</span>
                        <strong className="mono" style={{ color: 'var(--warn)' }}>~75–85 ms RTT</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-muted)' }}>US-West ↔ Tokyo / Singapore</span>
                        <strong className="mono" style={{ color: 'var(--danger)' }}>~110–180 ms RTT</strong>
                      </div>
                    </div>
                    <div className="lab-banner lab-banner--ok" style={{ padding: '0.38rem 0.6rem', fontSize: '0.76rem' }}>
                      <strong>The Multiplier Trap:</strong> 6 sequential round trips across US↔EU burn{' '}
                      <code>6 × 80 ms = 480 ms</code> purely in light-flight — always batch, cache, and pipeline.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Microwave vs. Fiber', 'RTT Budget', 'Propagation Delay', 'Round-Trip Multiplier'],
          notes: (
            <>
              <p>
                Notice how the exact same first-principles physics governs Wall Street, hyperscale cloud
                platforms, container overlays, and frontier AI training clusters:
              </p>
              <ul>
                <li>
                  <strong>HFT Microwave Networks:</strong> Glass has refractive index <code>n ≈ 1.47</code>,
                  slowing light to ~68% of vacuum speed; dry air has <code>n ≈ 1.0003</code>, letting radio waves
                  travel at 99.97% of vacuum speed. Combined with building straight line-of-sight relay towers
                  instead of bending around highways and rivers (~1,180 km vs. ~1,350 km trench), microwave links
                  shave ~2.7 ms one-way between Chicago and New Jersey — at the trade-off of low bandwidth (tens
                  of Mbps) and weather sensitivity (rain fade).
                </li>
                <li>
                  <strong>Cloud Architecture:</strong> Because cross-region RTT is 65–180 ms, every unnecessary
                  back-and-forth message multiplies user-visible latency. That is why modern web stacks
                  (Chapter 6) aggressively shrink connection setup round trips and why distributed databases
                  place read replicas close to users.
                </li>
                <li>
                  <strong>Security &amp; DDoS:</strong> Because packet switching shares router queues across all
                  senders, a volumetric Distributed Denial-of-Service (DDoS) attack simply fills queues to trigger
                  Tail Drop against legitimate traffic. And because packets traverse untrusted intermediate
                  routers, the End-to-End Principle dictates encrypting payloads at the endpoints (Transport
                  Layer Security / TLS, covered in Chapter 6).
                </li>
                <li>
                  <strong>Kubernetes &amp; Virtual Private Cloud (VPC) Overlays:</strong> Virtual cloud networks
                  encapsulate each pod packet inside an extra tunnel header (~50 B), reducing effective payload
                  bytes per 1,500 B frame and directly lowering Goodput unless datacenter Jumbo frames are
                  enabled.
                </li>
                <li>
                  <strong>400–800 Gbps AI / GPU Fabrics:</strong> On an 800 Gbps link, serializing a 1,500 B
                  packet takes just <strong>15 nanoseconds</strong> (<code>12,000 ÷ 8×10¹¹</code>). At those
                  speeds, even a tiny switch microburst queue of 100 KB creates microsecond-scale P99 tail latency
                  that stalls thousands of GPUs waiting at a collective <code>AllReduce</code> barrier (a
                  distributed AI training step where every GPU exchanges and sums model gradients across the
                  cluster)!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'bdp-throughput-check',
          title: 'Retrieval Check: Why Is a 10 Gbps Backup Link Crawling at 1%?',
          subtitle: 'Compute the exact Bandwidth–Delay Product and diagnose a classic Long Fat Pipe bottleneck.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You provision a dedicated 10 Gbps optical link between a Virginia datacenter and a Frankfurt datacenter (measured RTT = 80 ms) for nightly database backups. Your backup tool sends one 1 MB chunk, waits for an acknowledgment (ACK) from Frankfurt, then sends the next 1 MB chunk."
              prompt="Roughly what sustained throughput will your backup tool achieve on this 10 Gbps link?"
              options={[
                {
                  id: 'a',
                  label: 'About ~10 Gbps, because a dedicated 10 Gbps optical circuit transmits back-to-back chunks at full line rate regardless of ACKs',
                  detail: 'Waiting for acknowledgments does not limit sustained throughput',
                },
                {
                  id: 'b',
                  label: 'About ~100 Mbps (1% of line rate), because sending 1 MB per 80 ms RTT caps rate at 8 Mb / 0.08 s below the 100 MB BDP',
                  detail: 'To fill 10 Gbps × 80 ms, you must keep 100 MB in flight simultaneously',
                },
                {
                  id: 'c',
                  label: 'About ~1 Gbps (10% of line rate), because long-haul transoceanic fiber loses 90% of raw capacity to optical attenuation',
                  detail: 'Optical attenuation lowers raw link bandwidth linearly with distance',
                },
                {
                  id: 'd',
                  label: 'About ~12.5 Mbps, because serializing each 1 MB backup chunk onto a 10 Gbps optical interface takes 800 ms of wire time',
                  detail: 'Transmission delay L_pkt/R dominates a 10 Gbps link',
                },
              ]}
              correctId="b"
              explanation="1 MB = 8,000,000 bits. If the tool sends only 1 MB and sits idle for 80 ms (0.08 s) waiting for an ACK, its maximum rate is 8,000,000 bits ÷ 0.08 s = 100,000,000 bits/s = 100 Mbps — leaving 99% of your 10 Gbps fiber idle! The pipe's Bandwidth–Delay Product is 10 Gbps × 0.08 s = 800 Mbits = 100 MB. To saturate the link, the tool must pipeline 100 MB of unacknowledged chunks in flight at once."
            />
          ),
          terms: ['Bandwidth-Delay Product (BDP)', 'In-Flight Window', 'Throughput', 'Long Fat Pipe'],
          notes: (
            <>
              <p>
                Walk through the numbers using the two formulas from Section 1.2.2: first, compute the{' '}
                <strong>Bandwidth–Delay Product</strong> of the pipe:{' '}
                <code>BDP = R × RTT = 10 × 10⁹ bps × 0.08 s = 8 × 10⁸ bits = 100 MB</code>. Second, compute
                the tool’s actual sending rate when it stops after <code>W = 1 MB = 8 × 10⁶ bits</code>:{' '}
                <code>W / RTT = 8 × 10⁶ ÷ 0.08 s = 100 Mbps</code> — just <strong>1%</strong> of the
                10 Gbps fiber!
              </p>
              <p>
                Whenever you see low throughput across a wide-area link with low packet loss, compute{' '}
                <code>BDP = R × RTT</code> first and compare it against how much unacknowledged data the
                sender keeps in flight — optical attenuation causes bit errors rather than throttling line
                rate by 90%, and serialization of 1 MB at 10 Gbps is only <code>0.8 ms</code>, not 800 ms.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
