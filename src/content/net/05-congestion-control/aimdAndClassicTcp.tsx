import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function CongestionCollapseSvg() {
  return (
    <svg
      viewBox="0 0 780 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Graph of Goodput versus Offered Load showing ideal capacity saturation versus the 1986 Internet Congestion Collapse cliff where goodput collapses from 32 Kbps to 40 bps"
    >
      {/* Left: Offered Load vs Goodput Curve */}
      <rect x="10" y="10" width="444" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="232" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Offered Load vs. Useful Goodput (The Collapse Cliff)
      </text>

      {/* Axes */}
      <line x1="58" y1="214" x2="430" y2="214" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="58" y1="214" x2="58" y2="48" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="244" y="238" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-muted)">
        Offered Load (Packets/sec injected into network)
      </text>
      <text
        x="24"
        y="132"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="650"
        fill="var(--text-muted)"
        transform="rotate(-90 24 132)"
      >
        Goodput (Useful Data/s)
      </text>

      {/* Bottleneck Capacity vertical line */}
      <line x1="218" y1="48" x2="218" y2="214" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="218" y="227" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Link Capacity C
      </text>

      {/* Ideal curve (dashed green) */}
      <polyline
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.2"
        strokeDasharray="6 4"
        points="58,214 218,74 420,74"
      />
      <text x="342" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Ideal Controlled Network
      </text>

      {/* Actual uncontrolled TCP 1986 collapse curve */}
      <path
        d="M 58 214 L 186 102 Q 214 78 232 90 Q 254 112 276 168 Q 305 204 420 210"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.8"
      />

      {/* Knee & Collapse callout dots */}
      <circle cx="218" cy="84" r="4.5" fill="var(--warn)" />
      <text x="150" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Queues fill → RTT spikes
      </text>

      <circle cx="348" cy="206" r="5" fill="var(--danger)" />
      <rect x="242" y="132" width="196" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="340" y="149" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--danger)">
        Congestion Collapse!
      </text>
      <text x="340" y="164" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Premature RTOs flood link
      </text>
      <text x="340" y="177" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        with duplicate copies → ~0% useful
      </text>

      {/* Right: October 1986 LBL <-> UC Berkeley Incident Card */}
      <rect x="468" y="10" width="302" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="619" y="32" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--danger)">
        October 1986: LBL ↔ UC Berkeley
      </text>
      <text x="619" y="48" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Van Jacobson (SIGCOMM 1988)
      </text>

      {/* Before / After Drop Visual */}
      <rect x="486" y="64" width="266" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="498" y="86" fontSize="10" fontWeight="700" fill="var(--ok)">
        Baseline Throughput:
      </text>
      <text x="740" y="86" textAnchor="end" fontSize="12" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">
        32,000 bps
      </text>

      {/* Big Down Arrow */}
      <line x1="619" y1="104" x2="619" y2="128" stroke="var(--danger)" strokeWidth="2.5" />
      <polygon points="613,124 625,124 619,134" fill="var(--danger)" />
      <text x="688" y="122" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--danger)">
        800× DROP!
      </text>

      <rect x="486" y="138" width="266" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="498" y="160" fontSize="10" fontWeight="700" fill="var(--danger)">
        Collapsed Goodput:
      </text>
      <text x="740" y="160" textAnchor="end" fontSize="12" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--danger)">
        40 bps
      </text>

      {/* Root cause death spiral */}
      <rect x="486" y="186" width="266" height="56" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="619" y="203" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        The Positive-Feedback Death Spiral
      </text>
      <text x="619" y="218" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Full router queue → delayed ACKs → premature RTO
      </text>
      <text x="619" y="232" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        → blind full-window retransmit → worse queue drops!
      </text>
    </svg>
  );
}

function ChiuJainPhasePlotSvg() {
  return (
    <svg
      viewBox="0 0 820 288"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chiu and Jain 1989 2-Flow Phase Plot comparing AIAD, MIMD, and AIMD trajectories relative to the Efficiency Line x1 + x2 = C and Fairness Line x1 = x2"
    >
      <defs>
        <marker id="cjArrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cjArrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="cjArrowOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* PANEL 1: AIAD (Fails Fairness) */}
      <g transform="translate(8, 8)">
        <rect x="0" y="0" width="256" height="270" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="128" y="21" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
          1. AIAD (+a, −b) — Fails Fairness
        </text>
        <text x="128" y="34" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
          Additive Increase / Additive Decrease
        </text>
        {/* Axes */}
        <line x1="36" y1="232" x2="236" y2="232" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="36" y1="232" x2="36" y2="46" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="228" y="247" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
        <text x="26" y="56" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>
        {/* Efficiency line: x1+x2 = C (36,72) to (196,232) */}
        <line x1="36" y1="72" x2="196" y2="232" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Fairness line: x1 = x2 (36,232) to (196,72) */}
        <line x1="36" y1="232" x2="196" y2="72" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="116" cy="152" r="4" fill="var(--ok)" />
        {/* AIAD Trajectory: starts at (122, 212) -> moves (+45° parallel to fairness) to (162, 172), then (-45° back!) */}
        <circle cx="122" cy="212" r="3.5" fill="var(--text)" />
        <line x1="122" y1="212" x2="162" y2="172" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#cjArrowRed)" />
        <line x1="162" y1="172" x2="132" y2="202" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#cjArrowRed)" />
        <text x="128" y="260" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
          Slides back &amp; forth parallel to x₁ = x₂ forever
        </text>
      </g>

      {/* PANEL 2: MIMD (Fails Fairness) */}
      <g transform="translate(282, 8)">
        <rect x="0" y="0" width="256" height="270" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="128" y="21" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--warn)">
          2. MIMD (×a, ×b) — Fails Fairness
        </text>
        <text x="128" y="34" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
          Multiplicative Increase / Multiplicative Decrease
        </text>
        {/* Axes */}
        <line x1="36" y1="232" x2="236" y2="232" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="36" y1="232" x2="36" y2="46" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="228" y="247" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
        <text x="26" y="56" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>
        {/* Efficiency & Fairness */}
        <line x1="36" y1="72" x2="196" y2="232" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="36" y1="232" x2="196" y2="72" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="116" cy="152" r="4" fill="var(--ok)" />
        {/* Ray from origin (36, 232) through (122, 209) -> (180, 194) */}
        <line x1="36" y1="232" x2="206" y2="187" stroke="var(--warn)" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
        <circle cx="122" cy="209" r="3.5" fill="var(--text)" />
        <line x1="122" y1="209" x2="180" y2="194" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#cjArrowRed)" />
        <line x1="180" y1="194" x2="108" y2="213" stroke="var(--warn)" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#cjArrowRed)" />
        <text x="128" y="260" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
          Locked on radial ray: ratio x₁/x₂ never changes!
        </text>
      </g>

      {/* PANEL 3: AIMD (Converges to Exact Optimum!) */}
      <g transform="translate(556, 8)">
        <rect x="0" y="0" width="256" height="270" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
        <text x="128" y="21" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="var(--ok)">
          3. AIMD (+1, ×0.5) — Converges!
        </text>
        <text x="128" y="34" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
          Additive Increase / Multiplicative Decrease
        </text>
        {/* Axes */}
        <line x1="36" y1="232" x2="236" y2="232" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="36" y1="232" x2="36" y2="46" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="228" y="247" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
        <text x="26" y="56" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>
        {/* Efficiency & Fairness */}
        <line x1="36" y1="72" x2="196" y2="232" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="180" y="226" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">x₁+x₂=C</text>
        <line x1="36" y1="232" x2="196" y2="72" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="192" y="67" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">x₁=x₂</text>

        <circle cx="136" cy="222" r="3.5" fill="var(--text)" />
        {/* Step 1 AI */}
        <line x1="136" y1="222" x2="161" y2="197" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#cjArrowOk)" />
        {/* Step 2 MD */}
        <line x1="161" y1="197" x2="98.5" y2="214.5" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#cjArrowBlue)" />
        {/* Step 3 AI */}
        <line x1="98.5" y1="214.5" x2="138.5" y2="174.5" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#cjArrowOk)" />
        {/* Step 4 MD */}
        <line x1="138.5" y1="174.5" x2="87.3" y2="203.3" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#cjArrowBlue)" />
        {/* Step 5 AI */}
        <line x1="87.3" y1="203.3" x2="127.3" y2="163.3" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#cjArrowOk)" />

        {/* Optimal intersection target */}
        <circle cx="116" cy="152" r="5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
        <text x="116" y="141" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)">
          (C/2, C/2)
        </text>

        <text x="128" y="260" textAnchor="middle" fontSize="8.1" fontWeight="650" fill="var(--ok)">
          +1 moves 45°; ×0.5 halves gap each cycle!
        </text>
      </g>
    </svg>
  );
}

