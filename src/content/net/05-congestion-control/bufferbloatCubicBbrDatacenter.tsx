import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { CongestionControlLab } from './labs/CongestionControlLab';

function BufferbloatSvg() {
  return (
    <svg
      viewBox="0 0 780 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram of Bufferbloat showing a bulk TCP upload filling a giant 500 millisecond FIFO router buffer so interactive VoIP and SSH packets get trapped behind hundreds of queued packets"
    >
      {/* Background container */}
      <rect x="8" y="8" width="764" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left: Two Senders */}
      <rect x="24" y="34" width="144" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="96" y="56" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--accent)">
        Bulk Upload (TCP)
      </text>
      <text x="96" y="72" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        1,500 B packets · cwnd grows
      </text>
      <text x="96" y="84" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        until tail-drop occurs!
      </text>

      <rect x="24" y="114" width="144" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="96" y="136" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        VoIP / SSH / Game
      </text>
      <text x="96" y="152" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Tiny 64 B packets · needs
      </text>
      <text x="96" y="164" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &lt; 30 ms interactive RTT
      </text>

      {/* Arrows into Router */}
      <line x1="168" y1="63" x2="210" y2="95" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="206,89 216,98 204,99" fill="var(--accent)" />
      <line x1="168" y1="143" x2="210" y2="112" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="204,108 216,109 206,118" fill="var(--ok)" />

      {/* Bloated FIFO Router Buffer */}
      <rect x="218" y="32" width="374" height="142" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="405" y="52" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--danger)">
        Bloated Tail-Drop FIFO Queue (500 ms+ Buffer!)
      </text>

      {/* Queue Slots */}
      <rect x="232" y="68" width="346" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* 11 Bulk packets filling the queue from right (head) to left (tail) */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((idx) => (
        <rect
          key={idx}
          x={550 - idx * 25}
          y="74"
          width="20"
          height="32"
          rx="3"
          fill="var(--accent)"
          opacity={0.78 + (idx % 2) * 0.14}
        />
      ))}
      {/* Trapped VoIP packet at the very back! */}
      <rect x="240" y="74" width="28" height="32" rx="3" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="254" y="94" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">
        VoIP
      </text>

      {/* Tail Drop X */}
      <text x="234" y="132" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Tail (New arrivals wait 500 ms!)
      </text>
      <text x="576" y="132" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        Head (Drains @ 20 Mbps) →
      </text>

      {/* Danger callout inside router */}
      <rect x="232" y="142" width="346" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="405" y="158" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Loss-based TCP won’t slow down until the 500 ms queue fills!
      </text>

      {/* Bottleneck Link Out */}
      <line x1="592" y1="102" x2="646" y2="102" stroke="var(--border-strong)" strokeWidth="4" />
      <polygon points="643,95 656,102 643,109" fill="var(--border-strong)" />
      <text x="616" y="88" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        20 Mbps
      </text>
      <text x="616" y="122" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Base RTT=20ms
      </text>

      {/* Internet / Peer */}
      <rect x="658" y="64" width="98" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="707" y="96" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--text)">
        Internet
      </text>
      <text x="707" y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        RTT = 520 ms!
      </text>

      {/* Bottom Summary Bar */}
      <rect x="24" y="188" width="732" height="46" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="390" y="207" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--warn)">
        Jim Gettys (ACM Queue 2011): “Buffers are for absorbing temporary bursts — NOT for standing queues!”
      </text>
      <text x="390" y="224" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1.25 MB of cheap DRAM on a 20 Mbps residential uplink = 500 ms of pure queueing delay whenever a single cloud backup runs.
      </text>
    </svg>
  );
}

function CubicCurveSvg() {
  return (
    <svg
      viewBox="0 0 780 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="TCP CUBIC window growth curve W(t) = C(t - K)^3 + W_max showing fast concave recovery, flat plateau at W_max, and convex probing versus TCP Reno linear sawtooth"
    >
      <rect x="8" y="8" width="764" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Axes */}
      <line x1="64" y1="204" x2="740" y2="204" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="64" y1="204" x2="64" y2="26" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* W_max horizontal line (y = 84) */}
      <line x1="64" y1="84" x2="740" y2="84" stroke="var(--purple)" strokeWidth="1.3" strokeDasharray="5 3" />
      <text x="734" y="77" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--purple)">
        W_max (Window before last drop)
      </text>

      {/* 0.7 W_max line (y = 120) */}
      <line x1="64" y1="120" x2="210" y2="120" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <text x="58" y="123" textAnchor="end" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        0.7·W
      </text>
      <text x="58" y="87" textAnchor="end" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        W_max
      </text>
      <text x="58" y="144" textAnchor="end" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0.5·W
      </text>

      {/* Inflection point K vertical line (x = 410) */}
      <line x1="410" y1="36" x2="410" y2="204" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="410" y="218" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        t = K (Plateau Inflection)
      </text>

      {/* Drop event at x = 130 */}
      <line x1="130" y1="84" x2="130" y2="144" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <circle cx="130" cy="84" r="4" fill="var(--danger)" />
      <text x="130" y="218" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        t = 0 (Loss)
      </text>

      {/* Classic TCP Reno linear climb from 0.5 W_max (y=144) */}
      <line x1="130" y1="144" x2="670" y2="96" stroke="var(--text-faint)" strokeWidth="2" strokeDasharray="5 4" />
      <text x="546" y="128" fontSize="8.8" fontWeight="650" fill="var(--text-muted)">
        TCP Reno (+1 MSS/RTT: agonizingly slow!)
      </text>

      {/* CUBIC curve: drops from (130,84) to (130,120) [beta=0.7], concave up to plateau (410,84), then convex probe up to (650,36) */}
      <path
        d="M 74 96 L 130 84 L 130 120 C 175 88, 285 84, 410 84 C 520 84, 595 78, 658 34"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="3"
      />
      <circle cx="410" cy="84" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <circle cx="658" cy="34" r="4.5" fill="var(--danger)" />

      {/* Three Region Annotations */}
      <rect x="148" y="136" width="166" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="231" y="152" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--purple)">
        1. Concave Recovery (t &lt; K)
      </text>
      <text x="231" y="167" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Fast sprint back toward W_max
      </text>

      <rect x="330" y="34" width="160" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="50" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--ok)">
        2. Stable Plateau (t ≈ K)
      </text>
      <text x="410" y="63" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Zero slope = max utilization!
      </text>

      <rect x="520" y="148" width="206" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="623" y="164" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--accent)">
        3. Convex Probing (t &gt; K)
      </text>
      <text x="623" y="179" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Accelerates to claim freed 100G capacity
      </text>

      {/* Axis labels */}
      <text x="720" y="218" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Wall-clock time t →
      </text>
      <text
        x="20"
        y="116"
        textAnchor="middle"
        fontSize="9.2"
        fontWeight="700"
        fill="var(--text-muted)"
        transform="rotate(-90 20 116)"
      >
        cwnd W(t)
      </text>
    </svg>
  );
}

function KleinrockOperatingPointSvg() {
  return (
    <svg
      viewBox="0 0 780 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Kleinrock Optimal Operating Point showing Delivery Rate saturating at 1x BDP and Round-Trip Time rising linearly past 1x BDP until hitting the tail-drop cliff at BDP plus Buffer"
    >
      <rect x="8" y="8" width="764" height="248" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Three Vertical Regimes */}
      {/* 1. App-limited: x = 70..280 */}
      <rect x="70" y="24" width="210" height="196" fill="var(--accent)" opacity="0.05" />
      {/* 2. Bandwidth-limited (Queue growing): x = 280..590 */}
      <rect x="280" y="24" width="310" height="196" fill="var(--warn)" opacity="0.06" />
      {/* 3. Buffer-limited (Drop cliff): x = 590..736 */}
      <rect x="590" y="24" width="146" height="196" fill="var(--danger)" opacity="0.09" />

      {/* Top Panel: Delivery Rate (y = 32..114) */}
      <line x1="70" y1="114" x2="736" y2="114" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="70" y1="114" x2="70" y2="28" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="22" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)" transform="rotate(-90 22 72)">
        Delivery Rate
      </text>
      {/* BtlBw dashed line */}
      <line x1="70" y1="44" x2="736" y2="44" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 3" opacity="0.7" />
      <text x="64" y="47" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">BtlBw</text>
      {/* Throughput polyline */}
      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.8" points="70,114 280,44 730,44" />

      {/* Bottom Panel: RTT (y = 132..218) */}
      <line x1="70" y1="218" x2="736" y2="218" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="70" y1="218" x2="70" y2="132" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="22" y="176" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)" transform="rotate(-90 22 176)">
        Measured RTT
      </text>
      <text x="64" y="200" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">RTprop</text>
      {/* RTT polyline: flat at y=197 until x=280 (1x BDP), ramps linearly to y=140 at x=590 (BDP+B), flat at ceiling */}
      <polyline fill="none" stroke="var(--warn)" strokeWidth="2.8" points="70,197 280,197 590,140 730,140" />

      {/* Vertical Line: 1x BDP (Kleinrock's Knee) */}
      <line x1="280" y1="24" x2="280" y2="222" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <circle cx="280" cy="44" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <circle cx="280" cy="197" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />

      <rect x="170" y="54" width="220" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="280" y="70" textAnchor="middle" fontSize="9.3" fontWeight="800" fill="var(--ok)">
        BBR Target: Kleinrock’s Knee
      </text>
      <text x="280" y="84" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Inflight = 1× BDP (Max BW, Min RTT!)
      </text>

      {/* Vertical Line: BDP + B (Tail-Drop Cliff) */}
      <line x1="590" y1="24" x2="590" y2="222" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <circle cx="590" cy="44" r="5" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <circle cx="590" cy="140" r="5" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.5" />

      <rect x="466" y="54" width="248" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="590" y="70" textAnchor="middle" fontSize="9.3" fontWeight="800" fill="var(--danger)">
        Reno / CUBIC Target: The Cliff!
      </text>
      <text x="590" y="84" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Inflight = BDP + Buffer (Bufferbloat + Drops)
      </text>

      {/* Regime Footer Labels */}
      <text x="175" y="236" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        App-Limited (&lt; 1× BDP)
      </text>
      <text x="280" y="248" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        1× BDP = BtlBw × RTprop
      </text>
      <text x="435" y="236" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Bandwidth-Limited (Queue Growing)
      </text>
      <text x="590" y="248" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">
        BDP + B (Overflow)
      </text>
      <text x="664" y="236" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Packet Loss
      </text>
    </svg>
  );
}

function BbrStateMachineSvg() {
  return (
    <svg
      viewBox="0 0 780 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Google BBR 4-State Machine showing Startup, Drain, ProbeBW 8-cycle pacing gains, and periodic ProbeRTT every 10 seconds"
    >
      <defs>
        <marker id="bbrArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="bbrArrowOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="764" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* 1. STARTUP */}
      <rect x="24" y="42" width="164" height="106" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="106" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--purple)">
        1. STARTUP
      </text>
      <text x="106" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        pacing_gain = 2.89
      </text>
      <text x="106" y="100" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Doubles rate per RTT
      </text>
      <text x="106" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        (2 / ln 2) until BtlBw
      </text>
      <text x="106" y="128" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        plateaus for 3 RTTs
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1="188" y1="95" x2="218" y2="95" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#bbrArrow)" />

      {/* 2. DRAIN */}
      <rect x="224" y="42" width="144" height="106" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="296" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. DRAIN
      </text>
      <text x="296" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        pacing_gain = 0.35
      </text>
      <text x="296" y="100" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Inverse (1 / 2.89)
      </text>
      <text x="296" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        flushes queue built
      </text>
      <text x="296" y="128" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        during Startup to 1×BDP
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1="368" y1="95" x2="398" y2="95" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bbrArrowOk)" />

      {/* 3. PROBE_BW (Steady State ~98% of time) */}
      <rect x="404" y="28" width="212" height="134" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="510" y="50" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. PROBE_BW (~98% time)
      </text>
      <text x="510" y="68" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        8-RTT Cycle Gains:
      </text>
      <rect x="418" y="76" width="184" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="510" y="92" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        [1.25, 0.75, 1, 1, 1, 1, 1, 1]
      </text>
      <text x="510" y="118" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        +25% probes for higher BtlBw;
      </text>
      <text x="510" y="132" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        −25% drains any probe queue;
      </text>
      <text x="510" y="146" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        6 RTTs cruise cleanly at 1.0×!
      </text>

      {/* Bidirectional Arrows 3 <-> 4 */}
      <line x1="616" y1="76" x2="642" y2="76" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#bbrArrow)" />
      <line x1="646" y1="114" x2="620" y2="114" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bbrArrowOk)" />

      {/* 4. PROBE_RTT */}
      <rect x="648" y="42" width="110" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="703" y="64" textAnchor="middle" fontSize="10.8" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">
        4. PROBE_RTT
      </text>
      <text x="703" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        cwnd = 4 MSS
      </text>
      <text x="703" y="100" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Every 10 s for
      </text>
      <text x="703" y="114" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        200 ms (~2% BW)
      </text>
      <text x="703" y="128" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        to refresh RTprop
      </text>

      {/* Bottom Key Equation Bar */}
      <rect x="24" y="176" width="734" height="50" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="391" y="196" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
        pacing_rate = pacing_gain × max_window(BtlBw)   |   cwnd_cap = cwnd_gain × (BtlBw × min_window(RTprop))
      </text>
      <text x="391" y="214" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        BBR decouples sending rate (paced smoothly by the OS packet scheduler, next slide) from cwnd (safety cap against delayed/aggregated ACKs).
      </text>
    </svg>
  );
}

function IncastToRSvg() {
  return (
    <svg
      viewBox="0 0 780 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="TCP Incast 100-to-1 fan-in diagram showing 100 worker servers replying simultaneously into a single Top-of-Rack switch port buffer, causing microburst overflow and 200 millisecond RTO stalls on a 20 microsecond datacenter fabric"
    >
      <rect x="8" y="8" width="764" height="226" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left: 100 Worker Nodes Fan-in */}
      <rect x="22" y="24" width="166" height="150" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="105" y="44" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        100 Storage / AI Workers
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="36" y={54 + i * 24} width="138" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="105" y={66 + i * 24} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {i === 3 ? 'Worker #100 (64 KB)' : `Worker #${i + 1} (64 KB)`}
          </text>
          <line x1="188" y1={63 + i * 24} x2="240" y2="99" stroke="var(--accent)" strokeWidth="1.6" />
        </g>
      ))}
      <text x="105" y="164" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Synchronized 6.4 MB burst!
      </text>

      {/* Center: Shallow ToR Switch Egress Port */}
      <rect x="244" y="34" width="276" height="130" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="382" y="54" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--danger)">
        ToR Switch Shared Buffer
      </text>
      <text x="382" y="69" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shallow ASIC SRAM (~1–2 MB/port!)
      </text>

      {/* Overflowing queue visual */}
      <rect x="260" y="80" width="244" height="30" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <rect x="262" y="82" width="240" height="26" rx="3" fill="var(--danger)" opacity="0.82" />
      <text x="382" y="99" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="800" fill="#fff">
        100% FULL IN ~50 µs → TAIL DROPS!
      </text>

      <text x="382" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Tail packets lost → No 3 Dup ACKs!
      </text>
      <text x="382" y="143" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        (Small 64 KB response can’t clock 3 Dup ACKs)
      </text>

      {/* Arrow to Aggregator */}
      <line x1="520" y1="99" x2="560" y2="99" stroke="var(--border-strong)" strokeWidth="3.5" />
      <polygon points="557,93 568,99 557,105" fill="var(--border-strong)" />
      <text x="541" y="86" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        25–100G
      </text>

      {/* Right: Aggregator / Client */}
      <rect x="572" y="42" width="186" height="114" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="665" y="64" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--danger)">
        Aggregator Barrier
      </text>
      <text x="665" y="84" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        99 workers finish in 500 µs.
      </text>
      <text x="665" y="100" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Worker #73 suffers RTO!
      </text>
      <rect x="582" y="112" width="166" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="665" y="126" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--danger)">
        RTO = 200 ms vs 20 µs RTT
      </text>
      <text x="665" y="139" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">
        = 10,000× tail-latency cliff!
      </text>

      {/* Bottom Invariant */}
      <rect x="22" y="186" width="734" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="389" y="208" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Datacenter Paradox: WAN loss-based TCP reacts AFTER a drop — inside a 20 µs fabric, waiting for a drop is already 10,000× too late!
      </text>
    </svg>
  );
}

