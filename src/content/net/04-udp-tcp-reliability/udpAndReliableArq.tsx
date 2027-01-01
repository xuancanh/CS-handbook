import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { TcpSlidingWindowLab } from './labs/TcpSlidingWindowLab';

function IpVsTransportGapSvg() {
  return (
    <svg
      viewBox="0 0 860 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of IP host-to-host best-effort delivery versus Transport layer process-to-process demultiplexing and reliability"
    >
      <defs>
        <marker
          id="l4ArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="l4ArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="l4ArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Host */}
      <rect
        x="10"
        y="16"
        width="210"
        height="188"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="115" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Host A (10.0.1.5)
      </text>
      <rect x="24" y="48" width="84" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="66" y="68" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--accent)">
        Browser
      </text>
      <rect x="118" y="48" width="88" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="162" y="68" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--purple)">
        SSH Client
      </text>

      <rect x="24" y="96" width="182" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="115" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        L4: Transport (TCP / UDP)
      </text>
      <text x="115" y="129" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ports · Checksum · Retries
      </text>

      <rect x="24" y="150" width="182" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="115" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        L3: IP (Host-to-Host)
      </text>
      <text x="115" y="183" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Best-effort datagrams
      </text>

      {/* Middle: Unreliable IP Cloud */}
      <rect
        x="252"
        y="46"
        width="356"
        height="136"
        rx="12"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
        strokeDasharray="6 4"
        strokeWidth="1.5"
      />
      <text x="430" y="68" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        IP Network Fabric (Best-Effort Contract)
      </text>

      {/* Packet path arrows showing hazards */}
      <path d="M 220 164 L 278 164" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#l4ArrowAccent)" />
      <rect x="268" y="84" width="84" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="310" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        #2 DROP ✕
      </text>

      <rect x="364" y="84" width="110" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="419" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        #3 before #1
      </text>

      <rect x="486" y="84" width="108" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="540" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        #4 DUPLICATE
      </text>

      <rect x="268" y="122" width="154" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="345" y="138" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Bit flip in payload
      </text>

      <rect x="438" y="122" width="156" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="516" y="138" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-secondary)">
        No process / port ID
      </text>

      <path d="M 580 164 L 634 164" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#l4ArrowDanger)" />

      {/* Logical End-to-End L4 arrow across the top */}
      <path
        d="M 220 112 C 315 12, 545 12, 636 112"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.2"
        strokeDasharray="5 3"
        markerEnd="url(#l4ArrowOk)"
      />
      <rect x="342" y="10" width="176" height="22" rx="11" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="430" y="25" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        End-to-End Transport Channel
      </text>

      {/* Right Host */}
      <rect
        x="640"
        y="16"
        width="210"
        height="188"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="745" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Host B (203.0.113.10)
      </text>
      <rect x="654" y="48" width="86" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="697" y="68" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--accent)">
        NGINX :443
      </text>
      <rect x="750" y="48" width="86" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="793" y="68" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--purple)">
        sshd :22
      </text>

      <rect x="654" y="96" width="182" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="745" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        L4: Demux &amp; Reorder
      </text>
      <text x="745" y="129" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Deliver to exact socket
      </text>

      <rect x="654" y="150" width="182" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="745" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        L3: IP NIC Receive
      </text>
      <text x="745" y="183" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Stops at the machine!
      </text>
    </svg>
  );
}

function FiveTupleDemuxSvg() {
  const flows = [
    {
      client: 'Client A (198.51.100.7:51042)',
      dst: '203.0.113.10:443',
      sock: 'Socket FD #104',
      y: 44,
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
      bd: 'var(--accent-border)',
    },
    {
      client: 'Client A (198.51.100.7:51043)',
      dst: '203.0.113.10:443',
      sock: 'Socket FD #105',
      y: 100,
      tone: 'var(--teal)',
      bg: 'var(--teal-soft)',
      bd: 'var(--teal-border)',
    },
    {
      client: 'Client B (192.0.2.88:51042)',
      dst: '203.0.113.10:443',
      sock: 'Socket FD #106',
      y: 156,
      tone: 'var(--purple)',
      bg: 'var(--purple-soft)',
      bd: 'var(--purple-border)',
    },
  ];

  return (
    <svg
      viewBox="0 0 860 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="5-tuple demultiplexing showing how one server listening on port 443 disambiguates hundreds of thousands of simultaneous TCP connections"
    >
      <defs>
        <marker
          id="demuxArrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <text x="128" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        INCOMING SEGMENTS (ALL → :443)
      </text>
      <text x="450" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        KERNEL SOCKET HASH TABLE (5-TUPLE KEY)
      </text>
      <text x="756" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        SERVER PROCESS
      </text>

      {/* Server outer box */}
      <rect
        x="662"
        y="30"
        width="188"
        height="186"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="756" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        1 listen port (:443) → 500k+ FDs
      </text>
      <text x="756" y="206" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        FD = File Descriptor (socket handle)
      </text>

      {flows.map((f) => (
        <g key={f.sock}>
          {/* Incoming packet */}
          <rect x="14" y={f.y - 14} width="228" height="40" rx="7" fill={f.bg} stroke={f.bd} />
          <text
            x="128"
            y={f.y + 3}
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={f.tone}
          >
            {f.client}
          </text>
          <text
            x="128"
            y={f.y + 18}
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            proto=TCP → dst {f.dst}
          </text>

          {/* Arrow to hash table */}
          <path
            d={`M 242 ${f.y + 6} L 280 ${f.y + 6}`}
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.6"
            markerEnd="url(#demuxArrow)"
          />

          {/* 5-tuple row */}
          <rect
            x="286"
            y={f.y - 14}
            width="328"
            height="40"
            rx="7"
            fill="var(--bg-elevated)"
            stroke={f.bd}
          />
          <text
            x="450"
            y={f.y + 3}
            textAnchor="middle"
            fontSize="9.3"
            fontFamily="var(--font-mono)"
            fontWeight="650"
            fill="var(--text)"
          >
            (TCP, {f.client.split('(')[1]?.replace(')', '')}, {f.dst})
          </text>
          <text
            x="450"
            y={f.y + 18}
            textAnchor="middle"
            fontSize="8.8"
            fill="var(--text-muted)"
          >
            Unique 5-tuple → O(1) hash bucket lookup
          </text>

          {/* Arrow to socket */}
          <path
            d={`M 614 ${f.y + 6} L 672 ${f.y + 6}`}
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.6"
            markerEnd="url(#demuxArrow)"
          />

          {/* Server Socket */}
          <rect x="678" y={f.y - 12} width="156" height="36" rx="6" fill={f.bg} stroke={f.bd} />
          <text
            x="756"
            y={f.y + 10}
            textAnchor="middle"
            fontSize="10.2"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={f.tone}
          >
            {f.sock}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SlidingWindowSpaceSvg() {
  const slots = [
    { n: 1, state: 'acked', label: 'ACKed' },
    { n: 2, state: 'acked', label: 'ACKed' },
    { n: 3, state: 'inflight', label: 'In-Flight' },
    { n: 4, state: 'inflight', label: 'In-Flight' },
    { n: 5, state: 'usable', label: 'Usable' },
    { n: 6, state: 'usable', label: 'Usable' },
    { n: 7, state: 'blocked', label: 'Blocked' },
    { n: 8, state: 'blocked', label: 'Blocked' },
  ] as const;

  const palette = {
    acked: { fill: 'var(--ok-soft)', stroke: 'var(--ok-border)', text: 'var(--ok)' },
    inflight: { fill: 'var(--warn-soft)', stroke: 'var(--warn-border)', text: 'var(--warn)' },
    usable: { fill: 'var(--accent-soft)', stroke: 'var(--accent-border)', text: 'var(--accent)' },
    blocked: { fill: 'var(--bg-subtle)', stroke: 'var(--border)', text: 'var(--text-faint)' },
  };

  return (
    <svg
      viewBox="0 0 860 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Sender sliding window partitioned into sent and ACKed, sent in-flight, usable now, and blocked outside window"
    >
      {/* Active Window Bracket */}
      <rect
        x="224"
        y="36"
        width="412"
        height="76"
        rx="10"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeDasharray="6 3"
      />
      <text
        x="430"
        y="24"
        textAnchor="middle"
        fontSize="11"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--accent)"
      >
        Active Sender Window W = 4  ([send_base .. send_base + W - 1])
      </text>

      {slots.map((s, idx) => {
        const x = 28 + idx * 102;
        const c = palette[s.state];
        return (
          <g key={s.n}>
            <rect
              x={x}
              y="46"
              width="90"
              height="56"
              rx="7"
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth="1.5"
            />
            <text
              x={x + 45}
              y="70"
              textAnchor="middle"
              fontSize="13"
              fontFamily="var(--font-mono)"
              fontWeight="750"
              fill={c.text}
            >
              Pkt #{s.n}
            </text>
            <text x={x + 45} y="89" textAnchor="middle" fontSize="9.8" fontWeight="650" fill={c.text}>
              {s.label}
            </text>
          </g>
        );
      })}

      {/* Pointers */}
      <text
        x="277"
        y="134"
        textAnchor="middle"
        fontSize="10.5"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--warn)"
      >
        ▲ send_base = 3
      </text>
      <text x="277" y="150" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Oldest unACKed packet
      </text>

      <text
        x="481"
        y="134"
        textAnchor="middle"
        fontSize="10.5"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--accent)"
      >
        ▲ next_seq = 5
      </text>
      <text x="481" y="150" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Next packet to transmit
      </text>

      <text
        x="685"
        y="134"
        textAnchor="middle"
        fontSize="10.5"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--text-muted)"
      >
        ▲ send_base + W = 7
      </text>
      <text x="685" y="150" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Must wait for ACK 3
      </text>
    </svg>
  );
}

function StopAndWaitTraceSvg() {
  return (
    <svg
      viewBox="0 0 860 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three Stop-and-Wait ARQ packet traces: clean delivery, dropped DATA timeout retry, and dropped ACK duplicate detection using a 1-bit sequence number"
    >
      <defs>
        <marker id="swOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="swAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="swWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="swDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Panel 1: Clean Delivery */}
      <rect x="8" y="8" width="268" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="142" y="27" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        1. Normal Delivery (Alternating 0 → 1)
      </text>
      <line x1="56" y1="44" x2="56" y2="206" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="228" y1="44" x2="228" y2="206" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="56" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">Sender</text>
      <text x="228" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">Receiver</text>

      <path d="M 58 60 L 222 80" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#swAccent)" />
      <text x="140" y="62" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">DATA (seq=0)</text>
      <path d="M 226 94 L 62 114" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#swOk)" />
      <text x="144" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">ACK (0)</text>

      <path d="M 58 134 L 222 154" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#swAccent)" />
      <text x="140" y="136" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">DATA (seq=1)</text>
      <path d="M 226 168 L 62 188" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#swOk)" />
      <text x="144" y="174" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">ACK (1)</text>

      {/* Panel 2: Dropped DATA */}
      <rect x="292" y="8" width="272" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="428" y="27" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--warn)">
        2. Dropped DATA → Timeout Retransmit
      </text>
      <line x1="340" y1="44" x2="340" y2="206" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="516" y1="44" x2="516" y2="206" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="340" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">Sender</text>
      <text x="516" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">Receiver</text>

      <path d="M 342 60 L 434 74" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="444" y="79" fontSize="12" fontWeight="800" fill="var(--danger)">✕</text>
      <text x="394" y="58" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">DATA (seq=0) LOST</text>

      <rect x="297" y="91" width="88" height="23" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="341" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">T_out fires!</text>

      <path d="M 342 128 L 510 148" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#swWarn)" />
      <text x="428" y="130" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">RETX DATA (seq=0)</text>
      <path d="M 514 166 L 346 186" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#swOk)" />
      <text x="428" y="172" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">ACK (0) ✓</text>

      {/* Panel 3: Dropped ACK -> Duplicate Detection */}
      <rect x="580" y="8" width="272" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="716" y="27" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--danger)">
        3. Dropped ACK → 1-Bit Stops Duplicate!
      </text>
      <line x1="628" y1="44" x2="628" y2="206" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="804" y1="44" x2="804" y2="206" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="628" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">Sender</text>
      <text x="804" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">Receiver</text>

      <path d="M 630 56 L 798 72" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#swAccent)" />
      <text x="714" y="56" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">DATA (seq=0) → deliver</text>

      <path d="M 802 82 L 716 95" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="702" y="99" fontSize="12" fontWeight="800" fill="var(--danger)">✕</text>
      <text x="758" y="106" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">ACK(0) LOST</text>

      <rect x="585" y="109" width="88" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="629" y="123" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">T_out fires</text>

      <path d="M 630 136 L 798 152" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#swDanger)" />
      <text x="714" y="136" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">RETX DATA (seq=0)</text>

      <rect x="730" y="156" width="116" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="788" y="171" textAnchor="middle" fontSize="7.8" fontWeight="750" fill="var(--ok)">Seen seq=0! Discard</text>

      <path d="M 802 186 L 634 202" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#swOk)" />
      <text x="714" y="191" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Re-send ACK (0)</text>
    </svg>
  );
}

function GbnVsSrLossSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Side-by-side loss recovery comparison when Packet 2 is dropped under Go-Back-N versus Selective Repeat"
    >
      {/* Left: Go-Back-N */}
      <rect x="8" y="8" width="416" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="216" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--warn)">
        Go-Back-N (W = 4): Packet #2 Dropped → Window Flush
      </text>

      {[
        { n: '#1', state: 'Delivered → ACK 1', tone: 'ok', x: 22 },
        { n: '#2', state: 'DROPPED ✕', tone: 'danger', x: 118 },
        { n: '#3', state: 'Discarded! (ACK 1)', tone: 'warn', x: 214 },
        { n: '#4', state: 'Discarded! (ACK 1)', tone: 'warn', x: 310 },
      ].map((p) => {
        const bg = p.tone === 'ok' ? 'var(--ok-soft)' : p.tone === 'danger' ? 'var(--danger-soft)' : 'var(--warn-soft)';
        const bd = p.tone === 'ok' ? 'var(--ok)' : p.tone === 'danger' ? 'var(--danger)' : 'var(--warn)';
        return (
          <g key={`gbn-${p.n}`}>
            <rect x={p.x} y="40" width="90" height="44" rx="6" fill={bg} stroke={bd} strokeWidth="1.4" />
            <text x={p.x + 45} y="58" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="750" fill={bd}>{p.n}</text>
            <text x={p.x + 45} y="75" textAnchor="middle" fontSize="7.7" fontWeight="650" fill={bd}>{p.state}</text>
          </g>
        );
      })}

      <rect x="22" y="98" width="388" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="216" y="114" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--danger)">
        Timeout on #2 → Sender re-transmits #2, #3, #4, #5!
      </text>
      <text x="216" y="128" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Receiver had no out-of-order buffer — healthy packets #3 &amp; #4 wasted!
      </text>

      <text x="216" y="160" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Receiver state: 1 integer (expected_seq) · Max W ≤ 2ᵏ − 1
      </text>
      <text x="216" y="176" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Simple receiver, catastrophic waste on high-BDP fiber links
      </text>

      {/* Right: Selective Repeat */}
      <rect x="436" y="8" width="416" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="644" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Selective Repeat (W = 4): Packet #2 Dropped → Surgical Retry
      </text>

      {[
        { n: '#1', state: 'Delivered → ACK 1', tone: 'ok', x: 450 },
        { n: '#2', state: 'DROPPED ✕', tone: 'danger', x: 546 },
        { n: '#3', state: 'Buffered! (ACK 3)', tone: 'teal', x: 642 },
        { n: '#4', state: 'Buffered! (ACK 4)', tone: 'teal', x: 738 },
      ].map((p) => {
        const bg = p.tone === 'ok' ? 'var(--ok-soft)' : p.tone === 'danger' ? 'var(--danger-soft)' : 'var(--teal-soft)';
        const bd = p.tone === 'ok' ? 'var(--ok)' : p.tone === 'danger' ? 'var(--danger)' : 'var(--teal)';
        return (
          <g key={`sr-${p.n}`}>
            <rect x={p.x} y="40" width="90" height="44" rx="6" fill={bg} stroke={bd} strokeWidth="1.4" />
            <text x={p.x + 45} y="58" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="750" fill={bd}>{p.n}</text>
            <text x={p.x + 45} y="75" textAnchor="middle" fontSize="7.7" fontWeight="650" fill={bd}>{p.state}</text>
          </g>
        );
      })}

      <rect x="450" y="98" width="388" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="644" y="114" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--ok)">
        Sender retransmits ONLY #2 → Receiver drains [#2, #3, #4] in order!
      </text>
      <text x="644" y="128" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Zero wasted retransmissions; receiver slides rcv_base straight to #5.
      </text>

      <text x="644" y="160" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Receiver state: W-slot out-of-order buffer · Max W ≤ ½·2ᵏ
      </text>
      <text x="644" y="176" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        More receiver state, surgical bandwidth efficiency on lossy links
      </text>
    </svg>
  );
}