function SlowStartHandoffSvg() {
  return (
    <svg
      viewBox="0 0 780 252"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Congestion window progression during Slow Start doubling each RTT from 1 to 16 MSS until ssthresh, then transitioning to linear Congestion Avoidance growing 1 MSS per RTT"
    >
      {/* Background */}
      <rect x="8" y="8" width="764" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Axes */}
      <line x1="68" y1="204" x2="748" y2="204" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="68" y1="204" x2="68" y2="30" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* Phase Shading */}
      <rect x="68" y="30" width="268" height="174" fill="var(--purple)" opacity="0.06" />
      <rect x="336" y="30" width="412" height="174" fill="var(--accent)" opacity="0.06" />
      <line x1="336" y1="30" x2="336" y2="204" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* Phase Titles */}
      <text x="202" y="48" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--purple)">
        Phase 1: Slow Start (Exponential)
      </text>
      <text x="202" y="63" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +1 MSS per ACK  ⇒  2× per RTT
      </text>

      <text x="542" y="48" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--accent)">
        Phase 2: Congestion Avoidance (CA — Additive Increase)
      </text>
      <text x="542" y="63" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (cwnd / MSS) ACKs/RTT × (MSS² / cwnd) = +1 MSS / RTT
      </text>

      {/* ssthresh horizontal line (at cwnd = 16 MSS -> y = 104) */}
      <line x1="68" y1="104" x2="748" y2="104" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="734" y="120" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        ssthresh = 16 MSS (post-loss / cached; fresh start = ∞)
      </text>

      {/* Y-Axis Labels (0 to 24 MSS: y = 204 - (mss/24)*150) */}
      {[
        { mss: 0, y: 204 },
        { mss: 8, y: 154 },
        { mss: 16, y: 104 },
        { mss: 24, y: 54 },
      ].map((t) => (
        <g key={t.mss}>
          <line x1="63" y1={t.y} x2="68" y2={t.y} stroke="var(--border-strong)" />
          <text x="58" y={t.y + 3} textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {t.mss}
          </text>
        </g>
      ))}
      <text
        x="22"
        y="118"
        textAnchor="middle"
        fontSize="9.2"
        fontWeight="700"
        fill="var(--text-muted)"
        transform="rotate(-90 22 118)"
      >
        cwnd (MSS)
      </text>

      {/* X-Axis Ticks (RTT 0..10: x = 68 + rtt*67) */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rtt) => {
        const x = 68 + rtt * 67;
        return (
          <g key={rtt}>
            <line x1={x} y1="204" x2={x} y2="209" stroke="var(--border-strong)" />
            <text x={x} y="221" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              RTT {rtt}
            </text>
          </g>
        );
      })}

      {/* Exponential Slow Start Curve: (0,1), (1,2), (2,4), (3,8), (4,16) */}
      <polyline
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.8"
        points="68,197.8 135,191.5 202,179 269,154 336,104"
      />
      {/* Linear Congestion Avoidance Curve: (4,16), (5,17), (6,18), (7,19), (8,20), (9,21), (10,22) */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
        points="336,104 403,97.8 470,91.5 537,85.3 604,79 671,72.8 738,66.5"
      />

      {/* Data Dots & Labels */}
      {[
        { x: 68, y: 197.8, lbl: '1', c: 'var(--purple)' },
        { x: 135, y: 191.5, lbl: '2', c: 'var(--purple)' },
        { x: 202, y: 179, lbl: '4', c: 'var(--purple)' },
        { x: 269, y: 154, lbl: '8', c: 'var(--purple)' },
        { x: 336, y: 104, lbl: '16', c: 'var(--warn)' },
        { x: 470, y: 91.5, lbl: '18', c: 'var(--accent)' },
        { x: 604, y: 79, lbl: '20', c: 'var(--accent)' },
        { x: 738, y: 66.5, lbl: '22', c: 'var(--accent)' },
      ].map((pt) => (
        <g key={`${pt.x}-${pt.lbl}`}>
          <circle cx={pt.x} cy={pt.y} r="4.2" fill={pt.c} stroke="var(--bg-elevated)" strokeWidth="1.2" />
          <text x={pt.x} y={pt.y - 8} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="750" fill={pt.c}>
            {pt.lbl}
          </text>
        </g>
      ))}

      {/* Modern IW10 Annotation */}
      <rect x="76" y="108" width="200" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="176" y="123" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--purple)">
        Modern Initial Window (IW10, RFC 6928)
      </text>
      <text x="176" y="137" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Starts at 10 MSS (~14.6 KB)
      </text>
    </svg>
  );
}

function TahoeVsRenoSvg() {
  return (
    <svg
      viewBox="0 0 780 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of TCP Tahoe and TCP Reno cwnd sawtooth behavior on 3 Duplicate ACKs versus an RTO timeout"
    >
      <rect x="8" y="8" width="764" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Axes */}
      <line x1="60" y1="208" x2="744" y2="208" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="60" y1="208" x2="60" y2="30" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Legend */}
      <rect x="466" y="18" width="276" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <line x1="478" y1="31" x2="500" y2="31" stroke="var(--accent)" strokeWidth="2.6" />
      <text x="506" y="34" fontSize="9" fontWeight="700" fill="var(--accent)">TCP Reno (Fast Recovery)</text>
      <line x1="628" y1="31" x2="650" y2="31" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="656" y="34" fontSize="9" fontWeight="700" fill="var(--danger)">TCP Tahoe</text>

      {/* Event 1 vertical marker: 3 Dup ACKs at x = 260 */}
      <line x1="260" y1="36" x2="260" y2="208" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="4 3" />
      <rect x="192" y="213" width="136" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="260" y="227" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--warn)">
        Event 1: 3 Dup ACKs
      </text>

      {/* Event 2 vertical marker: Hard RTO Timeout at x = 530 */}
      <line x1="530" y1="36" x2="530" y2="208" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="4 3" />
      <rect x="462" y="213" width="136" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="530" y="227" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--danger)">
        Event 2: RTO Timeout
      </text>

      {/* Shared initial Slow Start -> CA up to W=24 at x=260 (y=58) */}
      <polyline
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2.4"
        points="60,200 95,188 128,158 156,104 260,58"
      />
      <text x="148" y="158" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Slow Start → Cong. Avoidance (CA)
      </text>

      {/* TAHOE after 3 Dup ACKs: crashes all the way to cwnd = 1 (y=200), Slow Starts back to ssthresh=12 (y=133) */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
        strokeDasharray="5 3"
        points="260,58 260,200 302,188 338,162 372,133 530,90"
      />
      <text x="318" y="198" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Tahoe resets cwnd = 1 MSS!
      </text>

      {/* RENO after 3 Dup ACKs: brief Fast Recovery inflation to ssthresh + 3 MSS (y=114), then deflates to ssthresh = 12 (y=133) -> linear CA! */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
        points="260,58 260,114 286,114 286,133 530,68"
      />
      <circle cx="273" cy="114" r="3" fill="var(--accent)" />
      <text x="275" y="106" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">
        +3 MSS
      </text>
      <text x="410" y="74" textAnchor="middle" fontSize="8.7" fontWeight="750" fill="var(--accent)">
        Reno Fast Recovery: brief +3 MSS inflation →
      </text>
      <text x="410" y="87" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--accent)">
        deflates to ssthresh (cwnd/2) in linear CA
      </text>

      {/* BOTH Reno & Tahoe after RTO Timeout at x=530: collapse to cwnd = 1 MSS (y=200), Slow Start to new ssthresh */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
        points="530,68 530,200 572,190 612,166 648,138 740,104"
      />
      <text x="642" y="186" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--danger)">
        Both reset cwnd = 1 MSS on RTO
      </text>
      <text x="642" y="199" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        (Zero ACKs returning = total pipe stall)
      </text>

      {/* Y-Axis Label */}
      <text
        x="22"
        y="120"
        textAnchor="middle"
        fontSize="9.2"
        fontWeight="700"
        fill="var(--text-muted)"
        transform="rotate(-90 22 120)"
      >
        cwnd (MSS)
      </text>
    </svg>
  );
}