function DctcpMechanismSvg() {
  return (
    <svg
      viewBox="0 0 780 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="DCTCP mechanism showing instantaneous ECN marking at a shallow switch threshold K and proportional cwnd reduction based on the fraction alpha of ECN-marked packets"
    >
      <rect x="8" y="8" width="764" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left: Switch Instantaneous ECN Marking */}
      <rect x="22" y="22" width="352" height="184" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="198" y="42" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="var(--teal)">
        1. Switch: Instantaneous Marking at Shallow K
      </text>
      <text x="198" y="57" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Zero smoothing lag: if instant queue Q &gt; K → stamp IP ECN = CE (11)
      </text>

      {/* Queue Bar with threshold K */}
      <rect x="40" y="76" width="316" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {/* Packets below K (Unmarked green) */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={`ok-${i}`} x={46 + i * 26} y="82" width="22" height="32" rx="3" fill="var(--ok)" opacity="0.85" />
      ))}
      {/* Threshold K line */}
      <line x1="156" y1="68" x2="156" y2="128" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" />
      <text x="156" y="142" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--warn)">
        K &gt; (C·RTT)/7 (20@1G, 65@10G)
      </text>
      {/* Packets above K (Marked CE amber) */}
      {[0, 1, 2].map((i) => (
        <g key={`ce-${i}`}>
          <rect x={164 + i * 26} y="82" width="22" height="32" rx="3" fill="var(--warn)" />
          <text x={175 + i * 26} y="101" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">
            CE
          </text>
        </g>
      ))}
      {/* Plenty of headroom left! */}
      <text x="298" y="101" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Huge burst headroom!
      </text>
      <text x="198" y="168" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Classic RED averaged Q over time and reacted too slowly.
      </text>
      <text x="198" y="182" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        DCTCP marks <tspan fontWeight="700">zero-loss</tspan> early warnings in microseconds!
      </text>

      {/* Right: Sender Proportional Cut */}
      <rect x="394" y="22" width="364" height="184" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="576" y="42" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="var(--accent)">
        2. Sender: Proportional Reduction (Not Blunt 50%!)
      </text>

      {/* Comparison rows */}
      <rect x="410" y="58" width="332" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="422" y="75" fontSize="8.8" fontWeight="750" fill="var(--danger)">
        Standard TCP + ECN (RFC 3168):
      </text>
      <text x="422" y="92" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 CE mark OR 100 CE marks → cwnd ← 0.5 × cwnd (starves pipe!)
      </text>

      <rect x="410" y="112" width="332" height="78" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="422" y="130" fontSize="9" fontWeight="800" fill="var(--ok)">
        DCTCP Multi-Bit Extent Feedback (α ∈ [0, 1]):
      </text>
      <text x="422" y="148" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        α ← (1 − g)·α + g·F    (F = fraction of CE-marked bytes)
      </text>
      <text x="422" y="165" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        cwnd ← cwnd × (1 − α / 2)
      </text>
      <text x="422" y="181" fontSize="8.1" fill="var(--text-secondary)">
        Light congestion (α = 0.1) → gentle −5% trim; heavy (α = 1) → −50%!
      </text>
    </svg>
  );
}

function BufferSizingAndAqmSvg() {
  return (
    <svg
      viewBox="0 0 780 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Router buffer sizing comparison showing 1x BDP for a single TCP Reno flow versus BDP divided by square root of N for N unsynchronized core flows, alongside Tail-Drop FIFO versus CoDel versus FQ-CoDel per-flow isolation"
    >
      <rect x="8" y="8" width="764" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left Panel: Router Buffer Sizing Theory */}
      <rect x="20" y="20" width="332" height="174" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="186" y="39" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--accent)">
        1. How Big Should a Router Buffer Be?
      </text>

      {/* Rule 1: 1-Flow Rule */}
      <rect x="30" y="50" width="312" height="54" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="44" y="66" fontSize="8.8" fontWeight="800" fill="var(--warn)">
        Single Flow (1994 Rule): B = 1× BDP = C × RTT
      </text>
      <text x="44" y="81" fontSize="8" fill="var(--text-secondary)">
        1 Reno flow halves cwnd (2·BDP → 1·BDP) on drop;
      </text>
      <text x="44" y="94" fontSize="8" fill="var(--text-secondary)">
        needs 1× BDP buffer to keep link 100% busy while recovering.
      </text>

      {/* Rule 2: Stanford Appenzeller/McKeown Rule */}
      <rect x="30" y="114" width="312" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="44" y="131" fontSize="8.8" fontWeight="800" fill="var(--ok)">
        Stanford Core Rule (SIGCOMM 2004): B = BDP / √N
      </text>
      <text x="44" y="147" fontSize="8" fill="var(--text-secondary)">
        With N unsynchronized flows, sawtooth peaks average out
      </text>
      <text x="44" y="160" fontSize="8" fill="var(--text-secondary)">
        by the Central Limit Theorem: N = 10,000 flows → √N = 100
      </text>
      <text x="44" y="173" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        ⇒ 100× smaller buffer! (No 500 ms DRAM bloat needed!)
      </text>

      {/* Right Panel: FIFO vs CoDel vs FQ-CoDel */}
      <rect x="366" y="20" width="394" height="174" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="563" y="39" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--ok)">
        2. Queue Discipline: FIFO vs. CoDel vs. FQ-CoDel
      </text>

      {/* Row A: Tail-Drop FIFO */}
      <text x="380" y="61" fontSize="8.2" fontWeight="750" fill="var(--danger)">
        Tail-Drop FIFO
      </text>
      <rect x="466" y="48" width="214" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={`f-${i}`} x={656 - i * 24} y="52" width="18" height="14" rx="2" fill="var(--accent)" opacity="0.85" />
      ))}
      <rect x="478" y="52" width="24" height="14" rx="2" fill="var(--ok)" />
      <text x="490" y="62" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#fff">VoIP</text>
      <text x="748" y="62" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">
        500 ms!
      </text>

      {/* Row B: CoDel */}
      <text x="380" y="99" fontSize="8.2" fontWeight="750" fill="var(--warn)">
        CoDel (Sojourn)
      </text>
      <rect x="466" y="86" width="214" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--warn)" />
      {[0, 1].map((i) => (
        <rect key={`c-${i}`} x={656 - i * 24} y="90" width="18" height="14" rx="2" fill="var(--accent)" opacity="0.85" />
      ))}
      <rect x="602" y="90" width="24" height="14" rx="2" fill="var(--ok)" />
      <text x="614" y="100" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#fff">VoIP</text>
      <text x="536" y="100" textAnchor="middle" fontSize="7.3" fill="var(--warn)" fontWeight="700">
        Target ≤ 5 ms (drops stale)
      </text>
      <text x="748" y="100" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">
        ~5 ms
      </text>

      {/* Row C: FQ-CoDel */}
      <text x="380" y="144" fontSize="8.2" fontWeight="800" fill="var(--ok)">
        FQ-CoDel (DRR)
      </text>
      {/* Queue 1: Bulk */}
      <rect x="466" y="122" width="182" height="18" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {[0, 1, 2].map((i) => (
        <rect key={`fq-${i}`} x={626 - i * 22} y="125" width="17" height="12" rx="2" fill="var(--accent)" opacity="0.85" />
      ))}
      <text x="478" y="134" fontSize="7.2" fill="var(--text-muted)">Q₁: Bulk (CoDel)</text>
      {/* Queue 2: Sparse VoIP */}
      <rect x="466" y="146" width="182" height="18" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <rect x="616" y="149" width="26" height="12" rx="2" fill="var(--ok)" />
      <text x="629" y="158" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#fff">VoIP</text>
      <text x="478" y="158" fontSize="7.2" fontWeight="700" fill="var(--ok)">Q₂: Sparse (priority!)</text>
      {/* DRR Scheduler badge */}
      <rect x="656" y="124" width="44" height="38" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="678" y="141" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="var(--ok)">DRR</text>
      <text x="678" y="153" textAnchor="middle" fontSize="6.7" fill="var(--text-secondary)">1024 Qs</text>
      <text x="748" y="146" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--ok)">
        &lt; 1 ms!
      </text>

      <text x="563" y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Deficit Round-Robin (DRR) gives each flow an equal byte quantum; sparse flows jump ahead!
      </text>
    </svg>
  );
}

function BbrV1VsV3ShallowBufferSvg() {
  return (
    <svg
      viewBox="0 0 780 148"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of BBRv1 overflowing a shallow 0.5x BDP switch buffer and starving CUBIC versus BBRv2 and BBRv3 clamping inflight_hi to share bandwidth fairly with less than 1 percent packet loss"
    >
      <rect x="8" y="6" width="764" height="136" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left: BBRv1 Shallow Buffer Overflow */}
      <rect x="14" y="16" width="372" height="116" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="200" y="34" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--danger)">
        BBRv1 on Shallow 0.5× BDP Switch (Pipe + Buf = 1.5× BDP)
      </text>
      {/* Capacity bar */}
      <rect x="28" y="46" width="186" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="30" y="48" width="118" height="18" rx="3" fill="var(--accent)" opacity="0.22" />
      <text x="89" y="60" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">1× BDP Wire</text>
      <rect x="148" y="48" width="64" height="18" rx="3" fill="var(--warn)" opacity="0.3" />
      <text x="180" y="60" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--warn)">0.5× Buf</text>
      {/* Overflow beyond 1.5x BDP */}
      <rect x="218" y="46" width="154" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="295" y="60" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--danger)">
        2× BDP Cap → 15–20% Drops!
      </text>
      {/* Bandwidth share result */}
      <rect x="28" y="78" width="270" height="18" rx="3" fill="var(--danger)" opacity="0.82" />
      <text x="163" y="90" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#fff">
        BBRv1 ignores drops: grabs ~85% BW
      </text>
      <rect x="300" y="78" width="72" height="18" rx="3" fill="var(--purple)" opacity="0.82" />
      <text x="336" y="90" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#fff">
        CUBIC 15%
      </text>
      <text x="200" y="116" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Fixed cwnd_gain = 2 overflows shallow queues; CUBIC backs off repeatedly.
      </text>

      {/* Right: BBRv2 / BBRv3 with inflight_hi */}
      <rect x="394" y="16" width="372" height="116" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="580" y="34" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--ok)">
        BBRv2 / BBRv3: Clamps inflight_hi Below Overflow Cliff
      </text>
      {/* Capacity bar with inflight_hi clamp */}
      <rect x="408" y="46" width="194" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="410" y="48" width="126" height="18" rx="3" fill="var(--ok)" opacity="0.22" />
      <text x="473" y="60" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">1× BDP Wire</text>
      <rect x="536" y="48" width="40" height="18" rx="3" fill="var(--ok)" opacity="0.35" />
      <line x1="578" y1="42" x2="578" y2="72" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="670" y="60" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--ok)">
        inflight_hi (loss &gt; 2% / ECN)
      </text>
      {/* Fair 50/50 share */}
      <rect x="408" y="78" width="170" height="18" rx="3" fill="var(--ok)" opacity="0.88" />
      <text x="493" y="90" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#fff">
        BBRv3: ~50% BW (&lt;1% loss)
      </text>
      <rect x="582" y="78" width="170" height="18" rx="3" fill="var(--purple)" opacity="0.85" />
      <text x="667" y="90" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#fff">
        CUBIC: ~50% BW (Fair!)
      </text>
      <text x="580" y="116" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Leaves 2–15% buffer headroom &amp; probes gently (DOWN → CRUISE → REFILL → UP).
      </text>
    </svg>
  );
}

function SwiftDelayDecompSvg() {
  return (
    <svg
      viewBox="0 0 780 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Google Swift delay decomposition separating hardware-timestamped Fabric RTT from Receiver Host OS delay, alongside Sub-MSS pacing below 1 MSS to absorb 1000-to-1 Incast"
    >
      <defs>
        <marker id="swArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="8" y="6" width="764" height="164" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left: Swift Delay Decomposition */}
      <rect x="20" y="16" width="444" height="144" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="242" y="34" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="var(--accent)">
        1. Google Swift: Fabric RTT vs. Host Delay Decomposition
      </text>

      {/* Boxes: Sender NIC -> Fabric Switches -> Receiver NIC -> Host OS/CPU */}
      <rect x="32" y="48" width="76" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="70" y="66" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--accent)">Sender NIC</text>
      <text x="70" y="80" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">HW t_tx</text>

      <line x1="108" y1="70" x2="138" y2="70" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#swArrow)" />

      <rect x="142" y="48" width="100" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="192" y="66" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--purple)">Switch Fabric</text>
      <text x="192" y="80" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">ToR/Spine Qs</text>

      <line x1="242" y1="70" x2="272" y2="70" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#swArrow)" />

      <rect x="276" y="48" width="76" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="314" y="66" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--accent)">Recv NIC</text>
      <text x="314" y="80" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">HW t_rx</text>

      <line x1="352" y1="70" x2="374" y2="70" stroke="var(--warn)" strokeWidth="1.8" />

      <rect x="376" y="48" width="76" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="414" y="66" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--warn)">Host CPU</text>
      <text x="414" y="80" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">OS Rx Q</text>

      {/* Brackets underneath */}
      <rect x="32" y="102" width="320" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="192" y="116" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--purple)">
        Fabric RTT (NIC HW timestamps) → Fabric Loop (~25 µs target)
      </text>
      <rect x="358" y="102" width="94" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="405" y="116" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">
        Host Loop
      </text>

      <text x="242" y="146" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Two independent loops: a CPU GC pause at Host never fools the switch-fabric loop!
      </text>

      {/* Right: Sub-MSS Pacing */}
      <rect x="472" y="16" width="292" height="144" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="618" y="34" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="var(--ok)">
        2. Sub-MSS Pacing (cwnd &lt; 1 MSS)
      </text>
      <text x="618" y="51" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Classic TCP floor: cwnd ≥ 1 MSS → 1,000 workers
      </text>
      <text x="618" y="64" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        still burst 1,000 pkts = 1.5 MB simultaneously!
      </text>

      {/* Paced timeline */}
      <rect x="484" y="76" width="268" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="618" y="90" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--ok)">
        Swift: cwnd = 0.001..0.99 MSS ⇒ delay = RTT / cwnd
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={`sp-${i}`} x={506 + i * 50} y="96" width="16" height="10" rx="2" fill="var(--ok)" />
      ))}
      <text x="618" y="132" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Spreads 1,000-to-1 Incast packets cleanly over time
      </text>
      <text x="618" y="146" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--ok)">
        → Near-zero drops &amp; tail latency even at 1000:1 fan-in!
      </text>
    </svg>
  );
}