function SeqWraparoundClockSvg() {
  const nodes = [
    { id: 0, angle: -90 },
    { id: 1, angle: 0 },
    { id: 2, angle: 90 },
    { id: 3, angle: 180 },
  ];

  const pos = (cx: number, cy: number, r: number, deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  return (
    <svg
      viewBox="0 0 860 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Circular sequence number space for k=2 showing why W=3 collides on lost ACKs while W=2 keeps sender and receiver windows strictly disjoint"
    >
      {/* Left: ILLEGAL W = 3 */}
      <rect x="10" y="8" width="412" height="210" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="216" y="28" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--danger)">
        ILLEGAL: k = 2 (4 IDs) with W = 3 → Ambiguous Overlap!
      </text>

      <circle cx="130" cy="122" r="58" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="130" y="118" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">
        COLLISION
      </text>
      <text x="130" y="133" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        at IDs 0 &amp; 1
      </text>

      {nodes.map((n) => {
        const p = pos(130, 122, 58, n.angle);
        const isOverlap = n.id === 0 || n.id === 1;
        const fill = isOverlap ? 'var(--danger)' : n.id === 2 ? 'var(--accent)' : 'var(--teal)';
        return (
          <g key={`bad-${n.id}`}>
            <circle cx={p.x} cy={p.y} r="17" fill="var(--bg-elevated)" stroke={fill} strokeWidth="2.5" />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="800" fill={fill}>
              {n.id}
            </text>
          </g>
        );
      })}

      <rect x="212" y="46" width="196" height="156" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="224" y="66" fontSize="9.2" fontWeight="750" fill="var(--accent)">1. Sender sends 0, 1, 2</text>
      <text x="224" y="82" fontSize="8.4" fill="var(--text-secondary)">Sender window = {'{0, 1, 2}'}</text>
      <text x="224" y="102" fontSize="9.2" fontWeight="750" fill="var(--teal)">2. Receiver gets 0, 1, 2</text>
      <text x="224" y="118" fontSize="8.4" fill="var(--text-secondary)">Receiver slides → {'{3, 0, 1}'}</text>
      <text x="224" y="138" fontSize="9.2" fontWeight="750" fill="var(--danger)">3. All 3 ACKs dropped!</text>
      <text x="224" y="155" fontSize="8.3" fill="var(--text-secondary)">Sender retries OLD 0 →</text>
      <text x="224" y="170" fontSize="8.4" fontWeight="750" fill="var(--danger)">0 ∈ {'{3, 0, 1}'}! Accepted as NEW!</text>
      <text x="224" y="190" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">3 + 3 = 6 &gt; 4 (SILENT CORRUPTION)</text>

      {/* Right: SAFE W = 2 */}
      <rect x="438" y="8" width="412" height="210" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="644" y="28" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--ok)">
        SAFE: k = 2 (4 IDs) with W = 2 ≤ ½·2² → Disjoint!
      </text>

      <circle cx="558" cy="122" r="58" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="558" y="118" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        DISJOINT
      </text>
      <text x="558" y="133" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {'{0,1} ∩ {2,3} = ∅'}
      </text>

      {nodes.map((n) => {
        const p = pos(558, 122, 58, n.angle);
        const fill = n.id === 0 || n.id === 1 ? 'var(--accent)' : 'var(--ok)';
        return (
          <g key={`ok-${n.id}`}>
            <circle cx={p.x} cy={p.y} r="17" fill="var(--bg-elevated)" stroke={fill} strokeWidth="2.5" />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="800" fill={fill}>
              {n.id}
            </text>
          </g>
        );
      })}

      <rect x="640" y="46" width="196" height="156" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="652" y="66" fontSize="9.2" fontWeight="750" fill="var(--accent)">1. Sender sends 0, 1</text>
      <text x="652" y="82" fontSize="8.4" fill="var(--text-secondary)">Sender window = {'{0, 1}'}</text>
      <text x="652" y="102" fontSize="9.2" fontWeight="750" fill="var(--ok)">2. Receiver gets 0, 1</text>
      <text x="652" y="118" fontSize="8.4" fill="var(--text-secondary)">Receiver slides → {'{2, 3}'}</text>
      <text x="652" y="138" fontSize="9.2" fontWeight="750" fill="var(--warn)">3. Both ACKs dropped!</text>
      <text x="652" y="155" fontSize="8.3" fill="var(--text-secondary)">Sender retries OLD 0 →</text>
      <text x="652" y="170" fontSize="8.4" fontWeight="750" fill="var(--ok)">0 ∉ {'{2, 3}'} → Rejected as dup!</text>
      <text x="652" y="190" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">2 + 2 = 4 ≤ 4 (PROVABLY SAFE)</text>
    </svg>
  );
}

