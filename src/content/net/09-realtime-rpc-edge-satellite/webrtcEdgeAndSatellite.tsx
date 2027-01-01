import { useState } from 'react';
import { Activity, Radio, Sliders, Wifi } from 'lucide-react';
import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { useSlidePlayback } from '@/components/SlideContext';
import {
  BitField,
  CheckQuestion,
  CustomLab,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function MouthToEarBudgetSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of WebRTC UDP mouth-to-ear 110 ms budget versus TCP Head-of-Line retransmission pushing audio past the 150 ms interactive threshold"
    >
      {/* Top bar: WebRTC UDP budget */}
      <text x="14" y="24" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        WebRTC over UDP/SRTP: 110 ms Mouth-to-Ear (Inside 150 ms ITU-T G.114 Interactive Budget)
      </text>

      {/* Segments (scale: 1 ms = 2.6 px, origin x=14) */}
      <rect x="14" y="34" width="66" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="47" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">Capture</text>
      <text x="47" y="63" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">20 ms</text>

      <rect x="84" y="34" width="110" height="36" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="139" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">WAN Network</text>
      <text x="139" y="63" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">35 ms one-way</text>

      <rect x="198" y="34" width="98" height="36" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="247" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">Jitter Buffer</text>
      <text x="247" y="63" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">30 ms</text>

      <rect x="300" y="34" width="80" height="36" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="340" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Dec/Render</text>
      <text x="340" y="63" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">25 ms</text>

      {/* 150 ms vertical threshold line */}
      <line x1="464" y1="26" x2="464" y2="174" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="376" y="174" width="178" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="465" y="187.5" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        150 ms Conversational Limit
      </text>

      {/* Bottom bar: TCP / WebSocket loss spike */}
      <text x="14" y="104" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        TCP / WebSocket Reliable Stream on 1% Packet Loss: 280+ ms Freeze (Talk-Over Collisions!)
      </text>

      <rect x="14" y="114" width="66" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="47" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">20 ms</text>

      <rect x="84" y="114" width="110" height="36" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="139" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">35 ms</text>

      <rect x="198" y="114" width="400" height="36" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="398" y="129" textAnchor="middle" fontSize="9.1" fontWeight="750" fill="var(--danger)">
        TCP HoL Stall: Retransmit + Wait for 1 Lost Packet (+150–250 ms)
      </text>
      <text x="398" y="143" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Newer frames sit trapped in kernel recv buffer; speaker freezes!
      </text>

      <rect x="604" y="114" width="114" height="36" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="661" y="129" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Inflated Jitter</text>
      <text x="661" y="143" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">+60 ms catchup</text>

      <rect x="722" y="114" width="76" height="36" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="760" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">25 ms</text>
    </svg>
  );
}

function AdaptiveJitterBufferSvg() {
  return (
    <svg
      viewBox="0 0 900 160"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Adaptive jitter buffer smoothing uneven WAN packet arrival intervals into steady 20 ms Opus audio playout ticks while dropping an overly late packet and invoking Packet Loss Concealment"
    >
      <rect x="8" y="8" width="884" height="144" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="450" y="27" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--purple)">
        Adaptive Jitter Buffer (30 ms Playout Hold): Trading Bounded Delay for Smooth Audio
      </text>

      {/* Left: Uneven WAN Arrivals */}
      <rect x="18" y="40" width="298" height="94" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="167" y="57" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        1. Bursty WAN Arrivals (Sent q=20 ms)
      </text>
      <rect x="28" y="66" width="64" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="60" y="81.5" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">#1 +12ms</text>

      <rect x="98" y="66" width="64" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="130" y="81.5" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">#2 +26ms</text>

      <rect x="168" y="66" width="64" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="200" y="81.5" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">#3 +18ms</text>

      <rect x="238" y="66" width="64" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="270" y="81.5" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">#4 +65ms</text>

      <text x="167" y="109" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Wi-Fi/router queues stretch spacing unpredictably
      </text>
      <text x="167" y="124" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        #4 arrives 35 ms PAST playout deadline!
      </text>

      {/* Arrow */}
      <line x1="316" y1="86" x2="340" y2="86" stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="344,86 336,81 336,91" fill="var(--purple)" />

      {/* Center: Adaptive Jitter Buffer */}
      <rect x="344" y="40" width="248" height="94" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="468" y="57" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--purple)">
        2. Jitter Buffer (Reorder + Hold)
      </text>
      <text x="468" y="76" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Target Depth = 30 ms (adapts 20–60 ms)
      </text>
      <text x="468" y="95" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        • Sorts packets by RTP Sequence Number
      </text>
      <text x="468" y="111" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        • Holds early #1–#3 so speaker never starves
      </text>
      <text x="468" y="126" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        • Drops late #4 → invokes Opus PLC / FEC
      </text>

      {/* Arrow */}
      <line x1="592" y1="86" x2="616" y2="86" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="620,86 612,81 612,91" fill="var(--ok)" />

      {/* Right: Steady Playout */}
      <rect x="620" y="40" width="262" height="94" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="751" y="57" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--ok)">
        3. Steady 20 ms Playout to Speaker
      </text>
      {[
        { x: 632, lbl: '#1', ok: true },
        { x: 694, lbl: '#2', ok: true },
        { x: 756, lbl: '#3', ok: true },
        { x: 818, lbl: 'PLC', ok: false },
      ].map((f) => (
        <g key={f.lbl}>
          <rect
            x={f.x}
            y="66"
            width="54"
            height="24"
            rx="4"
            fill={f.ok ? 'var(--bg-elevated)' : 'var(--warn-soft)'}
            stroke={f.ok ? 'var(--ok)' : 'var(--warn)'}
          />
          <text
            x={f.x + 27}
            y="81.5"
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={f.ok ? 'var(--ok)' : 'var(--warn)'}
          >
            {f.lbl}
          </text>
        </g>
      ))}
      <text x="751" y="109" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Zero robotic stutter; PLC synthesizes missing 20 ms
      </text>
      <text x="751" y="124" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Total mouth-to-ear stays locked at ~110 ms!
      </text>
    </svg>
  );
}

function GccDelayGradientSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Google Congestion Control delay gradient detection with worked 3-packet send and arrival timestamps triggering encoder bitrate reduction before packet loss"
    >
      {/* Left: Queue Delay Graph */}
      <rect x="10" y="8" width="424" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="222" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        1. Delay-Gradient Slope vs. Loss-Based TCP CUBIC
      </text>

      {/* Axes */}
      <line x1="52" y1="154" x2="416" y2="154" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="52" y1="44" x2="52" y2="154" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="234" y="175" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Time → (T_i = send time, t_i = arrival time)
      </text>
      <text x="30" y="100" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" transform="rotate(-90 30 100)">
        Queue Delay
      </text>

      {/* CUBIC dashed disaster curve */}
      <path
        d="M 56 146 L 128 144 L 210 96 L 268 50 L 275 146 L 372 72"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="1.8"
        strokeDasharray="5 4"
      />
      <text x="278" y="58" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        CUBIC: +200 ms → Loss!
      </text>

      {/* GCC smooth curve */}
      <path
        d="M 56 148 L 128 147 L 184 124 L 214 132 L 258 144 L 406 146"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      <circle cx="184" cy="124" r="5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <rect x="92" y="80" width="166" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="175" y="95" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        GCC Overuse (+7 ms slope)
      </text>
      <text x="175" y="108" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0% packet loss yet!
      </text>

      {/* Right: Worked 3-Packet Trace + Actions */}
      <rect x="448" y="8" width="402" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="649" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        2. Worked 3-Packet Delay Trace: Δd = (t_i−t_i-1) − (T_i−T_i-1)
      </text>

      {/* Compact worked table */}
      <rect x="462" y="38" width="374" height="66" rx="6" fill="var(--bg-code)" stroke="var(--border-strong)" />
      <text x="474" y="53" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Pkt   Send T_i   Recv t_i   Inter-Arr Δd   Trendline / Kalman
      </text>
      <text x="474" y="69" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        #1      0 ms      35 ms      baseline      steady (0 ms)
      </text>
      <text x="474" y="83" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        #2     10 ms      48 ms      (13−10)=+3ms  queue growing!
      </text>
      <text x="474" y="97" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        #3     20 ms      62 ms      (14−10)=+4ms  OVERUSE → throttle!
      </text>

      <rect x="462" y="111" width="182" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="553" y="125" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">RTCP NACK / PLI</text>
      <text x="553" y="138" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Fast RTX or fresh keyframe</text>

      <rect x="654" y="111" width="182" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="745" y="125" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Encoder Adaptation</text>
      <text x="745" y="138" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">2.5 → 1.1 Mbps (Audio safe)</text>

      <text x="649" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Kalman / Trendline filter: moving-slope estimator filtering out
      </text>
      <text x="649" y="175" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        random Wi-Fi jitter to react strictly to sustained queue growth.
      </text>
    </svg>
  );
}

function MeshMcuSfuSvg() {
  return (
    <svg
      viewBox="0 0 860 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of WebRTC multi-party topologies: Full Mesh O(N^2), MCU transcoding bottleneck, and SFU with Simulcast forwarding"
    >
      {/* 1. Full Mesh */}
      <rect x="8" y="8" width="248" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="132" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        1. Full Mesh (P2P)
      </text>
      {/* 4 peers in square */}
      {[
        [68, 62, 'P1'],
        [196, 62, 'P2'],
        [68, 126, 'P3'],
        [196, 126, 'P4'],
      ].map(([x, y, lbl]) => (
        <g key={String(lbl)}>
          <circle cx={Number(x)} cy={Number(y)} r="15" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x={Number(x)} y={Number(y) + 3.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">{lbl}</text>
        </g>
      ))}
      <line x1="83" y1="62" x2="181" y2="62" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="83" y1="126" x2="181" y2="126" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="68" y1="77" x2="68" y2="111" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="196" y1="77" x2="196" y2="111" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="80" y1="72" x2="184" y2="116" stroke="var(--danger)" strokeWidth="1.4" />
      <line x1="184" y1="72" x2="80" y2="116" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="132" y="159" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Upload: N−1 streams/peer
      </text>
      <text x="132" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Melts client CPU &gt; 4 peers
      </text>

      {/* 2. MCU */}
      <rect x="266" y="8" width="256" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="394" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--warn)">
        2. MCU (Multipoint Control Unit)
      </text>
      <rect x="336" y="64" width="116" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="394" y="85" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--warn)">MCU Mixer</text>
      <text x="394" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Decode N → Mix</text>
      <text x="394" y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">→ Re-encode 1</text>

      {[56, 128].map((y, idx) => (
        <g key={y}>
          <circle cx="294" cy={y} r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="294" y={y + 3.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">P{idx + 1}</text>
          <line x1="308" y1={y} x2="336" y2={y < 90 ? 84 : 104} stroke="var(--warn)" strokeWidth="1.7" />
          <circle cx="494" cy={y} r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="494" y={y + 3.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">P{idx + 3}</text>
          <line x1="452" y1={y < 90 ? 84 : 104} x2="480" y2={y} stroke="var(--warn)" strokeWidth="1.7" />
        </g>
      ))}
      <text x="394" y="159" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        1 stream · Heavy server GPU
      </text>
      <text x="394" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        +30–60 ms transcode; no E2EE
      </text>

      {/* 3. SFU + Simulcast */}
      <rect x="534" y="8" width="318" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="693" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        3. SFU + Simulcast / SVC (Meet, Zoom)
      </text>

      <rect x="546" y="64" width="88" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="590" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Publisher</text>
      <text x="590" y="99" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">720p + 360p</text>
      <text x="590" y="113" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">+ 180p</text>

      <rect x="652" y="64" width="80" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="692" y="85" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">SFU</text>
      <text x="692" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Pkt Router</text>
      <text x="692" y="114" textAnchor="middle" fontSize="8.8" fill="var(--ok)">0 transcode</text>

      <line x1="634" y1="93" x2="652" y2="93" stroke="var(--accent)" strokeWidth="2.4" />

      <rect x="752" y="46" width="90" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="797" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">Fiber User</text>
      <text x="797" y="77" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">Gets 720p</text>

      <rect x="752" y="104" width="90" height="38" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="797" y="120" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">4G Mobile</text>
      <text x="797" y="135" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">Gets 180p</text>

      <line x1="732" y1="84" x2="752" y2="65" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="732" y1="104" x2="752" y2="123" stroke="var(--purple)" strokeWidth="1.8" />

      <text x="693" y="159" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        100+ peers · Low CPU · SFrame E2EE
      </text>
      <text x="693" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Routes optimal layer per viewer’s GCC budget
      </text>
    </svg>
  );
}

function AnycastVsGeoDnsSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of GeoDNS per-PoP unicast routing versus BGP Anycast announcing the same IP prefix from every global PoP"
    >
      {/* Left: GeoDNS */}
      <rect x="10" y="10" width="410" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="215" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--accent)">
        GeoDNS Steering (Akamai, AWS CloudFront)
      </text>

      <rect x="20" y="54" width="94" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="67" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">User (Tokyo)</text>
      <text x="67" y="89" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">ECS /24</text>

      <rect x="138" y="44" width="124" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="200" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">GeoDNS Auth</text>
      <text x="200" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">→ 203.0.113.5</text>

      <line x1="114" y1="68" x2="138" y2="62" stroke="var(--accent)" strokeWidth="1.6" />

      <rect x="286" y="44" width="122" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="347" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">NRT PoP (Uni)</text>
      <text x="347" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">203.0.113.5</text>

      <rect x="286" y="94" width="122" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="347" y="110" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">SIN PoP (Uni)</text>
      <text x="347" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">198.51.100.9</text>

      <line x1="114" y1="84" x2="286" y2="66" stroke="var(--ok)" strokeWidth="2.2" />

      <text x="22" y="153" fontSize="8.9" fill="var(--ok)">✓ Fine load steering &amp; rock-solid TCP stickiness</text>
      <text x="22" y="172" fontSize="8.9" fill="var(--danger)">✗ Failover lags DNS TTL (30–300 s); resolver drift</text>

      {/* Right: BGP Anycast */}
      <rect x="440" y="10" width="410" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="645" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--purple)">
        BGP Anycast (Cloudflare, Fastly — Same IP Everywhere)
      </text>

      <rect x="452" y="64" width="96" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="500" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">User (Tokyo)</text>
      <text x="500" y="99" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">104.16.0.1</text>

      <rect x="572" y="64" width="114" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="629" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">ISP BGP Router</text>
      <text x="629" y="99" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Shortest Path</text>

      <line x1="548" y1="87" x2="572" y2="87" stroke="var(--purple)" strokeWidth="2.2" />
      <line x1="686" y1="78" x2="718" y2="63" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="686" y1="98" x2="718" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />

      <rect x="718" y="44" width="120" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="778" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">NRT PoP</text>
      <text x="778" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">104.16.0.0/24</text>

      <rect x="718" y="94" width="120" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="778" y="110" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">LAX PoP</text>
      <text x="778" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">104.16.0.0/24</text>

      <text x="452" y="153" fontSize="8.9" fill="var(--ok)">✓ Sub-second BGP failover &amp; absorbs Tbps DDoS locally</text>
      <text x="452" y="172" fontSize="8.9" fill="var(--warn)">⚠ Dead PoP still drops keys → fast 0/1-RTT reconnect</text>
    </svg>
  );
}

function OriginShieldSvg() {
  return (
    <svg
      viewBox="0 0 860 192"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of flat 300-PoP cache miss stampede overwhelming origin versus Tiered Caching with L2 Origin Shield collapsing misses to 1 origin request"
    >
      {/* Left: Flat Stampede */}
      <rect x="10" y="10" width="405" height="172" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="212" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Flat CDN: Cache Expiry → 300× Thundering Herd
      </text>

      {[48, 86, 124].map((y, idx) => (
        <g key={y}>
          <rect x="26" y={y} width="98" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="75" y={y + 17} textAnchor="middle" fontSize="8.6" fontWeight="650" fill="var(--text)">
            {idx === 0 ? 'Edge PoP #1 (LHR)' : idx === 1 ? 'Edge PoP #2 (FRA)' : 'Edge PoP #300 (SYD)'}
          </text>
          <line x1="124" y1={y + 14} x2="278" y2="100" stroke="var(--danger)" strokeWidth="2.2" />
        </g>
      ))}
      <text x="200" y="70" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        300 simultaneous MISSES!
      </text>

      <rect x="278" y="66" width="122" height="68" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="339" y="90" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--danger)">Origin DB / API</text>
      <text x="339" y="106" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">CPU 100% · 503</text>
      <text x="339" y="122" textAnchor="middle" fontSize="8.8" fill="var(--danger)">Cache Stampede!</text>

      {/* Right: Tiered Caching + Origin Shield */}
      <rect x="445" y="10" width="405" height="172" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="647" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Tiered Caching + Request Collapsing + Origin Shield
      </text>

      {[48, 86, 124].map((y, idx) => (
        <g key={y}>
          <rect x="458" y={y} width="90" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="503" y={y + 17.5} textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--text)">
            {idx === 0 ? 'L1 Edge #1' : idx === 1 ? 'L1 Edge #2' : 'L1 Edge #300'}
          </text>
          <line x1="548" y1={y + 14} x2="600" y2="100" stroke="var(--accent)" strokeWidth="1.8" />
        </g>
      ))}

      <rect x="600" y="64" width="114" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="657" y="86" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--accent)">L2 Origin Shield</text>
      <text x="657" y="102" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Coalesces 300</text>
      <text x="657" y="117" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">misses → 1</text>

      <line x1="714" y1="100" x2="748" y2="100" stroke="var(--ok)" strokeWidth="2.8" />
      <text x="731" y="91" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">1×</text>

      <rect x="748" y="70" width="92" height="60" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="794" y="96" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--ok)">Origin</text>
      <text x="794" y="113" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1 req · Calm</text>
    </svg>
  );
}

function HttpCacheLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="HTTP RFC 9111 stale-while-revalidate edge cache timeline alongside 2-RTT TLS 1.3 handshake offload comparison between an 8 ms edge PoP and a 140 ms origin"
    >
      {/* Top: Cache Lifecycle Timeline */}
      <rect x="10" y="8" width="840" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="24" y="27" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        1. RFC 9111 Cache Lifecycle: Cache-Control: max-age=60, stale-while-revalidate=30
      </text>

      <rect x="24" y="38" width="242" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="145" y="57" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--ok)">t = 0..60 s · HIT (FRESH)</text>
      <text x="145" y="74" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Served in 5 ms from Edge RAM</text>

      <line x1="266" y1="62" x2="284" y2="62" stroke="var(--warn)" strokeWidth="2.2" />

      <rect x="284" y="38" width="336" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="452" y="57" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--warn)">t = 60..90 s · STALE (Serve 5 ms + Async Refresh)</text>
      <text x="452" y="74" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Serves stale instantly; Edge checks If-None-Match ETag</text>

      <line x1="620" y1="62" x2="638" y2="62" stroke="var(--ok)" strokeWidth="2.2" />

      <rect x="638" y="38" width="198" height="48" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="737" y="57" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--teal)">304 Not Modified → FRESH</text>
      <text x="737" y="74" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">TTL resets · 0 body bytes sent!</text>

      {/* Bottom: Dynamic API TLS 1.3 Offload */}
      <rect x="10" y="108" width="840" height="82" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="24" y="127" fontSize="10.4" fontWeight="750" fill="var(--ok)">
        2. Even Uncacheable Dynamic APIs Win: Terminating 2-RTT TCP + TLS 1.3 at an 8 ms Edge PoP
      </text>

      {/* Direct to Origin bar */}
      <text x="24" y="149" fontSize="9" fontWeight="700" fill="var(--danger)">Direct to Origin (140 ms RTT):</text>
      <rect x="210" y="137" width="160" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="290" y="149.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">TCP SYN (140 ms)</text>
      <rect x="374" y="137" width="160" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="454" y="149.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">TLS 1.3 (140 ms)</text>
      <rect x="538" y="137" width="160" height="18" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="618" y="149.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">API Req (140 ms)</text>
      <text x="708" y="149.5" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">= 420 ms TTFB</text>

      {/* Edge TLS Offload bar */}
      <text x="24" y="176" fontSize="9" fontWeight="700" fill="var(--ok)">Edge PoP Offload (8 ms RTT):</text>
      <rect x="210" y="164" width="64" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="242" y="176.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">16 ms</text>
      <rect x="278" y="164" width="172" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="364" y="176.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">Warm Pooled API (148 ms)</text>
      <text x="462" y="176.5" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">= 164 ms TTFB (−256 ms saved!)</text>
    </svg>
  );
}

function FiveGSpectrumMimoSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="5G New Radio spectrum tiers comparing Low-Band, Mid-Band Sub-6 GHz, and mmWave 28 GHz alongside Massive MIMO pencil beamforming"
    >
      {/* Left: 3 Spectrum Tiers */}
      <rect x="10" y="10" width="510" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="265" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        5G NR Spectrum Trade-Off: Frequency ↑ ⇒ Bandwidth ↑, Range &amp; Penetration ↓
      </text>

      {/* Low-band */}
      <rect x="22" y="44" width="152" height="132" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="98" y="63" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--ok)">Low-Band (&lt;1 GHz)</text>
      <text x="98" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">600–850 MHz</text>
      <path d="M 38 104 Q 58 88, 78 104 T 118 104 T 158 104" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="98" y="131" textAnchor="middle" fontSize="8.8" fill="var(--text)">10+ km · Concrete OK</text>
      <text x="98" y="148" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">50–250 Mbps</text>
      <text x="98" y="165" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Rural &amp; indoor</text>

      {/* Mid-band */}
      <rect x="188" y="44" width="152" height="132" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="264" y="63" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--accent)">Sub-6 Mid (3.5 GHz)</text>
      <text x="264" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">C-Band · 100 MHz</text>
      <path d="M 204 104 Q 214 90, 224 104 T 244 104 T 264 104 T 284 104 T 304 104 T 324 104" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="264" y="131" textAnchor="middle" fontSize="8.8" fill="var(--text)">1–3 km · Urban core</text>
      <text x="264" y="148" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">300–900 Mbps</text>
      <text x="264" y="165" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Global 5G workhorse</text>

      {/* mmWave */}
      <rect x="354" y="44" width="154" height="132" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="431" y="63" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--purple)">mmWave (28 GHz)</text>
      <text x="431" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">400–800 MHz (20×)</text>
      <path d="M 370 104 L 375 91 L 380 117 L 385 91 L 390 117 L 395 91 L 400 117 L 405 91 L 410 117 L 415 91 L 420 117 L 425 91 L 430 117 L 435 91 L 440 117 L 445 91 L 450 117 L 455 91 L 460 117 L 465 91 L 470 117 L 475 91 L 480 117 L 485 104" fill="none" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="431" y="131" textAnchor="middle" fontSize="8.8" fill="var(--danger)">200 m · +21 dB loss</text>
      <text x="431" y="148" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">2–4+ Gbps</text>
      <text x="431" y="165" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Stadiums &amp; LoS</text>

      {/* Right: Massive MIMO Beamforming */}
      <rect x="532" y="10" width="318" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="691" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--teal)">
        Massive MIMO (64 Tx / 64 Rx) Beamforming
      </text>

      {/* Antenna Array */}
      <rect x="550" y="48" width="42" height="92" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      {[60, 74, 88, 102, 116, 130].map((y) => (
        <g key={y}>
          <circle cx="563" cy={y} r="3" fill="var(--teal)" />
          <circle cx="579" cy={y} r="3" fill="var(--teal)" />
        </g>
      ))}
      <text x="571" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">gNodeB</text>
      <text x="571" y="166" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">5G Tower</text>

      {/* Directed pencil beams */}
      <polygon points="592,76 774,52 774,72" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <polygon points="592,98 774,92 774,112" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <polygon points="592,120 774,132 774,152" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />

      <rect x="776" y="50" width="62" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="807" y="65.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Phone A</text>

      <rect x="776" y="90" width="62" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="807" y="105.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Car B</text>

      <rect x="776" y="130" width="62" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--purple)" />
      <text x="807" y="145.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Robot C</text>

      <text x="716" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Phase-shifted beams focus energy per user
      </text>
    </svg>
  );
}

function FiveGSaCupsSvg() {
  return (
    <svg
      viewBox="0 0 860 186"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="5G Standalone architecture illustrating Control and User Plane Separation (CUPS) with centralized AMF/SMF control plane and local UPF + MEC breakout"
    >
      {/* Top: Control Plane */}
      <rect x="190" y="8" width="510" height="58" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="445" y="26" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--purple)">
        Centralized 5G SA Control Plane (Cloud-Native HTTP/2 Signaling Core)
      </text>
      <rect x="210" y="34" width="224" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="322" y="49.5" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
        AMF (Access &amp; Mobility Mgmt)
      </text>

      <rect x="454" y="34" width="226" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="567" y="49.5" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
        SMF (Session Management)
      </text>

      {/* Control dashed lines */}
      <line x1="322" y1="66" x2="232" y2="104" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="567" y1="66" x2="454" y2="104" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />

      {/* Bottom: User Plane (Fast Data Path) */}
      <rect x="14" y="100" width="124" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="76" y="124" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--text)">UE (Handset)</text>
      <text x="76" y="141" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">User Equipment</text>
      <text x="76" y="158" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">5G NR Radio</text>

      <rect x="174" y="102" width="134" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="241" y="125" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">gNodeB (RAN)</text>
      <text x="241" y="142" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">5G Base Station</text>
      <text x="241" y="158" textAnchor="middle" fontSize="8.8" fill="var(--accent)">~2.5 ms air leg</text>

      <rect x="352" y="102" width="206" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="455" y="124" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">Local UPF (User Plane)</text>
      <text x="455" y="141" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Decaps GTP-U IP Tunnel</text>
      <text x="455" y="158" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Breaks out at metro edge!</text>

      {/* MEC Edge Box */}
      <rect x="614" y="80" width="232" height="44" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="730" y="99" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--teal)">MEC (Multi-Access Edge Compute)</text>
      <text x="730" y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Local Breakout → ~9 ms RTT!</text>

      {/* Legacy Hairpin / Cloud */}
      <rect x="614" y="134" width="232" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="4 3" />
      <text x="730" y="153" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">5G NSA Hairpinned 4G Core</text>
      <text x="730" y="168" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Regional P-GW → ~42 ms RTT</text>

      {/* Arrows */}
      <line x1="138" y1="136" x2="174" y2="136" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="308" y1="136" x2="352" y2="136" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="558" y1="126" x2="614" y2="104" stroke="var(--teal)" strokeWidth="2.4" />
      <line x1="558" y1="146" x2="614" y2="156" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
    </svg>
  );
}

function LeoHandoverSvg() {
  return (
    <svg
      viewBox="0 0 860 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Starlink LEO satellite moving at 7.5 km/s causing periodic 15-second beam/satellite handovers with RTT jumps where TCP CUBIC collapses while BBRv3 and QUIC stay steady"
    >
      {/* Left: Orbital Handover Diagram */}
      <rect x="10" y="10" width="386" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="203" y="30" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--accent)">
        LEO Satellites @ 550 km (~7.5 km/s → 15 s Handovers)
      </text>

      {/* Sat A -> Sat B */}
      <rect x="30" y="46" width="106" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="83" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">LEO Sat #1</text>
      <text x="83" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">t = 0..14 s</text>

      <line x1="136" y1="64" x2="262" y2="64" stroke="var(--teal)" strokeWidth="2" strokeDasharray="4 3" />
      <text x="199" y="55" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Laser ISL (c)
      </text>

      <rect x="262" y="46" width="108" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="316" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">LEO Sat #2</text>
      <text x="316" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">t = 15..29 s</text>

      {/* User dish */}
      <rect x="114" y="136" width="174" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="201" y="153" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">Phased-Array Dish</text>
      <text x="201" y="169" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">Switch @ :12, :27, :42, :57</text>

      <line x1="83" y1="82" x2="176" y2="136" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="316" y1="82" x2="226" y2="136" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="92" y="116" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">28 ms RTT</text>
      <text x="256" y="116" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">44 ms RTT!</text>

      {/* Right: CUBIC vs BBRv3+QUIC Timeline */}
      <rect x="412" y="10" width="438" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="631" y="30" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--text)">
        Throughput Across 15 s Handover Cliffs: CUBIC vs. BBRv3 + QUIC
      </text>

      {/* Axes */}
      <line x1="450" y1="158" x2="830" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="450" y1="48" x2="450" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="434" y="104" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" transform="rotate(-90 434 104)">
        Goodput
      </text>

      {/* Vertical 15s handover markers */}
      {[565, 690, 810].map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="46" x2={x} y2="158" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="4 4" />
          <text x={x} y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
            +{(idx + 1) * 15}s
          </text>
        </g>
      ))}
      <text x="466" y="174" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0s</text>

      {/* BBRv3 + QUIC steady curve */}
      <path
        d="M 454 68 L 560 66 L 568 82 L 580 68 L 685 67 L 693 83 L 705 68 L 805 67 L 814 82 L 828 68"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      <text x="462" y="58" fontSize="8.9" fontWeight="750" fill="var(--ok)">
        BBRv3 + QUIC (paces BtlBw, tolerates bursts &amp; CID roaming)
      </text>

      {/* TCP CUBIC collapsing curve */}
      <path
        d="M 454 88 L 560 80 L 568 134 L 630 112 L 685 96 L 693 142 L 755 120 L 805 104 L 814 146"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
        strokeDasharray="6 3"
      />
      <text x="564" y="149" fontSize="8.9" fontWeight="700" fill="var(--danger)">
        TCP CUBIC: slashes cwnd 30% every 15 s!
      </text>
    </svg>
  );
}

function IgpCongestionTeSvg() {
  return (
    <svg
      viewBox="0 0 860 192"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Shortest-path OSPF saturating A-B-D at 100 percent while A-C-D sits idle versus SRv6 Traffic Engineering splitting traffic across both paths"
    >
      {/* Left: Plain OSPF / Shortest Path */}
      <rect x="10" y="10" width="408" height="172" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="214" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Plain Shortest-Path IP (OSPF / IS-IS): Fish-Problem Congestion
      </text>

      {/* Nodes A, B, C, D */}
      <circle cx="58" cy="102" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="58" y="106" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--text)">A</text>

      <circle cx="214" cy="64" r="18" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="214" y="68" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--danger)">B</text>

      <circle cx="214" cy="144" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="214" y="148" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--text)">C</text>

      <circle cx="370" cy="102" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="370" y="106" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--text)">D</text>

      {/* Links */}
      <line x1="75" y1="96" x2="196" y2="68" stroke="var(--danger)" strokeWidth="3.2" />
      <line x1="232" y1="68" x2="353" y2="96" stroke="var(--danger)" strokeWidth="3.2" />
      <text x="130" y="72" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">cost=10 · 100% FULL</text>
      <text x="298" y="72" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">cost=10 · DROPS!</text>

      <line x1="75" y1="108" x2="196" y2="140" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="5 4" />
      <line x1="232" y1="140" x2="353" y2="108" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="5 4" />
      <text x="214" y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Lower path A→C→D (cost=25): 0% utilized &amp; wasted!
      </text>

      {/* Right: Traffic Engineering (SRv6) */}
      <rect x="442" y="10" width="408" height="172" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="646" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Source-Routed Traffic Engineering (SRv6 Explicit SIDs)
      </text>

      <circle cx="490" cy="102" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="490" y="106" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">A</text>

      <circle cx="646" cy="64" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="646" y="68" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">B</text>

      <circle cx="646" cy="144" r="18" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="646" y="148" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--purple)">C</text>

      <circle cx="802" cy="102" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="802" y="106" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">D</text>

      <line x1="507" y1="96" x2="628" y2="68" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="664" y1="68" x2="785" y2="96" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="646" y="44" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Low-Latency RPC/Voice → [SID_D] (45%)
      </text>

      <line x1="507" y1="108" x2="628" y2="140" stroke="var(--purple)" strokeWidth="2.4" />
      <line x1="664" y1="140" x2="785" y2="108" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="646" y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Bulk DB Replication → [SID_C, SID_D] (55%)
      </text>
    </svg>
  );
}

function TiLfaTopologySvg() {
  return (
    <svg
      viewBox="0 0 860 154"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="5-node backbone topology showing why naive rerouting from R1 to R4 creates a micro-loop during IGP convergence versus TI-LFA pushing SID_R3 to bypass the R1-R2 fiber cut loop-free"
    >
      {/* Left: Naive Micro-Loop */}
      <rect x="8" y="6" width="414" height="142" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="215" y="25" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--danger)">
        Naive Reroute After R1–R2 Cut: Transient Micro-Loop!
      </text>

      {/* Nodes: R1(76,66), R2(288,66), R4(142,118), R3(244,118), PE_out(382,66) */}
      <line x1="94" y1="66" x2="270" y2="66" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 4" />
      <text x="182" y="58" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">✕ FIBER CUT</text>
      <line x1="88" y1="78" x2="132" y2="108" stroke="var(--danger)" strokeWidth="2.5" />
      <line x1="160" y1="118" x2="226" y2="118" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="256" y1="108" x2="280" y2="78" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="306" y1="66" x2="364" y2="66" stroke="var(--border-strong)" strokeWidth="1.8" />

      {/* Ping-pong loop arrows */}
      <text x="140" y="92" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">R1 ⇄ R4 LOOP!</text>

      {[
        { x: 76, y: 66, lbl: 'R1', sub: 'PLR', tone: 'danger' },
        { x: 288, y: 66, lbl: 'R2', sub: '', tone: 'default' },
        { x: 142, y: 118, lbl: 'R4', sub: 'stale', tone: 'warn' },
        { x: 244, y: 118, lbl: 'R3', sub: '', tone: 'default' },
        { x: 382, y: 66, lbl: 'LON', sub: 'PE', tone: 'accent' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill={n.tone === 'default' ? 'var(--bg-subtle)' : `var(--${n.tone}-soft)`}
            stroke={n.tone === 'default' ? 'var(--border-strong)' : `var(--${n.tone})`}
            strokeWidth="1.6"
          />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--text)">{n.lbl}</text>
        </g>
      ))}
      <text x="215" y="142" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        R4 still thinks shortest path to LON goes via R1 → bounces packets back!
      </text>

      {/* Right: TI-LFA Repair SID */}
      <rect x="438" y="6" width="414" height="142" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="645" y="25" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        TI-LFA Fix: R1 Pushes [SID_R3] → Loop-Free Post-Conv Path!
      </text>

      <line x1="524" y1="66" x2="700" y2="66" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 4" />
      <text x="612" y="58" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">✕ cut bypassed</text>
      <line x1="518" y1="78" x2="562" y2="108" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="590" y1="118" x2="656" y2="118" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="686" y1="108" x2="710" y2="78" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="736" y1="66" x2="794" y2="66" stroke="var(--ok)" strokeWidth="2.6" />

      <text x="622" y="106" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        SRH: [SID_R3] → R4 obeys!
      </text>

      {[
        { x: 506, y: 66, lbl: 'R1', tone: 'ok' },
        { x: 718, y: 66, lbl: 'R2', tone: 'ok' },
        { x: 572, y: 118, lbl: 'R4', tone: 'accent' },
        { x: 674, y: 118, lbl: 'R3', tone: 'purple' },
        { x: 812, y: 66, lbl: 'LON', tone: 'ok' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill={`var(--${n.tone}-soft)`}
            stroke={`var(--${n.tone})`}
            strokeWidth="1.6"
          />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--text)">{n.lbl}</text>
        </g>
      ))}
      <text x="645" y="142" textAnchor="middle" fontSize="8.6" fill="var(--ok)">
        R4 tunnels straight to R3 (post-convergence Q-space) in &lt;50 ms · 0% micro-loops!
      </text>
    </svg>
  );
}

type NetScenario = 'clean' | 'loss' | 'queue';

function WebRtcJitterGccLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenario, setScenario] = useState<NetScenario>('loss');
  const [jitterTarget, setJitterTarget] = useState<20 | 40 | 80>(40);

  const metrics = {
    clean: {
      title: 'Clean Fiber (0% Loss · 5 ms Jitter)',
      tcpLatency: 95,
      tcpStatus: 'Smooth (95 ms)',
      webrtcLatency: 65 + jitterTarget,
      encoderMbps: '2.5 Mbps (720p30)',
      audioState: 'Opus 32 kbps · 0% loss',
      gccState: 'Normal (Δd ≈ 0 ms)',
      packets: [
        { seq: '#1', arr: 12, status: 'ok' as const },
        { seq: '#2', arr: 15, status: 'ok' as const },
        { seq: '#3', arr: 11, status: 'ok' as const },
        { seq: '#4', arr: 16, status: 'ok' as const },
        { seq: '#5', arr: 13, status: 'ok' as const },
      ],
      insight:
        'Under clean conditions, both transports stay below 150 ms. Raising the jitter buffer to 80 ms adds unnecessary mouth-to-ear latency with zero benefit!',
    },
    loss: {
      title: '1% Random Wi-Fi Loss (1 Dropped Frame)',
      tcpLatency: 295,
      tcpStatus: 'FROZEN (295 ms HoL Stall!)',
      webrtcLatency: 65 + jitterTarget,
      encoderMbps: '2.3 Mbps (RTCP NACK)',
      audioState: 'Opus 32 kbps · PLC conceals #3!',
      gccState: 'Normal (random loss, no queue slope)',
      packets: [
        { seq: '#1', arr: 14, status: 'ok' as const },
        { seq: '#2', arr: 22, status: 'ok' as const },
        { seq: '#3', arr: 99, status: 'plc' as const },
        { seq: '#4', arr: 18, status: 'ok' as const },
        { seq: '#5', arr: 16, status: 'ok' as const },
      ],
      insight:
        'TCP freezes frames #4 and #5 in the kernel buffer for +200 ms waiting for #3’s retransmission (blowing past 150 ms!). WebRTC drops #3, plays Opus PLC seamlessly, and keeps mouth-to-ear near ~105 ms.',
    },
    queue: {
      title: '+20 ms Router Queue Buildup (Congestion)',
      tcpLatency: 260,
      tcpStatus: 'BUFFERBLOAT (260 ms CUBIC!)',
      webrtcLatency: 78 + jitterTarget,
      encoderMbps: '1.1 Mbps (GCC throttled −56%!)',
      audioState: 'Opus 32 kbps · PROTECTED priority',
      gccState: 'OVERUSE (Δd = +3, +4 ms → drain!)',
      packets: [
        { seq: '#1', arr: 18, status: 'ok' as const },
        { seq: '#2', arr: 26, status: 'ok' as const },
        { seq: '#3', arr: 38, status: jitterTarget < 40 ? ('late' as const) : ('ok' as const) },
        { seq: '#4', arr: 46, status: jitterTarget < 40 ? ('late' as const) : ('ok' as const) },
        { seq: '#5', arr: 24, status: 'ok' as const },
      ],
      insight:
        'TCP CUBIC keeps inflating the router queue until packets drop (+200 ms bloat). WebRTC GCC spots the +3/+4 ms TWCC delay slope immediately, cuts video bitrate from 2.5 → 1.1 Mbps, drains the queue, and keeps 32 kbps Opus audio crisp!',
    },
  }[scenario];

  const webrtcWithinBudget = metrics.webrtcLatency <= 150;

  return (
    <CustomLab
      title="WebRTC Jitter Buffer, Packet Loss & GCC Bitrate Adaptation Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${scenario === 'clean' ? 'active' : ''}`}
            onClick={() => setScenario('clean')}
          >
            <Wifi size={13} /> Clean Fiber
          </button>
          <button
            type="button"
            className={`step-btn ${scenario === 'loss' ? 'danger-active' : ''}`}
            onClick={() => setScenario('loss')}
          >
            <Activity size={13} /> Inject 1% Wi-Fi Loss
          </button>
          <button
            type="button"
            className={`step-btn ${scenario === 'queue' ? 'primary' : ''}`}
            onClick={() => setScenario('queue')}
          >
            <Radio size={13} /> +20 ms Queue Buildup
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Jitter buffer target control */}
        <div className="lab-banner" style={{ padding: '0.48rem 0.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.79rem' }}>
            <Sliders size={14} style={{ color: 'var(--purple)' }} />
            <strong>Active Network:</strong>
            <span className="mono" style={{ color: 'var(--accent)' }}>{metrics.title}</span>
          </div>
          <div className="prim-controls">
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Jitter Buffer Target:</span>
            {([20, 40, 80] as const).map((ms) => (
              <button
                key={ms}
                type="button"
                className={`step-pill mono ${jitterTarget === ms ? 'active' : ''}`}
                onClick={() => setJitterTarget(ms)}
              >
                {ms} ms
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
          {/* TCP / WebSocket */}
          <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: metrics.tcpLatency > 150 ? 'var(--danger)' : 'var(--border-strong)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: metrics.tcpLatency > 150 ? 'var(--danger)' : 'var(--text)' }}>
                1. TCP / WebSocket Audio (CUBIC)
              </span>
              <span
                className="status-pill mono"
                style={{
                  background: metrics.tcpLatency > 150 ? 'var(--danger-soft)' : 'var(--ok-soft)',
                  color: metrics.tcpLatency > 150 ? 'var(--danger)' : 'var(--ok)',
                  borderColor: metrics.tcpLatency > 150 ? 'var(--danger-border)' : 'var(--ok-border)',
                }}
              >
                {metrics.tcpLatency} ms
              </span>
            </div>
            {/* Bar vs 150ms line */}
            <div style={{ position: 'relative', height: '18px', borderRadius: 4, background: 'var(--bg-subtle)', border: '1px solid var(--border)', marginBottom: '0.45rem', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.min(100, (metrics.tcpLatency / 320) * 100)}%`,
                  height: '100%',
                  background: metrics.tcpLatency > 150 ? 'var(--danger)' : 'var(--ok)',
                  transition: reducedMotion ? 'none' : 'width 0.3s ease',
                }}
              />
              <div
                title="150 ms ITU-T G.114 conversational limit"
                style={{
                  position: 'absolute',
                  left: `${(150 / 320) * 100}%`,
                  top: 0,
                  bottom: 0,
                  width: '2px',
                  background: 'var(--warn)',
                }}
              />
            </div>
            <div className="kv-list" style={{ fontSize: '0.76rem', gap: '0.2rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Playout State</span>
                <strong className="mono" style={{ color: metrics.tcpLatency > 150 ? 'var(--danger)' : 'var(--ok)' }}>
                  {metrics.tcpStatus}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>vs. 150 ms Budget</span>
                <span style={{ color: metrics.tcpLatency > 150 ? 'var(--danger)' : 'var(--ok)', fontWeight: 650 }}>
                  {metrics.tcpLatency > 150 ? `+${metrics.tcpLatency - 150} ms OVER LIMIT (talk-over!)` : 'Inside interactive limit'}
                </span>
              </div>
            </div>
          </div>

          {/* WebRTC UDP + GCC */}
          <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: webrtcWithinBudget ? 'var(--ok)' : 'var(--warn)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: webrtcWithinBudget ? 'var(--ok)' : 'var(--warn)' }}>
                2. WebRTC UDP/Opus + GCC (TWCC)
              </span>
              <span
                className="status-pill mono"
                style={{
                  background: webrtcWithinBudget ? 'var(--ok-soft)' : 'var(--warn-soft)',
                  color: webrtcWithinBudget ? 'var(--ok)' : 'var(--warn)',
                  borderColor: webrtcWithinBudget ? 'var(--ok-border)' : 'var(--warn-border)',
                }}
              >
                {metrics.webrtcLatency} ms
              </span>
            </div>
            {/* Bar vs 150ms line */}
            <div style={{ position: 'relative', height: '18px', borderRadius: 4, background: 'var(--bg-subtle)', border: '1px solid var(--border)', marginBottom: '0.45rem', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.min(100, (metrics.webrtcLatency / 320) * 100)}%`,
                  height: '100%',
                  background: webrtcWithinBudget ? 'var(--ok)' : 'var(--warn)',
                  transition: reducedMotion ? 'none' : 'width 0.3s ease',
                }}
              />
              <div
                title="150 ms ITU-T G.114 conversational limit"
                style={{
                  position: 'absolute',
                  left: `${(150 / 320) * 100}%`,
                  top: 0,
                  bottom: 0,
                  width: '2px',
                  background: 'var(--warn)',
                }}
              />
            </div>
            <div className="kv-list" style={{ fontSize: '0.76rem', gap: '0.2rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>GCC State</span>
                <strong className="mono" style={{ color: scenario === 'queue' ? 'var(--warn)' : 'var(--ok)' }}>
                  {metrics.gccState}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Video / Audio</span>
                <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                  {metrics.encoderMbps} · {metrics.audioState}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Packet Playout Strip */}
        <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)' }}>
              WebRTC Receiver Jitter Buffer Playout (Target Deadline = {jitterTarget} ms)
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              Green = Played Smoothly · Amber = Opus PLC/FEC · Red = Late Drop (jitter &gt; {jitterTarget} ms)
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', minWidth: 0, gap: '0.45rem' }}>
            {metrics.packets.map((p) => {
              const color =
                p.status === 'ok' ? 'var(--ok)' : p.status === 'plc' ? 'var(--warn)' : 'var(--danger)';
              const bg =
                p.status === 'ok'
                  ? 'var(--ok-soft)'
                  : p.status === 'plc'
                  ? 'var(--warn-soft)'
                  : 'var(--danger-soft)';
              return (
                <div
                  key={p.seq}
                  className="mono"
                  style={{
                    minWidth: 0,
                    padding: '0.35rem 0.45rem',
                    borderRadius: 6,
                    background: bg,
                    border: `1px solid ${color}`,
                    textAlign: 'center',
                    fontSize: '0.73rem',
                  }}
                >
                  <div style={{ fontWeight: 700, color }}>{p.seq}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.68rem' }}>
                    {p.status === 'plc'
                      ? 'LOST → Opus PLC'
                      : p.status === 'late'
                      ? `+${p.arr}ms LATE DROP`
                      : `+${p.arr}ms → PLAY`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Takeaway Banner */}
        <div className={`lab-banner ${scenario === 'clean' ? 'lab-banner--ok' : 'lab-banner--warn'}`} style={{ fontSize: '0.78rem' }}>
          <span>
            <strong>Takeaway:</strong> {metrics.insight}
          </span>
        </div>
      </div>
    </CustomLab>
  );
}

export const webrtcAndEdgeTopic: Topic = {
  id: 'webrtc-and-cdn-edge',
  number: '10.2',
  title: 'WebRTC Real-Time Media, SFUs & Global CDN Edge Compute',
  summary:
    'Why reliable TCP/QUIC streams break real-time voice/video and Voice AI, the full WebRTC stack (SDP, ICE, DTLS, SRTP, SCTP), RTCP + Google Congestion Control (GCC), Simulcast/SVC SFU scaling, BGP Anycast vs. GeoDNS CDNs, Origin Shielding, and V8 Isolate / Wasm edge compute.',
  status: 'ready',
  sections: [
    {
      id: 'webrtc-media-sfu-mechanics',
      number: '10.2.1',
      title: 'WebRTC Media Transport, Congestion Control & SFU Scaling',
      depth: 'mechanism',
      summary:
        'Why a late media packet is worse than a dropped packet, how SDP/ICE/DTLS-SRTP establish encrypted P2P/SFU media over UDP, how GCC reacts to 5 ms queue buildup before loss, and why SFUs with Simulcast/SVC dominate modern video and Voice AI.',
      prerequisites: [
        'NAT, STUN, TURN & ICE overview (Ch 3)',
        'UDP vs. TCP Head-of-Line blocking (Ch 4 & Ch 6)',
        'Congestion control & bufferbloat (Ch 5)',
      ],
      terms: [
        'Mouth-to-Ear Latency Budget',
        'RTP (RFC 3550)',
        'Adaptive Jitter Buffer',
        'SDP',
        'ICE (RFC 8445)',
        'DTLS-SRTP',
        'SCTP DataChannel',
        'RTCP (NACK / PLI / TWCC)',
        'Google Congestion Control (GCC)',
        'SFU (Selective Forwarding Unit)',
        'Simulcast',
        'SVC (Scalable Video Coding)',
        'WHIP / WHEP',
        'Media over QUIC (MoQ)',
      ],
      slides: [
        {
          id: 'realtime-latency-budget',
          title: 'Why Reliable Streams Ruin Real-Time Media & Voice AI',
          subtitle: 'The 150 ms mouth-to-ear budget and why a late audio frame is strictly worse than a dropped one',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'Real-time voice, video, and conversational Voice AI require <150 ms mouth-to-ear latency—so dropping a lost UDP frame beats stalling the playout buffer for a 200 ms TCP retransmission.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MouthToEarBudgetSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Human Conversational Physics (ITU-T G.114)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Below <strong>150 ms</strong> one-way feels instant; above <strong>300 ms</strong> speakers talk over each other. <strong>WebRTC (Web Real-Time Communication)</strong> runs over UDP using <strong>SRTP</strong> (Secure Real-Time Transport Protocol — AES-encrypted media): an adaptive <strong>Jitter Buffer</strong> absorbs ~30 ms of WAN timing variance, while <strong>Opus PLC</strong> (Packet Loss Concealment) or <strong>media FEC</strong> masks a dropped 20 ms frame—avoiding TCP <strong>HoL (Head-of-Line blocking)</strong> stalls!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Modern Voice AI Moved from WebSockets to WebRTC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Early speech-to-speech AI demos streamed raw <strong>PCM</strong> (Pulse-Code Modulation — uncompressed audio samples) over <strong>WebSockets (TCP)</strong>. On flaky Wi-Fi/5G, a single TCP loss stalled interruption detection (“barge-in”) by 300+ ms. Production Voice AI (OpenAI Realtime API, LiveKit Agents) runs over <strong>WebRTC UDP</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>MouthToEarBudgetSvg</strong> segment math step by step. On a healthy <strong>WebRTC (UDP/SRTP)</strong> call, each frame passes through four stages: (1) <strong>20 ms</strong> microphone capture &amp; Opus frame batching, (2) <strong>35 ms</strong> one-way WAN transit, (3) <strong>30 ms</strong> Adaptive Jitter Buffer hold to smooth arrival variance, and (4) <strong>25 ms</strong> audio decode &amp; speaker render—summing to <span className="mono">20 + 35 + 30 + 25 = 110 ms</span>, comfortably under the <strong>150 ms ITU-T G.114</strong> conversational limit.
              </p>
              <p>
                Now compare the bottom bar under <strong>1% random packet loss</strong> over TCP/WebSockets: after the same <span className="mono">20 ms</span> capture and <span className="mono">35 ms</span> WAN transit, one dropped packet triggers a <strong>+150–250 ms TCP Head-of-Line (HoL) stall</strong>—newer audio frames sit trapped in the kernel <span className="mono">recv</span> buffer waiting for that single retransmission—plus <strong>+60 ms</strong> inflated jitter catchup and <span className="mono">25 ms</span> render, pushing latency to <strong>280+ ms</strong> and causing talk-over collisions. Even <strong>QUIC reliable streams</strong> (HTTP/3) suffer inside a single stream if audio frames share one ordered stream, which is why real-time transport uses <strong>WebRTC (UDP/SRTP)</strong> or <strong>QUIC Unreliable Datagrams (RFC 9221 / Media over QUIC)</strong>.
              </p>
              <Callout kind="invariant" title="Timeliness Over Completeness">
                <p>
                  Bulk file transfers optimize for <strong>100% lossless byte delivery</strong> regardless of jitter. Real-time media optimizes for <strong>bounded playout latency</strong>: an audio frame that arrives after its playout timestamp has zero utility and actively harms future frames if it triggers buffer bloat.
                </p>
              </Callout>
            </>
          ),
          terms: ['Mouth-to-Ear Latency Budget', 'Adaptive Jitter Buffer', 'Opus PLC / FEC', 'WebRTC'],
          references: [
            {
              label: 'ITU-T Recommendation G.114 — One-way transmission time',
              venue: 'ITU-T',
              year: 2003,
              note: 'Establishes the canonical 150 ms one-way budget for interactive voice quality.',
            },
          ],
        },
        {
          id: 'rtp-header-and-jitter-buffer',
          title: 'RTP Packet Anatomy & Adaptive Jitter Buffers',
          subtitle: 'The 12-byte RTP header (RFC 3550) powering packet reordering, lip-sync, NACK, and playout deadlines',
          tag: 'Media Framing',
          takeaway:
            'RTP stamps every UDP media datagram with a Sequence Number, media clock Timestamp, and SSRC stream ID; the receiver’s adaptive jitter buffer holds 20–40 ms to absorb WAN variance and drops late arrivals past deadline.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <BitField
                title="RTP (Real-time Transport Protocol) Fixed Header (12 Bytes — RFC 3550, paired with RTCP Control Protocol)"
                wordWidthLabel="96-bit header over UDP (encrypted as SRTP in WebRTC)"
                defaultSelectedId="seq"
                segments={[
                  {
                    id: 'vpxcc',
                    bits: '0..7',
                    name: 'V=2 | P | X | CC',
                    value: '0x90',
                    widthWeight: 1.2,
                    tone: 'default',
                    description:
                      'Version (2 bits = 2), Padding flag, Header Extension flag (X=1 enables TWCC [Transport-Wide Congestion Control] shared sequence numbers), and CSRC (Contributing Source — mixed participants in a conference stream) count (4 bits).',
                  },
                  {
                    id: 'mpt',
                    bits: '8..15',
                    name: 'M | Payload Type',
                    value: '111 (Opus)',
                    widthWeight: 1.4,
                    tone: 'purple',
                    description:
                      'Marker bit (e.g., end of video frame or start of speech talkspurt) + 7-bit dynamic Payload Type negotiated in SDP (e.g., 111=Opus, 96=VP9/AV1).',
                  },
                  {
                    id: 'seq',
                    bits: '16..31',
                    name: 'Sequence Number',
                    value: '41,208 (+1/pkt)',
                    widthWeight: 1.7,
                    tone: 'accent',
                    description:
                      '16-bit counter incremented by +1 per RTP packet sent. Lets the jitter buffer reorder out-of-order UDP datagrams and spot gaps immediately for RTCP NACK (Negative Acknowledgment — requesting retransmit of a missing packet).',
                    hardwareEffect: 'Without Sequence Number, UDP gives zero ordering or gap-detection visibility.',
                  },
                  {
                    id: 'ts',
                    bits: '32..63',
                    name: 'Media Timestamp',
                    value: '48 kHz / 90 kHz',
                    widthWeight: 2.1,
                    tone: 'ok',
                    description:
                      '32-bit sampling instant in codec clock units (48 kHz for Opus audio = +960 ticks per 20 ms frame; 90 kHz for video). Drives playout scheduling and audio/video lip-sync.',
                  },
                  {
                    id: 'ssrc',
                    bits: '64..95',
                    name: 'SSRC (Sync Source ID)',
                    value: '0x7A3F19C2',
                    widthWeight: 2.1,
                    tone: 'warn',
                    description:
                      '32-bit random Synchronization Source Identifier uniquely identifying one media stream (e.g., Alice’s 720p video vs. Alice’s 180p Simulcast layer vs. Alice’s audio).',
                    hardwareEffect: 'Allows an SFU to demultiplex and rewrite dozens of streams over a single UDP port.',
                  },
                ]}
              />
              <AdaptiveJitterBufferSvg />
              <div className="lab-banner" style={{ fontSize: '0.78rem' }}>
                <span>
                  <strong>RTCP (Real-time Transport Control Protocol):</strong> Companion control packets carrying loss stats,{' '}
                  <strong>NACK</strong> (Negative Acknowledgment — fast retransmit request), and <strong>TWCC</strong>{' '}
                  (Transport-Wide Congestion Control) arrival timestamps.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>RTP (Real-time Transport Protocol, RFC 3550)</strong> adds the minimal 12-byte metadata UDP lacks for streaming audio/video, while its companion <strong>RTCP (RTP Control Protocol)</strong> carries periodic quality telemetry—packet loss fractions, jitter stats, <span className="mono">NACK</span> retransmit requests, <span className="mono">PLI</span> keyframe requests, and <span className="mono">TWCC</span> congestion timestamps.
              </p>
              <Callout kind="invariant" title="The Jitter Buffer Trade-Off">
                <p>
                  Hold too little (e.g., 5 ms) and normal Wi-Fi variance causes constant late-packet drops and robotic audio glitches. Hold too much (e.g., 120 ms) and you blow past the 150 ms conversational threshold. Modern WebRTC implementations (like Chrome’s <strong>NetEQ</strong>) continuously expand/shrink the jitter buffer between 20 ms and 60 ms during silent pauses so humans never hear the speed shift!
                </p>
              </Callout>
            </>
          ),
          terms: ['RTP (RFC 3550)', 'RTCP (RTP Control Protocol)', 'SSRC', 'Adaptive Jitter Buffer'],
          references: [
            {
              label: 'RFC 3550 — RTP: A Transport Protocol for Real-Time Applications',
              authors: 'H. Schulzrinne, S. Casner, R. Frederick & V. Jacobson',
              venue: 'IETF',
              year: 2003,
            },
          ],
        },
        {
          id: 'webrtc-protocol-stack',
          title: 'The WebRTC Protocol Stack: Signaling to Encrypted Media',
          subtitle: 'How SDP, ICE (STUN/TURN), DTLS, SRTP, and SCTP layer cleanly over UDP',
          tag: 'Protocol Stack',
          takeaway:
            'WebRTC exchanges codecs and fingerprints out-of-band via SDP, punches NATs with ICE, derives peer-to-peer keys via DTLS over UDP, and carries encrypted audio/video in SRTP plus DataChannels in SCTP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="WebRTC Session Setup: Out-of-Band Signaling → Direct Encrypted UDP Media"
                actors={[
                  { id: 'a', label: 'Browser A', sublabel: 'Behind Home NAT' },
                  { id: 'sig', label: 'Signaling Svc', sublabel: 'HTTPS / WS' },
                  { id: 'stun', label: 'STUN / TURN', sublabel: 'Public Relay' },
                  { id: 'b', label: 'Peer B / SFU', sublabel: 'Media Peer' },
                ]}
                steps={[
                  {
                    from: 'a',
                    to: 'sig',
                    label: '1. SDP Offer (Codecs + ICE ufrag/pwd + DTLS SHA-256 fingerprint)',
                    detail:
                      'SDP (Session Description Protocol) is a plain-text manifest listing supported codecs (Opus, VP9, AV1), ICE (Interactive Connectivity Establishment) session credentials (ufrag = username fragment, pwd = password), and Browser A’s self-signed DTLS certificate fingerprint.',
                    cost: '~30 ms',
                  },
                  {
                    from: 'sig',
                    to: 'b',
                    label: '2. Forward Offer → Return SDP Answer',
                    detail:
                      'WebRTC deliberately does NOT standardize signaling—apps carry SDP over HTTPS, WebSockets, or gRPC. Peer B (or an SFU — Selective Forwarding Unit, a media router forwarding encrypted streams without transcoding) replies with its chosen codecs and DTLS fingerprint.',
                    cost: '~30 ms',
                    kind: 'return',
                  },
                  {
                    from: 'a',
                    to: 'stun',
                    label: '3. ICE Candidate Gathering (Host, STUN srflx, TURN relay)',
                    detail:
                      'ICE (RFC 8445) gathers local LAN IPs (obfuscated via mDNS .local), queries STUN (Session Traversal Utilities for NAT — echoes back your public IP:port so peers can attempt direct UDP hole-punching), and reserves a TURN (Traversal Using Relays around NAT) public relay fallback for Symmetric NATs (which assign a different external port per destination IP:port, breaking direct hole-punching).',
                    cost: '1 RTT',
                  },
                  {
                    from: 'a',
                    to: 'b',
                    label: '4. ICE Connectivity Checks (UDP Hole Punching)',
                    detail:
                      'Both peers exchange authenticated STUN Binding probes (UDP request/response liveness packets signed with ufrag/pwd) across candidate pairs to punch stateful NAT pinholes and pick the lowest-RTT path.',
                    cost: '1–2 RTT',
                  },
                  {
                    from: 'a',
                    to: 'b',
                    label: '5. DTLS Handshake over UDP (Key Exchange + Fingerprint Check)',
                    detail:
                      'DTLS (Datagram TLS) performs an ephemeral ECDHE (Elliptic-Curve Diffie-Hellman Ephemeral — forward-secret key exchange) handshake over the winning UDP 5-tuple, verifying each peer’s cert matches the SDP fingerprint (preventing MITM) and exporting SRTP encryption keys.',
                    cost: '1–2 RTT',
                  },
                  {
                    from: 'a',
                    to: 'b',
                    label: '6. SRTP Encrypted Media + SCTP-over-DTLS DataChannels',
                    detail:
                      'Audio/video flows as AES-GCM encrypted SRTP (RFC 3711). Arbitrary app data (AI transcripts, game state) flows over SCTP (Stream Control Transmission Protocol) tunneled over DTLS/UDP—giving multi-stream partial reliability while passing NATs that block native IP-proto-132 SCTP.',
                    cost: 'Continuous',
                  },
                ]}
              />
              <div className="lab-banner" style={{ fontSize: '0.78rem' }}>
                <span>
                  <strong>How ICE Traverses NATs (STUN vs. Symmetric NAT vs. TURN):</strong>{' '}
                  <strong>STUN</strong> (Session Traversal Utilities for NAT) echoes back your router’s public IP:port so peers can punch direct UDP pinholes; a strict <strong>Symmetric NAT</strong> breaks direct punching by assigning a brand-new external port per destination IP:port, so <strong>TURN</strong> (Traversal Using Relays around NAT) relays packets through a public server. An <strong>SFU</strong> (Selective Forwarding Unit) acts as a cloud media router when 3+ peers join.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly WebRTC separates <strong>Signaling</strong> (the control plane carried over your app’s existing HTTPS/WebSocket server) from <strong>Media</strong> (the UDP data plane). All media in WebRTC is <strong>mandatory encrypted</strong>: there is no plaintext RTP mode in browsers.
              </p>
              <Callout kind="production" title="Trickle ICE & RFC 7983 Single-Port Demux (BUNDLE + rtcp-mux)">
                <p>
                  Production WebRTC uses <strong>Trickle ICE</strong> (streaming candidates incrementally) and <strong>BUNDLE + rtcp-mux</strong> to multiplex STUN, DTLS, RTP, RTCP, and SCTP onto a <em>single</em> UDP port pair by inspecting the packet’s first byte (<strong>RFC 7983</strong>): <span className="mono">0–3</span> = STUN, <span className="mono">20–63</span> = DTLS (and inner SCTP), <span className="mono">128–191</span> = RTP/RTCP (distinguished by RTCP payload types <span className="mono">72–76</span> / <span className="mono">192–223</span>).
                </p>
              </Callout>
              <Callout kind="pitfall" title="WebRTC Security: mDNS Local-IP Privacy & TURN Relay SSRF">
                <p>
                  Two real-world security traps: (1) Historically, WebRTC leaked internal LAN IPs (<span className="mono">192.168.x.x</span>) via host ICE candidates; modern browsers replace them with ephemeral <strong>mDNS <span className="mono">UUID.local</span></strong> names to prevent fingerprinting; (2) A misconfigured public <strong>TURN relay</strong> lets attackers proxy UDP traffic to cloud metadata (<span className="mono">169.254.169.254</span>) or internal RFC 1918 hosts (<strong>SSRF / amplification</strong>)—always deny loopback/link-local/private peer IPs on TURN servers and issue short-lived HMAC credentials!
                </p>
              </Callout>
            </>
          ),
          terms: ['SDP', 'ICE (RFC 8445)', 'DTLS-SRTP', 'SCTP DataChannel', 'RFC 7983 Demux'],
          references: [
            {
              label: 'RFC 8825 — Overview: Real-Time Protocols for Browser-Based Applications',
              authors: 'H. Alvestrand',
              venue: 'IETF',
              year: 2021,
            },
            {
              label: 'RFC 8445 — Interactive Connectivity Establishment (ICE)',
              authors: 'A. Keranen, C. Holmberg & J. Rosenberg',
              venue: 'IETF',
              year: 2018,
            },
            {
              label: 'RFC 3711 — The Secure Real-time Transport Protocol (SRTP)',
              authors: 'M. Baugher, D. McGrew, M. Naslund, E. Carrara & K. Norrman',
              venue: 'IETF',
              year: 2004,
            },
          ],
        },
        {
          id: 'rtcp-gcc-congestion',
          title: 'RTCP TWCC Feedback & Google Congestion Control (GCC)',
          subtitle: 'Worked delay-gradient math + TWCC packet layout reacting to queue buildup before 1% loss',
          tag: 'Congestion Control',
          takeaway:
            'WebRTC pairs RTCP Transport-Wide Congestion Control (TWCC) arrival timestamps with GCC’s trendline/Kalman slope filter to drop video encoder bitrate on +3–4 ms queue growth before router buffers overflow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <GccDelayGradientSvg />
              <BitField
                title="RTCP Transport-Wide Congestion Control (TWCC) Feedback Packet (PT=205, FMT=15)"
                wordWidthLabel="Per-packet receiver arrival timestamps fed back to GCC sender"
                defaultSelectedId="deltas"
                segments={[
                  {
                    id: 'fmtpt',
                    bits: '0..15',
                    name: 'V=2 | FMT=15 | PT=205',
                    value: 'TWCC FB',
                    widthWeight: 1.5,
                    tone: 'purple',
                    description:
                      'RTCP Transport-Layer Feedback header (Payload Type 205, Format 15 = transport-wide congestion control feedback across ALL audio & video streams on the UDP socket).',
                  },
                  {
                    id: 'ssrcs',
                    bits: '32..95',
                    name: 'Sender & Media SSRCs',
                    value: '64 bits',
                    widthWeight: 1.4,
                    tone: 'default',
                    description:
                      'Identifies the feedback generator and the media source SSRC being reported on.',
                  },
                  {
                    id: 'baseseq',
                    bits: '96..127',
                    name: 'Base Seq | Pkt Count',
                    value: 'seq=800 · N=12',
                    widthWeight: 1.8,
                    tone: 'accent',
                    description:
                      'Starting 16-bit transport-wide sequence number (carried in each RTP packet’s header extension) plus how many consecutive packets this feedback report covers.',
                  },
                  {
                    id: 'reftime',
                    bits: '128..159',
                    name: 'Ref Time (24b) | FB#',
                    value: '64 ms ticks',
                    widthWeight: 1.8,
                    tone: 'warn',
                    description:
                      '24-bit reference wall-clock baseline (in 64 ms units) + 8-bit feedback sequence counter so the sender detects if an RTCP feedback packet itself was lost.',
                  },
                  {
                    id: 'deltas',
                    bits: '160..var',
                    name: 'Status Chunks + Recv Deltas (0.25 ms)',
                    value: '[+35, +13, +14 ms]',
                    widthWeight: 2.7,
                    tone: 'ok',
                    description:
                      'Compact bitmask marking which packets arrived, followed by high-precision 250 µs (0.25 ms) inter-arrival deltas (t_i − t_{i-1}) that feed GCC’s overuse detector!',
                    hardwareEffect: 'Lets the sender compute Δd = (t_i − t_{i-1}) − (T_i − T_{i-1}) in microseconds without requiring clock sync between sender and receiver!',
                  },
                ]}
              />
              <div className="lab-banner" style={{ fontSize: '0.78rem' }}>
                <span>
                  <strong>Loss Recovery Signals:</strong> On small random loss (&lt;100 ms RTT), <strong>RTCP NACK</strong> triggers fast <strong>RTX</strong> (Retransmission — dedicated RTP resend packet); if a video reference frame is lost, <strong>RTCP PLI</strong> (Picture Loss Indication) requests a fresh keyframe.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why subtracting inter-arrival time from inter-departure time—<span className="mono">Δd = (t_i − t_{'{i-1}'}) − (T_i − T_{'{i-1}'})</span>—is so elegant: any constant clock offset between Browser A and Browser B cancels out completely! Only changes in <em>one-way queuing delay</em> survive.
              </p>
              <p>
                Unlike bulk TCP (which simply buffers a 100 MB file slower in the kernel), WebRTC directly steers the <strong>live video encoder’s target bitrate</strong> (lowering quantization, resolution, or framerate from 30 fps → 15 fps) while always shielding low-bitrate <strong>Opus audio (32 kbps)</strong> first. If random Wi-Fi loss occurs with low RTT (&lt;100 ms), <strong>RTCP NACK</strong> requests a targeted fast retransmit; if a video reference frame is lost, <strong>RTCP PLI (Picture Loss Indication)</strong> triggers a fresh keyframe.
              </p>
              <Callout kind="research" title="Google Congestion Control (Carlucci et al., ACM MMSys 2016)">
                <p>
                  GCC pairs a <strong>delay-based controller</strong> (originally a receiver-side Kalman filter, later evolved into a sender-side trendline linear regression over <strong>TWCC</strong> feedback) with a <strong>loss-based backup controller</strong> (throttling if loss exceeds 10% so WebRTC stays fair when competing against greedy TCP CUBIC flows on the same Wi-Fi router).
                </p>
              </Callout>
            </>
          ),
          terms: ['RTCP (NACK / PLI / TWCC)', 'Google Congestion Control (GCC)', 'Delay Gradient'],
          references: [
            {
              label: 'Analysis and Design of the Google Congestion Control for Web Real-time Communication (WebRTC)',
              authors: 'G. Carlucci, L. De Cicco, S. Holmer & S. Mascolo',
              venue: 'ACM MMSys',
              year: 2016,
            },
            {
              label: 'draft-holmer-rmcat-transport-wide-cc-extensions (TWCC)',
              authors: 'S. Holmer, M. Flodman & E. Sprang',
              venue: 'IETF RMCAT',
              year: 2015,
            },
          ],
        },
        {
          id: 'mesh-mcu-sfu-simulcast',
          title: 'Scaling Multi-Party Video: Mesh vs. MCU vs. SFU',
          subtitle: 'How Simulcast, SVC, and SFrame E2EE let an SFU serve 100 heterogeneous viewers with zero transcoding',
          tag: 'System Architecture',
          fragments: 2,
          takeaway:
            'SFUs forward media packets without decoding video; paired with Simulcast/SVC layered codecs and SFrame E2EE, one SFU routes 720p to fiber and 180p to 4G viewers while remaining cryptographically blind to video content.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MeshMcuSfuSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SFU + Simulcast vs. SVC (VP9 / AV1 Layered Streams)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike an <strong>MCU</strong> (Multipoint Control Unit — decodes, mixes, and re-encodes on server GPUs), an <strong>SFU</strong> (Selective Forwarding Unit) routes packets untouched. With <strong>Simulcast</strong>, publishers upload 3 tiers (180p/360p/720p); <strong>SVC</strong> (Scalable Video Coding) packs Base + enhancement layers into one stream (~20–30% uplink savings).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      True E2EE Through an SFU: SFrame (RFC 9605)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because an SFU terminates DTLS-SRTP to read RTP headers and switch layers, platforms like Google Meet, Zoom, and Discord add inner <strong>SFrame</strong> <strong>E2EE</strong> (End-to-End Encryption) over raw media frames—leaving RTP routing metadata visible while the SFU sees only ciphertext!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did nearly every modern video conferencing and real-time AI platform (Google Meet, Zoom, Discord, LiveKit, Daily, Cloudflare Calls) converge on the <strong>SFU (Selective Forwarding Unit)</strong> architecture? Because transcoding video (MCU) requires 10–50× more server CPU/GPU cost per participant, adds 30–60 ms of decode+re-encode latency, and forces the server to hold plaintext video frames.
              </p>
              <Callout kind="production" title="SSRC Rewriting & SFrame (RFC 9605)">
                <p>
                  When forwarding streams from 25 publishers to a viewer, the SFU rewrites RTP <strong>SSRC (Synchronization Source ID)</strong> and sequence numbers so the viewer’s decoder sees a clean contiguous stream even when switching layers from 720p to 180p. <strong>SFrame (RFC 9605)</strong> encrypts the inner video/audio frame payload with keys held strictly by call participants—so the SFU can rewrite RTP headers without ever decrypting the pixels or voice!
                </p>
              </Callout>
            </>
          ),
          terms: ['SFU (Selective Forwarding Unit)', 'MCU', 'Simulcast', 'SVC (Scalable Video Coding)', 'SFrame (RFC 9605)'],
          references: [
            {
              label: 'RFC 9605 — Secure Frame (SFrame)',
              authors: 'E. Omara, J. Uberti, A. Gouaillard, S. Murillo & R. Barnes',
              venue: 'IETF',
              year: 2024,
            },
          ],
        },
        {
          id: 'moq-whip-whep-webtransport',
          title: 'Frontier Real-Time: WHIP/WHEP, Media over QUIC & SSE vs. WS vs. WebTransport',
          subtitle: 'Bridging WebRTC interactivity with million-viewer CDN scale—and picking the right streaming transport for LLM & live apps',
          tag: 'Frontier 2024–2026',
          fragments: 2,
          takeaway:
            'Use SSE for unidirectional LLM token streaming, WebSockets for stateful TCP bidirectional apps, WebTransport for QUIC datagrams/streams, and WHIP/WHEP + Media over QUIC (MoQ) to fan out sub-second video at global CDN scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <svg
                viewBox="0 0 780 120"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
                role="img"
                aria-label="Real-time transport architecture spectrum: SSE over H2/H3 for 1-way LLM streaming, WebSockets on single TCP stream, WebTransport QUIC multi-stream and datagrams, and WHIP/MoQ CDN relay fan-out"
              >
                <rect x="8" y="6" width="764" height="108" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
                {[
                  {
                    x: 20,
                    title: '1. SSE (EventSource)',
                    sub: 'HTTP/2 · H3 (TCP / QUIC)',
                    line1: 'Server → Client (1-way)',
                    line2: 'LLM tokens · Auto-retry',
                    color: 'var(--ok)',
                    bg: 'var(--ok-soft)',
                  },
                  {
                    x: 208,
                    title: '2. WebSockets (6455)',
                    sub: '1 Ordered TCP Stream',
                    line1: 'Bi-directional · Stateful',
                    line2: 'Chat / Docs (TCP HoL!)',
                    color: 'var(--warn)',
                    bg: 'var(--warn-soft)',
                  },
                  {
                    x: 396,
                    title: '3. WebTransport',
                    sub: 'HTTP/3 (QUIC Streams)',
                    line1: 'Multi-stream + Datagrams',
                    line2: 'Games · Zero TCP HoL!',
                    color: 'var(--purple)',
                    bg: 'var(--purple-soft)',
                  },
                  {
                    x: 584,
                    title: '4. WHIP → MoQ Relays',
                    sub: 'WebRTC H-Post + QUIC',
                    line1: 'Stateless CDN fan-out',
                    line2: 'Sub-500 ms × 1M viewers',
                    color: 'var(--accent)',
                    bg: 'var(--accent-soft)',
                  },
                ].map((c) => (
                  <g key={c.title}>
                    <rect x={c.x} y="16" width="176" height="88" rx="7" fill={c.bg} stroke={c.color} strokeWidth="1.3" />
                    <text x={c.x + 88} y="34" textAnchor="middle" fontSize="9.1" fontWeight="800" fill={c.color}>
                      {c.title}
                    </text>
                    <text x={c.x + 88} y="50" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                      {c.sub}
                    </text>
                    <rect x={c.x + 10} y="58" width="156" height="36" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <text x={c.x + 88} y="73" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
                      {c.line1}
                    </text>
                    <text x={c.x + 88} y="87" textAnchor="middle" fontSize="7.3" fontWeight="700" fill={c.color}>
                      {c.line2}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Crisp comparison table */}
              <div className="panel-box" style={{ padding: '0.52rem 0.78rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  Choosing Browser Real-Time Transports: SSE vs. WebSockets vs. WebTransport
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Protocol</th>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Transport</th>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Direction / HoL</th>
                      <th style={{ padding: '0.26rem 0.4rem' }}>Sweet Spot (Production)</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.3rem 0.4rem', fontWeight: 700, color: 'var(--ok)' }}>SSE (Server-Sent Events)</td>
                      <td className="mono" style={{ padding: '0.3rem 0.4rem' }}>HTTP/2 or HTTP/3</td>
                      <td style={{ padding: '0.3rem 0.4rem' }}>Server → Client · Auto-reconnect</td>
                      <td style={{ padding: '0.3rem 0.4rem' }}><strong>LLM (Large Language Model) token streaming</strong> (ChatGPT/Claude), live feeds, zero WS proxy pain</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.3rem 0.4rem', fontWeight: 700, color: 'var(--warn)' }}>WebSockets (RFC 6455)</td>
                      <td className="mono" style={{ padding: '0.3rem 0.4rem' }}>Single TCP stream</td>
                      <td style={{ padding: '0.3rem 0.4rem' }}>Full-duplex · <strong>TCP HoL blocked</strong></td>
                      <td style={{ padding: '0.3rem 0.4rem' }}>Chat, collaborative docs, trading UIs (reliable ordered msgs)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ padding: '0.3rem 0.4rem', fontWeight: 700, color: 'var(--purple)' }}>WebTransport</td>
                      <td className="mono" style={{ padding: '0.3rem 0.4rem' }}>HTTP/3 (QUIC/UDP)</td>
                      <td style={{ padding: '0.3rem 0.4rem' }}>Full-duplex · <strong>Unreliable datagrams + multi-stream</strong></td>
                      <td style={{ padding: '0.3rem 0.4rem' }}>Cloud gaming, live telemetry, <strong>Media over QUIC (MoQ)</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      WHIP (RFC 9725) &amp; WHEP: Standardizing WebRTC Ingest/Egress
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      WebRTC never standardized signaling—blocking <strong>OBS</strong> (Open Broadcaster Software) and hardware encoders from streaming into a <strong>CDN</strong> (Content Delivery Network). <strong>WHIP</strong> (WebRTC-HTTP Ingestion Protocol) and <strong>WHEP</strong> (WebRTC-HTTP Egress Protocol) replace bespoke WebSocket signaling with one stateless HTTP <span className="mono">POST</span> exchanging SDP Offers/Answers!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      Media over QUIC (draft-ietf-moq-transport): WebRTC Speed × CDN Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      WebRTC SFUs struggle to scale to 1M viewers, while segmented <strong>HLS</strong> (HTTP Live Streaming) / <strong>DASH</strong> (Dynamic Adaptive Streaming over HTTP) CDNs add 3–15 s latency. <strong>MoQ</strong> publishes media tracks (1 QUIC stream per Group-of-Pictures or datagram) through cacheable <strong>MoQ CDN Relays</strong>—sub-500 ms at million-viewer scale!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why virtually every LLM chat API (OpenAI, Anthropic, Gemini) chose <strong>SSE (Server-Sent Events)</strong> over WebSockets for token streaming: a prompt is one HTTP <span className="mono">POST</span>, the response is strictly server-to-client UTF-8 text chunks, and SSE rides natively over standard HTTP/2 and HTTP/3 multiplexed connections with standard CDN/load-balancer support and zero sticky stateful WebSocket upgrades!
              </p>
              <Callout kind="research" title="IETF Media over QUIC (MoQ) & RFC 9725 WHIP">
                <p>
                  <strong>WHIP (RFC 9725, 2025)</strong> is already supported natively in OBS Studio, Cloudflare Stream, LiveKit, and Millicast as the modern replacement for 20-year-old RTMP over TCP. Meanwhile, the IETF <strong>MoQ Working Group (<span className="mono">draft-ietf-moq-transport</span>)</strong> is building a pub/sub relay fabric over QUIC/WebTransport where CDN PoPs cache and drop lower-priority video groups under congestion—bridging the 15-year chasm between WebRTC conferencing and HLS/DASH broadcast CDNs.
                </p>
              </Callout>
            </>
          ),
          terms: ['SSE (Server-Sent Events)', 'WebSockets', 'WebTransport', 'WHIP / WHEP', 'Media over QUIC (MoQ)'],
          references: [
            {
              label: 'RFC 9725 — WebRTC-HTTP Ingestion Protocol (WHIP)',
              authors: 'S. Garcia Murillo & A. Gouaillard',
              venue: 'IETF',
              year: 2025,
            },
            {
              label: 'draft-ietf-moq-transport — Media over QUIC Transport',
              authors: 'L. Curley, K. Pugin, S. Nandakumar, V. Vasiliev & I. Swett',
              venue: 'IETF MoQ WG',
              year: 2025,
            },
          ],
        },
        {
          id: 'webrtc-jitter-gcc-lab',
          title: 'Interactive Lab: WebRTC Jitter Buffer, Packet Loss & GCC Adaptation',
          subtitle: 'Inject 1% Wi-Fi loss or +20 ms queue buildup and compare TCP HoL freezes vs. UDP/Opus + GCC',
          tag: 'Hands-On Lab',
          takeaway:
            'Watch TCP blow past the 150 ms conversational budget on 1% loss or bufferbloat while WebRTC conceals loss with Opus PLC and throttles video via GCC before router queues overflow.',
          visual: <WebRtcJitterGccLab />,
          notes: (
            <>
              <p>
                <strong>Experiment 1:</strong> Select <strong>Inject 1% Wi-Fi Loss</strong>. Notice how TCP/WebSockets stall frames #4 and #5 in the kernel buffer until #3 is retransmitted (+200 ms → 295 ms total), while WebRTC keeps playout steady near ~105 ms using Opus PLC.
              </p>
              <p>
                <strong>Experiment 2:</strong> Select <strong>+20 ms Queue Buildup</strong> and toggle the <strong>Jitter Buffer Target</strong> between <span className="mono">20 ms</span>, <span className="mono">40 ms</span>, and <span className="mono">80 ms</span>. Observe the fundamental trade-off: too small (20 ms) drops late packets #3–#4; 40 ms absorbs the spike smoothly while GCC cuts video from 2.5 → 1.1 Mbps; 80 ms wastes latency and pushes mouth-to-ear past the 150 ms ITU-T G.114 limit!
              </p>
            </>
          ),
        },
        {
          id: 'webrtc-mechanism-check',
          title: 'Diagnostic Check: Multi-Party Video & Voice Degradation',
          subtitle: 'Diagnose why one congested 4G viewer does not ruin 720p video for fiber participants',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 25-person company all-hands runs over a WebRTC SFU with Simulcast enabled (180p / 360p / 720p). One executive joins from a moving train on congested 4G LTE where available downlink drops from 2 Mbps to 220 kbps."
              prompt="How does the SFU + WebRTC stack prevent the executive’s congested 4G link from dragging down video quality for the other 24 fiber participants?"
              options={[
                {
                  id: 'a',
                  label: 'The SFU tells every publisher camera to drop to 180p so all 25 users match the 4G rate',
                  detail: 'That happens in naive single-stream rooms without Simulcast/SVC, ruining quality for fiber users.',
                },
                {
                  id: 'b',
                  label: 'The SFU decodes 720p H.264 on GPU and transcodes a custom 220 kbps stream for the phone',
                  detail: 'Decoding and re-encoding is an MCU, not an SFU.',
                },
                {
                  id: 'c',
                  label: 'WebRTC moves the 4G leg from UDP/SRTP to TCP so missing video frames retransmit cleanly',
                  detail: 'Switching to TCP causes severe Head-of-Line stalls and blows past the 150 ms interactive budget.',
                },
                {
                  id: 'd',
                  label: 'GCC over TWCC lowers the 4G estimate; the SFU switches only that viewer to 180p Simulcast',
                  detail: 'Each viewer has an independent GCC bandwidth estimate; the SFU drops high-layer packets for the 4G leg with zero server transcoding.',
                },
              ]}
              correctId="d"
              explanation="With an SFU + Simulcast, each publisher encodes multiple quality tiers (180p/360p/720p) once. Each subscriber runs its own independent RTCP TWCC / GCC loop with the SFU. When the 4G train link builds a queue, GCC lowers only that subscriber’s estimated downlink capacity, and the SFU seamlessly switches that single subscriber to the 180p layer (requesting a keyframe via PLI if needed) without affecting the 24 fiber viewers or spending GPU cycles transcoding."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer: D.</strong> Notice how three WebRTC mechanisms interlock cleanly to isolate the single congested 4G viewer: (1) each subscriber maintains an independent <strong>RTCP TWCC</strong> feedback loop so <strong>GCC</strong> lowers only the 4G train leg’s downlink estimate to ~220 kbps; (2) with <strong>Simulcast / SVC</strong>, the SFU already holds the publisher’s pre-encoded 180p, 360p, and 720p tiers in RAM and switches only that 4G viewer down to 180p with zero server-side video transcoding; and (3) the SFU sends <strong>RTCP PLI</strong> upstream so the 4G decoder receives a clean keyframe on the tier switch without green corruption.
              </p>
              <p>
                <strong>Why the other options fail:</strong> Option A describes naive single-stream rooms where one slow participant drags all 24 fiber users down to 180p. Option B describes a heavyweight <strong>MCU (Multipoint Control Unit)</strong>, which burns server GPU cycles decoding/re-encoding, adds 30–60 ms latency, and breaks SFrame E2EE. Option C switches media onto TCP, introducing Head-of-Line retransmission stalls that blow past the 150 ms interactive budget.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cdn-edge-compute-sota',
      number: '10.2.2',
      title: 'Global CDN Architecture, Origin Shielding & Edge Compute',
      depth: 'sota',
      summary:
        'Steering global users via BGP Anycast vs. GeoDNS, preventing origin collapse with Tiered Caching & Request Collapsing, and executing multi-tenant code <10 ms from users using V8 Isolates and WebAssembly sandboxes.',
      prerequisites: [
        'DNS hierarchy, TTL & EDNS0 (Ch 6)',
        'BGP routing & Anycast load balancing (Ch 3 & Ch 7)',
      ],
      terms: [
        'CDN (Content Delivery Network)',
        'PoP (Point of Presence)',
        'GeoDNS',
        'EDNS0 Client Subnet (ECS)',
        'BGP Anycast',
        'Request Collapsing',
        'Origin Shield',
        'V8 Isolates',
        'WebAssembly (Wasm) Sandbox',
      ],
      slides: [
        {
          id: 'cdn-anycast-vs-geodns',
          title: 'Eyeball Routing at Global Scale: BGP Anycast vs. GeoDNS',
          subtitle: 'How CDNs steer billions of users to the nearest of 300+ global PoPs—and the failover vs. stickiness trade-off',
          tag: 'Global Routing',
          fragments: 2,
          takeaway:
            'GeoDNS offers surgical load steering and TCP stability at the cost of DNS TTL failover lag; BGP Anycast delivers sub-second failover and massive DDoS absorption by announcing one IP prefix from every PoP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AnycastVsGeoDnsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      GeoDNS &amp; EDNS0 Client Subnet (ECS, RFC 7871)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>CDN</strong> (Content Delivery Network) steers users to a nearby <strong>PoP</strong> (Point of Presence — regional edge datacenter). Authoritative DNS sees the <em>recursive resolver’s</em> IP, so <strong>ECS</strong> forwards a truncated client prefix (<span className="mono">/24</span> IPv4 or <span className="mono">/56</span> IPv6) to pick the right PoP—at the cost of one DNS cache entry per subnet.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Anycast Stability &amp; The QUIC Connection ID Nuance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      &gt;99.9% of short HTTP flows finish on one PoP. If a PoP <em>dies</em>, BGP failover triggers a 0/1-RTT reconnect. Inside or across live PoPs, <strong>QUIC CIDs</strong> (Connection IDs) paired with <strong>QUIC-LB</strong> (QUIC Load Balancer encoding server IDs in the CID) survive <strong>ECMP</strong> (Equal-Cost Multi-Path) shifts, client IP roaming, or transient BGP flaps.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>CDN (Content Delivery Network)</strong> deploys hundreds of edge datacenters called <strong>PoPs (Points of Presence)</strong> directly inside or peered with consumer ISPs (“eyeball networks”). Terminating TLS 1.3 at a PoP 8 ms from the user instead of an origin 140 ms away cuts the 2-RTT TCP + TLS handshake from <strong>280 ms down to 16 ms</strong>—even for uncacheable dynamic API calls!
              </p>
              <Callout kind="production" title="Hybrid Anycast + Unicast Steering (Netflix Open Connect & Meta)">
                <p>
                  CDNs serving multi-gigabyte video streams (like Netflix Open Connect or YouTube) often combine both worlds: use <strong>Anycast</strong> for tiny DNS/control-plane API requests (instant failover, DDoS resilience), and return an explicit <strong>unicast URL</strong> for the 2-hour 4K video download so a mid-movie BGP flap never interrupts a stateful TCP transfer or pulls traffic off a cache-warm box.
                </p>
              </Callout>
            </>
          ),
          terms: ['CDN (Content Delivery Network)', 'PoP (Point of Presence)', 'GeoDNS', 'EDNS0 Client Subnet (ECS)', 'BGP Anycast'],
        },
        {
          id: 'http-edge-cache-lifecycle-and-outages',
          title: 'HTTP Cache Lifecycle (RFC 9111), Edge TLS Offload & CDN Blast Radius',
          subtitle: 'Visualizing stale-while-revalidate, dynamic API TLS savings, and the Fastly June 2021 global outage',
          tag: 'Edge Mechanics',
          fragments: 2,
          takeaway:
            'RFC 9111 Cache-Control + ETag + edge TLS offload slash latency for both static and dynamic APIs—but global config propagation creates massive blast radius, as proven by the June 2021 Fastly outage.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <HttpCacheLifecycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      RFC 9111 HTTP Caching &amp; TTFB Savings
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong><span className="mono">Cache-Control</span></strong> governs freshness (<span className="mono">s-maxage</span>, <span className="mono">stale-while-revalidate</span>), <strong><span className="mono">ETag</span></strong> enables <span className="mono">304</span> checks, and terminating TLS at an 8 ms PoP slashes <strong>TTFB</strong> (Time To First Byte) even on uncacheable APIs! Guard <strong><span className="mono">Vary</span></strong> strictly: <span className="mono">Vary: User-Agent</span> shatters cache hit rates.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Production Outage: Fastly June 8, 2021 (85% Global PoP Outage)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      One customer’s valid <strong>VCL</strong> (Varnish Configuration Language — Fastly’s edge routing DSL) change triggered a latent bug across Fastly’s fleet—returning <span className="mono">503</span> errors from <strong>85% of PoPs for ~49 minutes</strong> (GitHub, Reddit, Twitch, NYT). Global edge networks require staged canary rings and multi-CDN failover!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Even when an API response is marked <span className="mono">Cache-Control: private, no-store</span>, putting a CDN PoP 8 ms from the user still wins big: the 2-RTT TCP + TLS 1.3 handshake finishes in <strong>16 ms</strong> instead of <strong>280 ms</strong>, and the PoP forwards the API request over a pre-warmed, high-cwnd persistent HTTP/2 or QUIC connection back to origin!
              </p>
              <Callout kind="production" title="HTTP Caching (RFC 9111) & Fastly Postmortem Lessons">
                <p>
                  In the June 8, 2021 Fastly outage, the bug had been deployed weeks earlier and lay dormant until a single customer configuration change hit the edge case simultaneously across the entire fleet. Modern edge CDNs enforce progressive ring-based config rollouts (1 canary PoP → 1% → 10% → 100%) with automated error-rate circuit breakers.
                </p>
              </Callout>
            </>
          ),
          terms: ['RFC 9111 HTTP Caching', 'Cache-Control / ETag / Vary', 'Edge TLS Offload', 'Fastly June 2021 Outage'],
          references: [
            {
              label: 'RFC 9111 — HTTP Caching',
              authors: 'R. Fielding, M. Nottingham & J. Reschke',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'tiered-caching-origin-shield',
          title: 'Tiered Caching, Origin Shielding & Thundering-Herd Collapse',
          subtitle: 'Why a 98% cache hit ratio can still take down your origin database during a cache expiry',
          tag: 'Resilience',
          fragments: 2,
          takeaway:
            'Without Request Collapsing and an L2 Origin Shield, a single expired hot key across 300 edge PoPs fires 300+ simultaneous origin requests—collapsing the origin under a cache stampede.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <OriginShieldSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Request Collapsing (Coalescing)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inside one PoP, if 2,000 browsers request expired <span className="mono">/product/42</span> within the same 50 ms window, the proxy holds 1,999 requests in memory, sends <strong>1 upstream fetch</strong>, and fans the cached response out to all 2,000 callers.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Origin Shield + Stale-While-Revalidate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An <strong>L2 Origin Shield</strong> sits in front of the origin so all 300 L1 edge PoPs miss into 1–3 regional shield PoPs instead of the origin! Adding <span className="mono">Cache-Control: stale-while-revalidate=60</span> serves the slightly stale copy in 5 ms while refreshing asynchronously in the background.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic Staff-level math surprise: imagine your CDN has 300 global edge PoPs and serves 1,000,000 RPS with a seemingly healthy 98% cache hit ratio. If your homepage API has a 60-second TTL, <strong>every 60 seconds all 300 PoPs expire that object</strong>. Without tiered caching, your origin gets slammed by 300 simultaneous synchronized misses (or 300 × concurrent users if request collapsing is off!).
              </p>
              <Callout kind="pitfall" title="Vary Header Cache Fragmentation">
                <p>
                  Returning <span className="mono">Vary: User-Agent</span> or <span className="mono">Vary: Cookie</span> splits every cached URL into tens of thousands of distinct cache keys, destroying your hit ratio and bypassing Origin Shield savings completely. Normalize headers at the edge (e.g., map <span className="mono">Accept-Encoding</span> to just <span className="mono">br</span> / <span className="mono">gzip</span>) before cache lookup!
                </p>
              </Callout>
            </>
          ),
          terms: ['Request Collapsing', 'Origin Shield', 'Tiered Caching', 'Stale-While-Revalidate'],
        },
        {
          id: 'edge-compute-isolates-wasm',
          title: 'Edge Compute Isolation: Containers vs. V8 Isolates & Wasm',
          subtitle: 'Running untrusted multi-tenant code in <1–5 ms across 300+ PoPs without container cold-start bloat',
          tag: 'Edge Runtimes',
          fragments: 2,
          takeaway:
            'Because a single edge PoP must host tens of thousands of tenants in tight RAM, edge compute replaces heavyweight containers with V8 Isolates and WebAssembly sandboxes that boot in ~1 ms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Cold-Start Latency Comparison Across Multi-Tenant Compute Isolation Models"
                defaultScale="log"
                items={[
                  { label: 'Traditional Full VM', sublabel: 'Own guest OS kernel · ~512+ MB RAM', value: 10000, displayValue: '~10,000 ms', tone: 'danger' },
                  { label: 'OCI Container (Docker/K8s)', sublabel: 'OCI (Open Container Initiative) · Linux cgroups', value: 400, displayValue: '~400 ms', tone: 'warn' },
                  { label: 'Firecracker MicroVM (KVM)', sublabel: 'KVM (Kernel-based Virtual Machine) · Lambda', value: 125, displayValue: '~125 ms', tone: 'accent' },
                  { label: 'V8 Isolate / Wasm Sandbox', sublabel: 'Language/linear-mem SFI · ~2–3 MB RAM', value: 1, displayValue: '<1–5 ms', tone: 'ok' },
                ]}
                footnote="Log₁₀ scale highlights the 100×–10,000× cold-start reduction enabling per-request instantiation at edge PoPs."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      V8 Isolates (Cloudflare Workers) &amp; Wasm (Fastly Compute)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>V8 Isolate</strong> is a lightweight JS/Wasm heap context sharing one host runtime process (~2 MB overhead). <strong>WebAssembly (Wasm)</strong> enforces <strong>Software Fault Isolation (SFI)</strong> via bounds-checked linear memory—running Rust, Go, or JS with microsecond instantiation and zero syscalls except explicit host capabilities.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      The Trade-Off: Spectre Security &amp; Data Gravity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Sharing a process raises <strong>Spectre</strong> (CPU speculative-execution memory leak) risk—mitigated by fuzzing timers, V8 heap sandboxes, and grouping untrusted tenants into separate OS processes. Also watch <strong>data gravity</strong>: edge auth or <strong>WAF</strong> (Web Application Firewall) filtering is 10× faster, but 5 sequential SQL round-trips to <span className="mono">us-east-1</span> are <em>slower</em> than running in <span className="mono">us-east-1</span>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Edge compute shines when the work is <strong>stateless or edge-local</strong>: verifying JWT/OAuth tokens, bot/WAF scoring, geo-routing &amp; feature-flag evaluation, HTML streaming composition, image resizing, or routing AI inference prompts to the nearest GPU cluster.
              </p>
              <Callout kind="pitfall" title="The Edge Compute + Distant Primary DB Anti-Pattern">
                <p>
                  A frequent architectural mistake is moving a chatty GraphQL/ORM backend that executes 6 sequential SQL queries from <span className="mono">us-east-1</span> to an Edge Worker in Tokyo. The user saves 100 ms on the first hop, then pays <span className="mono">6 × 160 ms = 960 ms</span> crossing the Pacific back to the primary Postgres database! Only move data-heavy logic to the edge when paired with edge-replicated reads (e.g., KV, read replicas, or <strong>Durable Objects</strong> — strongly consistent single-threaded edge state actors).
                </p>
              </Callout>
            </>
          ),
          terms: ['V8 Isolates', 'WebAssembly (Wasm) Sandbox', 'Software Fault Isolation (SFI)'],
        },
        {
          id: 'cdn-edge-check',
          title: 'Diagnostic Check: Surviving a Global Product-Launch Stampede',
          subtitle: 'Combine CDN caching tiers, request collapsing, and HTTP cache directives',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A sneaker launch drives 800,000 RPS globally across a 300-PoP CDN to /api/drop-status (TTL = 10 seconds). Despite a 99% overall cache hit ratio, every 10 seconds the origin Postgres cluster spikes to 100% CPU and throws HTTP 503 errors."
              prompt="Which combination of CDN controls directly eliminates this periodic 10-second origin collapse?"
              options={[
                {
                  id: 'a',
                  label: 'Switch eyeball routing from BGP Anycast to GeoDNS with a 1-second DNS record TTL',
                  detail: 'Changing eyeball routing does not stop 300 PoPs from expiring the same cached key simultaneously.',
                },
                {
                  id: 'b',
                  label: 'Enable L2 Origin Shield + Request Collapsing + Cache-Control: stale-while-revalidate',
                  detail: 'Collapses concurrent misses per PoP, funnels 300 edge misses through 1–2 shields to 1 origin query, and serves stale copies during async refresh.',
                },
                {
                  id: 'c',
                  label: 'Add Vary: User-Agent to API responses so edge caches isolate mobile vs. desktop hits',
                  detail: 'Vary: User-Agent fragments the cache key by browser version, multiplying origin load by 100×+.',
                },
                {
                  id: 'd',
                  label: 'Execute the Postgres drop-status query inside V8 Isolates at all 300 global edge PoPs',
                  detail: 'Running the query from 300 PoPs still opens connections and slams the single origin Postgres database.',
                },
              ]}
              correctId="b"
              explanation="Even at a 99% cache hit rate, synchronized 10-second TTL expiry across 300 PoPs creates a thundering herd of hundreds or thousands of simultaneous origin misses. Request Collapsing merges concurrent misses inside each PoP into 1 upstream fetch, an L2 Origin Shield merges all 300 PoPs into a single origin fetch, and stale-while-revalidate keeps user latency fast by refreshing asynchronously in the background."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer: B.</strong> A 99% cache hit ratio can still hide a synchronized 10-second <strong>thundering herd</strong>: when <span className="mono">/api/drop-status</span> expires across all 300 PoPs every 10 seconds, hundreds of PoPs simultaneously miss and stampede the origin Postgres database. Combining <strong>Request Collapsing</strong> (merging concurrent misses inside each L1 PoP into 1 upstream fetch), an <strong>L2 Origin Shield</strong> (funneling all 300 edge PoPs through 1–2 regional shields into a single origin query), and <span className="mono">Cache-Control: stale-while-revalidate</span> (serving stale responses in 5 ms while refreshing asynchronously) eliminates the 10-second CPU spike.
              </p>
              <p>
                <strong>Why the other options fail:</strong> Option A changes DNS steering from Anycast to 1s GeoDNS, which does not synchronize or shield cache TTL expirations. Option C (<span className="mono">Vary: User-Agent</span>) fragments the cache key across thousands of browser strings, crushing hit rates and multiplying origin load 100×+. Option D runs the Postgres query inside 300 edge PoPs, still hammering the single origin primary database.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};

export const cellularLeoAndSrv6Topic: Topic = {
  id: 'cellular-leo-and-srv6',
  number: '10.3',
  title: '5G Standalone, Starlink LEO Satellite Physics & SRv6',
  summary:
    '5G NR spectrum physics & Massive MIMO, 5G Standalone CUPS/UPF/Network Slicing/MEC, LEO vs. GEO orbital latency math, vacuum optical laser ISLs beating fiber, Starlink’s 15-second handover cliff breaking TCP CUBIC, and carrier-grade WAN traffic engineering with MPLS, SRv6 (RFC 8986), and sub-50 ms TI-LFA.',
  status: 'ready',
  sections: [
    {
      id: 'fiveg-and-leo-physics',
      number: '10.3.1',
      title: '5G Standalone Architecture & LEO Satellite Orbital Physics',
      depth: 'mechanism',
      summary:
        'Why mmWave delivers multi-Gbps yet is blocked by glass, how 5G SA separates control and user planes (CUPS/UPF/MEC), why 550 km LEO satellites cut RTT 15× over GEO, and why 15-second orbital handovers crush TCP CUBIC.',
      prerequisites: [
        'Propagation delay & speed of light in fiber (Ch 1)',
        'TCP CUBIC vs. BBR congestion control (Ch 5)',
        'QUIC Connection ID Migration (Ch 6)',
      ],
      terms: [
        '5G NR (New Radio)',
        'mmWave vs. Sub-6 GHz',
        'Massive MIMO Beamforming',
        '5G SA (Standalone)',
        'CUPS (Control/User Plane Separation)',
        'UPF (User Plane Function)',
        'Network Slicing',
        'MEC (Multi-Access Edge Computing)',
        '5G NTN Direct-to-Cell',
        'GEO vs. LEO Orbit',
        'Optical Inter-Satellite Link (ISL)',
        'LEO 15-Second Handover',
      ],
      slides: [
        {
          id: '5g-radio-spectrum-mimo',
          title: '5G NR Spectrum Physics: Shannon Capacity, Friis Path Loss & Massive MIMO',
          subtitle: 'Why 28 GHz mmWave unlocks 20× wider channels yet suffers ~21 dB worse path loss—requiring 64T64R beamforming',
          tag: 'Wireless Physics',
          fragments: 2,
          takeaway:
            '5G blends low-band reach, 3.5 GHz C-band urban capacity, and 28 GHz mmWave bursts, using 64-Transmit / 64-Receive Massive MIMO phased arrays on each gNodeB tower to overcome +21 dB path loss.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FiveGSpectrumMimoSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      5G NR Shannon Capacity vs. Friis Path Loss
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      On <strong>5G NR (5G New Radio)</strong>, <strong>Shannon–Hartley</strong> (<span className="mono">C = B log₂(1 + SNR)</span>, where <strong>SNR</strong> is Signal-to-Noise Ratio) gives 28 GHz <strong>mmWave</strong> (millimeter-wave 24–40 GHz spectrum) 400–800 MHz channels (<strong>20× wider</strong> than 4G). Catch: <strong>Friis Path Loss</strong> scales as <span className="mono">(d·f)²</span>—so 28 GHz suffers <span className="mono">+21.3 dB</span> loss (~136× weaker!) vs. 2.4 GHz and requires outdoor <strong>LoS</strong> (Line of Sight).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Massive MIMO (64 Tx / 64 Rx) on the gNodeB Tower
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Instead of spraying power across a wide 120° sector, a 5G <strong>gNodeB</strong> (5G base station tower) uses <strong>Massive MIMO</strong> (Multiple-Input Multiple-Output — a <strong>64T64R</strong>, 64 Transmit / 64 Receive phased array) to steer sharp <strong>pencil beams</strong>—boosting SNR to recover path loss while serving multiple users on one frequency!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Engineers often wonder why their phone shows “5G” indoors yet still measures 120 Mbps instead of 3 Gbps. Carriers deploy <strong>three distinct spectrum layers</strong>: Low-band (&lt;1 GHz) for coverage, Mid-band / Sub-6 GHz (e.g., 3.5 GHz C-Band) as the primary high-speed urban backbone, and mmWave (24–40 GHz) strictly for outdoor line-of-sight dense venues like airports and stadiums.
              </p>
              <Callout kind="invariant" title="Shorter Wavelengths Enable Smaller Antenna Arrays">
                <p>
                  Antenna spacing scales with half the wavelength (<span className="mono">λ / 2</span>). At 3.5 GHz (<span className="mono">λ ≈ 8.5 cm</span>) or 28 GHz (<span className="mono">λ ≈ 1.07 cm</span>), engineers can pack 64 to 256 radiating elements into a single pizza-box panel on a rooftop—making sharp electronic beam steering practical for the first time in cellular history.
                </p>
              </Callout>
            </>
          ),
          terms: ['5G NR (New Radio)', 'gNodeB', 'Friis Free-Space Path Loss', 'Massive MIMO (64T64R)'],
        },
        {
          id: '5g-sa-cups-mec-latency',
          title: '5G NSA vs. 5G SA: CUPS, Local UPF & MEC Breakout',
          subtitle: 'Separating control signaling from metro-edge user-plane forwarding to slash cellular RTT from ~42 ms to ~9 ms',
          tag: '5G Core',
          fragments: 2,
          takeaway:
            '5G Standalone replaces hairpinned 4G gateways with Control/User Plane Separation (CUPS), placing local UPF packet forwarders beside MEC servers to cut cellular RTT by >4×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <FiveGSaCupsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      CUPS: Control Plane vs. Metro-Edge User Plane
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Early <strong>5G NSA</strong> (Non-Standalone — 5G radios bolted onto a 4G core) hairpinned traffic to a regional 4G <strong>P-GW</strong> (Packet Gateway). In <strong>5G SA (Standalone)</strong>, your <strong>UE</strong> (User Equipment) hits a <strong>gNodeB</strong> tower over the <strong>RAN</strong> (Radio Access Network); <strong>CUPS</strong> puts <strong>AMF</strong>/<strong>SMF</strong> signaling in the cloud and places the <strong>UPF</strong> (decapsulating <strong>GTP-U</strong> [GPRS Tunneling Protocol User Plane] tunnels) beside <strong>MEC</strong> (Multi-Access Edge Computing)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <MetricChart
                    title="End-to-End Cellular RTT: 5G NSA Hairpin vs. 5G SA + MEC"
                    items={[
                      {
                        label: '5G NSA (4G Core Hairpin)',
                        sublabel: 'Air 8 ms + Backhaul to Regional 4G P-GW 32 ms + Cloud 2 ms',
                        value: 42,
                        displayValue: '~42 ms RTT',
                        tone: 'danger',
                      },
                      {
                        label: '5G SA (Regional Cloud)',
                        sublabel: 'Air 5 ms + Local UPF 3 ms + Regional Internet 16 ms',
                        value: 24,
                        displayValue: '~24 ms RTT',
                        tone: 'accent',
                      },
                      {
                        label: '5G SA + Local UPF + MEC',
                        sublabel: 'Air 5 ms + Metro UPF 3 ms + Co-located MEC 1 ms',
                        value: 9,
                        displayValue: '~9 ms RTT',
                        tone: 'ok',
                      },
                    ]}
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the architectural parallel with Chapter 8’s cloud SDN (Control Plane vs. Data Plane): early <strong>5G NSA (Non-Standalone)</strong> merely bolted 5G radios onto a legacy 4G EPC core, forcing every packet to hairpin hundreds of kilometers inside a <strong>GTP-U (GPRS Tunneling Protocol – User plane)</strong> UDP tunnel to a centralized regional 4G Packet Gateway (P-GW) (~42 ms RTT).
              </p>
              <p>
                <strong>5G Standalone’s CUPS (Control and User Plane Separation)</strong> runs <span className="mono">AMF</span> and <span className="mono">SMF</span> as Kubernetes microservices communicating over HTTP/2 REST APIs in a central region, while deploying lean DPDK/eBPF-accelerated <strong>UPF</strong> packet forwarders right at metro edges beside AWS Wavelength / Azure Edge Zones (<strong>MEC</strong>), slashing RTT to ~9 ms!
              </p>
            </>
          ),
          terms: ['5G SA (Standalone)', 'CUPS (Control/User Plane Separation)', 'UPF (User Plane Function)', 'GTP-U', 'MEC (Multi-Access Edge Computing)'],
        },
        {
          id: '5g-network-slicing',
          title: '5G Network Slicing: Isolating eMBB, URLLC & mMTC on Shared RAN',
          subtitle: 'End-to-end SLA isolation across radio PRBs, NSSF slice selection, and dedicated UPF/MEC queues',
          tag: '5G Core',
          fragments: 3,
          takeaway:
            '5G Network Slicing lets operators carve strict throughput (eMBB), deterministic latency (URLLC), and massive IoT (mMTC) guarantees out of one shared physical tower and core.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <svg viewBox="0 0 860 112" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="5G Network Slicing architecture from UE and shared gNodeB RAN through NSSF to isolated eMBB, URLLC, and mMTC UPF slices">
                <rect x="10" y="14" width="130" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="75" y="48" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--text)">Shared gNodeB</text>
                <text x="75" y="66" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">PRB Radio Scheduler</text>
                <text x="75" y="82" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">S-NSSAI Tagging</text>

                <rect x="195" y="28" width="120" height="56" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="255" y="53" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--purple)">NSSF</text>
                <text x="255" y="69" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Slice Selection</text>

                <line x1="140" y1="56" x2="195" y2="56" stroke="var(--border-strong)" strokeWidth="2" />
                <line x1="315" y1="40" x2="395" y2="24" stroke="var(--accent)" strokeWidth="2" />
                <line x1="315" y1="56" x2="395" y2="56" stroke="var(--ok)" strokeWidth="2" />
                <line x1="315" y1="72" x2="395" y2="88" stroke="var(--warn)" strokeWidth="2" />

                <rect x="395" y="8" width="450" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
                <text x="620" y="26" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Slice 1 (eMBB): Regional UPF · High-Throughput 4K Video / Consumer AR (300–1,000+ Mbps)</text>

                <rect x="395" y="42" width="450" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
                <text x="620" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Slice 2 (URLLC): Dedicated RAN Slots + Metro Local UPF/MEC (~9 ms RTT · 99.999% SLA)</text>

                <rect x="395" y="76" width="450" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
                <text x="620" y="94" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">Slice 3 (mMTC): Low-Power Narrowband IoT · Up to 10⁶ Sensors/km² · 10-Year Battery</text>
              </svg>
              <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Slice 1: eMBB (Broadband)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Enhanced Mobile Broadband</strong>: 4K video &amp; AR/VR, tuned for peak throughput with best-effort queueing on shared radio <strong>PRBs</strong> (Physical Resource Blocks).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Slice 2: URLLC (Mission-Critical)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Ultra-Reliable Low-Latency</strong>: robotics &amp; tele-operation; <strong>NSSF</strong> (Network Slice Selection Function) maps each device’s <strong>S-NSSAI</strong> (slice ID) to isolated PRBs + metro UPF/MEC.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Slice 3: mMTC (Massive IoT)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Massive Machine-Type Comms</strong>: millions of meters &amp; logistics sensors/km² sending tiny bursts on 10-year batteries.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through the slicing pipeline in the diagram above on a single shared rooftop tower and fiber backhaul: (1) Every device attaches with an <span className="mono">S-NSSAI</span> (Single Network Slice Selection Assistance Information) tag; (2) the <strong>NSSF (Network Slice Selection Function)</strong> binds that tag to a virtualized slice; and (3) the <strong>gNodeB</strong> partitions time-frequency <strong>PRBs (Physical Resource Blocks)</strong> while the core assigns dedicated <strong>UPF</strong> packet queues and breakout paths.
              </p>
              <p>
                Each of the three canonical slices enforces a completely different SLA profile: <strong>Slice 1 (<span className="mono">eMBB</span>)</strong> feeds consumer 4K video and AR through a high-throughput regional UPF (300–1,000+ Mbps, best-effort queuing); <strong>Slice 2 (<span className="mono">URLLC</span>)</strong> pins reserved radio PRBs and a co-located metro UPF/MEC breakout (~9 ms RTT, 99.999% SLA) for factory robots; and <strong>Slice 3 (<span className="mono">mMTC</span>)</strong> schedules narrowband ultra-low-power bursts for up to 10⁶ IoT sensors/km² on 10-year batteries—guaranteeing that a crowded stadium streaming <span className="mono">eMBB</span> video can never starve a <span className="mono">URLLC</span> robot!
              </p>
            </>
          ),
          terms: ['Network Slicing', 'NSSF', 'S-NSSAI', 'eMBB / URLLC / mMTC'],
        },
        {
          id: '5g-ntn-direct-to-cell',
          title: '3GPP Rel-17/18 5G NTN: Direct-to-Cell Satellite Physics',
          subtitle: 'Beaming 5G straight from 550 km LEO gNodeBs to unmodified smartphones despite ±48 kHz Doppler shifts',
          tag: '5G Frontier',
          fragments: 2,
          takeaway:
            '5G NTN Direct-to-Cell flies phased-array gNodeBs in LEO (340–550 km) and solves extreme ±48 kHz Doppler shifts plus 550–1,200 km Timing Advance / HARQ delays in 3GPP Rel-17/18.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Derivation
                title="Why Terrestrial 5G Breaks on LEO Satellites (3GPP Rel-17/18 NTN Physics)"
                revealAllByDefault
                steps={[
                  {
                    label: 'Orbital Doppler Shift at v = 7.5 km/s (f_c = 2 GHz S-Band)',
                    tex: '\\Delta f = \\pm f_c \\cdot \\frac{v}{c} \\approx \\pm (2\\times 10^9)\\cdot\\frac{7.5\\times 10^3}{3\\times 10^8} \\approx \\mathbf{\\pm 50\\text{ kHz}}',
                    note: 'A highway car shifts 2 GHz by ~200 Hz; a LEO satellite shifts it up to ±48–50 kHz, requiring continuous satellite-side ephemeris frequency pre-compensation!',
                  },
                  {
                    label: 'Slant Range & Timing Advance / HARQ Window',
                    tex: 'd_{\\text{slant}} \\in [550, 1{,}200]\\text{ km} \\implies t_{\\text{prop}} \\approx 2\\text{–}4\\text{ ms one-way} \\;\\;(\\text{vs. terrestrial } <100\\text{ km})',
                    note: 'Shatters terrestrial 5G Timing Advance limits and stop-and-wait HARQ (Hybrid Automatic Repeat Request) timers—forcing GNSS (Global Navigation Satellite System, e.g., GPS) timing offsets and extended/disabled HARQ loops.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Unmodified Smartphone Compatibility (5G NTN)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>5G NTN</strong> (Non-Terrestrial Networks) platforms like <strong>Starlink Direct-to-Cell</strong> &amp; <strong>AST SpaceMobile</strong> fly giant phased-array <strong>gNodeB</strong> antennas in LEO so ordinary phones connect with zero satellite dish.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Ephemeris Pre-Compensation &amp; HARQ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Satellites pre-warp RF carrier frequencies per ground beam cell via orbital ephemeris and disable/extend synchronous <strong>HARQ</strong> (Hybrid Automatic Repeat Request — fast link-layer ACK/resend) timers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="research" title="Step-by-Step 3GPP Rel-17/18 5G NTN Physics Walkthrough">
              <p>
                Walk through the two physical barriers in the derivation above that previously prevented ordinary smartphones from talking directly to satellites:
              </p>
              <p>
                1. <strong>Doppler Shift (<span className="mono">Δf ≈ ±50 kHz</span>):</strong> A 550 km LEO satellite travels at <span className="mono">v ≈ 7.5 km/s</span> (<span className="mono">7.5 × 10³ m/s</span>). Dividing by the speed of light (<span className="mono">c = 3 × 10⁸ m/s</span>) gives <span className="mono">v/c = 2.5 × 10⁻⁵</span>; multiplying by a <span className="mono">2 GHz</span> (<span className="mono">2 × 10⁹ Hz</span>) S-band carrier yields <span className="mono">Δf = ±50 kHz</span> (~250× larger than a highway car!). Because consumer phone oscillators cannot lock across a ±48–50 kHz sweep, the satellite uses its known orbital ephemeris to pre-warp transmit/receive frequencies per ground beam cell.
              </p>
              <p>
                2. <strong>Slant Range (<span className="mono">2–4 ms</span> one-way propagation):</strong> Even overhead at 550 km (and 1,200 km at low elevation), <span className="mono">t_prop = d / c</span> takes <span className="mono">2–4 ms</span> each way (~4–8+ ms RTT vs. <span className="mono">&lt;0.67 ms</span> for terrestrial <span className="mono">&lt;100 km</span> cells). That breaks terrestrial 5G slot Timing Advance limits and stop-and-wait <strong>HARQ (Hybrid Automatic Repeat Request)</strong> ACK timers—solved in 3GPP Rel-17/18 via <strong>GNSS (GPS)</strong> timing offsets and extended or disabled HARQ loops.
              </p>
            </Callout>
          ),
          terms: ['5G NTN Direct-to-Cell', 'Doppler Pre-Compensation', 'HARQ', 'Timing Advance'],
          references: [
            {
              label: '3GPP TR 38.821 — Solutions for NR to Support Non-Terrestrial Networks (NTN)',
              venue: '3GPP Release 17/18',
              year: 2023,
            },
          ],
        },
        {
          id: 'leo-vs-geo-physics',
          title: 'LEO Satellite Orbital Physics: Why Altitude Cuts Latency 15×',
          subtitle: 'GEO (35,786 km) vs. LEO (550 km) speed-of-light math—and why vacuum space lasers beat submarine fiber',
          tag: 'Orbital Physics',
          takeaway:
            'Dropping orbit from 35,786 km GEO to 550 km LEO slashes RTT from ~600 ms to ~25–40 ms—and vacuum optical laser links move ~47% faster than light in glass fiber, beating intercontinental cables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Speed-of-Light Propagation: GEO vs. LEO vs. Vacuum Optical ISLs"
                revealAllByDefault
                steps={[
                  {
                    label: 'Geostationary Orbit (GEO @ 35,786 km altitude — 1 sat hovers fixed)',
                    tex: '\\text{RTT}_{\\text{GEO,prop}} = \\frac{4 \\times 35{,}786\\text{ km}}{300{,}000\\text{ km/s}} \\approx 477\\text{ ms} \\quad\\xrightarrow{+\\text{modem/MAC}}\\quad \\mathbf{\\sim 600\\text{ ms RTT}}',
                    note: '4 vertical legs (User → Sat → Ground Gateway → Sat → User). Completely unusable for interactive WebRTC voice, gaming, or chatty RPCs!',
                  },
                  {
                    label: 'Low Earth Orbit (LEO @ 550 km, ~700 km slant range — Starlink / Kuiper)',
                    tex: '\\text{RTT}_{\\text{LEO,prop}} = \\frac{4 \\times 700\\text{ km}}{300{,}000\\text{ km/s}} \\approx 9.3\\text{ ms} \\quad\\xrightarrow{+\\text{radio/routing}}\\quad \\mathbf{\\sim 25\\text{–}40\\text{ ms RTT}}',
                    note: '15× lower latency! Catch: Keplerian physics forces a 550 km satellite to orbit at ~7.5 km/s—requiring thousands of satellites for continuous coverage.',
                  },
                  {
                    label: 'Vacuum Optical Inter-Satellite Links (ISLs) vs. Silica Glass Fiber',
                    tex: 'v_{\\text{vacuum}} = c \\approx 300{,}000\\text{ km/s} \\quad\\text{vs.}\\quad v_{\\text{fiber}} = \\frac{c}{n_{\\text{glass}}} \\approx \\frac{c}{1.47} \\approx 204{,}000\\text{ km/s}\\quad (\\mathbf{+47\\%\\text{ faster!}})',
                    note: 'Over long paths (>3,000 km, e.g., London–Tokyo or NYC–London), laser-linked LEO constellations beat terrestrial/submarine fiber propagation delay (Handley, HotNets 2018)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why did satellite Internet historically have a terrible reputation for latency? Because a <strong>GEO (Geostationary)</strong> satellite must sit at exactly <strong>35,786 km</strong> above the equator so its 24-hour orbital period matches Earth’s rotation—allowing 3 satellites to cover most of the globe, but imposing an unavoidable ~600 ms speed-of-light tax.
              </p>
              <Callout kind="research" title="Worked London–Tokyo Comparison (Handley, ACM HotNets 2018)">
                <p>
                  Mark Handley demonstrated why space lasers beat fiber over intercontinental distances (&gt;3,000 km). Consider <strong>London → Tokyo</strong> (great-circle distance ≈ 9,560 km):<br />
                  • <strong>Submarine Fiber:</strong> Actual cable route winds ~13,500 km through Eurasia/seas at <span className="mono">204,000 km/s</span> → <span className="mono">~66 ms</span> one-way propagation + optical regenerators/routers ≈ <strong>~150 ms RTT</strong>.<br />
                  • <strong>LEO Optical Laser ISL:</strong> Near-great-circle ~9,600 km in vacuum at <span className="mono">300,000 km/s</span> → <span className="mono">~32 ms</span> one-way + ~10 ms up/down legs + ~5 ms laser switching ≈ <strong>~95 ms RTT</strong> — shaving ~55 ms off the speed of light in glass!
                </p>
              </Callout>
            </>
          ),
          terms: ['GEO vs. LEO Orbit', 'Orbital Velocity', 'Optical Inter-Satellite Link (ISL)'],
          references: [
            {
              label: 'Delay is Not an Option: Low Latency Routing in Space',
              authors: 'M. Handley',
              venue: 'ACM HotNets',
              year: 2018,
            },
          ],
        },
        {
          id: 'leo-15s-handover-cliff',
          title: 'The 15-Second LEO Handover Cliff: CUBIC vs. BBRv3 + QUIC',
          subtitle: 'How 7.5 km/s orbital dynamics create periodic RTT step-jumps that starve loss-based TCP',
          tag: 'Transport Interaction',
          fragments: 2,
          takeaway:
            'Because LEO satellites cross the sky in minutes, Starlink reconfigures beams/satellites every 15 seconds—causing RTT jumps and brief bursts that repeatedly slash TCP CUBIC cwnd while BBRv3 + QUIC stay smooth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LeoHandoverSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why TCP CUBIC Chokes on LEO Handovers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Measurements (Mohan et al., WWW 2024) revealed Starlink’s globally synchronized <strong>15-second reconfiguration intervals</strong> (<span className="mono">:12, :27, :42, :57</span>). Each switch causes a sudden 10–40 ms RTT step jump plus brief packet loss/reordering. <strong>TCP CUBIC</strong> misreads that handover loss as router congestion, cuts <span className="mono">cwnd</span> by 30%, and never finishes recovering before the <em>next</em> 15 s cliff!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why BBRv3 + QUIC Thrive in Orbit
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>BBRv3</strong> paces packets at the estimated bottleneck bandwidth (<span className="mono">BtlBw</span>) rather than halving on every single drop burst, and adapts smoothly when <span className="mono">RTprop</span> shifts across satellites. Pairing BBR with <strong>QUIC</strong> adds clean packet-number reordering tolerance and <strong>Connection ID Migration</strong> if ground-station <strong>CGNAT</strong> (Carrier-Grade NAT — shared ISP-level IPv4 translation) mappings change!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Chapters 4, 5, 6, and 9 connect into a unified systems picture: a transport protocol designed in the 1990s for static wired Ethernet links (where packet loss almost always meant full tail-drop router buffers and RTT stayed constant) breaks down when the physical access link is a phased-array beam hopping between spacecraft moving at 27,000 km/h!
              </p>
              <Callout kind="research" title="Empirical Starlink Measurements (Mohan et al., ACM WWW 2024)">
                <p>
                  Analyzing 19.2 million M-Lab tests, RIPE Atlas probes, and controlled physical dish experiments across multiple countries, Mohan et al. documented Starlink’s exact 15-second reconfiguration cadence, showing periodic latency spikes and throughput dips—and confirming why adaptive pacing and modern QUIC/WebRTC jitter buffers are critical for interactive apps on LEO links.
                </p>
              </Callout>
            </>
          ),
          terms: ['LEO 15-Second Handover', 'BBRv3', 'QUIC Connection Migration'],
          references: [
            {
              label: 'A Multifaceted Look at Starlink Performance',
              authors: 'N. Mohan, A. E. Ferguson, H. Cech, R. Bose, P. R. Renatin, M. K. Marina & J. Ott',
              venue: 'ACM Web Conference (WWW)',
              year: 2024,
            },
          ],
        },
        {
          id: '5g-leo-mechanism-check',
          title: 'Diagnostic Check: Maritime LEO Throughput Sawtooth',
          subtitle: 'Diagnose periodic 15-second TCP collapses over a Starlink terminal',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A research vessel streams ocean-floor sensor data over a Starlink LEO terminal (150 Mbps downlink, 35 ms average RTT) using default Linux TCP CUBIC. Telemetry graphs show throughput plunging by 30–50% like clockwork every 15 seconds (at :12, :27, :42, :57 past each minute) alongside 15–30 ms RTT step jumps."
              prompt="What is causing this exact 15-second throughput sawtooth, and which transport upgrade best stabilizes goodput?"
              options={[
                {
                  id: 'a',
                  label: 'Geostationary drift adds 600 ms delay every 15 s; raise TCP MTU to 9,000 B jumbo frames',
                  detail: 'Starlink orbits in LEO (~550 km, ~35 ms RTT), not GEO, and jumbo frames fail across Internet 1500 B MTUs.',
                },
                {
                  id: 'b',
                  label: 'The vessel 5G UPF drops GTP-U tunnels every 15 s; disable Nagle via TCP_NODELAY flag',
                  detail: 'This is a LEO satellite handover phenomenon, not a 5G UPF tunnel drop or Nagle/Delayed-ACK interaction.',
                },
                {
                  id: 'c',
                  label: '15 s beam handovers cause drops/RTT jumps that fool CUBIC; switch to BBR / QUIC',
                  detail: 'BBR paces by measured bandwidth/RTT rather than slashing cwnd on non-congestion handover drops, and QUIC handles reordering & NAT migration cleanly.',
                },
                {
                  id: 'd',
                  label: 'Vacuum light travels slower than glass fiber; revert Linux servers back to TCP Reno',
                  detail: 'Light in vacuum is ~47% faster than in glass fiber, and Reno slashes cwnd by 50% (even worse than CUBIC!).',
                },
              ]}
              correctId="c"
              explanation="LEO satellites move at ~7.5 km/s, requiring scheduled beam/satellite reconfigurations every 15 seconds. Those handovers introduce brief step-changes in RTT and small packet-loss/reordering bursts that are NOT caused by router buffer overflow. Loss-based CUBIC slashes cwnd by 30% on every handover; switching to pacing-based BBR (especially over QUIC with Connection ID Migration) avoids false congestion collapse."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer: C.</strong> That exact <span className="mono">:12, :27, :42, :57</span> sawtooth is the empirical signature of Starlink’s globally synchronized <strong>15-second beam/satellite reconfiguration cadence</strong> (documented by Mohan et al., WWW 2024). Because 550 km LEO satellites fly overhead at ~7.5 km/s, switching beams introduces a 15–30 ms RTT step jump plus brief packet loss/reordering that has nothing to do with router bufferbloat. Loss-based <strong>TCP CUBIC</strong> misinterprets each handover as buffer overflow and slashes <span className="mono">cwnd</span> by 30% every 15 seconds, while pacing-based <strong>BBR</strong> (<span className="mono">net.ipv4.tcp_congestion_control = bbr</span>) and <strong>QUIC</strong> ride smoothly across handovers and survive CGNAT changes via Connection ID migration.
              </p>
              <p>
                <strong>Why the other options fail:</strong> Option A confuses LEO (~550 km, ~35 ms RTT) with GEO (~35,786 km, ~600 ms RTT), and 9,000 B jumbo frames fail across standard 1,500 B Internet MTUs. Option B misattributes an orbital radio handover to a 5G UPF tunnel or Nagle’s algorithm. Option D gets both physics and congestion math backwards: vacuum light is ~47% <em>faster</em> than glass fiber, and TCP Reno cuts <span className="mono">cwnd</span> by 50% (even worse than CUBIC’s 30%).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'wan-mpls-srv6-tilfa-sota',
      number: '10.3.2',
      title: 'WAN Traffic Engineering: MPLS, SRv6 & Sub-50 ms TI-LFA',
      depth: 'sota',
      summary:
        'Why shortest-path OSPF/IS-IS leaves backup links idle while primary links melt, how Segment Routing over IPv6 (SRv6, RFC 8986) eliminates per-flow core router state, and how TI-LFA (RFC 9855) reroutes around fiber cuts in under 50 ms.',
      prerequisites: [
        'IPv6 headers & Longest Prefix Match (Ch 3)',
        'OSPF / Dijkstra shortest-path routing (Ch 3)',
        'SDN Google B4 WAN motivation (Ch 8)',
      ],
      terms: [
        'Traffic Engineering (TE)',
        'MPLS (Multiprotocol Label Switching)',
        'RSVP-TE Per-Flow State',
        'SRv6 (RFC 8986)',
        'Segment Identifier (SID)',
        'IPv6 Segment Routing Header (SRH, RFC 8754)',
        'TI-LFA (RFC 9855)',
      ],
      slides: [
        {
          id: 'why-plain-ip-te-fails',
          title: 'Why Plain Shortest-Path IP Fails Backbone Traffic Engineering',
          subtitle: 'The classic “fish problem”: saturating the shortest link at 100% while an alternate path sits at 0%',
          tag: 'WAN Problem',
          fragments: 2,
          takeaway:
            'Hop-by-hop shortest-path protocols (OSPF/IS-IS) are blind to link utilization—requiring explicit Traffic Engineering (TE) to steer latency-sensitive RPCs and bulk replication onto disjoint paths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <IgpCongestionTeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why You Can’t Just Tweak OSPF / IS-IS Weights
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In standard <strong>OSPF / IS-IS</strong> (shortest-path Interior Gateway Protocols), every router picks the single minimum-cost path toward destination <span className="mono">D</span>. Raising the weight on <span className="mono">A→B</span> flips <em>all</em> traffic (including unrelated cities!) onto <span className="mono">A→C</span>, moving the congestion instead of splitting it.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      What Traffic Engineering (TE) &amp; SRv6 Unlock
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>SRv6</strong> (Segment Routing over IPv6) stamps explicit waypoint <strong>SIDs</strong> (Segment Identifiers) at ingress: keep latency-critical gRPC &amp; WebRTC on <span className="mono">A→B→D</span> (<span className="mono">[SID_D]</span>) while steering bulk replication along <span className="mono">A→C→D</span> (<span className="mono">[SID_C, SID_D]</span>)—driving WAN utilization from ~35% to &gt;90%!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through the “fish problem” diagram above. In the <strong>left panel</strong> (plain shortest-path OSPF/IS-IS), the upper path <span className="mono">A→B→D</span> has metric <span className="mono">10 + 10 = 20</span>, while the lower path <span className="mono">A→C→D</span> has metric <span className="mono">25</span>. Because standard IP routing forwards every packet toward <span className="mono">D</span> along the single lowest-cost tree, <strong>100% of traffic</strong> floods <span className="mono">A→B→D</span> until it drops packets—leaving <span className="mono">A→C→D</span> at <strong>0% utilization</strong>. Simply raising <span className="mono">A→B</span>’s OSPF weight flips <em>all</em> flows onto <span className="mono">A→C→D</span> at once, recreating the bottleneck on the lower path.
              </p>
              <p>
                In the <strong>right panel</strong> (Source-Routed <strong>SRv6 Traffic Engineering</strong>), ingress router <span className="mono">A</span> splits traffic classes explicitly by SLA: ~45% of load (low-latency RPC/voice) gets <span className="mono">[SID_D]</span> to ride the fast <span className="mono">A→B→D</span> path, while ~55% (bulk database replication) gets <span className="mono">[SID_C, SID_D]</span> to detour cleanly through <span className="mono">C</span>. Because transoceanic fiber costs tens of millions of dollars, reclaiming that idle 50–65% capacity drove carriers from legacy MPLS Traffic Engineering to <strong>SRv6</strong>.
              </p>
            </>
          ),
          terms: ['Traffic Engineering (TE)', 'Explicit Path Steering'],
        },
        {
          id: 'mpls-to-srv6-evolution',
          title: 'From MPLS Label Stacks to SRv6 (RFC 8986): Zero Core State',
          subtitle: 'Moving explicit path state out of core router RAM and directly into the IPv6 Segment Routing Header (RFC 8754)',
          tag: 'Stateless Core',
          fragments: 2,
          takeaway:
            'Classic MPLS RSVP-TE forced every core router to store per-tunnel soft-state reservations; SRv6 encodes an ordered list of 128-bit IPv6 SIDs inside the packet’s SRH header—leaving transit routers completely stateless.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <BitField
                title="IPv6 Segment Routing Header (SRH — RFC 8754 / SRv6 RFC 8986)"
                wordWidthLabel="Complete RFC 8754 Layout (Routing Type = 4, 2-SID List)"
                defaultSelectedId="segleft"
                segments={[
                  {
                    id: 'nexthdr',
                    bits: '0..7',
                    name: 'Next Hdr',
                    value: '6 (TCP)',
                    widthWeight: 0.9,
                    tone: 'default',
                    description: 'Identifies the header/payload following the SRH (e.g., 6 = TCP, 17 = UDP, 4/41 = inner IPv4/IPv6 VPN packet).',
                  },
                  {
                    id: 'hdrextlen',
                    bits: '8..15',
                    name: 'Hdr Ext Len',
                    value: '4 (40 B)',
                    widthWeight: 0.95,
                    tone: 'default',
                    description:
                      'Length of the SRH in 8-octet units excluding the first 8 octets. For two 16-byte SIDs: (8 + 32 − 8) / 8 = 4 (40 bytes total).',
                  },
                  {
                    id: 'rtype',
                    bits: '16..23',
                    name: 'Routing Type',
                    value: '4 (SRH)',
                    widthWeight: 1.0,
                    tone: 'purple',
                    description: 'Routing Type = 4 identifies an IPv6 Segment Routing Header (RFC 8754) to SRv6-capable waypoint routers.',
                  },
                  {
                    id: 'segleft',
                    bits: '24..31',
                    name: 'Segments Left',
                    value: '1 → 0',
                    widthWeight: 1.15,
                    tone: 'warn',
                    description:
                      'Index of the next 128-bit SID to visit! For our 2-SID path [D, C] (Last Entry = 1), Ingress A sends Segments Left = 1 with outer DA = C; Waypoint C decrements 1 → 0 and copies Segment List[0] (D) into outer IPv6 DA.',
                    hardwareEffect: 'Zero per-flow lookup table in core ASICs—forwarding uses standard IPv6 LPM hardware.',
                  },
                  {
                    id: 'lastentry',
                    bits: '32..39',
                    name: 'Last Entry',
                    value: '1 (0-idx)',
                    widthWeight: 0.95,
                    tone: 'accent',
                    description:
                      'Zero-based index of the last element in the Segment List (for 2 SIDs [SID_0, SID_1], Last Entry = 1).',
                  },
                  {
                    id: 'flagstag',
                    bits: '40..63',
                    name: 'Flags | Tag',
                    value: '0x00 | 0x0000',
                    widthWeight: 1.1,
                    tone: 'default',
                    description:
                      '8-bit Flags (reserved/unused in RFC 8754) + 16-bit Tag grouping packets belonging to the same traffic class/policy.',
                  },
                  {
                    id: 'sidlist',
                    bits: '64..319',
                    name: 'Segment List [SID_0, SID_1] (128-bit IPv6 SIDs)',
                    value: '[2001:db8:D::1, 2001:db8:C::1]',
                    widthWeight: 3.1,
                    tone: 'ok',
                    description:
                      'RFC 8754 wire order stores the FINAL destination at index 0 (SID_0 = D) and the FIRST waypoint at index Last Entry (SID_1 = C). Each SID encodes a Locator (router) + Function (End, End.X Layer-3 link cross-connect, or VPN table lookup).',
                    hardwareEffect: 'With Compressed SIDs (uSID, RFC 9800), up to six 16-bit micro-SIDs pack into one 128-bit IPv6 address!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Legacy MPLS + RSVP-TE (Stateful Core)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>MPLS</strong> (Multiprotocol Label Switching) inserts 32-bit labels between L2 and L3. But <strong>RSVP-TE</strong> (Resource Reservation Protocol – TE) forced every transit router to store <strong>soft-state reservations</strong> (periodic keepalive refresh timers in RAM) for thousands of tunnels—causing massive control-plane churn!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SRv6 Source Routing (Stateless Core + Edge Filter Rule)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Only the ingress edge stamps the SID list; transit core routers keep <strong>zero per-flow state</strong> and unify TE + <strong>L3VPNs</strong> (isolated customer routing tables) + <strong>service chaining</strong> (firewall / <strong>DPI</strong> [Deep Packet Inspection] hops). <strong>Security rule (RFC 8754 §5):</strong> drop external SRH packets at domain borders!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <strong>SRv6 (Segment Routing over IPv6, RFC 8986)</strong> as bringing the <em>End-to-End Principle</em> to WAN Traffic Engineering: push complex path-selection state out to the network edge, and keep the 100 Tbps backbone core dead simple and stateless!
              </p>
              <Callout kind="pitfall" title="Mandatory Domain-Edge SRH Filtering (RFC 8754 §5 vs. RFC 5095 RH0)">
                <p>
                  IPv6’s original source-routing header (Routing Header Type 0, RH0) was deprecated by <strong>RFC 5095</strong> because external attackers could bounce traffic inside a victim’s network or bypass perimeter firewalls! <strong>RFC 8754 §5</strong> mandates that SRv6 operates strictly inside a <em>trusted administrative domain</em>: border routers MUST drop any packet arriving from the public Internet with a destination matching an internal SRv6 SID prefix or carrying an untrusted SRH!
                </p>
              </Callout>
              <Callout kind="production" title="SRv6 uSID (Micro-Segments) in Carrier & Cloud Backbones">
                <p>
                  Modern deployments (Alibaba, Rakuten, Bell Canada, major cloud WANs) use <strong>SRv6 uSID (Compressed SID, RFC 9800)</strong>, packing up to six 16-bit router-instruction micro-SIDs inside a single 128-bit IPv6 destination address—cutting header overhead down to MPLS levels while staying 100% native IPv6!
                </p>
              </Callout>
            </>
          ),
          terms: ['MPLS (Multiprotocol Label Switching)', 'RSVP-TE', 'SRv6 (RFC 8986)', 'Segment Identifier (SID)', 'IPv6 Segment Routing Header (SRH)', 'SRH Border Filtering'],
          references: [
            {
              label: 'RFC 8986 — Segment Routing over IPv6 (SRv6) Network Programming',
              authors: 'C. Filsfils, P. Camarillo, J. Leddy, D. Voyer, S. Matsushima & Z. Li',
              venue: 'IETF',
              year: 2021,
            },
            {
              label: 'RFC 8754 — IPv6 Segment Routing Header (SRH)',
              authors: 'C. Filsfils, D. Dukes, S. Previdi, J. Leddy, S. Matsushima & D. Voyer',
              venue: 'IETF',
              year: 2020,
            },
            {
              label: 'RFC 5095 — Deprecation of Type 0 Routing Headers in IPv6',
              authors: 'J. Abley, P. Savola & G. Neville-Neil',
              venue: 'IETF',
              year: 2007,
            },
          ],
        },
        {
          id: 'srv6-hop-by-hop-trace',
          title: 'Worked SRv6 Hop-by-Hop Packet Trace (Stateless Core in Action)',
          subtitle: 'Watching Outer IPv6 DA and Segments Left mutate across Ingress A → Transit X → Waypoint C → Egress D',
          tag: 'Worked Trace',
          fragments: 1,
          takeaway:
            'Only SRv6 waypoints inspect the SRH; ordinary IPv6 transit routers forward by plain Longest Prefix Match with zero per-flow state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Fragment index={0} focusMode="keep">
                <StateTrace
                  title="Packet Mutation Along Bulk Replication Path A → X (Plain Core) → C (Waypoint) → D (Egress)"
                  columns={['Header / Router State', 'Live Packet Value', 'Transition']}
                  steps={[
                    {
                      label: '1. Ingress PE A (Stamp SRH)',
                      summary:
                        'Ingress Provider Edge (PE) router A classifies bulk DB replication and encapsulates it with SRH Segment List = [SID_0: 2001:db8:D::1, SID_1: 2001:db8:C::1], Last Entry = 1, Segments Left = 1.',
                      state: {
                        'Current Hop': 'Ingress PE A (SRv6 Source)',
                        'Outer IPv6 DA': '2001:db8:C::1  (= Segment List[1])',
                        'SRH Segments Left': '1  (Last Entry = 1)',
                        'Transit Per-Flow State': '0 bytes in core (policy lives only at A)',
                        'Router Action': 'H.Encaps → forward toward C via LPM',
                      },
                    },
                    {
                      label: '2. Transit Core X (Plain IPv6)',
                      summary:
                        'Core router X does NOT even need to understand SRv6! It ignores the SRH extension header completely and performs standard IPv6 Longest Prefix Match on 2001:db8:C::/48.',
                      state: {
                        'Current Hop': 'Transit Core Router X (SRv6-unaware!)',
                        'Outer IPv6 DA': '2001:db8:C::1  (unchanged)',
                        'SRH Segments Left': '1  (untouched by X)',
                        'Transit Per-Flow State': '0 bytes (plain IPv6 RIB only!)',
                        'Router Action': 'Standard IPv6 LPM forward → C',
                      },
                    },
                    {
                      label: '3. Waypoint C (SRv6 End)',
                      summary:
                        'Waypoint C matches its own local SID 2001:db8:C::1 (End function), sees Segments Left = 1 > 0, decrements Segments Left to 0, and copies Segment List[0] (2001:db8:D::1) into the outer IPv6 DA!',
                      state: {
                        'Current Hop': 'Waypoint Router C (SRv6 End SID)',
                        'Outer IPv6 DA': '2001:db8:D::1  (copied from Segment List[0]!)',
                        'SRH Segments Left': '0  (decremented 1 → 0)',
                        'Transit Per-Flow State': '0 bytes (stateless packet rewrite!)',
                        'Router Action': 'End SID rewrite → LPM forward toward D',
                      },
                    },
                    {
                      label: '4. Egress PE D (Decap & Deliver)',
                      summary:
                        'Egress PE D matches local SID 2001:db8:D::1 with Segments Left = 0, strips the outer IPv6 + SRH wrapper (End.DT4/6 VPN decap), and delivers the original TCP packet to the destination host!',
                      status: 'ok',
                      state: {
                        'Current Hop': 'Egress PE D (Final Destination SID)',
                        'Outer IPv6 DA': 'stripped (inner packet exposed)',
                        'SRH Segments Left': '0 (final segment reached)',
                        'Transit Per-Flow State': '0 bytes across entire backbone',
                        'Router Action': 'Decapsulate SRH → deliver to target DB host!',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.79rem', padding: '0.48rem 0.78rem' }}>
                  <span>
                    <strong>Stateless Core Invariant:</strong> Core transit router X runs plain IPv6 <strong>LPM</strong> (Longest Prefix Match) with zero MPLS/RSVP-TE signaling — only waypoints whose local SID matches Outer DA parse SRH and decrement <span className="mono">Segments Left</span>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-hop <span className="mono">StateTrace</span> step by step to see how a stateless core works:
              </p>
              <p>
                <strong>Hop 1 (Ingress PE <span className="mono">A</span>):</strong> Classifies bulk DB replication, prepends an IPv6 Segment Routing Header (<span className="mono">SRH</span>) with <span className="mono">Segment List = [2001:db8:D::1, 2001:db8:C::1]</span> (note RFC 8754 stores the final hop at index 0!), sets <span className="mono">Last Entry = 1</span>, <span className="mono">Segments Left = 1</span>, and writes <span className="mono">Segment List[1]</span> (<span className="mono">2001:db8:C::1</span>) into the <strong>Outer IPv6 DA</strong>.
              </p>
              <p>
                <strong>Hop 2 (Transit Core <span className="mono">X</span>):</strong> Completely SRv6-unaware—ignores the SRH header, leaves <span className="mono">Segments Left = 1</span> and <span className="mono">Outer IPv6 DA</span> unchanged, and forwards via plain IPv6 Longest Prefix Match (<span className="mono">LPM</span>) with <strong>0 bytes</strong> of per-flow state.
              </p>
              <p>
                <strong>Hop 3 (Waypoint <span className="mono">C</span>, SRv6 <span className="mono">End</span> SID):</strong> Matches its local SID <span className="mono">2001:db8:C::1</span>, <strong>decrements <span className="mono">Segments Left</span> from <span className="mono">1 → 0</span></strong>, and rewrites <strong>Outer IPv6 DA</strong> to <span className="mono">Segment List[0]</span> (<span className="mono">2001:db8:D::1</span>).
              </p>
              <p>
                <strong>Hop 4 (Egress PE <span className="mono">D</span>):</strong> Matches <span className="mono">2001:db8:D::1</span> with <span className="mono">Segments Left = 0</span>, decapsulates the outer IPv6 + SRH header, and delivers the inner TCP packet to the target DB host.
              </p>
            </>
          ),
          terms: ['Ingress PE / Egress PE', 'SRv6 End SID', 'Segments Left'],
        },
        {
          id: 'ti-lfa-fast-reroute',
          title: 'Sub-50 ms Link-Failure Recovery: TI-LFA (RFC 9855)',
          subtitle: 'Why naive rerouting creates micro-loops—and how pre-computed SRv6 repair SIDs bypass fiber cuts in <50 ms',
          tag: 'Fast Reroute',
          takeaway:
            'Waiting 500 ms for OSPF/IS-IS to converge after a fiber cut drops gigabytes; TI-LFA pre-computes a 1–2 SID backup path so the adjacent router steers around the break in <50 ms with 0% micro-loops.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <TiLfaTopologySvg />
              <SequenceDiagram
                title="TI-LFA (Topology-Independent Loop-Free Alternate) Sub-50 ms Backbone Protection"
                actors={[
                  { id: 'ing', label: 'Ingress PE', sublabel: 'Provider Edge NYC' },
                  { id: 'plr', label: 'PLR Router R1', sublabel: 'Point of Local Repair' },
                  { id: 'rep', label: 'Repair Node R3', sublabel: 'Post-Conv Q-Space' },
                  { id: 'eg', label: 'Egress PE', sublabel: 'Provider Edge LON' },
                ]}
                steps={[
                  {
                    from: 'plr',
                    to: 'plr',
                    label: '1. Pre-Compute Backup SID (Before Failure)',
                    detail:
                      'R1 pre-runs Dijkstra assuming R1–R2 is dead and installs backup repair SID [SID_R3] directly in its forwarding ASIC.',
                    cost: 'Background',
                  },
                  {
                    from: 'ing',
                    to: 'plr',
                    label: '2. Fiber Cut on R1→R2 (Optical LOS / BFD < 5 ms)',
                    detail:
                      'Optical Loss-of-Signal or BFD (Bidirectional Forwarding Detection — sub-10 ms liveness heartbeats) triggers instant failover before OSPF/IS-IS floods.',
                    cost: '< 5 ms',
                    kind: 'fault',
                  },
                  {
                    from: 'plr',
                    to: 'rep',
                    label: '3. Instant TI-LFA Push [SID_R3] (Zero Micro-Loops!)',
                    detail:
                      'R1 pushes [SID_R3] so neighbor R4 (whose routing table is still stale!) tunnels cleanly to R3 instead of looping packets back to R1.',
                    cost: '< 50 ms total',
                  },
                  {
                    from: 'rep',
                    to: 'eg',
                    label: '4. Deliver to LON While IGP (OSPF/IS-IS) Converges (~300 ms Later)',
                    detail:
                      'R3 forwards along the exact post-convergence shortest path to LON while the IGP (Interior Gateway Protocol, e.g., OSPF / IS-IS) finishes flooding LSAs; WebRTC calls & gRPC streams stay alive with zero timeout!',
                    cost: '0 call drops',
                    kind: 'return',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why is <strong>50 ms</strong> the legendary telecom SLA threshold (dating back to <strong>SONET/SDH</strong> — legacy Synchronous Optical Networking telecom fiber rings)? Because at 50 ms, a human ear on a VoIP/WebRTC call hears at most a tiny inaudible glitch (2–3 Opus frames concealed by PLC), and TCP/gRPC deadlines never trip! By contrast, a 500 ms IGP convergence blackout on a 400 Gbps link drops <strong>25 gigabytes of in-flight data</strong>!
              </p>
              <Callout kind="invariant" title="Why TI-LFA Eliminates Transient Micro-Loops">
                <p>
                  During the ~300 ms while link-state LSAs flood after a fiber cut, routers hold inconsistent views of the graph: R1 knows <span className="mono">R1–R2</span> is dead, but neighbor R4 still thinks its shortest path to London goes through R1—causing a <strong>micro-loop</strong> (packets ping-ponging <span className="mono">R1 ↔ R4</span> until IP TTL hits 0). Older Loop-Free Alternate (LFA, RFC 5286) only covered ~60–80% of links. <strong>TI-LFA (RFC 9855)</strong> pushes an explicit 1–2 SID repair stack (<span className="mono">[SID_R3]</span>) to achieve <strong>100% topology-independent coverage</strong> along the exact post-convergence path!
                </p>
              </Callout>
            </>
          ),
          terms: ['TI-LFA (RFC 9855)', 'Point of Local Repair (PLR)', 'BFD (Bidirectional Forwarding Detection)', 'Micro-Loop Avoidance'],
          references: [
            {
              label: 'RFC 9855 — Topology Independent Fast Reroute Using Segment Routing (TI-LFA)',
              authors: 'A. Bashandy, S. Litkowski, C. Filsfils, P. François, B. Decraene & D. Voyer',
              venue: 'IETF',
              year: 2025,
            },
          ],
        },
        {
          id: 'ch9-capstone-check',
          title: 'Chapter 10 Capstone Check: Stateless Backbone & Sub-50 ms Protection',
          subtitle: 'Synthesize WAN Traffic Engineering, SRv6, and TI-LFA protecting global real-time RPC & WebRTC fleets',
          tag: 'Capstone Check',
          visual: (
            <CheckQuestion
              scenario="A global cloud carrier carries both latency-sensitive WebRTC/gRPC traffic and bulk petabyte database replication across a 400-router IPv6 backbone. Their legacy MPLS RSVP-TE network suffers from control-plane churn across 40,000 per-tunnel reservations, and fiber cuts currently cause 450 ms routing blackouts that drop live Voice AI calls."
              prompt="Why does migrating the backbone to SRv6 (RFC 8986) + TI-LFA (RFC 9855) solve both problems simultaneously?"
              options={[
                {
                  id: 'a',
                  label: 'SRv6 encodes path SIDs in IPv6 SRH (stateless core), while TI-LFA pre-computes <50 ms backups',
                  detail: 'Core routers become stateless O(1) IPv6 forwarders, and the Point of Local Repair bypasses fiber cuts immediately before IGP convergence.',
                },
                {
                  id: 'b',
                  label: 'SRv6 swaps IPv6 for 32-bit MPLS labels and runs TCP retransmissions inside core transit routers',
                  detail: 'SRv6 runs natively on 128-bit IPv6 addresses without MPLS labels, and core routers never run TCP.',
                },
                {
                  id: 'c',
                  label: 'TI-LFA speeds up OSPF/IS-IS LSA flooding across all 400 routers so global Dijkstra runs in 2 ms',
                  detail: 'TI-LFA achieves <50 ms recovery via local pre-computed backup SIDs at the adjacent router—not by magically making global flooding instantaneous.',
                },
                {
                  id: 'd',
                  label: 'SRv6 uses BGP Anycast to pin both WebRTC and bulk replication flows onto the same shortest link',
                  detail: 'SRv6 Traffic Engineering explicitly separates latency-sensitive and bulk flows onto disjoint paths!',
                },
              ]}
              correctId="a"
              explanation="SRv6 encodes the explicit Traffic Engineering path as an ordered list of 128-bit IPv6 Segment Identifiers (SIDs) inside the packet’s Segment Routing Header at the ingress edge, completely eliminating the 40,000 per-tunnel RSVP-TE state entries from transit core routers. Pairing SRv6 with TI-LFA equips every adjacent router (PLR) with a pre-computed, loop-free 1–2 SID repair path in hardware—rerouting around fiber cuts in <50 ms so WebRTC calls and gRPC streams survive unscathed."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer: A.</strong> Migrating to <strong>SRv6 (RFC 8986)</strong> moves path state out of the 400 core routers’ RAM and into the packet’s IPv6 Segment Routing Header at the ingress edge, wiping out the 40,000 per-tunnel RSVP-TE soft-state entries and control-plane churn. Simultaneously, <strong>TI-LFA (RFC 9855)</strong> equips each Point of Local Repair (PLR) router with a pre-computed 1–2 SID backup path in its forwarding ASIC so fiber cuts reroute around the break in <strong>&lt;50 ms</strong> with zero transient micro-loops—keeping live Voice AI WebRTC calls and gRPC deadlines intact while the IGP converges.
              </p>
              <p>
                <strong>Why the other options fail:</strong> Option B is wrong because SRv6 uses native 128-bit IPv6 addresses (no MPLS labels) and core routers never run TCP retransmissions. Option C is wrong because TI-LFA achieves &lt;50 ms recovery via local pre-computed repair SIDs, not by making global LSA flooding + Dijkstra run in 2 ms. Option D is backwards: SRv6 Traffic Engineering separates real-time and bulk flows onto disjoint paths rather than pinning everything to one link.
              </p>
              <p>
                Step back and appreciate the complete L1-to-L7 arc you’ve mastered across Chapters 1 through 10: from a single bit modulated on copper/fiber/radio (Ch 1–2), through IP/BGP/TCP/BBR/QUIC (Ch 3–6), into hyperscale Clos fabrics, SDN & programmable P4 data planes, eBPF DDoS defenses, and zero-copy RPCs, WebRTC media engines, global edge isolates, 5G/LEO physics, and stateless SRv6 backbones (Ch 7–10). Every layer solves a concrete physical or scaling invariant left open by the layer below it.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