function L4sDualQAndAccEcnSvg() {
  return (
    <svg
      viewBox="0 0 780 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="L4S DualQ Coupled AQM isolating ECT(1) TCP Prague and BBRv3 flows into a 1 millisecond shallow queue alongside Accurate ECN RFC 9768 repurposing TCP AE, CWR, and ECE flags as a 3-bit CE counter plus AccECN TCP option"
    >
      <defs>
        <marker id="l4sOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="l4sAcc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="8" y="6" width="764" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left Panel: L4S DualQ Coupled AQM */}
      <rect x="20" y="16" width="388" height="194" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="214" y="35" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="var(--ok)">
        1. L4S DualQ Coupled AQM (RFC 9330 / RFC 9332)
      </text>

      {/* Classifier box */}
      <rect x="32" y="68" width="72" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="68" y="90" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--text)">IP ECN</text>
      <text x="68" y="103" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Classifier</text>
      <text x="68" y="118" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--purple)">ECT(1) vs 0</text>

      {/* Arrows to Dual Queues */}
      <line x1="104" y1="84" x2="140" y2="68" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#l4sOk)" />
      <line x1="104" y1="114" x2="140" y2="134" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#l4sAcc)" />

      {/* Top Queue: L4S Queue */}
      <rect x="144" y="48" width="176" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="232" y="63" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="var(--ok)">
        L4S Queue: ECT(1) = 01
      </text>
      <text x="232" y="76" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        TCP Prague / BBRv3-L4S · ~1 ms!
      </text>
      <text x="232" y="87" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Instant shallow CE ramp
      </text>

      {/* Bottom Queue: Classic Queue */}
      <rect x="144" y="116" width="176" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="232" y="131" textAnchor="middle" fontSize="8.3" fontWeight="800" fill="var(--accent)">
        Classic Queue: ECT(0) / 00
      </text>
      <text x="232" y="144" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        CUBIC / Reno · ~15–20 ms AQM
      </text>
      <text x="232" y="155" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Drop or classic CE mark
      </text>

      {/* Coupling Arrow */}
      <line x1="232" y1="116" x2="232" y2="94" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" />
      <rect x="150" y="96" width="164" height="16" rx="3" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="232" y="107" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">
        Coupled p_L = k·p_C (Fairness!)
      </text>

      {/* Scheduler out */}
      <rect x="330" y="70" width="66" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="363" y="94" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="var(--ok)">Priority</text>
      <text x="363" y="107" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">Scheduler</text>
      <text x="363" y="121" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">→ Wire</text>

      <text x="214" y="190" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Isolates L4S latency (~1 ms) while coupled marking prevents starving Classic CUBIC!
      </text>

      {/* Right Panel: AccECN (RFC 9768) Wire Feedback */}
      <rect x="420" y="16" width="340" height="194" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="590" y="35" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="var(--purple)">
        2. Why L4S Needs AccECN (RFC 9768) Feedback
      </text>

      {/* Problem box: RFC 3168 1-bit latch */}
      <rect x="434" y="45" width="312" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="446" y="59" fontSize="8" fontWeight="800" fill="var(--danger)">
        RFC 3168 1-Bit ECE Latch Fails Public-Internet L4S:
      </text>
      <text x="446" y="72" fontSize="7.3" fill="var(--text-secondary)">
        Reports only “≥1 CE/RTT” (can’t measure fraction α!);
      </text>
      <text x="446" y="83" fontSize="7.3" fill="var(--text-secondary)">
        DCTCP’s ACK-toggle also breaks under Wi-Fi ACK thinning.
      </text>

      {/* Solution: 3-bit ACE Header Counter */}
      <rect x="434" y="99" width="312" height="50" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="446" y="114" fontSize="8.1" fontWeight="800" fill="var(--purple)">
        AccECN Essential: 3-Bit TCP Flag Counter (ACE)
      </text>
      {/* 3 Bit boxes: AE | CWR | ECE */}
      <rect x="446" y="121" width="44" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="468" y="134" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--purple)">AE</text>
      <rect x="494" y="121" width="44" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="516" y="134" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--purple)">CWR</text>
      <rect x="542" y="121" width="44" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="564" y="134" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--purple)">ECE</text>
      <text x="596" y="134" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        = CE count mod 8 (0..7)
      </text>

      {/* Supplementary: TCP AccECN Option */}
      <rect x="434" y="157" width="312" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="446" y="172" fontSize="8" fontWeight="800" fill="var(--ok)">
        + Optional TCP AccECN Option (24-bit Byte Counters):
      </text>
      <text x="446" y="186" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Echoes exact [ECT(0), CE, ECT(1)] byte totals across ACK loss!
      </text>
    </svg>
  );
}

function DcqcnPfcBridgeSvg() {
  return (
    <svg
      viewBox="0 0 780 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="RoCEv2 DCQCN closed loop using shallow switch ECN marking and receiver Congestion Notification Packets to cut GPU NIC rates before PFC PAUSE deadlocks trigger"
    >
      <rect x="10" y="12" width="174" height="132" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="97" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Sender GPU NIC</text>
      <text x="97" y="54" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">RoCEv2 RDMA Write</text>
      <text x="97" y="74" textAnchor="middle" fontSize="8.6" className="mono" fill="var(--text)">400 Gbps / NIC</text>
      <rect x="18" y="90" width="158" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="97" y="107" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">On CNP: DCQCN Rate Cut</text>
      <text x="97" y="121" textAnchor="middle" fontSize="7.6" className="mono" fill="var(--text-muted)">R ← R(1 − α/2) in hardware</text>

      <line x1="184" y1="62" x2="262" y2="62" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="260,57 268,62 260,67" fill="var(--accent)" />
      <text x="226" y="54" textAnchor="middle" fontSize="8" className="mono" fill="var(--accent)">ECT(0)</text>

      <rect x="270" y="12" width="240" height="132" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="390" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">AI Fabric Switch Buffer</text>
      <rect x="286" y="46" width="208" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="390" y="61" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--teal)">1. Shallow ECN Threshold (K_min..K_max)</text>
      <text x="390" y="75" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">Marks CE before queue fills!</text>
      <rect x="286" y="90" width="208" height="42" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="390" y="107" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">2. Last Resort: L2 PFC PAUSE</text>
      <text x="390" y="121" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">Risk: Head-of-Line pause storms &amp; deadlock!</text>

      <line x1="510" y1="62" x2="588" y2="62" stroke="var(--warn)" strokeWidth="2.2" />
      <polygon points="586,57 594,62 586,67" fill="var(--warn)" />
      <text x="552" y="54" textAnchor="middle" fontSize="8" className="mono" fill="var(--warn)">ECN CE</text>

      <rect x="596" y="12" width="174" height="132" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="683" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">Receiver GPU NIC</text>
      <text x="683" y="56" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Sees IP ECN CE bit</text>
      <rect x="610" y="74" width="146" height="56" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="683" y="93" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">Emits CNP Frame</text>
      <text x="683" y="108" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">Congestion Notification Pkt</text>
      <text x="683" y="121" textAnchor="middle" fontSize="7.6" className="mono" fill="var(--text-muted)">back to Sender NIC</text>

      <path d="M 596 116 L 192 116" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" />
      <polygon points="194,111 184,116 194,121" fill="var(--purple)" />
    </svg>
  );
}

const BBR_LINUX_CODE = `# 1. Enable Fair Queue (fq) pacing qdisc + BBR congestion control
sudo sysctl -w net.core.default_qdisc=fq
sudo sysctl -w net.ipv4.tcp_congestion_control=bbr

# 2. Verify active qdisc on egress NIC (eth0)
tc -s qdisc show dev eth0
# qdisc fq 8001: root refcnt 2 limit 10000p flow_limit 100p buckets 1024

# 3. Inspect live BBR kernel telemetry on active TCP sockets
ss -ti dst 203.0.113.42
# ESTAB 0 0 10.0.1.5:443 203.0.113.42:51822
#   bbr wscale:7,7 rto:221 rtt:20.4/0.3 mss:1448 cwnd:220
#   bbr:(bw:100.2Mbps,mrtt:20.1,pacing_gain:1.25,cwnd_gain:2)
#   pacing_rate 125.2Mbps delivery_rate 99.8Mbps retrans:0/0`;