export const udpAndReliableArqTopic: Topic = {
  id: 'udp-and-reliable-arq',
  number: '4.1',
  title: 'Ports, UDP & Building Reliable Delivery (ARQ)',
  summary:
    'Bridging IP’s best-effort host delivery to process-to-process communication via 5-tuple demultiplexing, minimal 8-byte UDP datagrams, Stop-and-Wait utilization math, and pipelined Sliding Window ARQ (Go-Back-N vs. Selective Repeat).',
  status: 'ready',
  sections: [
    {
      id: 'ports-udp-stop-and-wait',
      number: '4.1.1',
      title: 'Ports, 5-Tuple Demultiplexing, UDP & Stop-and-Wait ARQ',
      depth: 'concept',
      summary:
        'Why Layer 3 stops at the network card, how 16-bit ports and 5-tuples multiplex 500k+ clients onto one listening socket, the 8-byte UDP header, and why Stop-and-Wait collapses to 0.01% utilization on high-BDP fiber.',
      prerequisites: [
        '5-Layer Stack & Encapsulation (Ch 1)',
        'RTT & Bandwidth-Delay Product (Ch 1)',
        'IP Best-Effort Delivery, MTU & NAT (Ch 3)',
      ],
      terms: [
        'Transport Layer',
        'Port Number',
        '5-Tuple',
        'Multiplexing',
        'Demultiplexing',
        'Ephemeral Port',
        'UDP',
        'ARQ',
        'Stop-and-Wait (rdt 3.0)',
        'Link Utilization',
      ],
      slides: [
        {
          id: 'ip-leaves-unsolved',
          title: 'What IP Leaves Unsolved: Host-to-Host vs. Process-to-Process',
          subtitle:
            'Layer 3 gets packets to a machine’s NIC on a best-effort basis; Layer 4 turns that raw channel into process-to-process communication.',
          tag: 'Motivation',
          fragments: 3,
          takeaway:
            'IP provides host-to-host best-effort datagram delivery; the Transport Layer adds process demultiplexing and (optionally) reliable, ordered delivery strictly at the endpoints.',
          terms: ['Transport Layer', 'Multiplexing', 'Demultiplexing'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <IpVsTransportGapSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Best-Effort IP Hazards
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Routers may <strong>drop</strong> packets on queue overflow, <strong>reorder</strong> across paths, <strong>duplicate</strong> frames, or deliver corrupted payload bits. IP makes zero promise to fix any of these.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. The Process Naming Gap
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An IP address identifies a <em>network interface</em>, not a running program. A single server IP may host NGINX, PostgreSQL, SSH, and DNS simultaneously—each bound to an OS <strong>socket</strong> (a kernel endpoint handle) via <strong>multiplexing</strong> on send and <strong>demultiplexing</strong> on receive.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Two Transport Contracts
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>UDP</strong> adds only ports + checksum (thin, low-latency datagrams). <strong>TCP</strong> layers full reliability, ordering, flow control, and congestion control end-to-end.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 3, we saw that IP deliberately keeps routers stateless and simple: routers inspect only the
                destination prefix, forward the datagram, and drop it silently if an egress queue is full. This design
                follows the <strong>End-to-End Principle</strong> (Chapter 1): placing per-flow retransmission state
                inside core routers would destroy routing throughput and still fail to protect against end-host memory
                corruption or process crashes.
              </p>
              <p>
                Therefore, the <strong>Transport Layer (Layer 4)</strong> executes <em>exclusively on the sending and
                receiving hosts</em>. Its unit of data is called a <strong>segment</strong> (in TCP) or a{' '}
                <strong>datagram</strong> (in UDP). Every transport protocol solves at least one universal problem:
              </p>
              <ul>
                <li>
                  <strong>Transport Multiplexing (Sender):</strong> Gathering application data from multiple local
                  processes/sockets, encapsulating each chunk with a transport header containing port numbers, and
                  handing the resulting segments down to IP.
                </li>
                <li>
                  <strong>Transport Demultiplexing (Receiver):</strong> Inspecting the transport header of each
                  arriving IP packet and routing its payload into the exact destination socket receive buffer.
                </li>
              </ul>
              <Callout kind="invariant" title="End-Host Responsibility">
                Core Internet routers do not run TCP or UDP state machines. Reliability, ordering, and byte-stream
                reassembly exist solely as a logical conversation between the two endpoint kernels (or user-space stacks).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 793 / RFC 9293 — Transmission Control Protocol',
              authors: 'J. Postel (1981); W. Eddy (2022)',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'ports-and-5-tuple',
          title: 'Ports & 5-Tuple Demultiplexing',
          subtitle:
            'Why a 16-bit port space (65,535 ports) lets a single server listening on port 443 serve 500,000+ simultaneous clients.',
          tag: 'Addressing',
          fragments: 3,
          takeaway:
            'A connected TCP socket is identified by the full 5-tuple (proto, src_ip, src_port, dst_ip, dst_port)—never by dst_port alone.',
          terms: ['Port Number', '5-Tuple', 'Ephemeral Port'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FiveTupleDemuxSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Port Ranges (16-Bit = 0..65,535)
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span className="mono">0–1023</span>
                        <span style={{ color: 'var(--text-secondary)' }}>Well-Known (HTTP 80, HTTPS 443, SSH 22)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">1024–49151</span>
                        <span style={{ color: 'var(--text-secondary)' }}>Registered (PG 5432, Redis 6379)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">49152–65535</span>
                        <span style={{ color: 'var(--text-secondary)' }}>Ephemeral (Linux default 32768–60999)</span>
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why 1 Port Serves 500k+ Clients
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Every client brings a distinct <span className="mono">(src_ip, src_port)</span>. Even though all 500,000 packets share <span className="mono">dst_port = 443</span>, their <strong>5-tuples</strong> are globally distinct hash keys—each mapped to its own OS <strong>File Descriptor (FD)</strong>, an integer handle pointing to that client’s kernel socket!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Where the 65k Limit ACTUALLY Bites
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A single client IP opening outbound connections to one fixed <span className="mono">(dst_ip, dst_port)</span> can vary <em>only</em> its own <strong>ephemeral port</strong> (~28,232 on default Linux).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>port number</strong> is a 16-bit unsigned integer (<span className="mono">0..65,535</span>)
                carried in every UDP and TCP header. A recurring systems-interview misconception is believing a server
                listening on TCP port <span className="mono">443</span> can accept at most 65,535 clients.
              </p>
              <p>
                In reality, the kernel demultiplexes connected TCP sockets using the complete <strong>5-tuple</strong>:
              </p>
              <MathFormula
                display
                tex="\text{Flow Key} = (\text{protocol},\; \text{src\_ip},\; \text{src\_port},\; \text{dst\_ip},\; \text{dst\_port})"
              />
              <p>
                When a listening server calls <span className="mono">accept()</span>, the OS creates a new connected
                socket descriptor that shares <span className="mono">(dst_ip, 443)</span> but binds to the remote
                client’s specific <span className="mono">(src_ip, src_port)</span>. In Linux, incoming TCP segments
                are looked up in <span className="mono">inet_ehash</span> (Linux’s established-socket hash table,
                protected by <strong>RCU — Read-Copy-Update</strong>, a lock-free kernel read synchronization mechanism,
                keyed by the 4-tuple of IPs and ports since protocol is already known to be TCP). Thus, a single port{' '}
                <span className="mono">443</span> can hold millions of concurrent connections limited only by RAM and
                open file-descriptor limits (system-wide <span className="mono">fs.file-max</span> and per-process{' '}
                <span className="mono">RLIMIT_NOFILE</span>).
              </p>
              <Callout kind="production" title="Connectionless UDP vs. Connected TCP Demultiplexing">
                Unconnected UDP sockets (e.g., a DNS server listening on <span className="mono">*:53</span>) demultiplex
                primarily on the <strong>2-tuple</strong> <span className="mono">(dst_ip, dst_port)</span>: datagrams from
                different clients all land in the same receive socket queue, and the application inspects{' '}
                <span className="mono">recvfrom()</span>’s source address to reply. Recall from Chapter 3 that a{' '}
                <strong>NAT</strong> gateway must rewrite <span className="mono">(src_ip, src_port)</span> in this
                5-tuple so return traffic maps back to the right private host.
              </Callout>
            </>
          ),
        },
        {
          id: 'udp-header-and-use-cases',
          title: 'UDP: Minimal 8-Byte Framing & When It Beats TCP',
          subtitle:
            'User Datagram Protocol (RFC 768) strips transport down to ports, length, and checksum—zero handshakes, zero retransmit stalls.',
          tag: 'UDP (RFC 768)',
          fragments: 2,
          takeaway:
            'Choose UDP when latency predictability, multicast, single-packet request/response, or custom user-space transport (QUIC) beats in-order byte-stream guarantees.',
          terms: ['UDP'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="UDP Header Layout (RFC 768 — 8 Bytes Fixed)"
                wordWidthLabel="64-bit header (two 32-bit rows)"
                defaultSelectedId="udp-csum"
                segments={[
                  {
                    id: 'udp-sport',
                    bits: '0..15',
                    name: 'Source Port',
                    value: '16 bits',
                    widthWeight: 1,
                    tone: 'accent',
                    description:
                      'Sending process port number (optional: set to 0 if no reply is expected). Used by the receiver to address response datagrams.',
                  },
                  {
                    id: 'udp-dport',
                    bits: '16..31',
                    name: 'Dest Port',
                    value: '16 bits',
                    widthWeight: 1,
                    tone: 'ok',
                    description:
                      'Target process port number on the destination host (e.g., 53 for DNS, 443 for QUIC/HTTP3). Primary demultiplexing key.',
                  },
                  {
                    id: 'udp-len',
                    bits: '32..47',
                    name: 'Length',
                    value: '16 bits',
                    widthWeight: 1,
                    tone: 'purple',
                    description:
                      'Total length in bytes of the UDP header (8 bytes) plus payload. Minimum value is 8; theoretical max is 65,535 bytes (though >MTU triggers IP fragmentation!).',
                  },
                  {
                    id: 'udp-csum',
                    bits: '48..63',
                    name: 'Checksum',
                    value: '16 bits',
                    widthWeight: 1,
                    tone: 'warn',
                    description:
                      'Bitwise inverse of the 16-bit 1s-complement sum (wrapping any carry back into bit 0) over a temporary IP pseudo-header (Src IP, Dst IP, Protocol=17, UDP Len) + UDP header + payload. Catches bit flips AND IP misdelivery. Optional in IPv4, mandatory in IPv6 (RFC 8200).',
                    hardwareEffect:
                      'Modern NICs offload checksum computation & verification in hardware (TX/RX checksum offload).',
                  },
                ]}
              />

              <div className="lab-grid-4">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.7rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      DNS Queries (:53)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Fits in 1 packet (with <strong>EDNS0 — Extension Mechanisms for DNS</strong> capping payloads around 1232 B to prevent IP fragmentation). Avoids 1 RTT of TCP handshake overhead; client simply retries if no reply arrives.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.7rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      WebRTC / RTP (Real-Time) Audio &amp; Video
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A voice frame arriving 300 ms late is useless. Better to drop a glitchy frame than freeze playback waiting for retransmit.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.7rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      HFT Multicast Market Feeds
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Exchanges broadcast order-book ticks to 1,000+ firms simultaneously via L2/L3 multicast—impossible with point-to-point TCP.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.7rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      QUIC / HTTP/3 (:443)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Builds custom encrypted, multi-stream reliability in user space on top of UDP to bypass ossified TCP middleboxes (rigid firewalls/NATs that drop new TCP options; Ch 6).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>UDP (User Datagram Protocol, RFC 768)</strong> is the thinnest possible transport layer over IP:
                an <strong>8-byte header</strong> with zero connection setup, zero connection state in the kernel, zero
                retransmissions, and zero rate pacing. Unlike TCP’s unstructured byte stream, UDP preserves{' '}
                <strong>message boundaries</strong>: one <span className="mono">sendto(500 bytes)</span> produces
                exactly one <span className="mono">recvfrom()</span> returning 500 bytes (or nothing if dropped).
              </p>
              <p>
                Notice the <strong>UDP pseudo-header</strong> included in checksum calculation: although source and
                destination IP addresses belong to Layer 3, UDP prepends a virtual 12-byte pseudo-header (Src IP, Dst IP,
                Protocol 17, UDP Length) solely while computing the <strong>1s-complement sum</strong> (adding 16-bit
                words with end-around carry, then inverting all bits). If a faulty switch flips a destination IP bit and
                misdelivers the packet to the wrong host, the pseudo-header mismatch immediately fails checksum validation!
              </p>
              <p>
                <strong>Security Trade-Off (Preview Ch 9):</strong> Because UDP lacks a 3-way handshake verifying source
                IP reachability, attackers can forge a victim’s source IP in tiny UDP queries to open DNS, NTP, or
                Memcached servers and trigger massive <strong>UDP amplification DDoS</strong> floods.
              </p>
              <Callout kind="pitfall" title="Avoid UDP Fragmentation (Ch 3 MTU Rule)">
                Although the 16-bit UDP Length field allows 65,507-byte payloads, sending any UDP datagram larger than
                the Path MTU (minus 20 B IPv4 + 8 B UDP = 1472 B on standard 1500 B Ethernet) triggers IP fragmentation.
                Losing <em>any single fragment</em> drops the entire UDP datagram, and many firewalls drop non-initial IP
                fragments outright. Production protocols (DNS <strong>EDNS0 — Extension Mechanisms for DNS</strong>, QUIC)
                cap UDP payloads around 1200–1232 bytes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 768 — User Datagram Protocol',
              authors: 'J. Postel',
              venue: 'IETF',
              year: 1980,
            },
          ],
        },
        {
          id: 'stop-and-wait-trace',
          title: 'Stop-and-Wait Trace: Why a 1-Bit Sequence Number Prevents Duplication',
          subtitle:
            'Automatic Repeat reQuest (ARQ) builds lossless delivery from 4 primitives—known in textbooks as the Alternating-Bit Protocol (rdt 3.0).',
          tag: 'ARQ Trace',
          fragments: 2,
          takeaway:
            'Without a 1-bit alternating sequence number (0/1), a lost ACK forces a retransmission that the receiver cannot distinguish from a brand-new message.',
          terms: ['ARQ', 'Stop-and-Wait (rdt 3.0)'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StopAndWaitTraceSvg />
              <div className="lab-grid-4">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Checksum
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Detects bit errors in DATA or ACK frames; corrupted packets are silently dropped.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Positive ACK
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Receiver confirms valid arrival of <span className="mono">seq</span> before sender advances.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Timeout Timer
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      If neither DATA nor ACK returns within <MathFormula tex="T_{\text{out}}" />, sender retransmits.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      4. 1-Bit Seq (0 / 1)
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Separates a <em>fresh</em> packet from a <em>retransmitted duplicate</em> after a lost ACK!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>ARQ (Automatic Repeat reQuest)</strong> is the foundational family of protocols that build
                reliable delivery over an unreliable best-effort channel. In networking textbooks (Kurose &amp; Ross),
                the minimal lossless design is taught via the pedagogical progression{' '}
                <strong>rdt 1.0 → rdt 3.0</strong> (“<em>reliable data transfer</em>”—a conceptual teaching model, not
                an IETF RFC), also known as <strong>Stop-and-Wait</strong> or the <strong>Alternating-Bit Protocol</strong>.
              </p>
              <p>
                Trace Panel 3 carefully: the sender transmits <span className="mono">DATA(seq=0)</span>, the receiver
                accepts it and delivers it to the application, and then the returning <span className="mono">ACK(0)</span>{' '}
                is dropped. When the sender’s timer expires, it retransmits <span className="mono">DATA(seq=0)</span>.
                Because the receiver is now expecting <span className="mono">seq=1</span>, seeing{' '}
                <span className="mono">seq=0</span> proves this packet is a duplicate: the receiver discards the payload
                (preventing silent double-delivery!) and re-emits <span className="mono">ACK(0)</span> so the sender can
                advance.
              </p>
            </>
          ),
        },
        {
          id: 'stop-and-wait-rdt',
          title: 'Stop-and-Wait Utilization Collapse: Why High-BDP Fiber Forces Pipelining',
          subtitle:
            'Stop-and-Wait ARQ is provably lossless, yet limiting flight to 1 packet per RTT wastes 99.99% of a modern fiber link.',
          tag: 'Utilization Math',
          fragments: 2,
          takeaway:
            'Stop-and-Wait delivers only 120 Kbps (0.012% utilization) over a 1 Gbps × 100 ms fiber link—proving why pipelining is mandatory.',
          terms: ['Link Utilization'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Stop-and-Wait Utilization on a 1 Gbps × 100 ms Transcontinental Link"
                revealAllByDefault
                steps={[
                  {
                    label: 'Transmission time of 1 MTU packet (L = 1500 B = 12,000 bits)',
                    tex: 't_{\\text{tx}} = \\frac{L}{R} = \\frac{1500 \\times 8\\text{ bits}}{10^9\\text{ bps}} = 12\\,\\mu\\text{s} = 0.012\\text{ ms}',
                    note: 'Serializing one 1500-byte packet onto a 1 Gbps NIC takes just 12 microseconds.',
                  },
                  {
                    label: 'Sender utilization (1 packet serialized per RTT + t_tx)',
                    tex: 'U_{\\text{sender}} = \\frac{t_{\\text{tx}}}{\\text{RTT} + t_{\\text{tx}}} = \\frac{0.012\\text{ ms}}{100\\text{ ms} + 0.012\\text{ ms}} \\approx 0.00012 = 0.012\\%',
                    note: 'Round-trip propagation delay (100 ms) dwarfs NIC serialization time (0.012 ms) by >8,300×.',
                  },
                  {
                    label: 'Effective throughput vs. Bandwidth–Delay Product (BDP)',
                    tex: '\\text{Throughput} = \\frac{12{,}000\\text{ bits}}{0.100012\\text{ s}} \\approx 120\\text{ Kbps} \\quad (\\text{BDP} = 12.5\\text{ MB} \\approx 8{,}333\\text{ pkts})',
                    note: 'To saturate the pipe, we must pipeline thousands of packets in flight simultaneously!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Visualizing the Idle Pipe (100.012 ms Cycle)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.35rem' }}>
                      <div
                        style={{
                          width: '14px',
                          height: '22px',
                          borderRadius: '3px',
                          background: 'var(--ok)',
                          flexShrink: 0,
                        }}
                        title="12 µs active transmission"
                      />
                      <div
                        style={{
                          flex: 1,
                          height: '22px',
                          borderRadius: '4px',
                          background: 'var(--danger-soft)',
                          border: '1px dashed var(--danger)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.73rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--danger)',
                          fontWeight: 700,
                        }}
                      >
                        100.000 ms IDLE waiting for ACK (99.988% wasted!)
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.8rem', padding: '0.6rem 0.85rem' }}>
                    <div>
                      <strong>Catastrophic Pipe Underutilization:</strong> Upgrading from 1 Gbps to 100 Gbps barely
                      changes throughput (<span className="mono">~120 Kbps</span>) because RTT—not link speed—caps
                      Stop-and-Wait!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three-step <strong>Derivation</strong> above row by row to see why Stop-and-Wait collapses
                even on a lossless fiber link:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Serialization Time):</strong> Putting one 1,500-byte MTU packet (<span className="mono">12,000 bits</span>)
                  onto a <span className="mono">1 Gbps</span> wire takes only <MathFormula tex="t_{\text{tx}} = 12\,\mu\text{s} = 0.012\text{ ms}" />.
                </li>
                <li>
                  <strong>Step 2 (Sender Utilization):</strong> Because Stop-and-Wait pauses until the ACK returns after{' '}
                  <MathFormula tex="\text{RTT} = 100\text{ ms}" />, the NIC is busy for <span className="mono">0.012 ms</span>{' '}
                  out of every <span className="mono">100.012 ms</span> cycle—yielding <MathFormula tex="U_{\text{sender}} = 0.012\%" />!
                  Notice the red idle-pipe bar: <span className="mono">99.988%</span> of the cycle is pure dead air waiting
                  for light to cross the continent and come back.
                </li>
                <li>
                  <strong>Step 3 (Throughput vs. BDP):</strong> Dividing <span className="mono">12,000 bits</span> by{' '}
                  <span className="mono">0.100012 s</span> gives just <strong>120 Kbps</strong>—meaning upgrading the NIC
                  from 1 Gbps to 100 Gbps barely budges throughput because RTT dominates!
                </li>
              </ol>
              <Callout kind="invariant" title="BDP Dictates Minimum Concurrency">
                From Chapter 1, the <strong>Bandwidth–Delay Product (BDP)</strong> measures how many bits fit on the
                wire during one RTT. On a 1 Gbps × 100 ms transcontinental path,{' '}
                <span className="mono">BDP = 10⁹ bps × 0.1 s = 10⁸ bits = 12.5 MB</span> (~8,333 Ethernet packets). Any
                protocol that keeps fewer than 1 BDP of data in flight mathematically cannot saturate the link.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-udp-arq',
          title: 'Retrieval Check: High-BDP Utilization Bottleneck',
          subtitle: 'Diagnose why a custom UDP telemetry uploader crawls over a healthy 10 Gbps link.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Link: 10 Gbps dedicated fiber, RTT = 40 ms, 0.00% packet loss, CPU < 2%. Custom UDP uploader sends 1,200-byte chunks, waiting for an application-level ACK before sending the next chunk."
              prompt="What is the approximate maximum throughput this uploader can achieve, and what is the root cause?"
              options={[
                {
                  id: 'a',
                  label: '~1.2 Gbps — UDP lacks TCP Window Scaling so it caps at 64 KiB/RTT',
                  detail: 'Blames TCP header field limits on a custom UDP protocol.',
                },
                {
                  id: 'b',
                  label: '~10 Gbps — UDP lacks congestion control so it always fills the wire',
                  detail: 'Assumes UDP automatically pipelines even when the app waits for ACKs.',
                },
                {
                  id: 'c',
                  label: '~240 Kbps — Stop-and-Wait limits flight to 1 chunk per 40 ms RTT',
                  detail: '1,200 B × 8 bits / 0.04 s = 240,000 bps regardless of the 10 Gbps link speed.',
                },
                {
                  id: 'd',
                  label: '~40 Mbps — 16-bit ephemeral port exhaustion throttles the sender',
                  detail: 'Confuses per-connection concurrency with port allocation.',
                },
              ]}
              correctId="c"
              explanation="Waiting for an ACK after every 1,200-byte datagram is Stop-and-Wait ARQ! The sender transmits only 1,200 bytes (9,600 bits) every 40 ms → 9,600 / 0.04 = 240 Kbps (0.0024% of the 10 Gbps link). Upgrading the NIC from 1 Gbps to 100 Gbps will barely move throughput because RTT—not transmission rate—dominates. You must pipeline at least 1 BDP (10 Gbps × 0.04 s = 50 MB) of packets in flight."
            />
          ),
          notes: (
            <>
              <p>
                Let’s check the exact arithmetic step by step. Because the uploader waits for an application ACK before
                sending the next 1,200-byte chunk, it is running <strong>Stop-and-Wait ARQ</strong> with at most 1 chunk
                (<span className="mono">1,200 × 8 = 9,600 bits</span>) delivered per <span className="mono">40 ms</span>{' '}
                RTT. Dividing <span className="mono">9,600 bits / 0.04 s</span> yields{' '}
                <strong>240,000 bps (240 Kbps)</strong>—just <span className="mono">0.0024%</span> of the 10 Gbps link!
              </p>
              <p>
                Notice why every other choice is a trap: (a) <strong>64 KiB</strong> is TCP’s unscaled 16-bit receive
                window cap, irrelevant to a custom UDP app (and <span className="mono">64 KiB / 40 ms</span> would be
                ~13 Mbps, not 240 Kbps); (b) UDP never pipelines on its own when your application loop blocks on an ACK;
                and (d) ephemeral ports limit outbound connection count, not single-flow throughput.
              </p>
              <p>
                This exact bug surfaces in homegrown RPC batch jobs, database migration tools, and sequential HTTP/1.1
                loops: to saturate a <span className="mono">10 Gbps × 40 ms</span> path, you must pipeline at least{' '}
                <span className="mono">1 BDP = 10¹⁰ × 0.04 / 8 = 50 MB</span> (~41,667 chunks) in flight using a sliding
                window (covered next in Section 4.1.2).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sliding-window-gbn-sr',
      number: '4.1.2',
      title: 'Pipelined Sliding Windows: Go-Back-N vs. Selective Repeat',
      depth: 'mechanism',
      summary:
        'Keeping W packets in flight to saturate BDP, comparing cumulative-ACK Go-Back-N against Selective Repeat visually, proving the circular wraparound invariant W ≤ ½·2ᵏ, bridging to TCP loss signals, and testing recovery live.',
      prerequisites: [
        'Stop-and-Wait ARQ & Link Utilization (Section 4.1.1)',
        'RTT & BDP (Ch 1)',
      ],
      terms: [
        'Pipelining',
        'Sliding Window',
        'send_base',
        'next_seq',
        'Go-Back-N (GBN)',
        'Cumulative ACK',
        'Selective Repeat (SR)',
        'Sequence-Number Wraparound',
      ],
      slides: [
        {
          id: 'pipelining-sliding-window',
          title: 'Pipelining & The Sliding Window Abstraction',
          subtitle:
            'Allow up to W unacknowledged packets in flight simultaneously so transmission overlaps with round-trip propagation delay.',
          tag: 'Pipelining',
          fragments: 3,
          takeaway:
            'A sliding window bounds in-flight packets to W = next_seq − send_base ≤ W_max, scaling link utilization linearly with W until W · L reaches 1 BDP.',
          terms: ['Pipelining', 'Sliding Window', 'send_base', 'next_seq'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SlidingWindowSpaceSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      <span style={{ textTransform: 'none' }}>send_base &amp; next_seq</span>
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <span className="mono">send_base</span> is the oldest unACKed packet; <span className="mono">next_seq</span> is the next packet to send. Packets in <span className="mono">[send_base, next_seq - 1]</span> are currently <strong>in flight</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      How the Window Slides
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      When an ACK advances <span className="mono">send_base</span> from 3 to 4, slot 7 immediately transitions from <strong>Blocked</strong> to <strong>Usable</strong>—keeping the pipe continuously full!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Pipelined Utilization Law
                    </div>
                    <MathFormula
                      display
                      tex="U = \min\!\left(1,\; \frac{W \cdot (L/R)}{\text{RTT} + L/R}\right)"
                    />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                      100% link utilization when <MathFormula tex="W \ge \frac{\text{BDP}}{L} + 1" />.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Pipelining</strong> lifts Stop-and-Wait’s one-packet ceiling by letting the sender transmit up
                to <MathFormula tex="W" /> packets before pausing for acknowledgments. Because multiple packets can now
                be in flight simultaneously, a 1-bit sequence number is no longer sufficient: every packet carries a{' '}
                <MathFormula tex="k" />-bit sequence number, and the sender must buffer all unacknowledged packets{' '}
                <span className="mono">[send_base .. next_seq − 1]</span> in case retransmission is required.
              </p>
              <p>
                Notice how this directly instantiates <strong>Little’s Law</strong> (Chapter 1): if the sender keeps{' '}
                <MathFormula tex="W" /> bytes in flight across a path with round-trip time <MathFormula tex="\text{RTT}" />,
                its average throughput is bounded by:
              </p>
              <MathFormula display tex="\text{Throughput} \le \frac{W}{\text{RTT}}" />
              <p>
                Pipelining immediately raises a critical design question: <em>what happens when packet #2 in a window of
                4 is dropped, while packets #3, #4, and #5 arrive intact?</em> The two canonical answers are{' '}
                <strong>Go-Back-N</strong> and <strong>Selective Repeat</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'gbn-vs-sr',
          title: 'Go-Back-N vs. Selective Repeat: Visual Loss Recovery',
          subtitle:
            'Trace what happens when Packet #2 drops inside a 4-packet window: discarding healthy arrivals vs. out-of-order buffering.',
          tag: 'Trade-offs',
          fragments: 2,
          takeaway:
            'Go-Back-N discards out-of-order arrivals and wastes bandwidth retransmitting the whole window; Selective Repeat buffers out-of-order packets for surgical 1-packet recovery.',
          terms: ['Go-Back-N (GBN)', 'Cumulative ACK', 'Selective Repeat (SR)'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GbnVsSrLossSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Go-Back-N (Cumulative ACK)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <span className="mono">ACK n</span> confirms <em>all</em> packets <MathFormula tex="\le n" />.
                      Receiver tracks only <span className="mono">expected_seq</span>, discards out-of-order{' '}
                      <span className="mono">#3, #4</span>, and forces the sender to rewind and re-send the entire
                      window on timeout.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Selective Repeat (Per-Packet ACK + Buffer)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Receiver buffers out-of-order <span className="mono">#3, #4</span> in a <MathFormula tex="W" />-slot
                      window and ACKs each individually. Sender retransmits <strong>ONLY #2</strong>; once #2 arrives,
                      receiver delivers <span className="mono">#2–#4</span> in order.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk side-by-side through both panels of the diagram above when <strong>Packet #2 is dropped</strong>{' '}
                inside a 4-packet window (<span className="mono">W = 4</span>):
              </p>
              <ol>
                <li>
                  <strong>Left Panel — Go-Back-N (Cumulative ACK):</strong> Packet <span className="mono">#1</span>{' '}
                  delivers cleanly and emits <span className="mono">ACK 1</span>. Packet <span className="mono">#2</span>{' '}
                  drops. When <span className="mono">#3</span> and <span className="mono">#4</span> arrive intact, the GBN
                  receiver holds only a single integer (<span className="mono">expected_seq = 2</span>) and has no
                  out-of-order buffer, so it <em>discards</em> both healthy packets and repeats{' '}
                  <span className="mono">ACK 1</span>. When <span className="mono">#2</span>’s timeout expires, the sender
                  rewinds and wastes bandwidth re-sending <span className="mono">#2, #3, #4, #5</span>!
                </li>
                <li>
                  <strong>Right Panel — Selective Repeat (Per-Packet Buffer):</strong> Instead of throwing away healthy
                  data, the SR receiver stores <span className="mono">#3</span> and <span className="mono">#4</span> in
                  its <span className="mono">W</span>-slot out-of-order buffer and ACKs each individually (
                  <span className="mono">ACK 3</span>, <span className="mono">ACK 4</span>). The sender retransmits{' '}
                  <strong>ONLY #2</strong>; the moment <span className="mono">#2</span> arrives, the receiver delivers{' '}
                  <span className="mono">[#2, #3, #4]</span> in order to the application and slides{' '}
                  <span className="mono">rcv_base</span> straight to <span className="mono">#5</span>.
                </li>
              </ol>
              <p>
                Selective Repeat eliminates catastrophic window flushes on high-BDP fiber links—but giving the receiver a{' '}
                <span className="mono">W</span>-slot buffer introduces a subtle circular sequence-number wraparound
                hazard, which we prove visually on the next slide.
              </p>
            </>
          ),
        },
        {
          id: 'seq-wraparound-proof',
          title: 'Sequence-Number Wraparound: Circular Proof of W ≤ ½·2ᵏ',
          subtitle:
            'Why Selective Repeat cannot safely use more than half the sequence-number space—even when all checksums pass.',
          tag: 'Correctness Proof',
          fragments: 2,
          takeaway:
            'Because lost ACKs let the receiver’s window slide up to W slots ahead of the sender’s, disjointness requires W_sender + W_receiver ≤ 2ᵏ, so W ≤ ½·2ᵏ.',
          terms: ['Sequence-Number Wraparound'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SeqWraparoundClockSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Disjoint-Window Invariant (Non-Reordering Channel)
                    </div>
                    <MathFormula
                      display
                      tex="W_{\text{sender}} + W_{\text{receiver}} \le 2^k \implies W_{\text{SR}} \le \frac{1}{2}2^k = 2^{k-1}"
                    />
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                      Assumes non-reordering / bounded lifetime (<MathFormula tex="W_{\text{GBN}} \le 2^k - 1" />).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Asynchronous IP Reordering &amp; 32-Bit TCP PAWS
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Over asynchronous IP with unbounded reordering/delay, even <MathFormula tex="W \le 2^{k-1}" />{' '}
                      fails! TCP wraps <MathFormula tex="2^{32}" /> in 3.4 s @ 10G, requiring bounded{' '}
                      <strong>MSL</strong> (Maximum Segment Lifetime) + <strong>3WHS</strong> (3-Way Handshake) +{' '}
                      <strong>PAWS</strong> (Protect Against Wrapped Sequence numbers via RFC 7323 Timestamps).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both halves of the circular clock (<MathFormula tex="k = 2" /> bits → 4 IDs{' '}
                <span className="mono">{'{0, 1, 2, 3}'}</span>) to see why Selective Repeat needs half the space:
              </p>
              <ol>
                <li>
                  <strong>Left Panel (ILLEGAL <MathFormula tex="W = 3" />):</strong> Sender transmits{' '}
                  <span className="mono">0, 1, 2</span>. Receiver gets all three and slides its window forward to{' '}
                  <span className="mono">{'{3, 0, 1}'}</span>. Now suppose all three ACKs drop! Sender times out and
                  retransmits <em>old</em> packet <span className="mono">0</span>. Because <span className="mono">0</span>{' '}
                  also sits inside <span className="mono">{'{3, 0, 1}'}</span>, the receiver silently accepts old data as
                  brand-new packet <span className="mono">0</span> (<span className="mono">3 + 3 = 6 &gt; 4</span>)!
                </li>
                <li>
                  <strong>Right Panel (SAFE <MathFormula tex="W = 2" />):</strong> Sender transmits{' '}
                  <span className="mono">0, 1</span>; receiver slides to <span className="mono">{'{2, 3}'}</span>. Even if
                  both ACKs drop and sender retries old <span className="mono">0</span>, <span className="mono">0 ∉ {'{2, 3}'}</span>,
                  so the receiver cleanly rejects it as a duplicate and re-ACKs!
                </li>
              </ol>
              <Callout kind="invariant" title="Proof & Critical Channel Hypothesis (W ≤ 2ᵏ⁻¹)">
                Under a <strong>non-reordering (or bounded-lifetime) channel</strong>, keeping sender and receiver windows
                strictly disjoint requires <MathFormula tex="W_{\text{sender}} + W_{\text{receiver}} \le 2^k" />. For
                symmetric Selective Repeat (<MathFormula tex="W_{\text{sender}} = W_{\text{receiver}} = W" />), this yields{' '}
                <MathFormula tex="W \le \frac{1}{2}2^k = 2^{k-1}" />. By contrast, Go-Back-N’s receiver only accepts one
                slot (<MathFormula tex="W_{\text{receiver}} = 1" />), allowing <MathFormula tex="W \le 2^k - 1" />. Over
                real asynchronous IP networks, TCP must also bound <strong>MSL (Maximum Segment Lifetime)</strong>, run
                a <strong>3-Way Handshake (3WHS)</strong>, and attach <strong>PAWS (Protect Against Wrapped Sequence numbers)</strong>{' '}
                timestamps because a 10 Gbps stream wraps <MathFormula tex="2^{32}" /> bytes in just 3.4 seconds!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 7323 — TCP Extensions for High Performance (Window Scale & PAWS)',
              authors: 'D. Borman, R. Braden, V. Jacobson, R. Scheffenegger',
              venue: 'IETF',
              year: 2014,
            },
          ],
        },
        {
          id: 'sr-to-tcp-sack-bridge',
          title: 'From Textbook Selective Repeat to Real TCP: Cumulative ACKs, 3× Dup ACK & SACK',
          subtitle:
            'Compare the three window modes you can toggle in the next lab: pure Go-Back-N, Textbook Selective Repeat (per-packet ACKs), and production TCP SACK.',
          tag: 'Lab Bridge',
          fragments: 1,
          takeaway:
            'Textbook SR uses individual per-packet ACKs and timers; real TCP keeps cumulative ACKs + a single RTO timer and adds SACK blocks + 3× Dup ACK Fast Retransmit (Sec 4.2.2) to match SR efficiency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                  Three Sliding-Window Recovery Modes (Match the Simulator Tabs Next)
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                  Key terms: <strong>RTO</strong> = <em>Retransmission Timeout</em> (sender fallback timer on{' '}
                  <span className="mono">send_base</span>); <strong>SACK</strong> = <em>Selective Acknowledgment</em>{' '}
                  (TCP option listing out-of-order blocks safely received).
                </div>
                <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                  <thead>
                    <tr>
                      <th>Mode</th>
                      <th>Receiver Buffer</th>
                      <th>ACK Style on Wire</th>
                      <th>Retransmission Trigger</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>Go-Back-N</td>
                      <td>None (drops OOO packets)</td>
                      <td>Cumulative <span className="mono">ACK k</span> only</td>
                      <td>Single <span className="mono">RTO</span> expires → re-sends entire window</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Textbook SR</td>
                      <td>Buffers OOO packets</td>
                      <td>Individual <span className="mono">SR-ACK #k</span> per packet</td>
                      <td>Only missing un-ACKed <span className="mono">#k</span> timer expires</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>TCP SACK</td>
                      <td>Buffers OOO packets</td>
                      <td>Cumulative <span className="mono">ACK k + SACK[ranges]</span></td>
                      <td><strong>3× Dup ACK</strong> Fast Retransmits hole (~1 RTT)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem', padding: '0.55rem 0.85rem' }}>
                  <div>
                    <strong>Next Slide (Interactive Lab):</strong> Switch cleanly between{' '}
                    <strong>Go-Back-N</strong>, <strong>Textbook SR (Per-Pkt ACK)</strong>, and{' '}
                    <strong>TCP SACK (3× Dup ACK)</strong> on the exact same Packet #2 drop scenario!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three rows of the comparison table above—these match the three mode tabs you will toggle
                in the interactive simulator on the next slide:
              </p>
              <ol>
                <li>
                  <strong>Row 1 — Go-Back-N:</strong> Simplest receiver (no out-of-order buffer; drops packets after a gap).
                  On the wire it sends only cumulative <span className="mono">ACK k</span>, so recovery waits for a
                  single <strong>RTO (Retransmission Timeout)</strong> timer to expire and re-sends the entire unACKed
                  window.
                </li>
                <li>
                  <strong>Row 2 — Textbook Selective Repeat (SR):</strong> Adds an out-of-order receiver buffer and sends an
                  individual <span className="mono">SR-ACK #k</span> for every packet, tracking a separate timer per packet
                  so only the missing <span className="mono">#k</span> is retransmitted.
                </li>
                <li>
                  <strong>Row 3 — Production TCP SACK:</strong> Combines the best of both worlds without per-packet
                  timers! TCP keeps a single cumulative <span className="mono">RTO</span> timer and cumulative{' '}
                  <span className="mono">ACK k</span>, then attaches <strong>SACK (Selective Acknowledgment, RFC 2018)</strong>{' '}
                  range blocks telling the sender exactly which out-of-order segments arrived. Seeing{' '}
                  <strong>3× Duplicate ACKs</strong> triggers immediate Fast Retransmit of the missing hole in ~1 RTT
                  (dissected at byte-level in Section 4.2.2).
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'RFC 2018 — TCP Selective Acknowledgment Options',
              authors: 'M. Mathis, J. Mahdavi, S. Floyd, A. Romanow',
              venue: 'IETF',
              year: 1996,
            },
          ],
        },
        {
          id: 'lab-sliding-window',
          title: 'Interactive Lab: Go-Back-N vs. Textbook Selective Repeat vs. TCP SACK',
          subtitle:
            'Inject loss on Packet #2, step packets across the wire, and compare Go-Back-N RTO flushes, Textbook SR individual ACKs, and TCP SACK 3× Dup ACK Fast Retransmit.',
          tag: 'Interactive Lab',
          visual: <TcpSlidingWindowLab />,
          notes: (
            <>
              <p>
                <strong>Forward Pointer (Section 4.2.2):</strong> The Selective Repeat mode in this lab uses cumulative
                ACKs paired with <span className="mono">SACK</span> range blocks and 3× Dup ACK Fast Retransmit—previewing
                exactly how modern TCP implements Selective Repeat on the wire (dissected in Section 4.2.2).
              </p>
              <p>
                <strong>Guided Experiment 1 — Selective Repeat (default mode):</strong>
              </p>
              <ol>
                <li>
                  Click <strong>Guided #2-Drop Demo</strong> (which arms loss on <span className="mono">#2</span> and
                  sends initial window <span className="mono">[1..4]</span>), or click <strong>Drop #2</strong> and{' '}
                  <strong>Send Next</strong> four times manually.
                </li>
                <li>
                  Click <strong>Step Network</strong> four times: <span className="mono">#1</span> delivers,{' '}
                  <span className="mono">#2</span> drops mid-wire, <span className="mono">#3</span> and{' '}
                  <span className="mono">#4</span> are buffered out-of-order at the receiver, and{' '}
                  <span className="mono">ACK 1</span> slides the sender window to <span className="mono">[2..5]</span>{' '}
                  with 2 Dup ACKs.
                </li>
                <li>
                  Click <strong>Send Next (#5)</strong> and <strong>Step Network</strong> until{' '}
                  <span className="mono">ACK 1 + SACK[3..5]</span> reaches the sender: watch{' '}
                  <strong>3× Dup ACK trigger Fast Retransmit of ONLY #2</strong> before RTO expires, followed by a
                  single leap to <span className="mono">ACK 5</span> (<span className="mono">0</span> wasted
                  retransmissions)! Bonus: try clicking two in-flight packets to drop both <span className="mono">#2</span>{' '}
                  and <span className="mono">#4</span> and see SACK recover both holes in 1 RTT!
                </li>
              </ol>
              <p>
                <strong>Guided Experiment 2 — Switch to Go-Back-N (Cumulative ACK):</strong> Click{' '}
                <strong>Guided #2-Drop Demo</strong> and step through. Notice the receiver has no out-of-order buffer,
                discards healthy packets <span className="mono">#3, #4</span>, stalls until <span className="mono">RTO</span>{' '}
                expires, and wastes bandwidth retransmitting already-received packets!
              </p>
            </>
          ),
        },
        {
          id: 'check-sliding-window',
          title: 'Retrieval Check: Sequence Wraparound in Selective Repeat',
          subtitle: 'Audit a custom sliding-window ARQ header before it ships to production.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An embedded telemetry protocol uses Selective Repeat ARQ with a 4-bit sequence number field (values 0..15) and sets sender & receiver window size W = 10 to maximize throughput."
              prompt="During a brief burst of lost ACKs, the application receives corrupted, duplicated telemetry records even though all CRC checksums pass. Why?"
              options={[
                {
                  id: 'a',
                  label: 'Selective Repeat requires cumulative ACKs whenever window W exceeds 4',
                  detail: 'Incorrect—Selective Repeat uses per-packet ACKs or SACK blocks.',
                },
                {
                  id: 'b',
                  label: '4-bit sequence numbers cannot detect single-packet drops on the wire',
                  detail: 'Sequence width limits window size, not drop detection.',
                },
                {
                  id: 'c',
                  label: 'Go-Back-N requires W ≤ 8 while Selective Repeat permits W ≤ 15 safely',
                  detail: 'Backwards! Go-Back-N allows 2ᵏ − 1 = 15; Selective Repeat is stricter at 2ᵏ⁻¹ = 8.',
                },
                {
                  id: 'd',
                  label: 'W = 10 violates Selective Repeat’s wraparound bound W ≤ ½·2⁴ = 8 slots',
                  detail: 'Old retransmitted sequence numbers collide with newly opened slots modulo 16.',
                },
              ]}
              correctId="d"
              explanation="With k = 4 bits (16 distinct sequence numbers), Selective Repeat requires W_sender + W_receiver ≤ 16, so W ≤ 8. With W = 10, if the sender transmits 0..9 and all 10 ACKs are dropped, the receiver advances its window to [10..15, 0..3]. When the sender times out and retransmits old packets 0 and 1, they fall squarely inside the receiver's NEW window and are accepted as fresh data!"
            />
          ),
          notes: (
            <>
              <p>
                Let’s trace the exact wraparound collision step by step. With <MathFormula tex="k = 4" /> sequence bits,
                there are <MathFormula tex="2^4 = 16" /> sequence IDs (<span className="mono">0..15</span>). Under
                Selective Repeat, keeping sender and receiver windows disjoint requires{' '}
                <MathFormula tex="W_{\text{sender}} + W_{\text{receiver}} \le 16 \implies W \le 2^{4-1} = 8" />.
              </p>
              <p>
                Because this protocol dangerously sets <MathFormula tex="W = 10 > 8" />, trace what happens when the
                sender transmits <span className="mono">0..9</span> and all 10 ACKs are dropped: the receiver advances its
                window to <span className="mono">[10..15, 0..3]</span>. When the sender times out and retransmits{' '}
                <em>old</em> packets <span className="mono">0</span> and <span className="mono">1</span>, they land
                squarely inside the receiver’s new <span className="mono">[10..15, 0..3]</span> window—causing silent
                data corruption even though every CRC checksum passes!
              </p>
              <p>
                Always remember the asymmetry (distractor C swaps them): <strong>Go-Back-N</strong> permits{' '}
                <MathFormula tex="W \le 2^k - 1 = 15" /> because its receiver window is size 1 (<MathFormula tex="W + 1 \le 2^k" />),
                whereas symmetric <strong>Selective Repeat</strong> permits only <MathFormula tex="W \le 2^{k-1} = 8" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