const RWND_VS_CWND_SVG = (
  <svg
    viewBox="0 0 780 128"
    style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
    role="img"
    aria-label="Sender constrained by min(cwnd, rwnd): cwnd protects shared bottleneck router queue in the network core while rwnd protects the receiver socket buffer in RAM"
  >
    <rect x="8" y="6" width="764" height="116" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

    {/* Sender */}
    <rect x="16" y="18" width="182" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
    <text x="107" y="37" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--accent)">TCP Sender</text>
    <rect x="26" y="47" width="162" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
    <text x="107" y="62" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">
      Flight ≤ min(cwnd, rwnd)
    </text>
    <text x="107" y="88" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
      cwnd = local kernel estimate
    </text>
    <text x="107" y="100" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
      (never sent on the wire)
    </text>

    {/* Data Arrow */}
    <line x1="198" y1="54" x2="242" y2="54" stroke="var(--accent)" strokeWidth="2.2" />
    <polygon points="240,49 250,54 240,59" fill="var(--accent)" />
    <text x="223" y="46" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">DATA</text>

    {/* Bottleneck Router (cwnd) */}
    <rect x="252" y="18" width="252" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
    <text x="378" y="37" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--warn)">
      Bottleneck Router Queue (cwnd)
    </text>
    <rect x="264" y="47" width="228" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
    <text x="378" y="62" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
      Protects shared switch/router queues
    </text>
    <text x="378" y="88" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
      Inferred from drops, Dup ACKs, RTT or ECN
    </text>
    <text x="378" y="100" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
      Shared among competing Internet flows
    </text>

    {/* Data Arrow 2 */}
    <line x1="504" y1="54" x2="548" y2="54" stroke="var(--accent)" strokeWidth="2.2" />
    <polygon points="546,49 556,54 546,59" fill="var(--accent)" />

    {/* Receiver (rwnd) */}
    <rect x="558" y="18" width="204" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
    <text x="660" y="37" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--teal)">
      TCP Receiver (rwnd)
    </text>
    <rect x="570" y="47" width="180" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
    <text x="660" y="62" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
      Protects host socket RAM
    </text>
    <text x="660" y="88" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
      Explicit 16-bit Window header
    </text>
    <text x="660" y="100" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
      Advertised on returning ACKs
    </text>

    {/* Return ACK carrying rwnd */}
    <path d="M 558 96 L 206 96" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 3" />
    <polygon points="208,91 198,96 208,101" fill="var(--teal)" />
  </svg>
);