export const bufferbloatCubicBbrDatacenterTopic: Topic = {
  id: 'bufferbloat-cubic-bbr-datacenter',
  number: '5.2',
  title: 'Bufferbloat, AQM/ECN, CUBIC, BBR & Datacenter CC',
  summary:
    'Understand how oversized router queues create Bufferbloat, how CoDel/FQ-CoDel and ECN keep queues short, how Linux CUBIC and Google BBR scale across WANs, and how DCTCP, TIMELY, Swift, and L4S achieve microsecond datacenter and low-latency Internet queues.',
  status: 'ready',
  sections: [
    {
      id: 'bufferbloat-aqm-ecn-cubic',
      number: '5.2.1',
      title: 'Bufferbloat, AQM/ECN & TCP CUBIC',
      depth: 'mechanism',
      summary:
        'Diagnose Bufferbloat in oversized FIFO queues, derive router buffer sizing (BDP vs. BDP/√N), compare RED vs. CoDel/FQ-CoDel and RFC 3168 ECN signaling, and master Linux’s default TCP CUBIC curve.',
      prerequisites: [
        'Section 5.1.1–5.1.2 (AIMD, Slow Start, Reno sawtooth, Mathis limit, RTT unfairness)',
        'Chapter 3 (IPv4 DSCP/ECN & IPv6 Traffic Class header fields)',
      ],
      terms: [
        'Bufferbloat',
        'Tail Drop',
        'Router Buffer Sizing (BDP / √N)',
        'Active Queue Management (AQM)',
        'Random Early Detection (RED)',
        'CoDel',
        'Sojourn Time',
        'FQ-CoDel',
        'ECN (RFC 3168)',
        'TCP CUBIC',
      ],
      slides: [
        {
          id: 'bufferbloat-pathology',
          title: 'Bufferbloat: When Cheap Router RAM Destroys Latency',
          subtitle:
            'Loss-based TCP cannot detect congestion until a packet drops — so giving routers huge buffers doesn’t eliminate loss, it just adds 500 ms+ of standing delay!',
          tag: 'Latency Pathology',
          takeaway:
            'Any loss-based CC (Reno or CUBIC) relentlessly fills a shared First-In, First-Out (FIFO) buffer until tail-drop occurs; oversized buffers turn high-speed links into 500 ms+ lag traps for interactive traffic.',
          terms: ['Bufferbloat', 'Tail Drop', 'Standing Queue', 'FIFO Queue'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <BufferbloatSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                  borderLeft: '3px solid var(--danger)',
                }}
              >
                <strong>On-Canvas Terms:</strong> <strong>FIFO</strong> (<em>First-In, First-Out</em> — one shared single-line queue),{' '}
                <strong>VoIP</strong> (<em>Voice over IP</em> — real-time internet voice/video calls),{' '}
                <strong>SSH</strong> (<em>Secure Shell</em> — interactive remote terminal keystrokes), and{' '}
                <strong>DRAM</strong> (<em>Dynamic Random-Access Memory</em> — cheap bulk packet memory).
              </div>
            </div>
          ),
          references: [
            {
              label: 'Bufferbloat: Dark Buffers in the Internet',
              authors: 'Jim Gettys & Kathleen Nichols',
              venue: 'ACM Queue / Communications of the ACM',
              year: 2011,
              note: 'Coined “Bufferbloat” and exposed how oversized unmanaged FIFO buffers across modems, Wi-Fi APs, and OS NIC rings cripple interactive latency.',
            },
          ],
          notes: (
            <>
              <p>
                Hardware engineers in the 2000s noticed memory was cheap and thought: <em>“Packet drops are bad, so
                let’s put megabytes of RAM on every cable modem, Wi-Fi router, and cellular base station so they
                never drop packets!”</em>
              </p>
              <p>
                That intuition backfired catastrophically because of how <strong>loss-based TCP</strong> interacts
                with a single shared <strong>FIFO (First-In, First-Out)</strong> router queue (where every flow’s
                packets wait in one line, unlike the per-flow fair queueing we see next):
              </p>
              <ul>
                <li>
                  TCP keeps increasing <code>cwnd</code> every RTT until it sees a packet drop.
                </li>
                <li>
                  Therefore, a bigger FIFO buffer does <strong>not</strong> prevent packet drops — it simply forces
                  TCP to pump megabytes of excess packets into the router queue until the entire buffer fills up,
                  and <em>then</em> drops packets while maintaining a massive <strong>standing queue</strong>!
                </li>
                <li>
                  On a 20 Mbps uplink, a 1.25 MB buffer holds <code>(1.25 MB × 8) ÷ 20 Mbps = 500 ms</code> of
                  pure queueing delay. Every tiny SSH keystroke, DNS query, or Zoom audio frame gets stuck behind
                  half a second of bulk backup packets!
                </li>
              </ul>
              <Callout kind="pitfall" title="Bufferbloat Lives Inside Your Linux Kernel Too (BQL)">
                Bufferbloat doesn’t only happen in ISP modems — unthrottled host NIC TX rings used to queue
                hundreds of milliseconds of packets inside the sender’s own OS! Linux added{' '}
                <strong>Byte Queue Limits (BQL)</strong> and <code>TCP Small Queues (TSQ)</code> to cap in-host
                queued bytes to just enough to keep the NIC busy (~1–2 ms).
              </Callout>
            </>
          ),
        },
        {
          id: 'buffer-sizing-and-aqm',
          title: 'Router Buffer Sizing (BDP / √N) & AQM (RED → CoDel → FQ-CoDel)',
          subtitle:
            'How big should a router buffer actually be — and how do CoDel and FQ-CoDel bound queueing delay without fragile manual knobs?',
          tag: 'Buffer Theory & AQM',
          fragments: 2,
          takeaway:
            'A single Reno flow needs 1× BDP of buffer, while N unsynchronized core flows need only BDP / √N; CoDel bounds queue sojourn time (target = 5 ms) and FQ-CoDel isolates sparse interactive flows to < 1 ms.',
          terms: [
            'Router Buffer Sizing (BDP / √N)',
            'Active Queue Management (AQM)',
            'Random Early Detection (RED)',
            'CoDel',
            'Sojourn Time',
            'FQ-CoDel',
            'Deficit Round-Robin (DRR)',
          ],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <BufferSizingAndAqmSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.16rem' }}>
                      1. Random Early Detection (RED) → CoDel (2012)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>AQM</strong> (<em>Active Queue Management</em> — proactive router queue signaling before overflow) began with{' '}
                      <strong>RED (Random Early Detection, 1993)</strong>, which dropped packets probabilistically by average{' '}
                      <em>queue byte count</em> — notoriously fragile when link speeds shift (e.g., Wi-Fi jumping
                      5–500 Mbps). <strong>CoDel (Controlled Delay)</strong> stamps every arriving packet and measures
                      its <strong>sojourn time</strong> (actual wait in queue): if minimum sojourn stays{' '}
                      <code>&gt; 5 ms</code> for <code>100 ms</code>, CoDel drops/marks at dequeue — self-tuning at any
                      link rate!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.16rem' }}>
                      2. FQ-CoDel (RFC 8290) — Per-Flow Isolation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>FQ-CoDel</strong> (<em>Fair Queueing Controlled Delay</em>) hashes each 5-tuple flow into 1,024 separate queues served by{' '}
                      <strong>DRR (Deficit Round-Robin</strong> — giving each active queue an equal byte quantum per turn),
                      running CoDel per queue. <strong>Sparse flows</strong> (non-queue-building interactive traffic
                      like DNS, SSH, VoIP) send &lt; 1 quantum and jump to the front with <strong>&lt; 1 ms wait</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Sizing Router Buffers',
              authors: 'Guido Appenzeller, Isaac Keslassy & Nick McKeown',
              venue: 'ACM SIGCOMM',
              year: 2004,
              note: 'Proved via the Central Limit Theorem that core routers carrying N unsynchronized TCP flows need only B = BDP / √N buffer rather than 1× BDP.',
            },
            {
              label: 'Random Early Detection Gateways for Congestion Avoidance',
              authors: 'Sally Floyd & Van Jacobson',
              venue: 'IEEE/ACM Transactions on Networking',
              year: 1993,
              note: 'Introduced Active Queue Management (AQM) to break global TCP synchronization before tail-drop overflow.',
            },
            {
              label: 'Controlling Queue Delay (CoDel)',
              authors: 'Kathleen Nichols & Van Jacobson',
              venue: 'ACM Queue',
              year: 2012,
              note: 'Replaced fragile queue-length AQM (RED) with parameterless sojourn-time queue control.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Deriving the Two Router Buffer Sizing Rules:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why 1 Reno flow needs <code>B = 1× BDP</code> (Villamizar &amp; Song, 1994):</strong> When a
                  single Reno flow fills a pipe + buffer of <code>2× BDP</code> and suffers a drop, it halves{' '}
                  <code>cwnd</code> to <code>1× BDP</code>. While it pauses waiting for half its window to drain, the{' '}
                  <code>1× BDP</code> queued inside the router keeps the bottleneck link draining at 100% until
                  inflight reaches <code>1× BDP</code> — zero idle time!
                </li>
                <li>
                  <strong>Why <code>N</code> core flows only need <code>B = BDP / √N</code> (Appenzeller, Keslassy
                  &amp; McKeown, SIGCOMM 2004):</strong> When <code>N</code> independent, unsynchronized TCP flows
                  share a core link, their individual sawtooth drops occur at random times. By the Central Limit
                  Theorem, the standard deviation of aggregate window sum scales as <code>1 / √N</code> — so a 10 Gbps
                  core router carrying 10,000 flows needs only <code>1/100th</code> of the BDP (~2.5 ms instead of
                  250 ms)!
                </li>
              </ul>
              <p>
                <strong>Good queue vs. bad queue in CoDel:</strong> A short microburst that drains completely within a
                few milliseconds is a <em>good queue</em> (keeps the link full). A persistent standing queue whose
                minimum sojourn time stays above <code>target = 5 ms</code> across an entire{' '}
                <code>interval = 100 ms</code> window is a <em>bad queue</em> — CoDel drops/marks at dequeue, ramping
                frequency as <code>interval / √count</code> until sojourn falls back below 5 ms.
              </p>
              <Callout kind="production" title="FQ-CoDel & CAKE Are Linux’s Modern Defaults">
                Most modern Linux distributions (via <code>systemd</code>) and OpenWrt routers default to{' '}
                <code>fq_codel</code> (or <code>cake</code> — <em>Common Applications Kept Enhanced</em>, an evolved
                home-WAN shaper combining FQ-CoDel with per-host fairness and ISP framing compensation), cutting
                loaded latency under heavy uploads from 500+ ms down to &lt; 10 ms automatically.
              </Callout>
            </>
          ),
        },
        {
          id: 'ecn-rfc3168-signaling',
          title: 'Explicit Congestion Notification (ECN, RFC 3168)',
          subtitle:
            'Why drop a perfectly good packet just to signal a rising queue? ECN lets routers stamp 2 IP header bits so TCP backs off with zero packet loss.',
          tag: 'Zero-Drop Signaling',
          takeaway:
            'RFC 3168 ECN replaces packet drops with a 4-step IP-to-TCP feedback loop: Sender marks ECT(0) → Congested router stamps CE (11) → Receiver echoes TCP ECE → Sender trims cwnd once per RTT and replies CWR.',
          terms: ['ECN (RFC 3168)', 'ECT(0)', 'Congestion Experienced (CE)', 'ECE / CWR Flags'],
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <BitField
                title="ECN Signaling Bits (IPv4 DSCP/ECN & IPv6 Traffic Class + TCP Flags)"
                wordWidthLabel="IP ECN [1:0] + TCP Flags"
                defaultSelectedId="ce"
                segments={[
                  {
                    id: 'not-ect',
                    bits: 'IP 00',
                    name: 'Not-ECT',
                    value: '00',
                    tone: 'default',
                    description: 'Endpoints do not support ECN (Explicit Congestion Notification); DSCP (Differentiated Services Code Point, 6-bit IP QoS priority field) occupies the upper 6 bits of the same byte. Routers must drop Not-ECT packets.',
                    hardwareEffect: 'Standard tail-drop or AQM packet drop behavior.',
                  },
                  {
                    id: 'ect0',
                    bits: 'IP 10',
                    name: 'ECT(0)',
                    value: '10',
                    tone: 'accent',
                    description: 'ECN-Capable Transport codepoint 0 (Classic RFC 3168 TCP). Tells routers: “Stamp CE instead of dropping me!”',
                    hardwareEffect: 'Router rewrites 10 → 11 (CE) when AQM threshold trips.',
                  },
                  {
                    id: 'ect1',
                    bits: 'IP 01',
                    name: 'ECT(1)',
                    value: '01',
                    tone: 'purple',
                    description: 'ECN-Capable Transport codepoint 1 in RFC 3168 (later repurposed for ultra-low-latency L4S queues in Sec. 5.2.3).',
                    hardwareEffect: 'Classic routers treat ECT(1) identically to ECT(0) and mark 11 (CE).',
                  },
                  {
                    id: 'ce',
                    bits: 'IP 11',
                    name: 'CE',
                    value: '11',
                    tone: 'danger',
                    description: 'Congestion Experienced! Stamped in-flight by a congested AQM router instead of dropping the packet.',
                    hardwareEffect: 'Receiver delivers payload with zero HoL (Head-of-Line) blocking stall and echoes TCP ECE = 1.',
                  },
                  {
                    id: 'ece',
                    bits: 'TCP',
                    name: 'ECE / CWR',
                    value: 'Flags',
                    tone: 'ok',
                    description: 'Receiver latches ECE (ECN-Echo) on ACKs until Sender cuts cwnd once per RTT and replies CWR (Congestion Window Reduced).',
                    hardwareEffect: 'Clean zero-drop congestion backoff — zero retransmission stall!',
                  },
                ]}
              />

              <SequenceDiagram
                title="4-Step RFC 3168 ECN Zero-Drop Feedback Loop"
                actors={[
                  { id: 'sender', label: 'TCP Sender', sublabel: 'cwnd owner' },
                  { id: 'router', label: 'AQM Router', sublabel: 'CoDel / RED' },
                  { id: 'recv', label: 'TCP Receiver', sublabel: 'ACK echoer' },
                ]}
                steps={[
                  {
                    from: 'sender',
                    to: 'router',
                    label: '1. Data [IP: ECT(0) = 10]',
                    detail: 'After negotiating ECN in the TCP 3-Way Handshake, the sender marks outgoing IP packets ECT(0) (10) so routers know it understands ECN.',
                    cost: '0 drops',
                    kind: 'normal',
                  },
                  {
                    from: 'router',
                    to: 'recv',
                    label: '2. Rewrite IP: 10 → 11 (CE)',
                    detail: 'Queue sojourn exceeds AQM target (e.g. CoDel > 5 ms). Instead of dropping the packet, the router stamps IP ECN = 11 (CE) and forwards it intact!',
                    cost: 'Zero loss!',
                    kind: 'fault',
                  },
                  {
                    from: 'recv',
                    to: 'sender',
                    label: '3. ACK [TCP: ECE = 1]',
                    detail: 'Receiver delivers the payload to the app immediately (no missing gap or Head-of-Line [HoL] blocking stall) and latches TCP ECE = 1 on returning ACKs.',
                    cost: '1-bit latch',
                    kind: 'return',
                  },
                  {
                    from: 'sender',
                    to: 'recv',
                    label: '4. Data [TCP: CWR = 1]',
                    detail: 'Sender halves cwnd (or ×0.7 in CUBIC) at most once per RTT and sets TCP CWR = 1 on the next segment so the receiver clears ECE.',
                    cost: 'Smooth cut',
                    kind: 'normal',
                  },
                ]}
              />
            </div>
          ),
          references: [
            {
              label: 'RFC 3168 — The Addition of Explicit Congestion Notification (ECN) to IP',
              authors: 'K. Ramakrishnan, S. Floyd & D. Black',
              venue: 'IETF Standards Track',
              year: 2001,
              note: 'Standardized the 2-bit IP ECN field (in IPv4 DSCP/ECN and IPv6 Traffic Class) and TCP ECE/CWR feedback flags.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Why ECN is strictly better than packet drops for latency-sensitive flows:</strong>
              </p>
              <p>
                When an AQM router drops a packet to tell TCP to slow down, the receiver must buffer out-of-order
                subsequent segments for an entire RTT while waiting for the Fast Retransmit to fill the hole
                (head-of-line blocking, Ch. 4) — or worse, suffer a 200 ms RTO if the dropped packet was at the tail of
                a short RPC response. With <strong>ECN</strong>, the packet arrives intact, the application gets its
                bytes immediately, and the sender still receives the congestion signal and trims <code>cwnd</code>!
              </p>
              <Callout kind="pitfall" title="RFC 3168’s 1-Bit Limitation & Linux sysctl net.ipv4.tcp_ecn (0 / 1 / 2)">
                Notice Step 3 carefully: RFC 3168’s <code>ECE</code> flag is a <strong>1-bit binary latch</strong>.
                Whether the router marked <em>1 packet</em> or <em>100 packets</em> with <code>CE</code> in an RTT, the
                sender only knows “at least one mark occurred” and reacts with a full loss-equivalent cut (×0.5 in
                Reno, ×0.7 in CUBIC). On Linux, configure{' '}
                <code>net.ipv4.tcp_ecn</code> carefully: <code>0</code> disables ECN completely, <code>1</code>{' '}
                actively negotiates ECN on both outbound and inbound SYNs (dangerous behind legacy firewalls that drop
                ECN SYN flags), and <code>2</code> (the Linux default) safely accepts ECN when requested by peers
                without initiating it outbound. In Section 5.2.3, we see how <strong>DCTCP</strong> and{' '}
                <strong>AccECN (RFC 9768)</strong> upgrade ECN into multi-bit proportional feedback!
              </Callout>
            </>
          ),
        },
        {
          id: 'tcp-cubic',
          title: 'TCP CUBIC: Linux’s Default Since Kernel 2.6.19',
          subtitle:
            'How do you saturate a 10–100 Gbps fat pipe without taking 71 minutes to recover from a single packet loss — and without Reno’s severe RTT bias?',
          tag: 'Linux Default',
          fragments: 2,
          takeaway:
            'TCP CUBIC replaces Reno’s RTT-clocked linear climb with a wall-clock cubic curve W(t) = C(t − K)³ + W_max (β = 0.7), recovering a 10 Gbps × 100 ms link in ~40 s vs. Reno’s 71 minutes (107× faster!).',
          terms: ['TCP CUBIC', 'Concave–Convex Window', 'RTT-Independent Growth'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <CubicCurveSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.14rem' }}>
                      CUBIC Equation (RFC 9438) &amp; 10 Gbps Worked Example
                    </div>
                    <MathFormula
                      tex="W(t) = C(t - K)^3 + W_{\max}, \quad K = \sqrt[3]{\frac{W_{\max}(1 - \beta)}{C}}"
                      display
                    />
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      With <code>β = 0.7</code>, <code>C = 0.4</code> on our Mathis <strong>10 Gbps × 100 ms</strong>{' '}
                      link (<code>W_max = 85,600 MSS</code>):{' '}
                      <code>K = ∛(85,600 × 0.3 / 0.4) = ∛64,200 ≈ </code>
                      <strong style={{ color: 'var(--ok)' }}>40.0 s</strong> vs. Reno’s{' '}
                      <strong style={{ color: 'var(--danger)' }}>71 min (4,280 s)</strong> — a{' '}
                      <strong>107× recovery speedup!</strong>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.14rem' }}>
                      Why CUBIC Beat Reno — and What It Still Can’t Fix
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', lineHeight: 1.46, color: 'var(--text-secondary)' }}>
                      <li><strong>Scales to 100 Gbps:</strong> Convex growth probes huge newly freed pipes in seconds instead of hours.</li>
                      <li><strong>Better RTT Fairness:</strong> Because <code>W(t)</code> uses wall-clock seconds <code>t</code> (not RTT count), short- and long-RTT flows grow at the same window pace!</li>
                      <li><strong>Remaining Flaw:</strong> CUBIC is still <em>loss-based</em> — it still fills bloated buffers to 100% and still collapses under 1% wireless loss!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'CUBIC: A New TCP-Friendly High-Speed TCP Variant',
              authors: 'Sangtae Ha, Injong Rhee & Lisong Xu',
              venue: 'ACM SIGOPS Operating Systems Review',
              year: 2008,
              note: 'Became the default congestion control in Linux (2.6.19+), Windows, and macOS; standardized in RFC 9438 (2023).',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Intuition behind the cubic shape:</strong> When a drop happens at <code>W_max</code>, we
                already know the network bottleneck was right around <code>W_max</code> a moment ago!
              </p>
              <ul>
                <li>
                  <strong>Fast concave climb (<code>t &lt; K</code>):</strong> Right after cutting to{' '}
                  <code>0.7 × W_max</code>, we are safely below capacity, so CUBIC climbs aggressively at first
                  and gradually slows down as it approaches <code>W_max</code>.
                </li>
                <li>
                  <strong>Flat plateau (<code>t ≈ K</code>):</strong> Right around <code>W_max</code>, the
                  derivative <code>dW/dt = 3C(t − K)² ≈ 0</code>! The flow lingers near peak bottleneck
                  utilization without provoking immediate drops.
                </li>
                <li>
                  <strong>Aggressive convex probe (<code>t &gt; K</code>):</strong> If no drop occurs past{' '}
                  <code>K</code>, another competing flow probably finished and freed up bandwidth — so CUBIC
                  accelerates cubically upward to seize the newly open capacity!
                </li>
              </ul>
              <Callout kind="production" title="TCP-Friendly Region & HyStart++">
                On short-RTT / low-BDP links where classic Reno would actually grow faster than the cubic curve,
                CUBIC explicitly computes Reno’s equivalent window <code>W_est(t)</code> and takes{' '}
                <code>max(W_cubic(t), W_est(t))</code> so it never underperforms Reno. Linux CUBIC also runs{' '}
                <strong>HyStart++</strong> (Hybrid Slow Start, RFC 9406) to exit Slow Start early when RTT delay
                spikes, preventing massive initial overshoots.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-5-2-1',
          title: 'Mechanism Check: Bufferbloat, CoDel & TCP CUBIC',
          subtitle: 'Diagnose why upgrading a router’s RAM worsens video calls and how FQ-CoDel + ECN fix it.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A home router on a 50 Mbps cable uplink has a 4 MB FIFO buffer. Whenever a laptop runs an iCloud backup using Linux TCP CUBIC, Zoom video calls from another laptop on the same Wi-Fi freeze with 650 ms RTT spikes — even though the 50 Mbps link has zero errors."
              prompt="Why does TCP CUBIC cause 650 ms RTT spikes here, and why does replacing the FIFO queue with FQ-CoDel + ECN solve the problem?"
              options={[
                {
                  id: 'a',
                  label: 'CUBIC fills 4 MB (640 ms) before dropping; FQ-CoDel bounds delay and isolates Zoom',
                  detail: 'Bounding sojourn time + per-flow isolation eliminates standing queues.',
                },
                {
                  id: 'b',
                  label: 'CUBIC’s cubic curve overflows only when RTT < 5 ms; adding more router RAM fixes it',
                  detail: 'Larger FIFO buffers absorb cubic bursts without queueing delay.',
                },
                {
                  id: 'c',
                  label: 'RFC 3168 ECN doubles uplink capacity to 100 Mbps by compressing IPv4/TCP headers',
                  detail: 'Explicit Congestion Notification expands physical channel capacity.',
                },
                {
                  id: 'd',
                  label: 'CUBIC resets cwnd to 1 MSS on every ACK, forcing Zoom UDP into Slow Start delays',
                  detail: 'Slow Start affects all UDP VoIP packets on the same router.',
                },
              ]}
              correctId="a"
              explanation="4 MB = 32 Mbits; on a 50 Mbps uplink, filling that unmanaged FIFO buffer adds 32 / 50 = 640 ms of pure queueing delay! Because CUBIC is loss-based, it deliberately drives the queue to 100% full (and β = 0.7 keeps 70% full even after a drop). FQ-CoDel isolates Zoom’s sparse packets into a separate queue with sub-millisecond priority AND caps CUBIC’s standing queue sojourn time to ~5 ms — using ECN CE marks to throttle CUBIC cleanly with zero packet drops."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the numbers and both mechanisms in this check:
              </p>
              <ol>
                <li>
                  <strong>Why CUBIC creates a 640 ms standing queue:</strong> Convert the router’s buffer to bits:{' '}
                  <code>4 MB = 4 × 8 = 32 Mbits</code>. On a <code>50 Mbps</code> uplink, draining 32 Mbits takes{' '}
                  <code>32 / 50 = 0.64 s = 640 ms</code> (plus ~10 ms base wire propagation = ~650 ms total RTT!).
                  Because CUBIC is loss-based and cuts by <code>β = 0.7</code> instead of <code>0.5</code>, its
                  standing queue actually oscillates between <strong>70% and 100%</strong> of that bloated 4 MB buffer
                  (448–640 ms) whenever the iCloud backup runs!
                </li>
                <li>
                  <strong>How FQ-CoDel + ECN eliminates the freeze:</strong> <strong>FQ-CoDel</strong> hashes the
                  iCloud TCP upload and Zoom UDP video packets into separate per-flow queues using{' '}
                  <strong>Deficit Round-Robin (DRR)</strong>, so Zoom’s sparse frames jump straight to the front in{' '}
                  <code>&lt; 1 ms</code>. Meanwhile, CoDel tracks packet sojourn time in CUBIC’s queue and stamps{' '}
                  <strong>ECN CE</strong> marks the moment minimum sojourn stays above <code>5 ms</code>, keeping
                  CUBIC’s queue tiny with zero packet drops.
                </li>
                <li>
                  <strong>Why the other choices fail:</strong> Adding router RAM (b) worsens Bufferbloat; ECN (c)
                  signals queue depth, not link compression; and Slow Start (d) is per-TCP-flow, not applied to UDP
                  Zoom packets.
                </li>
              </ol>
              <p>
                AQM (CoDel / FQ-CoDel) attacks Bufferbloat from the <strong>network side</strong>; in the next
                section, we see how <strong>Google BBR</strong> attacks Bufferbloat from the{' '}
                <strong>sender side</strong> without needing router upgrades!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'google-bbr-internals',
      number: '5.2.2',
      title: 'Google BBR: Model-Based Congestion Control',
      depth: 'internals',
      summary:
        'Master Kleinrock’s optimal operating point, BBR’s 4-state machine (Startup, Drain, ProbeBW, ProbeRTT), Linux fq pacing & ss -ti internals, BBRv1→BBRv2/v3 evolution, and experiment live in the Reno/CUBIC/BBR simulator.',
      prerequisites: [
        'Section 5.2.1 (Bufferbloat, loss-based CC limits, CUBIC)',
        'Chapter 1 (BDP = Bandwidth × RTT)',
      ],
      terms: [
        'Google BBR',
        'BtlBw',
        'RTprop',
        'Kleinrock’s Optimal Operating Point',
        'Jaffe’s Uncertainty Principle',
        'Packet Pacing',
        'fq Qdisc',
        'Startup / Drain / ProbeBW / ProbeRTT',
        'BBRv2 / BBRv3',
      ],
      slides: [
        {
          id: 'kleinrock-operating-point',
          title: 'Kleinrock’s Optimal Operating Point: The Knee vs. The Cliff',
          subtitle:
            'Loss-based TCP equates “congestion” with “full buffer overflow.” Cardwell et al. (ACM Queue 2016) asked: why wait for the cliff when physics defines an exact optimal knee?',
          tag: 'Paradigm Shift',
          fragments: 2,
          takeaway:
            'Kleinrock (1979) proved optimal throughput + minimum delay occurs at Inflight = 1× BDP = BtlBw × RTprop; BBR estimates BtlBw from ACK delivery rate and alternates probing due to Jaffe’s Uncertainty Principle.',
          terms: ['Google BBR', 'BtlBw', 'RTprop', 'Kleinrock’s Optimal Operating Point', 'Jaffe’s Uncertainty Principle'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <KleinrockOperatingPointSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.42rem 0.72rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  borderLeft: '3px solid var(--ok)',
                }}
              >
                <strong>BBR</strong> (<em>Bottleneck Bandwidth and Round-trip propagation time</em>) models two physical path limits:{' '}
                <strong>BtlBw</strong> (<em>Bottleneck Bandwidth</em> — rate of the narrowest link) and{' '}
                <strong>RTprop</strong> (<em>Round-Trip Propagation Time</em> — baseline RTT when every queue is empty).
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.14rem' }}>
                      How <span style={{ textTransform: 'none' }}>BBR</span> Measures <span style={{ textTransform: 'none' }}>BtlBw</span> (ACK Delivery Rate)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      BBR does <em>not</em> measure local send rate — it computes{' '}
                      <code>delivery_rate = Δdelivered / Δt</code> clocked by returning ACKs, taking the running{' '}
                      <code>max</code> over 10 RTTs and ignoring <strong>app-limited</strong> intervals (when the app
                      wasn’t sending enough to fill the pipe).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.7rem', borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.14rem' }}>
                      Jaffe’s Uncertainty Principle (1981)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      You cannot measure <code>BtlBw</code> and <code>RTprop</code> simultaneously: filling the pipe to
                      probe <code>BtlBw</code> risks creating a queue that hides <code>RTprop</code>; draining queues
                      to probe <code>RTprop</code> under-utilizes <code>BtlBw</code> → BBR must alternate{' '}
                      <strong>ProbeBW</strong> and <strong>ProbeRTT</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'BBR: Congestion-Based Congestion Control',
              authors: 'Neal Cardwell, Yuchung Cheng, C. Stephen Gunn, Soheil Hassas Yeganeh & Van Jacobson',
              venue: 'ACM Queue / Communications of the ACM',
              year: 2016,
              note: 'Replaced loss-based control with an explicit online model of Bottleneck Bandwidth (BtlBw) and Round-trip Propagation time (RTprop); deployed across Google.com and YouTube.',
            },
          ],
          notes: (
            <>
              <p>
                Every network path is governed by just <strong>two physical parameters</strong>:
              </p>
              <ul>
                <li>
                  <strong><code>BtlBw</code> (Bottleneck Bandwidth):</strong> The bit rate of the narrowest link
                  along the path — caps maximum delivery rate.
                </li>
                <li>
                  <strong><code>RTprop</code> (Round-Trip Propagation Time):</strong> The minimum round-trip flight
                  time when every router queue along the path is completely empty.
                </li>
              </ul>
              <p>
                Look at the two curves as a sender increases bytes in flight:
              </p>
              <ol>
                <li>
                  <strong>0 → 1× BDP (App-limited):</strong> Sending more bytes increases delivery rate linearly
                  while RTT stays flat at <code>RTprop</code> (zero queue).
                </li>
                <li>
                  <strong>At 1× BDP (Kleinrock’s Knee):</strong> The bottleneck pipe is 100% full AND the router
                  queue is still 0 bytes! Throughput = <code>BtlBw</code>, RTT = <code>RTprop</code>.
                </li>
                <li>
                  <strong>1× BDP → BDP + B (The Cliff):</strong> Sending more bytes adds <em>zero</em> extra
                  throughput — every extra byte just sits in the router buffer, driving RTT linearly upward until
                  the buffer overflows!
                </li>
              </ol>
              <Callout kind="invariant" title="Why Returning ACKs Measure Bottleneck Rate Accurately">
                Even if a sender blasts a 10 Gbps burst onto its local NIC, packets emerge from a 100 Mbps bottleneck
                router spaced out at 100 Mbps — so the receiver’s ACKs return spaced at 100 Mbps! Tracking{' '}
                <code>Δdelivered / Δt</code> across each ACK interval (ignoring samples flagged{' '}
                <code>is_app_limited</code> when the application socket buffer went empty) directly reveals{' '}
                <code>BtlBw</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'bbr-four-state-machine',
          title: 'BBR’s 4-State Machine: Startup → Drain → ProbeBW ↔ ProbeRTT',
          subtitle:
            'How BBR continuously estimates max(BtlBw) over 10 RTTs and min(RTprop) over 10 seconds while pacing packets smoothly onto the wire.',
          tag: 'Protocol Internals',
          takeaway:
            'BBR spends ~98% of its life in ProbeBW cycling pacing_gain [1.25, 0.75, 1×6] to track bandwidth changes, pausing 200 ms every 10 s in ProbeRTT to keep its RTprop floor fresh.',
          terms: ['Startup / Drain / ProbeBW / ProbeRTT', 'pacing_gain', 'cwnd_gain'],
          visual: <BbrStateMachineSvg />,
          notes: (
            <>
              <p>
                <strong>How each state works under the hood:</strong>
              </p>
              <ul>
                <li>
                  <strong>1. Startup:</strong> Exponentially probes capacity with{' '}
                  <code>pacing_gain = 2 / ln 2 ≈ 2.89</code> (doubling delivery rate each RTT like Slow Start).
                  Unlike TCP Slow Start, Startup does <em>not</em> wait for a packet drop to exit! It exits the
                  moment estimated <code>BtlBw</code> fails to grow by ≥ 25% for 3 consecutive RTTs (meaning the
                  bottleneck pipe is full and a ~2× BDP queue just formed).
                </li>
                <li>
                  <strong>2. Drain:</strong> Immediately drops <code>pacing_gain = 1 / 2.89 ≈ 0.35</code> to drain
                  the Startup queue back down to <code>1× BDP</code> before entering steady state.
                </li>
                <li>
                  <strong>3. ProbeBW (~98% of connection life):</strong> Cycles through an 8-RTT gain pattern{' '}
                  <code>[1.25, 0.75, 1, 1, 1, 1, 1, 1]</code> (with randomized starting phase across flows). The{' '}
                  <code>1.25×</code> RTT checks if more bandwidth became available; the <code>0.75×</code> RTT
                  immediately drains any temporary queue created by the probe; the six <code>1.0×</code> RTTs
                  cruise smoothly at <code>BtlBw</code>!
                </li>
                <li>
                  <strong>4. ProbeRTT:</strong> If no new minimum RTT has been observed for 10 seconds, BBR slashes
                  <code>cwnd = 4 MSS</code> for <code>200 ms</code> (sacrificing ~2% bandwidth). When competing BBR
                  flows synchronize their ProbeRTT windows, the router queue empties completely so everyone
                  re-anchors on the true physical <code>RTprop</code>!
                </li>
              </ul>
              <Callout kind="production" title="Why cwnd_gain = 2 in ProbeBW?">
                Even though BBR paces packets at <code>1.0 × BtlBw</code>, Wi-Fi, cellular modems, and Linux{' '}
                <strong>GRO (Generic Receive Offload)</strong> NICs frequently batch/aggregate ACKs in bursts of up to
                1 RTT. Setting <code>cwnd = 2 × BDP</code> prevents delayed ACK bursts from stalling the pacer while
                pacing rate keeps the actual queue tiny!
              </Callout>
            </>
          ),
        },
        {
          id: 'bbr-linux-fq-pacing',
          title: 'Linux Kernel Internals: fq Qdisc Pacing & ss -ti Telemetry',
          subtitle:
            'BBR is a rate-based protocol — without smooth packet pacing in the Linux kernel, sending a whole cwnd burst at 10 Gbps would instantly overflow shallow queues.',
          tag: 'Linux Kernel',
          takeaway:
            'Enable BBR in Linux alongside the fq (Fair Queue) pacing qdisc so the kernel spaces packets evenly at pacing_rate = pacing_gain × BtlBw, observable live via ss -ti.',
          terms: ['Packet Pacing', 'fq Qdisc', 'qdisc (Queueing Discipline)', 'ss -ti', 'delivery_rate'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  borderLeft: '3px solid var(--accent)',
                  background: 'var(--accent-soft)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.44,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>What is a Linux <code>qdisc</code> (Queueing Discipline)?</strong>{' '}
                The kernel packet scheduler sitting directly between the TCP/IP stack and the NIC hardware TX ring.
                Replacing legacy <code>pfifo_fast</code> (a simple 3-band FIFO) with <code>fq</code> (Fair Queue)
                holds each socket’s kernel packet buffers (<code>sk_buff</code>) and batched{' '}
                <strong>TSO (TCP Segmentation Offload)</strong> chunks until their exact paced departure time!
              </div>
              <CodeWalkthrough
                title="Enabling & Inspecting Linux BBR + Fair Queue Pacing"
                filename="linux-bbr-tuning.sh"
                language="bash"
                code={BBR_LINUX_CODE}
                steps={[
                  {
                    title: '1. Configure fq Qdisc + BBR via sysctl',
                    lines: [1, 3],
                    explanation:
                      'Set default_qdisc=fq BEFORE or alongside tcp_congestion_control=bbr. While Linux 4.13+ includes fallback internal TCP pacing timers, the fq qdisc uses high-resolution EDT (Earliest Departure Time) timestamps per sk_buff for lowest CPU overhead and cleanest microsecond pacing.',
                  },
                  {
                    title: '2. Confirm fq Qdisc Active on Egress NIC',
                    lines: [5, 7],
                    explanation:
                      'tc -s qdisc verifies the root qdisc is fq (not legacy pfifo_fast). Each flow gets its own paced queue capped at flow_limit packets, eliminating bursty back-to-back TSO trains that trigger switch drops.',
                  },
                  {
                    title: '3. Read Live BBR Model State via ss -ti',
                    lines: [9, 14],
                    explanation:
                      'ss -ti prints the kernel’s live tcp_info & bbr_info structs: estimated BtlBw (100.2Mbps), min RTprop (mrtt:20.1 ms), active ProbeBW gain (1.25), cwnd_gain:2, and real-time pacing_rate (125.2Mbps) vs. measured delivery_rate (99.8Mbps)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How Linux implements packet pacing without burning CPU:</strong>
              </p>
              <p>
                Instead of firing a kernel timer interrupt for every 1,500-byte packet (which would crush a CPU at
                100 Gbps = 8+ million packets/sec!), Linux TCP computes a future departure timestamp (
                <code>skb-&gt;tstamp</code>, called <strong>EDT — Earliest Departure Time</strong>) and hands
                super-packets (TSO chunks sized to ~1 ms of data, capped dynamically at low rates) to the{' '}
                <code>fq</code> qdisc — or directly to hardware-paced NICs via the <code>SO_TXTIME</code> socket
                option and the <strong>ETF (Earliest TxTime First)</strong> qdisc!
              </p>
              <Callout kind="production" title="Kubernetes & Container Networking Gotcha (netns + Host Egress fq)">
                In modern Linux kernels, <code>net.ipv4.tcp_congestion_control</code> is{' '}
                <strong>per-network-namespace</strong>: setting it on a Kubernetes node does not retroactively change
                running pods (pods either inherit the node default at creation or need explicit{' '}
                <code>securityContext.sysctls</code> allowlisting). Equally critical: <code>fq</code> pacing{' '}
                <strong>must run on the physical host egress NIC</strong> (e.g., <code>eth0</code> /{' '}
                <code>ens5</code>), not merely on virtual pod <code>veth</code> pairs (which default to{' '}
                <code>noqueue</code>), so TSO bursts are paced cleanly onto the physical switch wire!
              </Callout>
              <Callout kind="production" title="YouTube & Google Cloud Impact">
                In Cardwell et al.’s production rollout on Google.com and YouTube, replacing CUBIC with BBR
                increased global median throughput by <strong>4%</strong> (and up to <strong>14%+</strong> in
                developing regions with lossy wireless/DSL links) while cutting rebuffer rates by{' '}
                <strong>11–20%</strong> and slashing median RTT by <strong>33%–80%</strong> on bloated ISP
                access links!
              </Callout>
            </>
          ),
        },
        {
          id: 'bbrv1-to-bbrv2-v3',
          title: 'BBRv1 Fairness Pitfalls → BBRv2 & BBRv3',
          subtitle:
            'BBRv1 revolutionized WAN latency, but academic & production audits uncovered brutal edge cases when BBRv1 shared shallow buffers with TCP CUBIC.',
          tag: 'Production Evolution',
          fragments: 2,
          takeaway:
            'BBRv1’s fixed cwnd_gain = 2 and blindness to loss/ECN let it starve CUBIC flows and cause 15–20% packet loss in shallow buffers; BBRv2/v3 adds inflight_hi, loss/ECN sensitivity, and gentler probing.',
          terms: ['BBRv1 Starvation', 'BBRv2 / BBRv3', 'inflight_hi', 'loss_thresh'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <BbrV1VsV3ShallowBufferSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.16rem' }}>
                      <span style={{ textTransform: 'none' }}>BBRv1</span>’s Two Production Pitfalls (2016–2019)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', lineHeight: 1.46, color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>1. Shallow-Buffer CUBIC Starvation:</strong> On buffers &lt; 1× BDP, BBRv1’s{' '}
                        <code>cwnd_gain = 2</code> pushes excess packets into the shallow queue, causing{' '}
                        <strong>15–20% loss</strong>. CUBIC slashes its window while BBRv1 ignores drops and grabs{' '}
                        <strong>80–90%</strong> of the link!
                      </li>
                      <li>
                        <strong>2. Blind to Loss &amp; ECN:</strong> BBRv1 ignored both heavy packet loss and switch
                        ECN signals (including proportional low-latency ECN, Sec. 5.2.3), making it unsafe on shallow
                        shared switches.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.16rem' }}>
                      How <span style={{ textTransform: 'none' }}>BBRv2 &amp; BBRv3</span> Fix Fairness &amp; Loss (2019–2024)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', lineHeight: 1.46, color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>1. Explicit <code>inflight_hi</code> Ceiling:</strong> Still ignores mild random
                        wireless loss (&lt; <code>2%</code>), but if loss exceeds <code>loss_thresh = 2%</code> or ECN
                        marks surge, BBRv2/v3 clamps <code>inflight_hi</code> and backs off cleanly.
                      </li>
                      <li>
                        <strong>2. 4-Subphase ProbeBW + BBRv3 Fixes:</strong> Replaces rigid 8-RTT probing with{' '}
                        <code>DOWN → CRUISE → REFILL → UP</code> (leaving 2–15% headroom) for near-50/50 CUBIC
                        coexistence plus native low-latency ECN (L4S, Sec. 5.2.3) support across Google WANs &amp;{' '}
                        <strong>QUIC</strong> (the modern encrypted UDP-based transport protocol used by HTTP/3).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Experimental Evaluation of BBR Congestion Control',
              authors: 'Mario Hock, Roland Bless & Martina Zitterbart',
              venue: 'IEEE ICNP',
              year: 2017,
              note: 'Demonstrated BBRv1’s shallow-buffer retransmission spikes and fairness imbalance against CUBIC, motivating BBRv2/v3.',
            },
            {
              label: 'BBRv3: Algorithm Bug Fixes and Public Internet Deployment',
              authors: 'Neal Cardwell, Yuchung Cheng, Soheil Hassas Yeganeh, Ian Swett & Van Jacobson',
              venue: 'IETF 117 CCWG',
              year: 2023,
              note: 'Detailed BBRv3 convergence fixes, loss/ECN inflight_hi bounds, and Linux upstreaming path.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Why did BBRv1 cause 15–20% packet loss on shallow switches?</strong>
              </p>
              <p>
                Suppose a 1 Gbps switch port has a shallow <code>0.5× BDP</code> buffer. If two BBRv1 flows share
                the link, each maintains a <code>cwnd_gain = 2</code> inflight cap and periodically probes at{' '}
                <code>1.25×</code>. Together they try to keep up to <code>2× BDP</code> in flight across a pipe
                that only holds <code>1.5× BDP</code> — causing continuous tail drops that BBRv1 blithely
                retransmits without lowering its inflight cap! Meanwhile, any competing TCP CUBIC flow sees those
                drops and collapses its window to a tiny fraction of the link.
              </p>
              <Callout kind="production" title="Linux Kernel Note: BBRv1 Is Still Default When You Select 'bbr'">
                In mainline Linux 6.x kernels today, <code>net.ipv4.tcp_congestion_control = bbr</code> still
                loads <strong>BBRv1</strong> (while BBRv3 lives in Google’s open-source kernel branch and is being
                upstreamed incrementally). Always benchmark BBRv1 carefully in shallow-buffered datacenter LANs
                where CUBIC or proportional-ECN flows coexist!
              </Callout>
            </>
          ),
        },
        {
          id: 'congestion-control-lab',
          title: 'Interactive Lab: Reno vs. CUBIC vs. BBR Under Bufferbloat & Loss',
          subtitle:
            'Now that you know Reno, CUBIC, and BBR, toggle Shallow (0.5× BDP) vs. Bloated (5× BDP) queues and 1% wireless loss to compare all three live.',
          tag: 'Interactive Lab',
          takeaway:
            'Watch Reno and CUBIC spike RTT from 20 ms to 120 ms on a bloated 5× BDP queue and collapse under 1% wireless loss — while BBR locks near 1× BDP (~100 Mbps, ~20 ms RTT) and exposes BBRv1’s Startup drop on shallow buffers.',
          terms: ['Bufferbloat', 'TCP Reno', 'TCP CUBIC', 'Google BBR', 'Pacing'],
          visual: <CongestionControlLab />,
          notes: (
            <>
              <p>
                <strong>Four experiments to run in the lab:</strong>
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Bufferbloat (Reno / CUBIC + Bloated 5× BDP + 0% Loss):</strong> Watch{' '}
                  <code>cwnd</code> climb all the way to <code>1,500 KB</code> (<code>1× BDP + 5× BDP queue</code>)
                  before tail-drop fires. Notice CUBIC’s concave sprint, flat plateau around <code>t ≈ K</code>, and
                  convex probe — yet because both algorithms are loss-based, RTT stays trapped between 60 ms and 120 ms!
                </li>
                <li>
                  <strong>Experiment 2 — Noisy Wireless Link (Reno / CUBIC + 1% Loss):</strong> Enable{' '}
                  <code>1% Wireless</code>. Loss-based algorithms mistake random radio drops for severe router
                  congestion, repeatedly slashing <code>cwnd</code> and collapsing goodput from 100 Mbps down to
                  ~10–25 Mbps even though the router queue is empty!
                </li>
                <li>
                  <strong>Experiment 3 — Google BBR on Bloated 5× BDP &amp; 1% Wireless:</strong> Switch to{' '}
                  <code>Google BBR</code>. Because BBR models <code>BtlBw × RTprop</code> and paces inflight around{' '}
                  <code>1×–1.25× BDP</code>, it sustains ~98–100 Mbps at flat ~20–24 ms RTT in both scenarios!
                </li>
                <li>
                  <strong>Experiment 4 — BBRv1 Shallow-Buffer Startup Drop (BBR + Shallow 0.5× BDP):</strong> Notice
                  the red <code>✕</code> tail-drop marker when BBR’s <code>STARTUP (2.89×)</code> briefly overshoots
                  the shallow 375 KB ceiling before <code>DRAIN</code> flushes the queue — illustrating the exact
                  shallow-buffer sensitivity that motivated BBRv2/v3’s <code>inflight_hi</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-5-2-2',
          title: 'Internals Check: BBRv1 vs. CUBIC in Production',
          subtitle: 'Predict where BBRv1 shines dramatically and where its shallow-buffer blind spot bites.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An edge video platform enables Linux BBRv1 + fq pacing on its global CDN servers. On 4G/5G mobile clients (1% random loss, bloated 400 ms carrier buffers), video bitrate jumps 35% and RTT drops 70%. However, inside the origin datacenter (shallow 0.25× BDP Top-of-Rack [ToR] switch buffers shared with CUBIC storage replication), retransmission rates spike to 14% and CUBIC replication slows by 5×."
              prompt="What root mechanism explains BOTH observations?"
              options={[
                {
                  id: 'a',
                  label: 'The fq pacing qdisc randomly drops 14% of CUBIC packets to reserve bandwidth for BBR',
                  detail: 'Fair Queue prioritizes BBR flows over CUBIC flows at the NIC.',
                },
                {
                  id: 'b',
                  label: 'BBRv1 ignores packet loss: immune to 1% mobile drops, yet overflows shallow ToR buffers',
                  detail: 'Loss blindness is BBRv1’s superpower on wireless WANs and its exact flaw on shallow shared LAN switches.',
                },
                {
                  id: 'c',
                  label: 'BBRv1 triggers ProbeRTT every 200 ms, exhausting switch SRAM during drain intervals',
                  detail: 'Frequent ProbeRTT cycles exhaust switch SRAM.',
                },
                {
                  id: 'd',
                  label: 'TCP CUBIC cannot operate above 10 Gbps NIC speeds unless RFC 3168 ECN is enabled',
                  detail: 'CUBIC requires RFC 3168 ECN on datacenter ToR switches.',
                },
              ]}
              correctId="b"
              explanation="BBRv1 does not back off on packet loss at all! On bloated, lossy 4G/5G WANs that is ideal: BBR paces at BtlBw × RTprop without filling the 400 ms carrier buffer or collapsing on 1% radio drops. On a shallow 0.25× BDP ToR switch, however, BBRv1’s cwnd_gain = 2 inflight target exceeds the switch buffer, creating heavy drops that BBRv1 ignores while forcing competing CUBIC flows to repeatedly slash cwnd. BBRv2/v3 fixes this with explicit loss_thresh (2%) and inflight_hi caps!"
            />
          ),
          notes: (
            <>
              <p>
                Break down why the exact same <strong>BBRv1</strong> binary produces opposite results in the two
                environments:
              </p>
              <ol>
                <li>
                  <strong>4G/5G WAN clients (win):</strong> BBRv1 ignores packet loss completely and paces at{' '}
                  <code>BtlBw × RTprop</code>. On a bloated 400 ms mobile carrier buffer with 1% random radio loss,
                  CUBIC/Reno mistakenly slash <code>cwnd</code> every ~100 packets (collapsing throughput) or fill the
                  400 ms queue. BBRv1 neither overfills the carrier queue nor flinches at the 1% radio loss, driving
                  +35% bitrate and −70% RTT!
                </li>
                <li>
                  <strong>Shallow 0.25× BDP ToR datacenter switch (failure):</strong> BBRv1 sets{' '}
                  <code>cwnd_gain = 2</code>, allowing up to <code>2× BDP</code> in flight even though the switch +
                  wire only hold <code>1.25× BDP</code>. Excess packets tail-drop (14% retransmissions), BBRv1 ignores
                  those drops, and loss-sensitive CUBIC storage replication repeatedly halves its window to a 5×
                  slowdown!
                </li>
                <li>
                  <strong>Production architecture:</strong> This split explains why hyperscalers run{' '}
                  <strong>BBR</strong> on Internet-facing edge proxies (facing lossy, deeply buffered last-mile ISPs)
                  and deploy <strong>DCTCP, Swift, or BBRv3</strong> (with <code>loss_thresh = 2%</code> and{' '}
                  <code>inflight_hi</code>) inside shallow-buffered internal datacenter fabrics.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'datacenter-cc-and-l4s',
      number: '5.2.3',
      title: 'Datacenter Congestion Control & Internet L4S',
      depth: 'sota',
      summary:
        'Why 20 µs datacenter fabrics and 100-to-1 Incast break WAN TCP; master DCTCP’s proportional ECN control, TIMELY & Google Swift delay-based pacing, Internet L4S (RFC 9330) + AccECN (RFC 9768), and the bridge to AI RoCEv2 DCQCN fabrics.',
      prerequisites: [
        'Section 5.2.1 (ECN RFC 3168, AQM, Bufferbloat)',
        'Section 5.2.2 (BBR pacing & RTprop)',
      ],
      terms: [
        'TCP Incast',
        'Top-of-Rack (ToR) Switch',
        'DCTCP',
        'TIMELY',
        'Google Swift',
        'L4S (RFC 9330)',
        'DualQ Coupled AQM',
        'AccECN (RFC 9768)',
        'TCP Prague',
        'DCQCN',
      ],
      slides: [
        {
          id: 'datacenter-incast',
          title: 'The Datacenter Regime: 20 µs RTTs & TCP Incast',
          subtitle:
            'Inside a cloud datacenter, bandwidth is 100–400 Gbps, RTT is 10–50 µs, switch buffers are tiny shared SRAM — and 100 servers reply to 1 caller at the exact same microsecond.',
          tag: 'Datacenter Failure Mode',
          takeaway:
            'Partition/aggregate fan-in (“TCP Incast”) overflows shallow ToR switch buffers in microseconds, causing tail-packet drops without 3 Dup ACKs and catastrophic 200 ms RTO stalls (10,000× the 20 µs RTT!).',
          terms: ['TCP Incast', 'Top-of-Rack (ToR) Switch', 'Microburst', 'RTO Collapse'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <IncastToRSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  borderLeft: '3px solid var(--danger)',
                }}
              >
                <strong>Hardware Vocabulary:</strong> <strong>ToR</strong> (<em>Top-of-Rack switch</em> — the Ethernet switch
                mounted atop a server rack connecting all servers inside it),{' '}
                <strong>ASIC</strong> (<em>Application-Specific Integrated Circuit</em> — custom line-rate switching silicon), and{' '}
                <strong>SRAM</strong> (<em>Static Random-Access Memory</em> — ultra-fast, tiny on-chip switch packet buffer).
              </div>
            </div>
          ),
          references: [
            {
              label: 'Safe and Effective Fine-Grained TCP Retransmissions for Datacenter Communication',
              authors: 'Vijay Vasudevan, Amar Phanishayee, Hiral Shah, Elie Krevat, David G. Andersen, Gregory R. Ganger, Garth A. Gibson & Brian Mueller',
              venue: 'ACM SIGCOMM',
              year: 2009,
              note: 'Quantified TCP Incast throughput collapse under barrier-synchronized storage/cluster fan-in and showed why millisecond RTO defaults devastate microsecond fabrics.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Why datacenter networking is a totally different universe from the public Internet:</strong>
              </p>
              <ul>
                <li>
                  <strong>Tiny RTT (10–50 µs):</strong> 1,000× shorter than a 50 ms WAN path.
                </li>
                <li>
                  <strong>Shallow shared-memory ASIC buffers:</strong> A 32-port 100G Top-of-Rack (ToR) switch has
                  only ~32–64 MB of on-chip SRAM shared dynamically across <em>all</em> ports (~1–2 MB effective
                  budget per port — barely 100 µs of 100 Gbps traffic!).
                </li>
                <li>
                  <strong>Partition / Aggregate Workloads (Incast):</strong> Web search, distributed KV stores,
                  MapReduce shuffles, and AI AllGather collectives fan out a request to 100–1,000 workers. All
                  workers compute for roughly the same time and transmit 64 KB replies simultaneously into the
                  aggregator’s single ToR egress port!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Fast Retransmit Can’t Save Small Incast Replies">
                If a worker’s entire response is only 4–8 packets and the last 2 packets are dropped in a ToR
                microburst, there are <strong>no subsequent packets</strong> to generate 3 Duplicate ACKs! The
                worker sits completely silent waiting for Linux’s <code>RTO_min</code> (historically 200 ms;
                tuned down to 5–10 ms in datacenters via <code>ip route ... rto_min 5ms</code>) — stalling the
                entire 100-worker barrier behind one straggler!
              </Callout>
            </>
          ),
        },
        {
          id: 'dctcp-proportional-ecn',
          title: 'DCTCP: Multi-Bit Proportional ECN Control (SIGCOMM 2010)',
          subtitle:
            'Instead of waiting for a 50% sawtooth crash, switches mark ECN at a razor-thin queue threshold K and DCTCP trims cwnd proportionally to the exact fraction of marked bytes.',
          tag: 'Datacenter Standard',
          takeaway:
            'DCTCP extracts multi-bit congestion severity (α) from a 1-bit ECN mark by averaging the marked packet fraction and cutting cwnd × (1 − α/2), slashing switch queues ~10× while holding 99%+ throughput.',
          terms: ['DCTCP', 'Instantaneous ECN Marking', 'Proportional Backoff'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <DctcpMechanismSvg />
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', maxWidth: 455 }}>
                  <strong>DCTCP (Data Center TCP) Threshold Sizing (Alizadeh et al. 2010):</strong>{' '}
                  <code>K &gt; (C × RTT) / 7 ≈ 0.14–0.17 × BDP</code> — e.g., <code>K = 20 pkts</code> at 1 Gbps and{' '}
                  <code>K = 65 pkts</code> at 10 Gbps (~300–500 µs RTT; or ~28 pkts at 10 Gbps × 200 µs). Keeping
                  queues razor-thin leaves &gt;90% free SRAM to absorb 100-to-1 Incast bursts with{' '}
                  <strong>zero drops</strong>!
                </div>
                <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--teal)' }}>
                  <MathFormula tex="\alpha \leftarrow (1-g)\alpha + gF, \quad W \leftarrow W\left(1 - \frac{\alpha}{2}\right)" />
                </div>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Data Center TCP (DCTCP)',
              authors: 'Mohammad Alizadeh, Albert Greenberg, David A. Maltz, Jitendra Padhye, Parveen Patel, Balaji Prabhakar, Sudipta Sengupta & Murari Sridharan',
              venue: 'ACM SIGCOMM',
              year: 2010,
              note: 'Demonstrated 90% queue reduction, zero Incast timeouts, and near-100% throughput across Microsoft’s production Bing datacenters; RFC 8257.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>How DCTCP extracts a continuous severity signal from a single 1-bit IP CE flag:</strong>
              </p>
              <p>
                In RFC 3168 ECN, the receiver latches <code>ECE = 1</code> on all ACKs until the sender sends{' '}
                <code>CWR</code> — telling the sender only <em>whether</em> congestion occurred (1 bit), not{' '}
                <em>how severe</em> it was. DCTCP modifies the receiver to echo the <strong>exact stream</strong>{' '}
                of CE marks back on ACKs (using Delayed ACK state transitions), allowing the sender to compute the
                exact fraction <code>F = (# CE-marked bytes) / (total ACKed bytes)</code> over each RTT!
              </p>
              <p>
                <strong>Choosing <code>K</code> across link speeds (Alizadeh et al., SIGCOMM 2010):</strong> Analytical
                queue-bound modeling yields <code>K &gt; (C × RTT) / 7</code> (roughly <code>0.14–0.17 × BDP</code>).
                In Microsoft’s evaluation (~300–500 µs datacenter RTTs), that mapped to <code>K = 20 pkts</code> on
                1 Gbps ports and <code>K = 65 pkts</code> on 10 Gbps ports (whereas a tighter 10 Gbps × 200 µs path
                has <code>BDP ≈ 167 pkts</code> → <code>0.17 × BDP ≈ 28 pkts</code>).
              </p>
              <p>
                With <strong>EWMA</strong> (<em>Exponentially Weighted Moving Average</em>) weight <code>g = 1/16</code>,{' '}
                <code>α</code> smoothly tracks congestion intensity:
              </p>
              <ul>
                <li>
                  If only 10% of packets cross threshold <code>K</code> (<code>α = 0.10</code>), DCTCP trims{' '}
                  <code>cwnd</code> by just <strong>5%</strong> — preventing link under-utilization!
                </li>
                <li>
                  If a 100-to-1 Incast surge marks 100% of packets (<code>α = 1.0</code>), DCTCP immediately cuts{' '}
                  <code>cwnd</code> by a full <strong>50%</strong>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Security & Public-Internet Limits: ECN Cheating & Coexistence">
                Two reasons raw DCTCP stays inside trusted datacenters: (1) If a DCTCP flow (cutting −5% on light
                marking) shares a classic RFC 3168 queue with CUBIC+ECN (cutting −30%), DCTCP starves CUBIC! (2){' '}
                <strong>Receiver ECN Cheating:</strong> Because ECN relies on the <em>receiver</em> to echo{' '}
                <code>CE</code> marks back on ACKs, a malicious Internet receiver can suppress <code>ECE</code> flags
                to steal unbounded bandwidth (early RFC 3540 ECN Nonce tried checking ECT(0)/ECT(1) parity; modern
                public-Internet <strong>L4S + AccECN [RFC 9768]</strong> addresses both coexistence and robust
                per-codepoint feedback accounting!).
              </Callout>
            </>
          ),
        },
        {
          id: 'delay-based-timely-swift',
          title: 'Delay-Based Control: Vegas / Copa → TIMELY & Google Swift',
          subtitle:
            'Formalizing delay-targeted congestion equilibria (Copa cwnd = 1/(δ·d_q)) and scaling to microsecond RDMA/datacenter fabrics without switch ECN tuning.',
          tag: 'Datacenter SOTA',
          fragments: 2,
          takeaway:
            'Copa (NSDI 2018) targets cwnd = 1/(δ·d_q) to achieve bounded queues and competitive fairness against CUBIC; TIMELY adds NIC hardware RTT gradients, and Google Swift decomposes Fabric vs. Host delay with sub-MSS pacing.',
          terms: ['Copa (NSDI 2018)', 'TIMELY', 'Google Swift', 'Delay Decomposition', 'Sub-MSS Pacing', 'RDMA / RoCEv2'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SwiftDelayDecompSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.16rem' }}>
                      1. Copa (NSDI ’18) &amp; TIMELY (SIGCOMM ’15)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', lineHeight: 1.46, color: 'var(--text-secondary)' }}>
                      <li><strong>Copa (Arun &amp; Balakrishnan, NSDI 2018):</strong> Sets target rate <span className="mono">λ = 1/(δ·d_q)</span> (<span className="mono">cwnd = RTT_s/(δ·d_q)</span> in pkts above <span className="mono">RTT_min</span>) via Markovian queue equilibrium — matching delay efficiency while auto-halving <span className="mono">δ</span> to compete fairly against CUBIC!</li>
                      <li><strong>TIMELY (<span style={{ textTransform: 'none' }}>RTT</span>-based <span style={{ textTransform: 'none' }}>RDMA</span> over <span style={{ textTransform: 'none' }}>RoCEv2</span>):</strong> Uses NIC nanosecond hardware timestamps &amp; RTT gradient (<code>ΔRTT / Δt</code>) for <strong>RDMA</strong> (<em>Remote Direct Memory Access</em> — zero-copy NIC-to-NIC memory transfer) over <strong>RoCEv2</strong> (<em>RDMA over Converged Ethernet v2</em>) with zero switch ECN setup.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.16rem' }}>
                      2. Google Swift (Kumar et al., SIGCOMM 2020)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', lineHeight: 1.46, color: 'var(--text-secondary)' }}>
                      <li><strong>Decomposes delay:</strong> Splits NIC-timestamped <strong>Fabric RTT</strong> (switch queues) from <strong>Host Delay</strong> (receiver OS/CPU Rx stalls such as <strong>GC</strong> [<em>Garbage Collection</em>] pauses) into two independent control loops!</li>
                      <li><strong>Sub-MSS Pacing (<code>cwnd &lt; 1 MSS</code>):</strong> Drops <code>cwnd</code> down to <code>0.001 MSS</code> and spaces packet departures by <code>RTT / cwnd</code> — surviving <strong>1,000-to-1 Incast</strong> at near-zero drops!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Copa: Practical Delay-Based Congestion Control for the Internet',
              authors: 'Venkat Arun & Hari Balakrishnan',
              venue: 'USENIX NSDI',
              year: 2018,
            },
            {
              label: 'TIMELY: RTT-based Congestion Control for the Datacenter',
              authors: 'Radhika Mittal, Vinh The Lam, Nandita Dukkipati, Emily Blem, Hassan Wassel, Monia Ghobadi, Amin Vahdat, Yaogong Wang, David Wetherall & David Zats',
              venue: 'ACM SIGCOMM',
              year: 2015,
            },
            {
              label: 'Swift: Delay is Simple and Effective for Congestion Control in the Datacenter',
              authors: 'Gautam Kumar, Nandita Dukkipati, Keon Jang, Hassan M. G. Wassel, Xian Wu, Behnam Montazeri, Yaogong Wang, Kevin Springborn, Christopher Alfeld, Michael Ryan, David Wetherall & Amin Vahdat',
              venue: 'ACM SIGCOMM',
              year: 2020,
            },
          ],
          notes: (
            <>
              <p>
                <strong>How Copa formalizes delay-based equilibrium vs. TCP Vegas and BBR:</strong>
              </p>
              <p>
                Early <strong>TCP Vegas</strong> (Brakmo &amp; Peterson, SIGCOMM 1994) pioneered comparing measured RTT
                against <code>RTT_min</code>, but collapsed toward zero rate whenever competing Reno/CUBIC flows built
                queues. <strong>Copa (Arun &amp; Balakrishnan, NSDI 2018)</strong> proved an explicit delay equilibrium
                target: targeting queueing delay <code>d_q = RTT_standing − RTT_min</code>, Copa converges toward rate{' '}
                <code>λ = 1 / (δ · d_q)</code> (equivalently <code>cwnd = RTT_standing / (δ · d_q)</code> packets),
                maximizing <code>log(λ) − (1/δ)·log(d_q)</code> utility. When Copa detects non-delay-friendly buffer
                fillers (CUBIC/Reno), it dynamically adapts <code>δ</code> downward until queues drain — whereas
                BBRv3 retains a bounded <code>2× BDP</code> inflight cap without formal delay-equilibrium guarantees.
              </p>
              <p>
                Inside datacenters, earlier delay schemes tripped when a receiving server’s CPU stalled for 500 µs (e.g.,
                garbage collection or kernel interrupt jitter), tricking the sender into thinking a <em>network switch</em>{' '}
                was congested. By capturing NIC hardware TX/RX timestamps inside the packet path, <strong>Swift</strong>{' '}
                measures pure wire + switch-queue delay separately from host OS scheduling delay, enforcing clean ~25–50 µs
                fabric target delays across Google’s fleet on both standard TCP and <strong>Snap / Pony Express</strong>.
              </p>
              <Callout kind="invariant" title="Why cwnd ≥ 1 MSS Breaks at 1,000-to-1 Incast">
                Even if a classic TCP congestion controller cuts <code>cwnd</code> all the way to its minimum of{' '}
                <code>1 MSS (1.5 KB)</code>, 1,000 workers sending 1 MSS simultaneously still dump 1.5 MB into one ToR
                switch port in a single microsecond! Swift’s fractional <code>cwnd ∈ [0.001, 1)</code> converts window
                size into a pacing interval <code>delay = RTT / cwnd</code> so packets trickle in smoothly with zero
                buffer overflow.
              </Callout>
            </>
          ),
        },
        {
          id: 'internet-l4s-accecn-ai-bridge',
          title: 'Internet L4S (RFC 9330) & AccECN (RFC 9768): 1 ms Public-Internet Queues',
          subtitle:
            'How DualQ Coupled AQM + AccECN bring DCTCP-class sub-millisecond queues safely onto the public Internet without starving classic CUBIC.',
          tag: 'Internet SOTA',
          fragments: 2,
          takeaway:
            'L4S DualQ isolates ECT(1) flows (TCP Prague / BBRv3) into ~1 ms queues while AccECN (RFC 9768) turns TCP’s AE/CWR/ECE flags into a wrapping 3-bit CE counter.',
          terms: ['L4S (RFC 9330)', 'DualQ Coupled AQM', 'TCP Prague', 'AccECN (RFC 9768)'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <L4sDualQAndAccEcnSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.14rem' }}>
                      DualQ Coupled AQM + TCP Prague
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>L4S</strong> (<em>Low Latency, Low Loss, and Scalable Throughput</em>) uses <strong>TCP Prague</strong> and BBRv3-L4S tagging packets <code>ECT(1)</code> so DualQ steers them
                      into a shallow ~1 ms queue while coupling marking rates so <code>ECT(0)</code> CUBIC flows
                      never starve (deployed across iOS/macOS, <strong>DOCSIS 4.0</strong> [<em>Data Over Cable Service Interface Specification 4.0</em> — modern cable broadband], and 5G).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.14rem' }}>
                      <span style={{ textTransform: 'none' }}>AccECN</span> (RFC 9768): 3-Bit ACE Counter
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Because RFC 3168’s 1-bit <code>ECE</code> latch breaks over ACK-thinning paths,{' '}
                      <strong>AccECN (Accurate ECN)</strong> turns TCP’s <code>AE/CWR/ECE</code> flags into a wrapping 3-bit{' '}
                      <code>CE</code> packet counter (<code>0..7</code>) plus optional 24-bit byte counters!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'RFC 9330 — Low Latency, Low Loss, and Scalable Throughput (L4S) Internet Service: Architecture',
              authors: 'B. Briscoe, K. De Schepper, M. Bagnulo & G. White',
              venue: 'IETF Experimental',
              year: 2023,
            },
            {
              label: 'RFC 9768 — More Accurate Explicit Congestion Notification (AccECN) Feedback in TCP',
              authors: 'B. Briscoe, M. Kühlewind & R. Scheffenegger',
              venue: 'IETF Standards Track',
              year: 2026,
              note: 'Repurposes TCP AE/CWR/ECE flags as a 3-bit ACE CE-packet counter plus optional 24-bit byte-counter TCP option required by public-Internet L4S/TCP Prague.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Walkthrough of Left Panel — L4S DualQ Coupled AQM (RFC 9330 / RFC 9332):</strong>
              </p>
              <ol>
                <li>
                  <strong>IP ECN Classifier:</strong> Incoming packets are inspected on their 2-bit IP ECN field.
                  Classic flows (<code>ECT(0) = 10</code> or <code>Not-ECT = 00</code>) enter the <strong>Classic
                  Queue</strong> (~15–20 ms AQM target), while scalable L4S flows (<code>ECT(1) = 01</code>, e.g., TCP
                  Prague or BBRv3-L4S) enter the dedicated <strong>L4S Queue</strong>.
                </li>
                <li>
                  <strong>Coupled Marking Probability (<code>p_L = k · p_C</code>):</strong> Why can’t the two queues
                  simply run independently? Because TCP Prague backs off proportionally (like DCTCP) while CUBIC backs
                  off by <code>0.7×</code>. Coupling the L4S marking probability <code>p_L</code> to a multiple{' '}
                  <code>k</code> of the Classic queue’s congestion signal <code>p_C</code> forces both classes to
                  converge to equal bandwidth shares!
                </li>
                <li>
                  <strong>Priority Scheduler:</strong> The L4S queue receives strict/weighted scheduling priority over
                  the Classic queue so <code>ECT(1)</code> packets see <strong>~1 ms</strong> queue latency—while the
                  coupled AQM prevents L4S flows from starving Classic CUBIC.
                </li>
              </ol>
              <p>
                <strong>Walkthrough of Right Panel — AccECN (RFC 9768):</strong> Classic ECN (RFC 3168) used{' '}
                <code>ECE</code> as a 1-bit latch cleared by <code>CWR</code>, delivering at most one binary congestion
                bit per RTT. Over the public Internet, Wi-Fi/cellular ACK thinning and GRO/LRO coalescing break DCTCP’s
                toggle signal. <strong>AccECN (RFC 9768)</strong> turns the existing <code>AE</code>, <code>CWR</code>,
                and <code>ECE</code> TCP header flags into a 3-bit modulo-8 <code>ACE</code> counter (
                <code>ΔCE = (ACE_new − ACE_old) mod 8</code>) plus an optional TCP option carrying 24-bit byte counters
                for <code>ECT(0)</code>, <code>CE</code>, and <code>ECT(1)</code> so L4S senders measure the exact
                marking fraction <code>α</code> even if ACKs are dropped or coalesced.
              </p>
            </>
          ),
        },
        {
          id: 'ai-gpu-fabric-dcqcn-bridge',
          title: 'Bridge to Ch. 7: AI / GPU Fabrics — RoCEv2 DCQCN & PFC Deadlocks',
          subtitle:
            'How DCTCP’s shallow ECN marking runs inside GPU NIC hardware to tame 400G–800G RoCEv2 AllReduce bursts before Ethernet PAUSE storms freeze the cluster.',
          tag: 'AI Fabric Bridge',
          fragments: 2,
          takeaway:
            'RoCEv2 switches mark ECN at shallow thresholds to trigger hardware DCQCN rate cuts via CNP packets—preventing L2 PFC PAUSE storms and head-of-line deadlocks.',
          terms: ['DCQCN', 'PFC', 'RDMA / RoCEv2'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <DcqcnPfcBridgeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.14rem' }}>
                      1. <span style={{ textTransform: 'none' }}>RoCEv2 DCQCN</span> (Zhu et al., SIGCOMM 2015)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Packet drops devastate kernel-bypass RDMA NICs. <strong>DCQCN</strong> (<em>Data Center Quantized
                      Congestion Notification</em>) lets switches mark ECN at shallow <code>K_min..K_max</code>; the
                      receiver NIC immediately emits a <strong>CNP (Congestion Notification Packet)</strong> so the
                      sender NIC trims rate in silicon.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.14rem' }}>
                      2. Why DCQCN Must Beat L2 PFC Pause Storms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Ethernet <strong>PFC (Priority Flow Control)</strong> sends L2 PAUSE frames to make links
                      lossless—but if congestion persists, PAUSE cascades upstream across switch tiers into{' '}
                      <strong>victim starvation &amp; fabric deadlocks</strong> (deep dive in Ch. 7!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Congestion Control for Large-Scale RDMA Deployments (DCQCN)',
              authors: 'Yibo Zhu, Haggai Eran, Daniel Firestone, Chuanxiong Guo, Marina Lipshteyn, Yehonatan Liron, Jitendra Padhye, Shachar Raindel, Mohamad Haj Yahia & Ming Zhang',
              venue: 'ACM SIGCOMM',
              year: 2015,
              note: 'Combined DCTCP-style ECN marking with QCN rate control to prevent PFC pause storms in hyperscale RDMA/AI clusters.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Step-by-Step Walkthrough of the RoCEv2 DCQCN Hardware Loop:</strong>
              </p>
              <ol>
                <li>
                  <strong>Sender GPU NIC (<code>ECT(0)</code>):</strong> During distributed AI training (e.g., 400 Gbps
                  AllReduce), the sender GPU NIC injects RoCEv2 RDMA Write packets marked <code>ECT(0)</code> directly
                  from NIC hardware, bypassing the host OS kernel.
                </li>
                <li>
                  <strong>Switch Shallow Marking (<code>K_min..K_max</code>) vs. PFC:</strong> Inside the AI fabric
                  switch, queue depth is watched against a shallow ECN ramp <code>K_min..K_max</code> (probabilistic CE
                  marking between <code>K_min</code> and <code>K_max</code>, 100% CE above <code>K_max</code>) long
                  before the buffer fills. Only as an emergency last resort does the switch emit an L2{' '}
                  <strong>PFC PAUSE</strong> frame upstream—because prolonged PFC cascades across Clos switch tiers,
                  freezing unrelated healthy flows (Head-of-Line pause storms and cyclic fabric deadlocks).
                </li>
                <li>
                  <strong>Receiver GPU NIC (<code>CNP</code>):</strong> The instant the destination NIC receives an IP
                  packet stamped <code>CE</code>, it generates a lightweight <strong>CNP (Congestion Notification
                  Packet)</strong> directly back to the source NIC (rate-limited per flow).
                </li>
                <li>
                  <strong>Sender NIC Rate Cut (<code>R ← R(1 − α/2)</code>):</strong> On receiving a CNP, the sender
                  NIC updates its EWMA severity estimate <code>α</code> and immediately throttles its hardware pacer
                  via <code>R ← R(1 − α/2)</code>, then gradually recovers rate via byte/timer counters once CNPs stop.
                </li>
              </ol>
              <Callout kind="research" title="Unifying Principle Across WAN L4S & AI GPU Fabrics">
                Whether keeping cloud gaming at 1 ms over DOCSIS 4.0 via <strong>L4S DualQ + AccECN</strong> or
                keeping 100,000-GPU training jobs free of PFC pause storms via <strong>RoCEv2 DCQCN</strong>, modern
                networks have moved decisively from <em>reactive drop-based control</em> to{' '}
                <em>proactive, multi-bit shallow ECN / delay pacing</em>.
              </Callout>
            </>
          ),
        },
        {
          id: 'num-fairness-gps-srpt-theory',
          title: 'Graduate Theory: Kelly NUM, α-Fairness, GPS/WFQ & SRPT/pFabric',
          subtitle:
            'The unifying mathematical framework beneath congestion control and packet scheduling: distributed optimization, fairness axioms, delay bounds, and FCT optimality.',
          tag: 'Formal Theory',
          takeaway:
            'Kelly’s NUM frames congestion control as distributed Lagrangian optimization; α-fairness classifies Proportional (α=1), Reno (α=2), and Max-Min (α→∞); Parekh–Gallager bounds GPS/WFQ delay; SRPT/pFabric minimizes Flow Completion Time.',
          terms: ['Network Utility Maximization (NUM)', 'Alpha-Fairness', 'GPS / WFQ', 'SRPT / pFabric'],
          visual: (
            <Derivation
              title="Distributed Optimization (NUM), Fairness Taxonomy & Scheduling Bounds"
              revealAllByDefault
              steps={[
                {
                  label: '1. Kelly, Maulloo & Tan (1998) NUM (Network Utility Maximization) & Low–Lapsley (1999) Shadow Prices',
                  tex: '\\max_{x \\ge 0} \\sum_r U_r(x_r) \\quad \\text{s.t. } R x \\le c; \\qquad \\dot{x}_r = \\kappa_r\\!\\left(U_r\'(x_r) - \\sum_{l \\in r} p_l\\right)',
                  note: 'Queues and ECN mark probabilities act as dual Lagrangian shadow prices p_l; decentralized flow controllers converge globally to the social utility optimum without central coordination.',
                },
                {
                  label: '2. α-Fairness Taxonomy (Mo & Walrand, 2000)',
                  tex: 'U_\\alpha(x) = \\frac{x^{1-\\alpha}}{1-\\alpha}: \\quad \\alpha=1 \\;(\\text{Proportional}), \\quad \\alpha=2 \\;(\\text{TCP Reno } x_r \\propto 1/\\text{RTT}_r), \\quad \\alpha \\to \\infty \\;(\\text{Max-Min Fair})',
                  note: 'Proportional Fairness (α=1) maximizes Σ log(x_r); TCP Reno implicitly optimizes Minimum Potential Delay (α=2, weighting each flow by 1/RTT); Max-Min Fairness (α→∞) maximizes the smallest flow share first.',
                },
                {
                  label: '3. Demers–Keshav–Shenker (1989) WFQ & Parekh–Gallager (1993) GPS Delay Bound',
                  tex: 'D_i^{\\text{GPS}} \\le \\frac{\\sigma_i}{r_i} + \\sum_{k \\in \\text{path}} \\frac{L_{\\max}}{C_k} \\qquad \\text{for } (\\sigma_i, \\rho_i)\\text{-leaky-bucket flows with } r_i \\ge \\rho_i',
                  note: 'Weighted Fair Queueing (WFQ) approximates fluid Generalized Processor Sharing (GPS) packet-by-packet, giving deterministic end-to-end delay bounds even with bursty competing flows.',
                },
                {
                  label: '4. SRPT (Shortest Remaining Processing Time) → pFabric (2013) & Homa (SIGCOMM 2018)',
                  tex: '\\text{Priority} = \\frac{1}{\\text{remaining bytes}} \\implies \\min \\mathbb{E}[\\text{FCT}] \\quad (\\text{unscheduled 1-RTT burst} + \\text{GRANT credits})',
                  note: 'Minimizes mean Flow Completion Time (FCT). Homa bridges DCTCP/Swift and UEC (Ultra Ethernet Consortium) / EQDS (Explicit Queue-based Dynamic Scheduling — receiver-driven credit scheduling that paces senders to prevent switch incast): senders spray 1 BDP unscheduled with SRPT hardware priorities, while receivers pace remaining bytes via GRANT credits!',
                },
              ]}
            />
          ),
          references: [
            {
              label: 'Rate Control for Communication Networks: Shadow Prices, Proportional Fairness and Stability',
              authors: 'Frank P. Kelly, Aman K. Maulloo, David K. H. Tan',
              venue: 'Journal of the Operational Research Society, Vol. 49, No. 3, pp. 237–252',
              year: 1998,
            },
            {
              label: 'A Generalized Processor Sharing Approach to Flow Control in Integrated Services Networks',
              authors: 'Abhay K. Parekh, Robert G. Gallager',
              venue: 'IEEE/ACM Transactions on Networking, Vol. 1, No. 3, pp. 344–357',
              year: 1993,
            },
            {
              label: 'pFabric: Minimal Near-Optimal Datacenter Transport',
              authors: 'Mohammad Alizadeh, Shuang Yang, Milad Sharif, Sachin Katti, Nick McKeown, Balaji Prabhakar, Scott Shenker',
              venue: 'ACM SIGCOMM',
              year: 2013,
            },
            {
              label: 'Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities',
              authors: 'Behnam Montazeri, Yilong Li, Mohammad Alizadeh & John Ousterhout',
              venue: 'ACM SIGCOMM',
              year: 2018,
            },
          ],
          notes: (
            <>
              <p>
                <strong>Step-by-Step Walkthrough of the 4 Unifying Equations:</strong>
              </p>
              <ol>
                <li>
                  <strong>Equation 1 — Kelly NUM &amp; Low–Lapsley Shadow Prices:</strong> Each flow <code>r</code> has
                  utility <code>U_r(x_r)</code> and routing matrix <code>R</code> ensures aggregate traffic on every
                  link stays below capacity <code>c</code> (<code>R·x ≤ c</code>). Taking the Lagrangian dual assigns
                  each link <code>l</code> a shadow price <code>p_l</code> (physical queue delay or ECN mark rate).
                  Flow <code>r</code> simply adjusts its rate proportional to marginal utility minus path price{' '}
                  <code>U_r′(x_r) − Σ p_l</code>—proving decentralized TCP/ECN endpoints solve a global convex
                  optimization problem!
                </li>
                <li>
                  <strong>Equation 2 — <code>α</code>-Fairness Taxonomy:</strong> Choosing utility{' '}
                  <code>U_α(x) = x^(1−α)/(1−α)</code> parameterizes the entire fairness spectrum: <code>α = 1</code>{' '}
                  gives <em>Proportional Fairness</em> (<code>max Σ log x_r</code>, balancing throughput and fairness);{' '}
                  <code>α = 2</code> gives <em>Minimum Potential Delay</em>, which matches classic TCP Reno’s{' '}
                  <code>x_r ∝ 1 / RTT_r</code> equilibrium; and <code>α → ∞</code> gives <em>Max-Min Fairness</em>{' '}
                  (strictly maximizing the worst-off flow).
                </li>
                <li>
                  <strong>Equation 3 — GPS / WFQ Delay Bound:</strong> If flow <code>i</code> is shaped by a leaky
                  bucket with burst size <code>σ_i</code> and average rate <code>ρ_i</code>, and a Weighted Fair
                  Queueing (WFQ) router guarantees service rate <code>r_i ≥ ρ_i</code>, Parekh &amp; Gallager proved
                  worst-case end-to-end delay is bounded by burst drain time <code>σ_i / r_i</code> plus one
                  maximum-packet serialization term <code>L_max / C_k</code> per hop—even under adversarial cross
                  traffic!
                </li>
                <li>
                  <strong>Equation 4 — SRPT, pFabric &amp; Homa → UEC / EQDS:</strong> Fair queueing equalizes rates,
                  which actually delays tiny RPCs behind huge elephant transfers. Assigning switch priority{' '}
                  <code>1 / remaining bytes</code> implements <strong>SRPT</strong>, provably minimizing mean{' '}
                  <strong>Flow Completion Time (FCT)</strong>. <strong>Homa</strong> (Montazeri et al., SIGCOMM 2018)
                  makes this practical on commodity Ethernet by letting senders spray up to <code>1 BDP</code>{' '}
                  unscheduled at high SRPT priority while receivers pace remaining bytes with explicit{' '}
                  <code>GRANT</code> credits—directly inspiring <strong>UEC (Ultra Ethernet Consortium)</strong> and{' '}
                  <strong>EQDS (Explicit Queue-based Dynamic Scheduling)</strong> in Chapter 7!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-5-2-3',
          title: 'SOTA Check: DCTCP Proportional ECN & L4S DualQ Isolation',
          subtitle: 'Verify why DCTCP outperforms RFC 3168 ECN in datacenters and why L4S requires a DualQ router.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Staff Network Architect compares deploying standard RFC 3168 TCP+ECN versus DCTCP inside a 100 Gbps datacenter, and then evaluates turning on L4S (RFC 9330) for public Internet edge traffic."
              prompt="Why does DCTCP maintain ~10× lower switch queues than RFC 3168 ECN without losing throughput — and why must public Internet L4S routers separate ECT(1) from ECT(0) into DualQ?"
              options={[
                {
                  id: 'a',
                  label: 'DCTCP disables cwnd and uses UDP pacing; DualQ encrypts ECT(1) headers',
                  detail: 'DCTCP replaces TCP with connectionless datagrams.',
                },
                {
                  id: 'b',
                  label: 'RFC 3168 ECN drops 50% of packets at switches while DCTCP drops 10%',
                  detail: 'ECN always requires dropping packets to signal congestion.',
                },
                {
                  id: 'c',
                  label: 'DCTCP trims cwnd by (1 − α/2); DualQ isolates ECT(1) to keep fairness',
                  detail: 'Proportional multi-bit α avoids blunt 50% drops; DualQ guarantees both sub-1 ms latency and classic TCP fairness.',
                },
                {
                  id: 'd',
                  label: 'L4S DualQ is needed only because IPv6 headers omit the 2-bit ECN field',
                  detail: 'IPv6 removed the 2-bit ECN field from its Traffic Class byte.',
                },
              ]}
              correctId="c"
              explanation="If you set a tiny switch threshold K with standard RFC 3168 ECN, a single CE mark triggers a blunt 50% cwnd slash — under-utilizing the 100 Gbps pipe! DCTCP’s proportional backoff (1 − α/2) gently trims cwnd on light marking so queues stay razor-thin at 99%+ utilization. On the public Internet, mixing DCTCP/Prague (ECT(1)) and classic CUBIC (ECT(0)) in a single FIFO queue causes both latency pollution (from CUBIC’s deep queue) and unfair starvation (from different backoff slopes) — which L4S’s DualQ Coupled AQM solves cleanly."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why both mechanisms in this check are essential:</strong>
              </p>
              <ol>
                <li>
                  <strong>Inside the datacenter (DCTCP vs. RFC 3168 ECN):</strong> Setting a shallow switch threshold{' '}
                  <code>K</code> under standard RFC 3168 ECN backfires—the first <code>CE</code> mark triggers a blunt
                  50% <code>cwnd</code> cut, draining the 100 Gbps pipe before the next RTT. DCTCP tracks the exact
                  marked fraction <code>α</code> and cuts smoothly by <code>(1 − α/2)</code>, keeping queues ~10×
                  smaller with near-100% link utilization.
                </li>
                <li>
                  <strong>On the public Internet (Why L4S needs DualQ):</strong> Mixing proportional-backoff{' '}
                  <code>ECT(1)</code> flows (TCP Prague / BBRv3-L4S) with classic <code>ECT(0)</code> CUBIC in one
                  FIFO queue fails twice: CUBIC fills the deep queue (destroying L4S’s 1 ms latency), while DCTCP’s
                  gentle <code>(1 − α/2)</code> cuts starve CUBIC’s <code>0.7×</code> cuts! L4S’s{' '}
                  <strong>DualQ Coupled AQM</strong> separates them into two queues with coupled marking{' '}
                  <code>p_L = k·p_C</code> for both sub-1 ms latency and classic fairness.
                </li>
              </ol>
              <p>
                <strong>Chapter 5 Arc Complete:</strong> You have traced congestion control from Van Jacobson’s
                1988 rescue of an 800× Internet collapse, through Chiu–Jain’s AIMD fairness proof, Mathis’s 10 Gbps
                wall, Bufferbloat &amp; FQ-CoDel, Linux CUBIC, Google BBRv1–v3, and all the way to microsecond
                datacenter fabrics (DCTCP, TIMELY, Swift) and sub-millisecond Internet L4S.
              </p>
              <p>
                Next in <strong>Chapter 6</strong>, we climb to the Application &amp; Modern Transport stack —
                seeing how <strong>DNS, TLS 1.3, HTTP/2, and QUIC (HTTP/3)</strong> build directly on top of
                TCP/UDP and congestion control (and how QUIC runs CUBIC/BBR in user space without TCP Head-of-Line
                blocking!).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