export const aimdAndClassicTcpTopic: Topic = {
  id: 'aimd-classic-tcp',
  number: '5.1',
  title: 'Congestion Collapse, AIMD & Classic TCP (Reno)',
  summary:
    'Distinguish receiver flow control (rwnd) from network congestion control (cwnd), trace the 1986 Internet collapse, prove why AIMD converges to fairness via the Chiu–Jain phase plot, and master Slow Start, Fast Recovery, and the Mathis throughput limit.',
  status: 'ready',
  sections: [
    {
      id: 'congestion-collapse-aimd-slow-start',
      number: '5.1.1',
      title: 'Congestion Collapse, AIMD & Slow Start',
      depth: 'concept',
      summary:
        'Why TCP needs a second window (cwnd), how uncontrolled retransmissions caused an 800× Internet collapse in 1986, why only AIMD converges to both efficiency and fairness, and how Slow Start safely discovers link capacity.',
      prerequisites: [
        'Chapter 1 (BDP, RTT, queueing delay)',
        'Chapter 4 (TCP sliding window, rwnd flow control, RTO, MSS)',
      ],
      terms: [
        'Congestion Window (cwnd)',
        'Flow Control vs. Congestion Control',
        'Congestion Collapse',
        'AIMD',
        'AIAD',
        'MIMD',
        'Chiu–Jain Phase Plot',
        'Slow Start',
        'ssthresh',
        'IW10',
      ],
      slides: [
        {
          id: 'rwnd-vs-cwnd',
          title: 'Flow Control (rwnd) vs. Congestion Control (cwnd)',
          subtitle:
            'Chapter 4 protected the receiver’s RAM with rwnd. Chapter 5 solves a much harder problem: protecting unknown shared routers in the middle of the Internet.',
          tag: 'Core Distinction',
          fragments: 2,
          takeaway:
            'A TCP sender’s effective flight limit is always min(cwnd, rwnd): rwnd protects one known receiver’s buffer, while cwnd protects every shared router queue along the path.',
          terms: ['Congestion Window (cwnd)', 'Flow Control vs. Congestion Control', 'Effective Window'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.48rem 0.75rem',
                  borderLeft: '3px solid var(--teal)',
                  background: 'var(--bg-elevated)',
                  fontSize: '0.75rem',
                  lineHeight: 1.45,
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Zero-Jargon Intuition &amp; Chapter 5 Vocabulary Primer:</strong>{' '}
                Imagine two drivers sharing one highway on-ramp without talking—<code>rwnd</code> (<strong>Receive Window</strong>)
                is the destination warehouse’s empty shelf space, while <code>cwnd</code> (<strong>Congestion Window</strong>)
                is the sender’s estimate of how many cars fit on the highway before traffic jams.{' '}
                <strong>MSS</strong> (<em>Maximum Segment Size</em>, ~1,460 B) = max payload per TCP packet;{' '}
                <strong>RTT</strong> (<em>Round-Trip Time</em>) = packet-to-ACK travel time;{' '}
                <strong>BDP</strong> (<em>Bandwidth-Delay Product</em>) = link rate × RTT (bytes filling the pipe);{' '}
                <strong>Dup ACKs</strong> (<em>Duplicate Acknowledgments</em>) = repeated ACKs signaling a missing packet;{' '}
                <strong>RTO</strong> (<em>Retransmission Timeout</em>) = safety timer when no ACK returns;{' '}
                <strong>ECN</strong> (<em>Explicit Congestion Notification</em>) = router marking IP header bits instead of dropping.
              </div>
              {RWND_VS_CWND_SVG}
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Flow Control — Receiver Window (<span style={{ textTransform: 'none' }}>rwnd</span>)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.46, color: 'var(--text-secondary)' }}>
                      <li><strong>Who it protects:</strong> The single destination host’s socket receive buffer in RAM.</li>
                      <li><strong>How the sender knows:</strong> Explicit 16-bit <code>Window</code> field inside every TCP ACK header—multiplied by a 2<sup>shift</sup> scale factor negotiated at handshake (<strong>TCP Window Scaling</strong>) so buffers can exceed 64 KB up to 1 GB.</li>
                      <li><strong>Nature of problem:</strong> End-to-end, 1-on-1, exact byte count known.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Congestion Control — Congestion Window (<span style={{ textTransform: 'none' }}>cwnd</span>)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.46, color: 'var(--text-secondary)' }}>
                      <li><strong>Who it protects:</strong> Every shared switch and router queue between sender and receiver (the bottleneck link).</li>
                      <li><strong>How the sender knows:</strong> Nobody tells you! Routers are stateless IP forwarders — TCP must <em>infer</em> congestion from packet drops, Dup ACKs, RTT growth, or explicit router congestion flags (ECN, Sec. 5.2).</li>
                      <li><strong>Nature of problem:</strong> Distributed, decentralized game among millions of competing flows.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="keep">
                <div
                  className="panel-box"
                  style={{
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    textAlign: 'center',
                    padding: '0.55rem 0.9rem',
                  }}
                >
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    TCP Sender Inflight Invariant
                  </div>
                  <MathFormula
                    tex="\text{Bytes In Flight} = \text{LastByteSent} - \text{LastByteAcked} \;\le\; \min(\text{cwnd},\; \text{rwnd})"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Example: If the receiver advertises <code>rwnd = 2 MB</code>, but the sender estimates{' '}
                    <code>cwnd = 64 KB</code> due to a congested link, TCP transmits at most <strong>64 KB</strong> per RTT.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Early TCP (RFC 793, 1981) shipped with <strong>flow control</strong> (<code>rwnd</code>) and
                retransmission timers, but <strong>zero congestion control</strong>. A sender could transmit a full
                receiver window immediately, assuming the network interior had infinite capacity.
              </p>
              <p>
                In a shared packet-switched network, a fast server on a 10 Gbps NIC talking to a fast receiver on a
                10 Gbps NIC may still traverse a 50 Mbps bottleneck link shared by 200 other users. Both endpoints
                have huge <code>rwnd</code> buffers, so flow control never slows them down — yet the bottleneck
                router buffer overflows immediately.
              </p>
              <Callout kind="invariant" title="Local Variable, Never Transmitted on the Wire">
                Unlike <code>rwnd</code>, which is explicitly carried in every TCP header, <code>cwnd</code> is a
                purely <strong>sender-side kernel variable</strong> (in Linux, <code>tp-&gt;snd_cwnd</code> inside{' '}
                <code>struct tcp_sock</code>, measured in MSS packets). The receiver never sees <code>cwnd</code>{' '}
                directly.
              </Callout>
            </>
          ),
        },
        {
          id: '1986-congestion-collapse',
          title: 'The 1986 Internet Congestion Collapse',
          subtitle:
            'What actually happens when TCP has reliability (retransmissions) without congestion control? Useful throughput drops toward zero.',
          tag: 'Historical Inflection',
          takeaway:
            'In October 1986, aggressive blind retransmissions into full router queues collapsed LBL↔UC Berkeley goodput 800× from 32 Kbps to 40 bps — motivating Van Jacobson’s 1988 TCP congestion control.',
          terms: ['Congestion Collapse', 'Goodput', 'Throughput', 'Offered Load'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <CongestionCollapseSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--text-muted)' }}>
                  <div className="panel-box-title" style={{ fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                    Offered Load
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Total packets/sec senders inject into the network (fresh data <em>plus</em> retransmissions).
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ fontSize: '0.78rem', color: 'var(--warn)', marginBottom: '0.12rem' }}>
                    Throughput (Link Utilization)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Raw bits/sec carried by the link — stays near 100% even while clogged with useless duplicate copies!
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ fontSize: '0.78rem', color: 'var(--ok)', marginBottom: '0.12rem' }}>
                    Goodput (Useful Data/s)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Unique, non-duplicate application payload bytes delivered per second — what collapsed to 40 bps!
                  </div>
                </div>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Congestion Avoidance and Control',
              authors: 'Van Jacobson & Michael J. Karels',
              venue: 'ACM SIGCOMM',
              year: 1988,
              note: 'Diagnosed the October 1986 LBL–UC Berkeley collapse and introduced Slow Start, AIMD, and RTT-variance RTO.',
            },
          ],
          notes: (
            <>
              <p>
                In October 1986, the early NSFNET/ARPANET Internet suffered a series of catastrophic{' '}
                <strong>congestion collapses</strong>. On a 3-hop path between Lawrence Berkeley Laboratory (LBL)
                and UC Berkeley (just 400 yards apart!), Van Jacobson measured data throughput plummeting from{' '}
                <strong>32 Kbps down to 40 bps</strong> — a factor of ~800× — even though every link was running at
                100% utilization!
              </p>
              <p>
                <strong>How can a 100%-busy link deliver almost 0% useful work?</strong>
              </p>
              <ol>
                <li>
                  Multiple hosts dump full <code>rwnd</code> bursts into a shared gateway router. Its queue fills,
                  driving RTT up from milliseconds to seconds.
                </li>
                <li>
                  Senders’ coarse RTO timers expire while the original packets are <em>still sitting in the router queue</em>{' '}
                  (or ACKs are delayed).
                </li>
                <li>
                  Senders blindly retransmit the entire window again. Now the router is transmitting 5–10 duplicate
                  copies of every single packet — and dropping fresh packets to make room for stale duplicates!
                </li>
              </ol>
              <Callout kind="production" title="Modern Incarnation: Microservice Retry Storms">
                The exact same positive-feedback collapse happens at Layer 7 today when a slow backend service
                causes callers to time out and aggressively retry without <strong>exponential backoff + jitter</strong>{' '}
                or adaptive concurrency limits — turning a brief latency blip into a total fleet outage.
              </Callout>
            </>
          ),
        },
        {
          id: 'chiu-jain-aimd-phase-plot',
          title: 'Why AIMD? The Chiu & Jain (1989) 2-Flow Phase Plot',
          subtitle:
            'How can two independent senders with zero communication converge to equal, 100%-efficient shares of an unknown bottleneck link?',
          tag: 'First-Principles Proof',
          fragments: 2,
          takeaway:
            'Only Additive Increase (+a) paired with Multiplicative Decrease (×b) zig-zags from any starting state directly onto the exact Efficiency (x₁ + x₂ = C) and Fairness (x₁ = x₂) intersection.',
          terms: ['AIMD', 'AIAD', 'MIMD', 'Chiu–Jain Phase Plot', 'Efficiency Line', 'Fairness Line'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <ChiuJainPhasePlotSvg />
              <div
                className="panel-box mono"
                style={{
                  padding: '0.38rem 0.7rem',
                  fontSize: '0.73rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--ok-soft)',
                  borderColor: 'var(--ok-border)',
                  textAlign: 'center',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Numeric AIMD Trace (C = 100):</strong>{' '}
                Start (80, 0) [gap 80] → AI (90, 10) → MD (45, 5) [gap <strong>40</strong>] → AI (70, 30) → MD (35, 15) [gap <strong>20</strong>] → AI (60, 40) → MD (30, 20) [gap <strong>10</strong>] → (55, 45) → <strong>(50, 50)</strong>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', borderLeft: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      Linear Control Law <span style={{ textTransform: 'none' }}>xᵢ(t+1) = a + b·xᵢ(t)</span>: Why AIAD &amp; MIMD Fail
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Under synchronous uniform binary feedback, <strong>AIAD</strong> (<em>Additive Increase / Additive Decrease</em>,{' '}
                      <code>b_I=b_D=1</code>) moves along a 45° line parallel to <code>x₁ = x₂</code>—preserving{' '}
                      <code>x₁ − x₂</code> forever. <strong>MIMD</strong> (<em>Multiplicative Increase / Multiplicative Decrease</em>,{' '}
                      <code>a_I=a_D=0</code>) scales along a ray from the origin—preserving the
                      unfair ratio <code>x₁ / x₂</code> forever!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      Chiu–Jain Theorem: <span style={{ textTransform: 'none' }}>b_I = 1, a_I &gt; 0 &amp; a_D = 0, 0 ≤ b_D &lt; 1</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Fairness + efficiency strictly require <strong>AIMD</strong>: <strong>Additive Increase</strong> (
                      <code>b_I=1, a_I&gt;0</code>, keeping <code>|x₁ − x₂|</code> constant at 45°) and{' '}
                      <strong>Multiplicative Decrease</strong> (<code>a_D=0, 0≤b_D&lt;1</code>, e.g. <code>0.5·xᵢ</code>),
                      cutting the gap every cycle!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Analysis of the Increase and Decrease Algorithms for Congestion Avoidance in Computer Networks',
              authors: 'Dah-Ming Chiu & Raj Jain',
              venue: 'Computer Networks and ISDN Systems',
              year: 1989,
              note: 'Proved via vector phase-space geometry that AIMD is the unique linear control law guaranteeing distributed convergence to both efficiency and fairness.',
            },
          ],
          notes: (
            <>
              <p>
                Consider two TCP flows sharing a single bottleneck link of unknown capacity <code>C</code>, sending
                at rates <code>x₁</code> and <code>x₂</code>. Both receive only a 1-bit binary congestion feedback
                signal: <code>0</code> (no drop → increase) or <code>1</code> (drop → decrease).
              </p>
              <p>
                We want a simple distributed rule that reaches two simultaneous goals from <em>any</em> starting
                point:
              </p>
              <ul>
                <li>
                  <strong>Efficiency:</strong> <code>x₁ + x₂ = C</code> (no wasted link bandwidth).
                </li>
                <li>
                  <strong>Fairness:</strong> <code>x₁ = x₂ = C / 2</code> (equal share).
                </li>
              </ul>
              <p>
                <strong>Numeric check of AIMD:</strong> Suppose <code>C = 100</code>, Flow 1 starts at{' '}
                <code>x₁ = 80</code> and Flow 2 joins at <code>x₂ = 0</code> (gap = 80).
              </p>
              <ul>
                <li>AI (+10 each) hits capacity: <code>(90, 10)</code> — gap is still 80.</li>
                <li>MD (×0.5 each) on drop: <code>(45, 5)</code> — gap drops from 80 to <strong>40</strong>!</li>
                <li>AI (+25 each) hits capacity: <code>(70, 30)</code> — gap stays 40.</li>
                <li>MD (×0.5 each) on drop: <code>(35, 15)</code> — gap drops from 40 to <strong>20</strong>!</li>
                <li>AI (+25 each) hits capacity: <code>(60, 40)</code> — gap stays 20.</li>
                <li>MD (×0.5 each) on drop: <code>(30, 20)</code> — gap drops from 20 to <strong>10</strong>!</li>
                <li>Peak points across cycles: <code>(90, 10) → (70, 30) → (60, 40) → (55, 45) → (52.5, 47.5) → (50, 50)</code> (gap halves every cycle: 80 → 40 → 20 → 10 → 5 → 0).</li>
              </ul>
              <Callout kind="invariant" title="Hidden Hypotheses in Chiu–Jain (1989)">
                Chiu &amp; Jain’s vector proof assumes <strong>synchronous discrete-time steps</strong> and{' '}
                <strong>uniform binary feedback</strong> (every flow sees congestion simultaneously and updates at the
                same clock rate). In real TCP Reno, flows increase by <code>+1 MSS</code> per <strong>their own RTT</strong>{' '}
                — breaking equal-rate AI when flows have different RTTs (proved in Section 5.1.2!).
              </Callout>
            </>
          ),
        },
        {
          id: 'slow-start-ssthresh',
          title: 'Slow Start & The ssthresh Handoff',
          subtitle:
            'Linear +1 MSS/RTT growth would take 10,000 RTTs to fill a 10 Gbps pipe. TCP discovers link capacity exponentially first, then hands off to AIMD.',
          tag: 'Startup Dynamics',
          fragments: 2,
          takeaway:
            'Slow Start doubles cwnd every RTT (+1 MSS per ACK) to find the bottleneck quickly in O(log BDP) RTTs, then switches at ssthresh to linear +1 MSS/RTT Congestion Avoidance.',
          terms: ['Slow Start', 'ssthresh', 'Congestion Avoidance', 'IW10', 'Self-Clocking'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SlowStartHandoffSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      Why Call Exponential Doubling “Slow Start”?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Compared to pre-1988 TCP — which blasted an entire 64 KB <code>rwnd</code> back-to-back at{' '}
                      <code>t = 0</code> — starting at a small initial window and waiting for ACKs to clock out
                      new packets (<strong>ACK self-clocking</strong>) was dramatically “slower” and prevented
                      instant router buffer overflow!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      The <span style={{ textTransform: 'none' }}>ssthresh</span> Boundary &amp; Modern IW10
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <code>ssthresh</code> (<strong>Slow Start Threshold</strong>) marks where exponential growth hands off to
                      linear Congestion Avoidance. A fresh connection starts with <code>ssthresh = ∞</code> (unlimited until the
                      first loss or delay trigger sets <code>ssthresh = cwnd/2</code>, like the cached <code>16 MSS</code> above).
                      Above <code>ssthresh</code>, <code>(cwnd/MSS)</code> ACKs each add <code>MSS²/cwnd</code> ={' '}
                      <code>+1 MSS/RTT</code>. Modern Linux/RFC 6928 starts at <strong>IW10</strong> (<em>Initial Window = 10
                      segments</em>, ~14.6 KB) so small web pages &amp; TLS certs finish in 1 RTT instead of 4!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'RFC 5681 — TCP Congestion Control',
              authors: 'M. Allman, V. Paxson & E. Blanton',
              venue: 'IETF Standards Track',
              year: 2009,
            },
            {
              label: 'RFC 6928 — Increasing TCP’s Initial Window (IW10)',
              authors: 'J. Chu, N. Dukkipati, Y. Cheng & M. Mathis',
              venue: 'IETF Experimental',
              year: 2013,
            },
          ],
          notes: (
            <>
              <p>
                <strong>How +1 MSS per ACK creates exponential doubling:</strong> Suppose{' '}
                <code>cwnd = 1 MSS</code>. The sender sends 1 segment. When its ACK arrives 1 RTT later, the sender
                increments <code>cwnd += 1 MSS</code> → now <code>cwnd = 2 MSS</code> and it sends 2 segments. When
                those 2 ACKs return, each adds <code>+1 MSS</code> → <code>cwnd = 4 MSS</code>, then 8, 16, 32...
                This obeys Jacobson’s <strong>Conservation of Packets</strong> principle: a new packet enters the
                network only when an old packet leaves (signaled by an ACK).
              </p>
              <p>
                <strong>Why not stay in Slow Start forever?</strong> Doubling every RTT overshoots the bottleneck
                capacity by up to 2× in a single RTT, triggering a massive burst of packet losses. Once{' '}
                <code>cwnd &gt;= ssthresh</code> (initialized to <code>∞</code> on a fresh connection, then set to{' '}
                <code>cwnd / 2</code> after the first loss, or triggered early via Linux <strong>HyStart++</strong> —
                Hybrid Slow Start, RFC 9406, which samples minimum RTT each round and exits Slow Start as soon as
                rising min-RTT signals a building queue before drops occur), TCP switches to{' '}
                <strong>Congestion Avoidance</strong>, increasing by only <code>+1 MSS</code> per full RTT:{' '}
                <code>(cwnd / MSS) ACKs/RTT × (MSS² / cwnd) per ACK = +1 MSS/RTT</code>.
              </p>
              <Callout kind="production" title="Linux Idle Trap & HFT Order-Entry Tuning">
                By default on Linux (<code>net.ipv4.tcp_slow_start_after_idle = 1</code>), a keep-alive HTTP/gRPC
                connection that sits idle for more than one RTO resets its <code>cwnd</code> back down to{' '}
                <code>IW10</code>! High-throughput RPC gateways, CDNs, and <strong>HFT order-entry engines</strong>{' '}
                routinely set <code>tcp_slow_start_after_idle = 0</code> and pin a larger <code>initcwnd</code> (via{' '}
                <code>ip route ... initcwnd</code>) so cold exchange sockets burst orders immediately after market
                lulls without paying Slow Start round trips.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-5-1-1',
          title: 'Concept Check: Effective Window & AIMD Convergence',
          subtitle: 'Predict how a TCP sender behaves when rwnd and cwnd disagree, and why MIMD cannot converge to fairness.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Host A connects to Host B across a shared 100 Mbps WAN link. Host B advertises rwnd = 512 KB, while Host A’s congestion window is cwnd = 64 KB. Meanwhile, an engineer proposes replacing AIMD with MIMD (×1.25 per RTT when no loss, ×0.5 on loss) so new flows ramp up faster."
              prompt="How many bytes can Host A have in flight right now, and what happens to fairness between two flows if you switch from AIMD to MIMD?"
              options={[
                {
                  id: 'a',
                  label: '512 KB in flight; MIMD converges faster to equal 50/50 link shares',
                  detail: 'Receiver window overrides cwnd; multiplicative growth closes gaps faster.',
                },
                {
                  id: 'b',
                  label: '64 KB in flight; MIMD drifts parallel to fairness just like AIAD',
                  detail: 'Multiplicative increase shifts x₁ − x₂ by a constant.',
                },
                {
                  id: 'c',
                  label: '64 KB in flight; MIMD preserves initial unfairness indefinitely',
                  detail: 'Inflight is min(cwnd, rwnd); multiplying both rates by the same factor keeps x₁ / x₂ constant.',
                },
                {
                  id: 'd',
                  label: '256 KB in flight; MIMD triggers immediate collapse down to 40 bps',
                  detail: 'TCP averages cwnd and rwnd to balance receiver and router buffers.',
                },
              ]}
              correctId="c"
              explanation="TCP always bounds bytes in flight by min(cwnd, rwnd) = min(64 KB, 512 KB) = 64 KB. Under MIMD, multiplying both flows by 1.25 on increase and 0.5 on decrease scales both coordinates equally — moving strictly along a radial ray from the origin in the Chiu–Jain phase plot so the initial unfair ratio x₁ / x₂ never improves."
            />
          ),
          notes: (
            <>
              <p>
                This retrieval check tests the two foundational invariants of Section 5.1.1 together:
              </p>
              <ol>
                <li>
                  <strong>Sender flight limit (<code>min(cwnd, rwnd)</code>):</strong> Host B’s 512 KB{' '}
                  <code>rwnd</code> only means the receiver’s socket RAM can absorb 512 KB. Because Host A’s{' '}
                  <code>cwnd = 64 KB</code> estimates that the shared 100 Mbps WAN routers will congest beyond 64 KB,{' '}
                  <code>min(64 KB, 512 KB) = 64 KB</code> caps inflight data. Raising <code>rwnd</code> cannot bypass a
                  network bottleneck!
                </li>
                <li>
                  <strong>Why MIMD fails Chiu–Jain fairness:</strong> Suppose Flow 1 starts at <code>x₁ = 80</code> and
                  Flow 2 starts at <code>x₂ = 20</code> (an unfair <code>4:1</code> ratio). Under MIMD (<code>×1.25</code>{' '}
                  up, <code>×0.5</code> down), both flows scale by the exact same multiplier: <code>(100, 25)</code>{' '}
                  then <code>(50, 12.5)</code>—still an exact <code>4:1</code> ratio! In the Chiu–Jain phase plot,
                  multiplying both coordinates moves strictly along a radial ray from the origin, so{' '}
                  <code>x₁ / x₂</code> never approaches <code>1</code>. Only AIMD’s 45° additive step plus radial
                  multiplicative cut shrinks <code>|x₁ − x₂|</code> every cycle.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'tahoe-reno-mathis-limit',
      number: '5.1.2',
      title: 'Tahoe, Reno, NewReno & The Mathis Throughput Limit',
      depth: 'mechanism',
      summary:
        'Contrast TCP Tahoe, Reno Fast Recovery, and NewReno/SACK; step through a live Reno state trace; derive the Mathis throughput equation proving why Reno breaks on 10 Gbps WANs; and quantify RTT unfairness.',
      prerequisites: [
        'Section 5.1.1 (cwnd, ssthresh, Slow Start, AIMD)',
        'Chapter 4 (Fast Retransmit via 3 Duplicate ACKs, SACK, RTO)',
      ],
      terms: [
        'TCP Tahoe',
        'TCP Reno',
        'TCP NewReno',
        'Fast Recovery',
        'Mathis Throughput Equation',
        'RTT Unfairness',
      ],
      slides: [
        {
          id: 'tahoe-reno-newreno',
          title: 'TCP Tahoe vs. Reno vs. NewReno (Fast Recovery)',
          subtitle:
            'Not all packet losses are equal: 3 Duplicate ACKs prove packets are still flowing through the pipe, whereas an RTO timeout means the pipe went completely silent.',
          tag: 'Loss Reaction',
          fragments: 2,
          takeaway:
            'TCP Reno’s Fast Recovery halves cwnd on 3 Duplicate ACKs instead of collapsing to 1 MSS like Tahoe, reserving the hard 1-MSS reset strictly for severe RTO timeouts.',
          terms: ['TCP Tahoe', 'TCP Reno', 'TCP NewReno', 'Fast Recovery'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TahoeVsRenoSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      TCP Tahoe (1988)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Added Slow Start, <strong>Congestion Avoidance (CA)</strong>, and Fast Retransmit — but treated{' '}
                      <em>every</em> loss identically: <code>ssthresh = cwnd / 2</code>, then slammed{' '}
                      <code>cwnd = 1 MSS</code>, draining the entire pipe on a single dropped segment.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      TCP Reno (1990) — Fast Recovery
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      3 Dup ACKs prove 3 later segments left the wire (Conservation of Packets!). Sets{' '}
                      <code>ssthresh = cwnd / 2</code>, briefly inflates <code>cwnd = ssthresh + 3 MSS</code> so
                      remaining inflight stays at <code>ssthresh</code>, then deflates into CA at <code>ssthresh</code>.
                      Hard RTO still resets to <code>1 MSS</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      NewReno (1999) &amp; SACK (RFC 6675)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Reno stumbled if <strong>2+ packets</strong> dropped in one window (exiting recovery on the
                      first <em>partial ACK</em> — an ACK covering only the first lost packet, not all pre-loss bytes).{' '}
                      <strong>NewReno</strong> stays in Fast Recovery until all pre-loss bytes are ACKed;{' '}
                      <strong>SACK</strong> (<em>Selective Acknowledgment</em> — a TCP header option where the receiver reports
                      exact non-contiguous received byte blocks instead of one cumulative byte offset) pinpoints every gap in 1 RTT.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'RFC 6582 — The NewReno Modification to TCP’s Fast Recovery Algorithm',
              authors: 'T. Henderson, S. Floyd, A. Gurtov & Y. Nishida',
              venue: 'IETF Standards Track',
              year: 2012,
            },
          ],
          notes: (
            <>
              <p>
                <strong>Why does Reno temporarily inflate <code>cwnd = ssthresh + 3 MSS</code> during Fast Recovery?</strong>
              </p>
              <p>
                Each Duplicate ACK proves that one segment has <em>left the network</em> and arrived at the
                receiver’s out-of-order buffer. By adding <code>+1 MSS</code> to <code>cwnd</code> for each
                received Dup ACK, Reno keeps the ACK clock ticking and transmits fresh segments once the number of
                remaining in-flight bytes falls below <code>ssthresh</code>. The instant a cumulative ACK covers the
                retransmitted packet, Reno <em>deflates</em> <code>cwnd = ssthresh</code> and resumes linear
                Congestion Avoidance.
              </p>
              <Callout kind="pitfall" title="Classic Reno Multi-Drop Collapse">
                When overflowing router buffers (tail-drop, Sec. 5.2.1) fill up, they frequently drop a <em>burst</em>{' '}
                of 2–4 consecutive packets from the same window. Vanilla TCP Reno could only recover 1 lost packet per
                Fast Recovery; the second loss caused either a second halving (¼ window) or an idle wait for a 200+ ms
                RTO timeout. SACK (Ch. 4) plus RFC 6675 loss recovery eliminates this by tracking exact missing byte
                ranges.
              </Callout>
            </>
          ),
        },
        {
          id: 'reno-state-trace',
          title: 'Interactive Trace: TCP Reno Congestion State Machine',
          subtitle:
            'Step through cwnd, ssthresh, and phase transitions from IW10 Slow Start through Fast Recovery and a hard RTO reset.',
          tag: 'State Trace',
          takeaway:
            'Watch how ssthresh records half the pre-loss cwnd as memory of bottleneck capacity, while 3 Dup ACKs preserve pipe flow and an RTO forces a full restart from 1 MSS.',
          terms: ['Fast Recovery', 'Congestion Avoidance', 'RTO Reset'],
          visual: (
            <StateTrace
              title="TCP Reno Sender Variables (MSS = 1,460 B, rwnd = 256 MSS)"
              columns={['Sender Variable', 'Value', 'Change from Previous Step']}
              steps={[
                {
                  label: 'Start (IW10)',
                  summary: 'Connection completes 3-Way Handshake. Modern TCP starts at IW10 = 10 MSS with ssthresh = ∞.',
                  status: 'normal',
                  state: {
                    Phase: 'SLOW_START',
                    'cwnd (MSS)': '10 MSS (14.6 KB)',
                    'ssthresh (MSS)': '∞ (65535)',
                    'Last Event': '3WHS complete (RFC 6928 IW10)',
                    'Next Growth Rule': '+1 MSS per ACK (doubles per RTT)',
                  },
                },
                {
                  label: 'RTT +1 (Doubling)',
                  summary: 'All 10 segments are ACKed cleanly. Each ACK adds +1 MSS, doubling cwnd to 20 MSS.',
                  status: 'normal',
                  state: {
                    Phase: 'SLOW_START',
                    'cwnd (MSS)': '20 MSS (29.2 KB)',
                    'ssthresh (MSS)': '∞ (65535)',
                    'Last Event': '10 ACKs received',
                    'Next Growth Rule': '+1 MSS per ACK (doubles per RTT)',
                  },
                },
                {
                  label: 'RTT +2 (40 MSS)',
                  summary: 'Slow Start doubles again to 40 MSS. Bottleneck router queue begins building up.',
                  status: 'normal',
                  state: {
                    Phase: 'SLOW_START',
                    'cwnd (MSS)': '40 MSS (58.4 KB)',
                    'ssthresh (MSS)': '∞ (65535)',
                    'Last Event': '20 ACKs received',
                    'Next Growth Rule': '+1 MSS per ACK (doubles per RTT)',
                  },
                },
                {
                  label: '3 Dup ACKs!',
                  summary: 'Single packet dropped! 3 Dup ACKs trigger Fast Retransmit & Fast Recovery: ssthresh = 40/2 = 20, cwnd = 20 + 3 = 23.',
                  status: 'fault',
                  state: {
                    Phase: 'FAST_RECOVERY',
                    'cwnd (MSS)': '23 MSS (inflated: ssthresh + 3)',
                    'ssthresh (MSS)': '20 MSS (29.2 KB)',
                    'Last Event': '3 Duplicate ACKs → Fast Retransmit',
                    'Next Growth Rule': '+1 MSS per extra Dup ACK',
                  },
                },
                {
                  label: 'Exit Recovery',
                  summary: 'Cumulative ACK arrives covering the retransmitted packet! Reno deflates cwnd to ssthresh (20 MSS) and enters Congestion Avoidance.',
                  status: 'ok',
                  state: {
                    Phase: 'CONG_AVOIDANCE',
                    'cwnd (MSS)': '20 MSS (29.2 KB)',
                    'ssthresh (MSS)': '20 MSS (29.2 KB)',
                    'Last Event': 'Recovery ACK received (window deflated)',
                    'Next Growth Rule': '+1 MSS per full RTT (linear AIMD)',
                  },
                },
                {
                  label: 'CA Linear (+4 RTTs)',
                  summary: 'Four clean RTTs in Congestion Avoidance gently probe +1 MSS/RTT from 20 → 24 MSS.',
                  status: 'normal',
                  state: {
                    Phase: 'CONG_AVOIDANCE',
                    'cwnd (MSS)': '24 MSS (35.0 KB)',
                    'ssthresh (MSS)': '20 MSS (29.2 KB)',
                    'Last Event': '4 clean RTTs (+1 MSS each)',
                    'Next Growth Rule': '+1 MSS per full RTT (linear AIMD)',
                  },
                },
                {
                  label: 'Hard RTO Timeout!',
                  summary: 'Severe burst drops entire tail of window — zero ACKs arrive until RTO expires! ssthresh = 24/2 = 12, cwnd slams back to 1 MSS.',
                  status: 'fault',
                  state: {
                    Phase: 'SLOW_START',
                    'cwnd (MSS)': '1 MSS (1.46 KB — pipe drained!)',
                    'ssthresh (MSS)': '12 MSS (17.5 KB)',
                    'Last Event': 'RTO expired (silence on wire)',
                    'Next Growth Rule': 'Exponential Slow Start until 12 MSS',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the sharp contrast between <strong>Step 4 (3 Dup ACKs)</strong> and{' '}
                <strong>Step 7 (RTO Timeout)</strong>:
              </p>
              <ul>
                <li>
                  On 3 Duplicate ACKs, throughput briefly dips by 50% (from 40 to 20 MSS) and immediately resumes
                  smooth pipelined delivery without losing ACK self-clocking.
                </li>
                <li>
                  On an RTO timeout, the sender not only sat idle waiting for the timer (often 200 ms+ in Linux),
                  but also resets <code>cwnd = 1 MSS</code> — requiring <code>log₂(12) ≈ 4</code> RTTs of Slow
                  Start just to climb back to the new <code>ssthresh = 12 MSS</code>!
                </li>
              </ul>
              <Callout kind="production" title="Linux RFC 6937 Proportional Rate Reduction (PRR)">
                Modern Linux replaces Reno’s awkward <code>cwnd = ssthresh + 3</code> inflation trick with{' '}
                <strong>PRR (RFC 6937)</strong>, which smoothly paces out new transmissions during Fast Recovery
                using a token ratio so <code>inflight</code> converges cleanly to <code>ssthresh</code> without
                causing a burst on recovery exit.
              </Callout>
            </>
          ),
        },
        {
          id: 'mathis-throughput-derivation',
          title: 'The Mathis Throughput Equation: Why TCP Reno Died at 10 Gbps',
          subtitle:
            'Derive the exact steady-state throughput ceiling of classic AIMD as a function of MSS, RTT, and packet loss rate p.',
          tag: 'Quantitative Derivation',
          takeaway:
            'TCP Reno throughput scales as 1.22·MSS / (RTT·√p): saturating a 10 Gbps × 100 ms fiber path requires p < 2×10⁻¹⁰ (fewer than 1 lost packet per 5 billion!).',
          terms: ['Mathis Throughput Equation', 'Sawtooth Cycle', 'High-BDP Failure'],
          visual: (
            <Derivation
              title="Mathis, Semke, Mahdavi & Ott (SIGCOMM CCR 1997) — AIMD Steady-State Bound"
              steps={[
                {
                  label: 'Steady-state AIMD sawtooth geometry',
                  tex: 'W_{\\min} = \\frac{W_{\\max}}{2}, \\qquad \\bar{W} = \\frac{W_{\\min} + W_{\\max}}{2} = \\frac{3}{4} W_{\\max}',
                  note: 'Between periodic drops at peak window W_max (in MSS), Reno cuts cwnd in half and climbs linearly back by +1 MSS/RTT, averaging 0.75·W_max segments per RTT.',
                },
                {
                  label: 'Packets delivered per sawtooth cycle',
                  tex: 'N_{\\text{cycle}} = \\underbrace{\\left(\\frac{W_{\\max}}{2}\\right)}_{\\text{RTTs per cycle}} \\times \\underbrace{\\left(\\frac{3}{4} W_{\\max}\\right)}_{\\text{avg pkts / RTT}} = \\frac{3}{8} W_{\\max}^2',
                  note: 'Climbing from W_max/2 to W_max at +1 MSS/RTT takes W_max/2 round trips. Area under the sawtooth trapezoid equals 3/8 · W_max² packets.',
                },
                {
                  label: 'Relate peak window W_max to packet loss probability p',
                  tex: 'p = \\frac{1}{N_{\\text{cycle}}} = \\frac{8}{3 W_{\\max}^2} \\implies W_{\\max} = \\sqrt{\\frac{8}{3p}}',
                  note: 'Exactly 1 loss event ends each sawtooth cycle of N_cycle packets, so loss rate p = 1 / N_cycle.',
                },
                {
                  label: 'Substitute W_max into average throughput',
                  tex: '\\text{Throughput} = \\frac{\\bar{W} \\cdot \\text{MSS}}{\\text{RTT}} = \\frac{\\frac{3}{4}\\sqrt{\\frac{8}{3p}} \\cdot \\text{MSS}}{\\text{RTT}} = \\frac{\\sqrt{3/2} \\cdot \\text{MSS}}{\\text{RTT} \\cdot \\sqrt{p}} \\approx \\frac{1.22 \\cdot \\text{MSS}}{\\text{RTT} \\cdot \\sqrt{p}}',
                  note: 'The famous square-root law: doubling RTT halves throughput, and throughput degrades inversely with √p.',
                },
                {
                  label: 'Four Formal Mathis (1997) Hypotheses & Real-World Constants',
                  tex: 'C_{\\text{det}} = \\sqrt{\\tfrac{3}{2}} \\approx 1.225, \\quad C_{\\text{Poisson}} \\approx 1.309, \\quad C_{\\text{DelACK}} = \\sqrt{\\tfrac{3}{4}} \\approx 0.87',
                  note: 'Assumes: (1) periodic deterministic loss (Poisson shifts to ~1.309), (2) NO Delayed ACKs (RFC 1122 DelACK cuts byte-unaware Reno growth to +0.5 MSS/RTT → √(3/4) ≈ 0.87), (3) constant RTT, and (4) zero RTO timeouts.',
                },
                {
                  label: 'Plug in a modern 10 Gbps × 100 ms WAN link (MSS = 1,460 B)',
                  tex: 'p \\approx \\left(\\frac{1.22 \\times 1460 \\times 8\\text{ bits}}{0.1\\text{ s} \\times 10^{10}\\text{ bps}}\\right)^2 \\approx 2.0 \\times 10^{-10} \\;\\;(\\text{< 1 loss per } 5 \\times 10^9 \\text{ pkts!})',
                  note: 'At 10 Gbps (856,000 pkts/s), TCP Reno needs ~1.6 HOURS of error-free transmission per drop to stay at line rate — impossible on real fibers (Bit Error Rate [BER] ~10⁻¹²) or switches!',
                },
              ]}
            />
          ),
          references: [
            {
              label: 'The Macroscopic Behavior of the TCP Congestion Avoidance Algorithm',
              authors: 'Matthew Mathis, Jeffrey Semke, Jamshid Mahdavi & Teunis Ott',
              venue: 'ACM SIGCOMM Computer Communication Review',
              year: 1997,
              note: 'Derived the 1.22·MSS/(RTT·√p) bound revealing why classic AIMD cannot scale to high-BDP fat pipes.',
            },
          ],
          notes: (
            <>
              <p>
                <strong>How long does one Reno sawtooth take at 10 Gbps × 100 ms?</strong>
              </p>
              <p>
                The BDP of a 10 Gbps × 100 ms link is <code>125 MB ≈ 85,600 MSS</code>. After a single packet drop,
                Reno halves <code>cwnd</code> from 85,600 MSS down to 42,800 MSS. Climbing back at{' '}
                <code>+1 MSS</code> per 100 ms RTT takes:
              </p>
              <p>
                <code>42,800 RTTs × 0.1 s/RTT = 4,280 seconds = 1 hour and 11 minutes!</code>
              </p>
              <p>
                Even a single random bit flip or transient switch microburst resets that 71-minute climb back to
                half speed! This exact mathematical wall forced the networking industry to invent high-speed
                curves like <strong>TCP CUBIC</strong> (Section 5.2.1) and model-based <strong>BBR</strong>{' '}
                (Section 5.2.2).
              </p>
              <Callout kind="research" title="Padhye et al. (SIGCOMM 1998) — Refined Timeout Model">
                Mathis’s model assumes periodic losses recovered cleanly via Fast Recovery (no RTO timeouts). When
                loss rates exceed ~1–2%, RTO timeouts dominate; Padhye, Firoiu, Towsley &amp; Kurose (SIGCOMM 1998)
                extended the formula with RTO terms showing throughput collapses even faster than{' '}
                <code>1 / √p</code> under heavy loss.
              </Callout>
            </>
          ),
        },
        {
          id: 'rtt-unfairness-wireless-flaw',
          title: 'RTT Unfairness & Wireless Loss: Classic Reno’s Twin Blind Spots',
          subtitle:
            'Even on a modest 100 Mbps link, Reno’s RTT-coupled growth creates severe bandwidth starvation — and random radio drops crush throughput.',
          tag: 'Failure Modes',
          fragments: 2,
          takeaway:
            'Because Reno increments cwnd once per RTT, a 10 ms flow steals ~10× the bandwidth of a 100 ms flow — and treating 1% wireless loss as congestion slashes 100 Mbps down to ~7.1 Mbps.',
          terms: ['RTT Unfairness', 'Non-Congestive Loss', 'ACK-Clock Bias'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Two TCP Reno Flows Sharing One 100 Mbps Bottleneck (Equal Loss Probability p)"
                defaultScale="linear"
                footnote="Under equal loss probability p, Reno throughput scales as 1/RTT (up to 1/RTT² under synchronized router queue drops, Sec. 5.2.1)."
                items={[
                  {
                    label: 'Flow A (Short RTT = 10 ms)',
                    sublabel: 'Grows +1 MSS every 10 ms (+100 MSS/sec)',
                    value: 90.9,
                    displayValue: '90.9 Mbps',
                    tone: 'accent',
                  },
                  {
                    label: 'Flow B (Long RTT = 100 ms)',
                    sublabel: 'Grows +1 MSS every 100 ms (+10 MSS/sec)',
                    value: 9.1,
                    displayValue: '9.1 Mbps',
                    tone: 'danger',
                  },
                  {
                    label: 'Reno on 100 Mbps + 1% Wi-Fi Loss',
                    sublabel: 'Mathis ceiling @ 20 ms RTT, MSS = 1,460 B, p = 0.01',
                    value: 7.1,
                    displayValue: '7.1 Mbps',
                    tone: 'warn',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      1. Why Short-RTT Flows Bully Long-RTT Flows
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In Reno, throughput is proportional to <code>1 / RTT</code> (or up to <code>1 / RTT²</code>{' '}
                      under synchronized router queue drops when a full buffer drops both flows at once, Sec. 5.2.1,
                      because Flow A completes 10× more AI cycles between drops!). A local NYC flow (10 ms) starves a
                      London flow (100 ms) sharing the same ingress router.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      2. Loss ≠ Congestion on Wi-Fi / 4G / 5G
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Reno assumes <strong>100% of packet drops come from full router queues</strong>. On a noisy
                      cellular or Wi-Fi hop with <code>1%</code> radio bit-error loss, Reno slashes{' '}
                      <code>cwnd</code> in half every ~100 packets — crippling a 100 Mbps link to{' '}
                      <strong>~7.1 Mbps</strong> (<code>1.22 × 1,460 B / (20 ms × √0.01)</code>)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Low-Rate TCP-Targeted Denial of Service Attacks (The Shrew vs. the Mice and Elephants)',
              authors: 'Aleksandar Kuzmanovic & Edward W. Knightly',
              venue: 'ACM SIGCOMM',
              year: 2003,
              note: 'Demonstrated how periodic sub-second bursts timed to RTO_min collapse TCP throughput using <10% average link bandwidth.',
            },
            {
              label: 'TCP Congestion Control with a Misbehaving Receiver',
              authors: 'Stefan Savage, Neal Cardwell, David Wetherall & Tom Anderson',
              venue: 'ACM SIGCOMM CCR',
              year: 1999,
              note: 'Exposed ACK-splitting and Optimistic ACK attacks, motivating Appropriate Byte Counting (ABC, RFC 3465).',
            },
          ],
          notes: (
            <>
              <p>
                <strong>Proof of the 10× RTT Unfairness Ratio:</strong> From Mathis’s formula, when two Reno flows
                share a bottleneck experiencing the same packet drop probability <code>p</code> and identical{' '}
                <code>MSS</code>:
              </p>
              <MathFormula
                tex="\frac{\text{Throughput}_A}{\text{Throughput}_B} = \frac{1.22 \cdot \text{MSS} / (\text{RTT}_A \sqrt{p})}{1.22 \cdot \text{MSS} / (\text{RTT}_B \sqrt{p})} = \frac{\text{RTT}_B}{\text{RTT}_A} = \frac{100\text{ ms}}{10\text{ ms}} = 10\times"
                display
              />
              <p>
                Under synchronized queue drops where both flows lose a packet simultaneously every time a full router
                buffer overflows (tail-drop, Sec. 5.2.1), the disparity worsens toward <code>(RTT_B / RTT_A)²</code>{' '}
                because the short-RTT flow grows 10× higher in window size AND rotates that window 10× faster!
              </p>
              <Callout kind="production" title="Why CDNs & Edge PoPs Matter for Throughput Too">
                Moving a CDN edge server from 100 ms away to 10 ms away doesn’t just cut first-byte latency by
                10× — it also accelerates Slow Start ramp-up by 10× and boosts loss-based TCP throughput ceiling
                by 10× under identical packet loss!
              </Callout>
              <Callout kind="pitfall" title="Security Lens: Shrew Low-Rate DoS & Optimistic ACK / ACK-Splitting">
                Classic TCP congestion control trusts both the network timing and the receiver’s ACKs, creating two
                famous attack vectors:
                <br />• <strong>Shrew Low-Rate TCP DoS (Kuzmanovic &amp; Knightly, SIGCOMM 2003):</strong> An attacker
                fires short high-rate square-wave bursts timed to victims’ <code>RTO_min</code> (~200 ms–1 s),
                repeatedly forcing legitimate TCP flows into hard RTO timeouts and <code>cwnd = 1 MSS</code> while
                consuming &lt;10% average link capacity (mitigated by randomized <code>RTO_min</code> and fair
                queueing).
                <br />• <strong>Optimistic ACK &amp; ACK-Splitting (Savage et al., SIGCOMM CCR 1999):</strong> A
                misbehaving receiver splits a single 1,460 B segment into dozens of tiny ACKs (or pre-ACKs packets
                before receiving them) to trick a sender’s per-ACK <code>cwnd</code> growth into flooding the network.
                Modern stacks mitigate ACK-splitting via <strong>Appropriate Byte Counting (ABC, RFC 3465)</strong>,
                which increments <code>cwnd</code> strictly by <em>newly acknowledged bytes</em> rather than ACK packet
                count!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-5-1-2',
          title: 'Mechanism Check: Diagnosing a Slow 10 Gbps WAN Transfer',
          subtitle: 'Apply Mathis’s equation and Reno’s loss recovery rules to a realistic Staff SRE incident.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An SRE transfers a 500 GB database backup over a dedicated 10 Gbps fiber circuit between Virginia and Frankfurt (RTT = 100 ms, MSS = 1,460 B) using a legacy host pinned to TCP Reno. Monitoring shows a tiny 0.01% (p = 10⁻⁴) optical bit-error drop rate — and throughput is stuck at ~14 Mbps instead of 10,000 Mbps!"
              prompt="Using the Mathis equation, what explains the 700× shortfall — and what happens if the receiver has a huge 256 MB rwnd?"
              options={[
                {
                  id: 'a',
                  label: 'Raising rwnd to 512 MB immediately unlocks the full 10 Gbps wire rate',
                  detail: 'The 125 MB BDP requires an even larger receiver buffer.',
                },
                {
                  id: 'b',
                  label: 'Reno stays stuck in Slow Start because IW10 cannot exceed 14.6 KB',
                  detail: 'Slow Start terminates permanently after the first packet drop.',
                },
                {
                  id: 'c',
                  label: 'Only RTO timeouts throttle throughput; 3 Dup ACKs preserve 10 Gbps',
                  detail: 'Fast Recovery prevents cwnd from decreasing on isolated drops.',
                },
                {
                  id: 'd',
                  label: 'Mathis caps Reno near ~14.2 Mbps regardless of the 256 MB rwnd size',
                  detail: 'At p = 10⁻⁴ and 100 ms RTT, Reno peaks at W_max ≈ 163 MSS (avg W̄ ≈ 122 MSS) before the next drop halves it.',
                },
              ]}
              correctId="d"
              explanation="Plug the numbers directly into Mathis’s formula: (1.22 × 1,460 × 8 bits) / (0.1 s × √10⁻⁴) = 14,250 bits / 0.001 s = 14.25 Mbps! At p = 10⁻⁴, peak window W_max = √(8 / 3p) ≈ 163 MSS (~238 KB) and average window W̄ = ¾ W_max ≈ 122 MSS (~179 KB), so min(cwnd, rwnd) ignores the 256 MB rwnd completely. Fixing this requires switching off Reno to CUBIC or BBR (and fixing the dirty fiber optic transceiver!)."
            />
          ),
          notes: (
            <>
              <p>
                This is one of the most common real-world Staff SRE debugging scenarios: an engineer buys a 10 Gbps
                or 100 Gbps inter-region link, verifies <code>rwnd</code> and TCP socket buffers (<code>rmem_max</code> /{' '}
                <code>wmem_max</code>) are huge, yet single-stream throughput crawls at tens of Mbps. Walk through the
                four steps cleanly:
              </p>
              <ol>
                <li>
                  <strong>Plug into Mathis’s formula:</strong> Convert <code>MSS = 1,460 B = 11,680 bits</code>,{' '}
                  <code>RTT = 0.1 s</code>, and <code>p = 10⁻⁴</code> (so <code>√p = 10⁻² = 0.01</code>). Then{' '}
                  <code>1.22 × 11,680 / (0.1 × 0.01) = 14,250 / 0.001 = 14.25 Mbps</code>—a 700× shortfall!
                </li>
                <li>
                  <strong>Check window size vs. 256 MB <code>rwnd</code>:</strong> At <code>p = 10⁻⁴</code>, Reno peaks
                  at <code>W_max = √(8 / 3p) ≈ 163 MSS (~238 KB)</code> and averages{' '}
                  <code>W̄ = ¾ W_max ≈ 122 MSS (~179 KB)</code>—barely <strong>0.14%</strong> of the 125 MB BDP. Because{' '}
                  <code>min(cwnd, rwnd)</code> always picks the smaller bound, raising <code>rwnd</code> from 256 MB to
                  512 MB changes nothing.
                </li>
                <li>
                  <strong>Eliminate distractors:</strong> Option (b) is false because Slow Start is not permanent—Reno
                  enters linear Congestion Avoidance at <code>ssthresh</code>; option (c) is false because 3 Dup ACKs
                  still halve <code>cwnd</code> every ~26,667 packets.
                </li>
                <li>
                  <strong>Remediation:</strong> Clean/replace the dirty optical transceiver (dropping <code>p</code>{' '}
                  below <code>10⁻¹⁰</code>) and migrate from Reno to <strong>TCP CUBIC</strong> or <strong>BBR</strong>{' '}
                  (Section 5.2).
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
