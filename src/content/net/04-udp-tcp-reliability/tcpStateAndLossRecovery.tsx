import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

function TcpFsmSvg() {
  return (
    <svg
      viewBox="0 0 860 318"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TCP Finite State Machine showing all 11 RFC 9293 states including active open, passive open, active close with CLOSING simultaneous close and 3-way FIN+ACK shortcut, and passive close through CLOSE_WAIT"
    >
      <defs>
        <marker id="fsmBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fsmAmber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="fsmRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="fsmOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Section Background Bands */}
      <rect x="8" y="10" width="322" height="298" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="169" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        CONNECTION SETUP (3-WAY HANDSHAKE)
      </text>

      <rect x="478" y="10" width="374" height="162" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="665" y="26" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        ACTIVE CLOSE (INITIATES FIN · INCL. CLOSING)
      </text>

      <rect x="478" y="182" width="374" height="126" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="665" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        PASSIVE CLOSE (RECEIVES FIN FIRST)
      </text>

      {/* CLOSED (Start) */}
      <rect x="22" y="134" width="84" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="64" y="160" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
        CLOSED
      </text>

      {/* Client path: SYN_SENT */}
      <rect x="176" y="54" width="116" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="234" y="80" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">
        SYN_SENT
      </text>

      {/* Server path: LISTEN -> SYN_RCVD */}
      <rect x="122" y="228" width="84" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="164" y="254" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
        LISTEN
      </text>

      <rect x="232" y="228" width="90" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="277" y="254" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">
        SYN_RCVD
      </text>

      {/* ESTABLISHED (Center Hub) */}
      <rect x="344" y="130" width="120" height="52" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="404" y="154" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--ok)">
        ESTABLISHED
      </text>
      <text x="404" y="171" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Full-duplex data transfer
      </text>

      {/* Active Close States (incl. 11th state CLOSING) */}
      <rect x="492" y="58" width="92" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="538" y="81" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        FIN_WAIT_1
      </text>

      <rect x="614" y="58" width="92" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="660" y="81" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        FIN_WAIT_2
      </text>

      <rect x="614" y="122" width="92" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="660" y="139" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--purple)">
        CLOSING
      </text>
      <text x="660" y="152" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Simultaneous FIN
      </text>

      <rect x="736" y="58" width="106" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="789" y="78" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--warn)">
        TIME_WAIT
      </text>
      <text x="789" y="94" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2 × MSL (60 s)
      </text>

      {/* Passive Close States */}
      <rect x="494" y="214" width="132" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="560" y="235" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--danger)">
        CLOSE_WAIT
      </text>
      <text x="560" y="250" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--danger)">
        App FD-leak signature!
      </text>
      <text x="560" y="262" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Waiting for local close()
      </text>

      <rect x="658" y="220" width="90" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="703" y="245" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        LAST_ACK
      </text>

      <rect x="774" y="220" width="68" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="808" y="245" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
        CLOSED
      </text>

      {/* Setup Arrows */}
      <path d="M 64 134 L 64 76 L 170 76" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#fsmBlue)" />
      <text x="116" y="69" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        connect() / SYN
      </text>

      <path d="M 292 76 L 404 76 L 404 124" fill="none" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fsmOk)" />
      <text x="358" y="69" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        SYN+ACK / ACK
      </text>

      <path d="M 64 178 L 64 250 L 116 250" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#fsmBlue)" />
      <text x="90" y="210" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        listen()
      </text>

      <path d="M 206 250 L 226 250" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#fsmBlue)" />
      <text x="216" y="286" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        SYN / SYN+ACK
      </text>

      <path d="M 322 250 L 404 250 L 404 188" fill="none" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fsmOk)" />
      <text x="366" y="266" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        recv ACK
      </text>

      {/* Active Close Arrows */}
      <path d="M 442 130 L 442 77 L 486 77" fill="none" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#fsmAmber)" />
      <text x="442" y="64" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
        close() / FIN
      </text>

      <path d="M 584 77 L 608 77" fill="none" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#fsmAmber)" />
      <text x="596" y="109" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        recv ACK
      </text>

      <path d="M 706 77 L 730 77" fill="none" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#fsmAmber)" />
      <text x="719" y="109" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        FIN / ACK
      </text>

      {/* 3-Way Teardown Shortcut: FIN_WAIT_1 -> TIME_WAIT */}
      <path d="M 538 58 C 580 34, 720 34, 764 55" fill="none" stroke="var(--warn)" strokeWidth="1.35" strokeDasharray="4 3" markerEnd="url(#fsmAmber)" />
      <text x="660" y="51" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--warn)">
        3-way shortcut: recv FIN+ACK / ACK
      </text>

      {/* Simultaneous Close Branch: FIN_WAIT_1 -> CLOSING -> TIME_WAIT */}
      <path d="M 538 96 L 538 140 L 608 140" fill="none" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#fsmAmber)" />
      <text x="556" y="155" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        recv FIN / ACK
      </text>
      <path d="M 706 140 L 764 140 L 764 112" fill="none" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#fsmAmber)" />
      <text x="735" y="155" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        recv ACK
      </text>

      {/* TIME_WAIT -> CLOSED */}
      <path d="M 808 106 L 808 214" fill="none" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#fsmAmber)" />
      <text x="802" y="148" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        2 MSL expires
      </text>

      {/* Passive Close Arrows */}
      <path d="M 442 182 L 442 241 L 488 241" fill="none" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#fsmRed)" />
      <text x="434" y="266" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        recv FIN / ACK
      </text>

      <path d="M 626 241 L 652 241" fill="none" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#fsmRed)" />
      <text x="639" y="286" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        close() / FIN
      </text>

      <path d="M 748 241 L 768 241" fill="none" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#fsmRed)" />
      <text x="758" y="286" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        recv ACK
      </text>
    </svg>
  );
}

function FlowControlBufferSvg() {
  return (
    <svg
      viewBox="0 0 860 175"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TCP Receiver Socket Buffer showing unread buffered bytes, advertised receive window rwnd, and application read drain"
    >
      <defs>
        <marker id="fcArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fcOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Sender */}
      <rect x="12" y="42" width="136" height="86" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="80" y="68" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        TCP Sender
      </text>
      <text x="80" y="88" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        LastByteSent −
      </text>
      <text x="80" y="102" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        LastByteAcked ≤ rwnd
      </text>

      {/* Arrows between Sender and Receiver */}
      <path d="M 148 68 L 244 68" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fcArrow)" />
      <text x="196" y="58" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--accent)">
        DATA segments
      </text>

      <path d="M 244 106 L 148 106" fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#fcOk)" />
      <text x="196" y="122" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        ACK (win = free &gt;&gt; S)
      </text>
      <text x="196" y="135" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        rwnd = win × 2ˢ = free
      </text>

      {/* Receiver Kernel Socket Buffer */}
      <rect x="250" y="18" width="420" height="138" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="460" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Receiver Kernel Buffer (SO_RCVBUF = RcvBuffer)
      </text>

      {/* Occupied portion */}
      <rect x="266" y="52" width="222" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="377" y="77" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Buffered, Unread Bytes
      </text>
      <text x="377" y="96" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LastByteRcvd − LastByteRead
      </text>

      {/* Free portion = rwnd */}
      <rect x="494" y="52" width="160" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="574" y="77" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="800" fill="var(--ok)">
        rwnd (Free)
      </text>
      <text x="574" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Advertised in ACK
      </text>

      <text x="460" y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Invariant: rwnd = RcvBuffer − (LastByteRcvd − LastByteRead) ≥ 0
      </text>

      {/* Receiver Application */}
      <path d="M 670 85 L 714 85" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fcOk)" />
      <text x="692" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--ok)">
        read()
      </text>

      <rect x="720" y="42" width="128" height="86" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="784" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        User Process
      </text>
      <text x="784" y="92" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Slow read() →
      </text>
      <text x="784" y="108" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        rwnd shrinks to 0!
      </text>
    </svg>
  );
}

function FastRetransmitSackSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Fast Retransmit triggered by 3 duplicate ACKs and RFC 2018 TCP SACK option byte-range layout"
    >
      {/* Left: Fast Retransmit vs RTO timeline */}
      <rect x="10" y="10" width="420" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="220" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        3× Dup ACK Fast Retransmit vs. RTO Wait
      </text>

      {/* Packet stream boxes */}
      {[
        { seq: '1000', st: 'ok', x: 26 },
        { seq: '2000', st: 'drop', x: 102 },
        { seq: '3000', st: 'ok', x: 178 },
        { seq: '4000', st: 'ok', x: 254 },
        { seq: '5000', st: 'ok', x: 330 },
      ].map((p) => (
        <g key={p.seq}>
          <rect
            x={p.x}
            y="44"
            width="66"
            height="34"
            rx="6"
            fill={p.st === 'drop' ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={p.st === 'drop' ? 'var(--danger)' : 'var(--accent-border)'}
          />
          <text
            x={p.x + 33}
            y="59"
            textAnchor="middle"
            fontSize="9.2"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={p.st === 'drop' ? 'var(--danger)' : 'var(--accent)'}
          >
            Seq {p.seq}
          </text>
          <text
            x={p.x + 33}
            y="72"
            textAnchor="middle"
            fontSize="8.2"
            fontWeight="650"
            fill={p.st === 'drop' ? 'var(--danger)' : 'var(--text-muted)'}
          >
            {p.st === 'drop' ? 'LOST ✕' : 'Arrived'}
          </text>
        </g>
      ))}

      {/* Dup ACK badges */}
      <rect x="26" y="92" width="122" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="87" y="112" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        ACK 2000 (initial)
      </text>

      <rect x="160" y="92" width="252" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="286" y="112" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Dup ACK 2000 × 3 (from 3000, 4000, 5000)
      </text>

      {/* Outcome bar */}
      <rect x="26" y="136" width="386" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="219" y="153" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--ok)">
        Fast Retransmit fires in ~1 RTT (e.g. 20 ms)
      </text>
      <text x="219" y="167" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Avoids waiting for RTO (min 200 ms on Linux — 10× slower!)
      </text>

      {/* Right: SACK Option Layout (RFC 2018) */}
      <rect x="446" y="10" width="404" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="648" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        SACK Option (RFC 2018) — 2-Drop Case (2000 &amp; 4000 Lost)
      </text>

      {/* Option Header */}
      <rect x="462" y="44" width="66" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="495" y="65" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Kind = 5
      </text>
      <rect x="534" y="44" width="70" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="569" y="65" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Len = 18
      </text>
      <rect x="610" y="44" width="224" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="722" y="65" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2B hdr + 2×8B blocks (max 3 = Len 26)
      </text>

      {/* SACK Blocks (RFC 2018 §4: most recently received block FIRST!) */}
      {[
        { label: 'Block 1: [5000 .. 6000)', desc: 'Most recent out-of-order block (RFC 2018 §4)', y: 88 },
        { label: 'Block 2: [3000 .. 4000)', desc: 'Earlier buffered block → exposes 2 holes!', y: 120 },
      ].map((b) => (
        <g key={b.label}>
          <rect x="462" y={b.y} width="176" height="26" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="550" y={b.y + 17} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
            {b.label}
          </text>
          <text x="646" y={b.y + 17} fontSize="8.3" fill="var(--text-secondary)">
            {b.desc}
          </text>
        </g>
      ))}

      <text x="648" y="170" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--ok)">
        Cumulative ACK=2000 + SACK recovers BOTH [2000..3000) &amp; [4000..5000) in 1 RTT!
      </text>
    </svg>
  );
}

function SynCookieSvg() {
  return (
    <svg
      viewBox="0 0 860 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="SYN Flood attack exhausting kernel half-open queue versus stateless SYN Cookie encoding in the 32-bit ISN"
    >
      {/* Left: Classic SYN Flood */}
      <rect x="10" y="10" width="380" height="186" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="200" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--danger)">
        Without SYN Cookies: Half-Open Queue Exhaustion
      </text>

      <rect x="26" y="44" width="144" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="98" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Spoofed SYN Flood
      </text>
      <text x="98" y="81" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        100k SYN/s · no ACK
      </text>

      <rect x="198" y="44" width="176" height="90" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="286" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Kernel SYN Queue (FULL!)
      </text>
      <rect x="210" y="70" width="152" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="286" y="82" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        request_sock [spoof #1]
      </text>
      <rect x="210" y="90" width="152" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="286" y="102" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        request_sock [#2..4096]
      </text>
      <text x="286" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Legit client SYN → DROPPED!
      </text>

      <text x="200" y="164" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Asymmetric cost: 40 B spoofed packet allocates ~256 B
      </text>
      <text x="200" y="179" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        of kernel RAM held for 60+ s of SYN-ACK retries!
      </text>

      {/* Right: Stateless SYN Cookies */}
      <rect x="408" y="10" width="442" height="186" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--ok)">
        Stateless SYN Cookies (Zero Memory Until Valid ACK!)
      </text>

      <text x="629" y="50" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--text)">
        Server encodes state directly into 32-bit SYN-ACK Sequence Number (y):
      </text>

      {/* 32-bit ISN Bit Layout */}
      <rect x="426" y="60" width="76" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="464" y="78" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">
        t (5 bits)
      </text>
      <text x="464" y="94" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        64s counter
      </text>

      <rect x="508" y="60" width="76" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="546" y="78" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--purple)">
        m (3 bits)
      </text>
      <text x="546" y="94" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        MSS table idx
      </text>

      <rect x="590" y="60" width="242" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="711" y="78" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">
        s (24b) = SipHash(5-tuple, x, t, key)
      </text>
      <text x="711" y="94" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Message Auth Code (MAC, keyed crypto tag)
      </text>

      <rect x="426" y="116" width="406" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="629" y="136" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        1. On SYN: Compute y, send SYN-ACK(seq=y), FREE ALL STATE (0 bytes kept!)
      </text>
      <text x="629" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        2. On ACK(ack=y+1): Subtract 1, check t recent &amp; recompute s in O(1)
      </text>
      <text x="629" y="172" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        3. Valid? Allocate full socket immediately! Spoofed? Dropped with zero RAM spent.
      </text>
    </svg>
  );
}

function HolBlockingBridgeSvg() {
  return (
    <svg
      viewBox="0 0 860 184"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TCP Head-of-Line blocking stalling independent HTTP/2 Stream B bytes when a single Stream A packet is dropped"
    >
      <rect x="10" y="10" width="840" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="430" y="30" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--text)">
        TCP Head-of-Line (HoL) Blocking: Why One Dropped Packet Freezes All Multiplexed Streams
      </text>

      {/* Packet Strip */}
      {[
        { title: 'Stream A #1', sub: 'DROPPED ✕', tone: 'danger', x: 30 },
        { title: 'Stream B #1', sub: 'Arrived ✓', tone: 'teal', x: 182 },
        { title: 'Stream B #2', sub: 'Arrived ✓', tone: 'teal', x: 334 },
        { title: 'Stream C #1', sub: 'Arrived ✓', tone: 'purple', x: 486 },
      ].map((p) => {
        const bg =
          p.tone === 'danger'
            ? 'var(--danger-soft)'
            : p.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--purple-soft)';
        const bd =
          p.tone === 'danger'
            ? 'var(--danger)'
            : p.tone === 'teal'
            ? 'var(--teal)'
            : 'var(--purple)';
        return (
          <g key={p.title}>
            <rect x={p.x} y="46" width="136" height="50" rx="7" fill={bg} stroke={bd} strokeWidth="1.6" />
            <text x={p.x + 68} y="67" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="750" fill={bd}>
              {p.title}
            </text>
            <text x={p.x + 68} y="85" textAnchor="middle" fontSize="9.2" fontWeight="650" fill={bd}>
              {p.sub}
            </text>
          </g>
        );
      })}

      {/* Kernel Lock Barrier */}
      <rect x="646" y="46" width="186" height="50" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="739" y="67" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--warn)">
        Kernel read() STALLED!
      </text>
      <text x="739" y="84" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        B &amp; C trapped behind hole A #1
      </text>

      {/* Explanation bar */}
      <rect x="30" y="112" width="802" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="431" y="132" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        TCP only sees ONE flat byte stream—it has no idea Stream B and Stream C are independent of Stream A!
      </text>
      <text x="431" y="149" textAnchor="middle" fontSize="9.2" fill="var(--accent)">
        Next: Ch 5 solves network congestion (CUBIC / BBR) · Ch 6 moves streams to QUIC (UDP) so B &amp; C deliver immediately!
      </text>
    </svg>
  );
}

function TcpByteStreamTraceSvg() {
  return (
    <svg
      viewBox="0 0 860 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Concrete numeric TCP byte-stream Seq and Ack trace alongside UDP message boundaries versus TCP unstructured byte stream framing"
    >
      <defs>
        <marker id="bsAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bsOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="bsWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left Panel: Worked Numeric Seq/Ack Trace */}
      <rect x="8" y="8" width="468" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="242" y="26" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--text)">
        Concrete Byte-Offset Trace (ISN_c = 1000, ISN_s = 5000)
      </text>
      <line x1="78" y1="42" x2="78" y2="208" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="406" y1="42" x2="406" y2="208" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="78" y="38" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">Client</text>
      <text x="406" y="38" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">Server</text>

      <path d="M 80 54 L 399 64" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#bsAccent)" />
      <text x="242" y="53" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        SYN (seq=1000)  [consumes 1 phantom byte]
      </text>

      <path d="M 404 78 L 85 88" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#bsOk)" />
      <text x="242" y="77" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        SYN-ACK (seq=5000, ack=1001)  [SYN consumes 5000]
      </text>

      <path d="M 80 104 L 399 114" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#bsAccent)" />
      <text x="242" y="103" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        ACK + 500 B write (seq=1001..1500, ack=5001)
      </text>

      <path d="M 404 132 L 85 142" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#bsOk)" />
      <text x="242" y="131" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        200 B reply (seq=5001..5200, ack=1501)
      </text>

      <path d="M 80 158 L 399 168" fill="none" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#bsWarn)" />
      <text x="242" y="157" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        FIN + ACK (seq=1501, ack=5201)  [FIN = 1 phantom byte]
      </text>

      <path d="M 404 186 L 85 196" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#bsOk)" />
      <text x="242" y="185" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        ACK (seq=5201, ack=1502)  [confirms FIN!]
      </text>

      {/* Right Panel: UDP Datagrams vs TCP Byte Stream */}
      <rect x="490" y="8" width="362" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="671" y="26" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--text)">
        Framing: UDP Datagrams vs. TCP Byte Stream
      </text>

      {/* UDP row */}
      <rect x="504" y="38" width="334" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="671" y="54" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--ok)">
        UDP: Preserves Message Boundaries (1 sendto = 1 recvfrom)
      </text>
      <rect x="514" y="64" width="70" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="549" y="79" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Msg A 100B</text>
      <rect x="590" y="64" width="70" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="625" y="79" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Msg B 100B</text>
      <text x="675" y="80" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ok)">→</text>
      <rect x="690" y="64" width="66" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="723" y="79" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">recv(100B)</text>
      <rect x="762" y="64" width="66" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="795" y="79" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">recv(100B)</text>
      <text x="671" y="104" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Each datagram arrives whole or not at all.
      </text>

      {/* TCP row */}
      <rect x="504" y="122" width="334" height="86" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="671" y="138" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--warn)">
        TCP: Unstructured Byte Stream (No Message Boundaries!)
      </text>
      <rect x="514" y="148" width="66" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="547" y="163" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">write(100B)</text>
      <rect x="584" y="148" width="66" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="617" y="163" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">write(100B)</text>
      <text x="665" y="164" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--warn)">→</text>
      <rect x="680" y="148" width="62" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="711" y="163" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">read(70B)</text>
      <rect x="746" y="148" width="82" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="787" y="163" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">read(130B)!</text>
      <text x="671" y="188" textAnchor="middle" fontSize="7.9" fontWeight="650" fill="var(--text-secondary)">
        Kernel may coalesce or split writes arbitrarily — apps MUST add
      </text>
      <text x="671" y="200" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        length prefixes (gRPC/Protobuf) or delimiters (HTTP \r\n)!
      </text>
    </svg>
  );
}

function SynAcceptQueuesSvg() {
  return (
    <svg
      viewBox="0 0 860 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux kernel two-queue TCP listener architecture showing SYN queue and Accept queue with ListenDrops overflow"
    >
      <defs>
        <marker id="qAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="qOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="qDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Incoming SYN */}
      <rect x="10" y="42" width="110" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="65" y="65" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">Client SYN</text>
      <text x="65" y="83" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Step 1 of 3WHS</text>

      <path d="M 120 71 L 166 71" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#qAccent)" />

      {/* SYN Queue */}
      <rect x="172" y="14" width="218" height="114" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="281" y="34" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--warn)">
        1. SYN Queue (Half-Open)
      </text>
      <text x="281" y="49" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        State: SYN_RCVD · tcp_max_syn_backlog
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={186 + i * 64} y="60" width="58" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      ))}
      <text x="215" y="78" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">req #1</text>
      <text x="279" y="78" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">req #2</text>
      <text x="343" y="78" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">req #3</text>
      <text x="281" y="109" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Overflow → SYN Cookies (if enabled)
      </text>

      {/* 3rd-leg ACK arrow */}
      <path d="M 390 71 L 462 71" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#qOk)" />
      <text x="426" y="61" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">3rd-leg ACK</text>

      {/* Accept Queue */}
      <rect x="468" y="14" width="234" height="114" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="585" y="34" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        2. Accept Queue (Completed)
      </text>
      <text x="585" y="49" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ESTABLISHED · min(backlog, somaxconn)
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={484 + i * 68} y="60" width="62" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      ))}
      <text x="515" y="78" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">sock A</text>
      <text x="583" y="78" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">sock B</text>
      <text x="651" y="78" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">sock C</text>
      <text x="585" y="109" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Waits for app loop to call accept()
      </text>

      {/* accept() arrow to app */}
      <path d="M 702 71 L 748 71" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#qOk)" />
      <text x="725" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">accept()</text>

      <rect x="754" y="42" width="96" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="802" y="65" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--ok)">Server App</text>
      <text x="802" y="83" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">NGINX / Go</text>

      {/* Overflow Alert Bar */}
      <path d="M 585 128 L 585 142" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#qDanger)" />
      <rect x="10" y="146" width="840" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="430" y="165" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Accept Queue FULL (app stalled / small somaxconn): Linux silently drops 3rd-leg ACK (ListenDrops++ in nstat)!
      </text>
      <text x="430" y="182" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--danger)">
        Client already entered ESTABLISHED and writes into a black hole until SYN-ACK retries!
      </text>
    </svg>
  );
}

function RackTlpTimelineSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Timeline comparing Classic 3-Dup-ACK stalling 200 ms on tail drop and falsely firing on ECMP reordering versus RACK-TLP fast tail probe and time-based reordering tolerance"
    >
      {/* Left: Classic 3-Dup-ACK Failures */}
      <rect x="8" y="8" width="416" height="182" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="216" y="27" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--danger)">
        Classic 3-Dup-ACK Counting: 2 Fatal Blind Spots
      </text>

      {/* Failure 1: Tail loss */}
      <rect x="20" y="38" width="392" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="30" y="54" fontSize="8.8" fontWeight="750" fill="var(--danger)">1. 2-Packet RPC Tail Loss (RTT = 10 ms):</text>
      <rect x="30" y="62" width="54" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="57" y="76" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Pkt 1 ✓</text>
      <rect x="90" y="62" width="60" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="120" y="76" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">Pkt 2 ✕</text>
      <rect x="158" y="62" width="244" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="280" y="76" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--danger)">
        0 future pkts → STALL ≥200 ms RTO!
      </text>
      <text x="216" y="98" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        No packets #3–#5 exist to generate 3 Dup ACKs → 20× RTT tail cliff!
      </text>

      {/* Failure 2: ECMP Reordering */}
      <rect x="20" y="112" width="392" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="30" y="128" fontSize="8.4" fontWeight="750" fill="var(--warn)">2. Multi-Path ECMP (Equal-Cost Multi-Path) Reordering:</text>
      <text x="30" y="146" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Arrives: [Pkt 2, Pkt 3, Pkt 4] (1 ms early) → then Pkt 1 arrives!
      </text>
      <text x="30" y="164" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        3 Dup ACKs fired anyway → Spurious retransmit + cwnd halved!
      </text>

      {/* Right: RACK-TLP (RFC 8985) */}
      <rect x="436" y="8" width="416" height="182" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="644" y="27" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--ok)">
        RACK-TLP (RFC 8985): Time-Based Detection + Tail Probe
      </text>

      {/* Fix 1: TLP */}
      <rect x="448" y="38" width="392" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="458" y="54" fontSize="8.8" fontWeight="750" fill="var(--ok)">1. Tail Loss Probe (TLP) Kills 200 ms Tail RTOs:</text>
      <rect x="458" y="62" width="50" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="483" y="76" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Pkt 1 ✓</text>
      <rect x="514" y="62" width="54" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="541" y="76" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">Pkt 2 ✕</text>
      <rect x="574" y="62" width="136" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="642" y="76" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">Probe Timeout (PTO)</text>
      <rect x="716" y="62" width="114" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="773" y="76" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">Probe Pkt 2 ✓</text>
      <text x="644" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        PTO (~2·SRTT) recovers tail drops in ~2 RTT (adds WCDelAckT if FlightSize==1).
      </text>

      {/* Fix 2: RACK Time Window */}
      <rect x="448" y="112" width="392" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="458" y="128" fontSize="8.8" fontWeight="750" fill="var(--ok)">2. RACK (Recent ACK) Uses Elapsed Time, Not Count:</text>
      <text x="458" y="146" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Mark older A lost iff: now − A.xmit_ts ≥ RACK.rtt + W_reorder
      </text>
      <text x="458" y="164" fontSize="7.7" fontWeight="650" fill="var(--ok)">
        Adapts W_reorder (¼·RTT_min) to absorb ECMP reordering &amp; recovers retx drops!
      </text>
    </svg>
  );
}

function TcpMentalModelPrimerSvg() {
  return (
    <svg
      viewBox="0 0 860 214"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TCP mental model primer showing a two-way numbered byte-stream pipe alongside a concrete 2-message byte-offset example starting at 1000"
    >
      <defs>
        <marker id="primerBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="primerOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Byte-Stream Pipe */}
      <rect x="8" y="8" width="402" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="209" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        TCP Mental Model: A Reliable Two-Way Pipe of Numbered Bytes
      </text>

      <rect x="22" y="42" width="76" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="60" y="65" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">App A</text>
      <text x="60" y="82" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">write(bytes)</text>

      <rect x="112" y="44" width="194" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="209" y="61" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text-muted)">
        Byte Stream (no message walls!)
      </text>
      {[
        { b: '1000', x: 120 },
        { b: '1001', x: 155 },
        { b: '1002', x: 190 },
        { b: '...', x: 225 },
        { b: '1149', x: 260 },
      ].map((cell) => (
        <g key={cell.b}>
          <rect x={cell.x} y="68" width="33" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={cell.x + 16.5} y="81" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
            {cell.b}
          </text>
        </g>
      ))}

      <rect x="320" y="42" width="76" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="358" y="65" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">App B</text>
      <text x="358" y="82" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">read(bytes)</text>

      <rect x="22" y="110" width="374" height="84" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="209" y="128" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--text)">
        Why Connections Exist (4 Lifecycle Signals)
      </text>
      <text x="34" y="147" fontSize="8.4" fill="var(--text-secondary)">
        <tspan fontWeight="750" fill="var(--accent)" fontFamily="var(--font-mono)">SYN</tspan> = Open pipe &amp; agree on starting byte (ISN)
      </text>
      <text x="34" y="164" fontSize="8.4" fill="var(--text-secondary)">
        <tspan fontWeight="750" fill="var(--ok)" fontFamily="var(--font-mono)">ACK</tspan> = Confirm bytes received &amp; report free room (rwnd)
      </text>
      <text x="34" y="181" fontSize="8.4" fill="var(--text-secondary)">
        <tspan fontWeight="750" fill="var(--warn)" fontFamily="var(--font-mono)">FIN</tspan> = Graceful done   ·   <tspan fontWeight="750" fill="var(--danger)" fontFamily="var(--font-mono)">RST</tspan> = Immediate abort
      </text>

      {/* Right Panel: Tiny Concrete 2-Message Example */}
      <rect x="424" y="8" width="428" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="638" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        Tiny Concrete Example: 2 Messages (Stream Starts at 1000)
      </text>

      <line x1="484" y1="50" x2="484" y2="188" stroke="var(--accent)" strokeWidth="2" />
      <line x1="792" y1="50" x2="792" y2="188" stroke="var(--ok)" strokeWidth="2" />
      <text x="484" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--accent)">Sender</text>
      <text x="792" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--ok)">Receiver</text>

      <path d="M 486 64 L 785 74" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#primerBlue)" />
      <text x="638" y="61" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Msg 1: 100 bytes (Seq = 1000 .. 1099)
      </text>

      <path d="M 790 92 L 491 102" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#primerOk)" />
      <text x="638" y="89" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Ack = 1100  (“Got through 1099; send 1100 next!”)
      </text>

      <path d="M 486 126 L 785 136" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#primerBlue)" />
      <text x="638" y="123" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Msg 2: 50 bytes (Seq = 1100 .. 1149)
      </text>

      <path d="M 790 154 L 491 164" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#primerOk)" />
      <text x="638" y="151" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Ack = 1150  (rwnd tells Sender how much buffer is free)
      </text>

      <text x="638" y="191" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Note: On the wire, SYN &amp; FIN each take 1 phantom byte (so ISN=999 + SYN → data 1000).
      </text>
    </svg>
  );
}

export const tcpStateAndLossRecoveryTopic: Topic = {
  id: 'tcp-state-and-loss-recovery',
  number: '4.2',
  title: 'TCP State Machine, Flow Control & Loss Recovery',
  summary:
    'From the 20-byte TCP header, 3-Way Handshake, 4-Way Teardown & TIME_WAIT/CLOSE_WAIT forensics, to rwnd flow control, Jacobson/Karels RTO, Fast Retransmit/SACK, the 40 ms Nagle+Delayed ACK trap, SYN Cookies, and RACK-TLP.',
  status: 'ready',
  sections: [
    {
      id: 'tcp-header-handshake-fsm',
      number: '4.2.1',
      title: 'TCP Header, 3-Way Handshake, 4-Way Teardown & FSM',
      depth: 'mechanism',
      summary:
        'Byte-stream sequence indexing, 20-byte header + options, concrete numeric Seq/Ack & framing walkthrough, cryptographic ISNs, Linux SYN vs. Accept queues, RST & Keepalive semantics, 4-way teardown & TIME_WAIT (2 MSL) port exhaustion, and diagnosing CLOSE_WAIT FD leaks.',
      prerequisites: [
        '5-Tuple Demultiplexing & Sliding Window ARQ (Topic 4.1)',
        'Path MTU & NAT (Ch 3)',
      ],
      terms: [
        'TCP Header',
        'MSS',
        '3-Way Handshake',
        'ISN Randomization',
        '4-Way Teardown',
        'TIME_WAIT (2 MSL)',
        'SO_REUSEADDR',
        'SO_REUSEPORT',
        'CLOSE_WAIT',
        'SYN vs. Accept Queue',
        'SO_KEEPALIVE',
      ],
      slides: [
        {
          id: 'tcp-mental-model-primer',
          title: 'TCP Mental Model: From Numbered Packets to a Two-Way Byte Stream',
          subtitle:
            'Before inspecting TCP’s 20-byte header, master its core abstraction, four lifecycle flags, and byte-offset Ack arithmetic.',
          tag: 'Mental Model',
          fragments: 3,
          takeaway:
            'TCP turns unreliable IP datagrams into a continuous, bidirectional stream of numbered bytes—using SYN/ACK/FIN/RST for lifecycle, ISN for safety, MSS for chunk size, and rwnd for receiver pacing.',
          terms: ['TCP Header', 'MSS'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TcpMentalModelPrimerSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Connections Exist
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Unlike stateless UDP, both endpoints must agree on starting byte numbers (<span className="mono">SYN</span>) and buffer space before exchanging data, confirm receipts (<span className="mono">ACK</span>), and cleanly close (<span className="mono">FIN</span>) or abort (<span className="mono">RST</span>).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Three Essential Terms
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>ISN</strong> (Initial Sequence Number): random starting byte ID.{' '}
                      <strong>MSS</strong> (Maximum Segment Size): max payload bytes per packet (~1460 B).{' '}
                      <strong>rwnd</strong> (Receive Window): free bytes left in the receiver’s buffer.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Byte-Offset Arithmetic
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If your stream starts at byte <span className="mono">1000</span> and you send{' '}
                      <span className="mono">100 B</span> (<span className="mono">1000..1099</span>), the peer replies{' '}
                      <span className="mono">Ack = 1100</span>. Send <span className="mono">50 B</span> next →{' '}
                      <span className="mono">Ack = 1150</span>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Section 4.1, our sliding window numbered whole <em>packets</em> (<span className="mono">#1, #2, #3</span>).
                Real <strong>TCP</strong> makes one decisive upgrade shown in the left panel above: it numbers{' '}
                <strong>every individual byte</strong> in a continuous, two-way pipe. There are no built-in message
                walls—if your application calls <span className="mono">write()</span> twice, TCP simply appends those
                bytes onto the same numbered stream.
              </p>
              <p>
                Trace the concrete 2-message example in the right panel: suppose the stream’s first data byte begins at{' '}
                <span className="mono">1000</span> (after the handshake’s random <strong>ISN — Initial Sequence Number</strong>{' '}
                sets the starting cursor). Sending <strong>100 bytes</strong> occupies offsets{' '}
                <span className="mono">1000..1099</span>, so the receiver replies <span className="mono">Ack = 1100</span>—meaning{' '}
                “I have every byte cleanly up to 1099; send byte 1100 next.” Sending another <strong>50 bytes</strong>{' '}
                (<span className="mono">1100..1149</span>) advances <span className="mono">Ack</span> to{' '}
                <span className="mono">1150</span>.
              </p>
              <p>
                Across this conversation, three knobs keep the pipe healthy: <strong>MSS (Maximum Segment Size)</strong>{' '}
                caps how many bytes fit in one packet so IP doesn’t fragment it; <strong>rwnd (Receive Window)</strong>{' '}
                lets the receiver tell the sender how much free buffer space remains; and the four flags{' '}
                <span className="mono">SYN, ACK, FIN, RST</span> open, confirm, gracefully close, or abort the pipe.
                With this mental model in place, the 20-byte wire header on the next slide will read like a clean
                checklist.
              </p>
            </>
          ),
        },
        {
          id: 'tcp-header-bitfield',
          title: 'TCP Header Anatomy (20 Bytes Base + Up to 40 Bytes Options)',
          subtitle:
            'Unlike packet-numbered ARQ in Topic 4.1, TCP numbers every individual byte in the stream—enabling arbitrary segmentation and coalescing.',
          tag: 'Wire Format',
          fragments: 2,
          takeaway:
            'TCP’s 20-byte fixed header carries 32-bit byte-offset Seq/Ack numbers, control flags, and a 16-bit receive window; critical modern features live in the 40-byte Options space.',
          terms: ['TCP Header', 'MSS'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitField
                title="TCP Base Header (RFC 793 / RFC 9293 — 20 Bytes = 160 Bits)"
                wordWidthLabel="Five 32-bit words (click any field)"
                defaultSelectedId="tcp-flags"
                segments={[
                  {
                    id: 'tcp-ports',
                    bits: '0..31',
                    name: 'Src / Dst Port',
                    value: '16b + 16b',
                    widthWeight: 1.2,
                    tone: 'accent',
                    description:
                      'Source Port [0..15] and Destination Port [16..31]. Combined with L3 Src/Dst IP and protocol=6 to form the connection 5-tuple.',
                  },
                  {
                    id: 'tcp-seq',
                    bits: '32..63',
                    name: 'Sequence Num',
                    value: '32 bits',
                    widthWeight: 1.3,
                    tone: 'ok',
                    description:
                      'Byte-stream offset of the FIRST payload byte in this segment (modulo 2³²). On SYN, carries the Initial Sequence Number (ISN); SYN and FIN each consume 1 phantom sequence number.',
                  },
                  {
                    id: 'tcp-ack',
                    bits: '64..95',
                    name: 'Ack Number',
                    value: '32 bits',
                    widthWeight: 1.3,
                    tone: 'teal',
                    description:
                      'Cumulative byte acknowledgment: the NEXT sequence byte the receiver expects to receive (valid whenever the ACK flag is 1).',
                  },
                  {
                    id: 'tcp-doff',
                    bits: '96..99',
                    name: 'Data Off',
                    value: '4b (5..15)',
                    widthWeight: 0.72,
                    tone: 'default',
                    description:
                      'Header length in 32-bit words. Minimum 5 (20 bytes, no options); maximum 15 (60 bytes → at most 40 bytes of TCP Options).',
                  },
                  {
                    id: 'tcp-rsv',
                    bits: '100..103',
                    name: 'Reserved',
                    value: '4b (0000)',
                    widthWeight: 0.65,
                    tone: 'default',
                    description:
                      '4 reserved bits per RFC 9293 §3.1 (must be set to 0000 by senders; absorbed the legacy NS bit).',
                  },
                  {
                    id: 'tcp-flags',
                    bits: '104..111',
                    name: 'Flags',
                    value: '8b (CWR..FIN)',
                    widthWeight: 1.25,
                    tone: 'purple',
                    description:
                      '8 control bits (RFC 9293): CWR (Congestion Window Reduced) & ECE (ECN-Echo, Ch 5 Explicit Congestion Notification), URG (urgent ptr), ACK (ack valid), PSH (flush to app), RST (immediate abort), SYN (sync ISN), FIN (sender done).',
                  },
                  {
                    id: 'tcp-win',
                    bits: '112..127',
                    name: 'Window',
                    value: '16b (rwnd)',
                    widthWeight: 0.95,
                    tone: 'warn',
                    description:
                      'Receiver’s advertised free buffer space (rwnd), scaled by 2^S if Window Scaling was negotiated in SYN. Caps at 65,535 B without Window Scale!',
                  },
                  {
                    id: 'tcp-csum-urg',
                    bits: '128..159',
                    name: 'Csum / Urg',
                    value: '16b + 16b',
                    widthWeight: 1.05,
                    tone: 'danger',
                    description:
                      '16-bit mandatory Checksum over IP pseudo-header + TCP header + payload [128..143], followed by legacy 16-bit Urgent Pointer [144..159].',
                    hardwareEffect:
                      'NIC hardware offloads TCP checksums and performs TSO (TCP Segmentation Offload) / GRO (Generic Receive Offload)—splitting/coalescing 64 KiB super-frames in silicon.',
                  },
                ]}
              />

              <div className="lab-grid-4">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Option: MSS (Kind 2)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Maximum Segment Size</strong>: max TCP payload per packet (typically <span className="mono">1500 − 20 IP − 20 TCP = 1460 B</span>) to prevent IP fragmentation.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Option: Window Scale (Kind 3)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Shift factor <MathFormula tex="S \in [0..14]" /> negotiated in <span className="mono">SYN</span> to multiply the 16-bit <span className="mono">Window</span> by <MathFormula tex="2^S" /> (up to 1 GiB).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Option: SACK (Kind 4 &amp; 5)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Selective ACK (RFC 2018): reports up to 3–4 contiguous out-of-order byte blocks received beyond the cumulative ACK.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Option: Timestamps (Kind 8)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Carries Timestamp Value (<span className="mono">TSval</span>) &amp; Echo Reply (<span className="mono">TSecr</span>, RFC 7323) for exact RTT sampling &amp; <strong>PAWS</strong> (Protect Against Wrapped Sequence numbers).
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.76rem', padding: '0.46rem 0.78rem' }}>
                <div>
                  <strong>Key Offload &amp; Kernel Terms Ahead:</strong>{' '}
                  <strong>TSO</strong> (TCP Segmentation Offload) / <strong>GRO</strong> (Generic Receive Offload) let NIC hardware split/coalesce 64 KiB super-frames;{' '}
                  <strong>TCB</strong> (Transmission Control Block) is the kernel’s per-socket state record;{' '}
                  <strong>NLB</strong> (Network Load Balancer) is a cloud Layer-4 balancer;{' '}
                  <strong>PTO</strong> (Probe Timeout) is a fast tail-loss probe timer (Sec 4.2.3).
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A crucial mental shift from Section 4.1’s abstract packet numbers to real <strong>TCP (RFC 793 / RFC 9293)</strong>{' '}
                is that TCP is a <strong>byte-stream protocol</strong>: there are no application message boundaries on the
                wire. Two calls to <span className="mono">write(100B)</span> may arrive at the receiver as one{' '}
                <span className="mono">read(200B)</span> or four <span className="mono">read(50B)</span> calls.
              </p>
              <p>
                Because the <strong>Sequence Number</strong> indexes bytes rather than packets, if a segment starts at{' '}
                <span className="mono">seq = 1000</span> and carries <span className="mono">1460</span> bytes of payload,
                the next segment starts at <span className="mono">seq = 2460</span>, and the receiver’s cumulative{' '}
                <span className="mono">ack = 2460</span> means “I have received every byte up through 2459 in order; send
                byte 2460 next.”
              </p>
              <Callout kind="production" title="The 40-Byte TCP Options Budget">
                Because <span className="mono">Data Offset</span> is a 4-bit field counting 32-bit words (max value 15 =
                60 bytes) and the fixed header consumes 20 bytes, all TCP Options combined can never exceed{' '}
                <strong>40 bytes</strong>. On a standard Linux connection with Timestamps enabled (10 B + 2 B NOP
                alignment = 12 B), only 28 bytes remain—limiting SACK to at most <strong>3 blocks</strong> per ACK!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 9293 — Transmission Control Protocol (TCP)',
              authors: 'W. Eddy',
              venue: 'IETF (Obsoletes RFC 793)',
              year: 2022,
            },
          ],
        },
        {
          id: 'tcp-worked-byte-stream',
          title: 'Worked Byte-Stream Trace: Concrete Seq/Ack Math & Message Framing',
          subtitle:
            'Trace real byte numbers across setup, bidirectional writes, and teardown—and see why TCP never preserves application message boundaries.',
          tag: 'Worked Trace',
          fragments: 2,
          takeaway:
            'Every TCP Seq/Ack counts bytes (plus 1 phantom byte each for SYN and FIN), and because TCP is an unstructured byte stream, apps must frame their own messages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <TcpByteStreamTraceSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      The Golden Seq / Ack Rule (No Ambiguity!)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <span className="mono">next_seq = seq + payload_bytes + (SYN ? 1 : 0) + (FIN ? 1 : 0)</span>.
                      A pure <span className="mono">ACK</span> consumes <strong>0</strong> sequence bytes (so pure ACKs
                      are never ACKed—avoiding infinite ACK loops!).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Classic Production Bug: Assuming 1 write() = 1 read()
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A TCP receiver reading in a loop must <em>always</em> buffer partial bytes until a full frame arrives
                      (length prefix, <span className="mono">Content-Length</span>, or newline delimiter)—never assume a
                      single <span className="mono">read()</span> returns one complete JSON or Protobuf message!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram above to lock down TCP’s wire numbering and framing rules:
              </p>
              <ol>
                <li>
                  <strong>Left Panel — Concrete Byte-Offset Trace:</strong> Client picks{' '}
                  <span className="mono">ISN_c = 1000</span> and sends <span className="mono">SYN(seq=1000)</span>.
                  Because <span className="mono">SYN</span> consumes 1 phantom sequence byte, the server’s{' '}
                  <span className="mono">SYN-ACK</span> sets <span className="mono">ack = 1001</span> (and picks{' '}
                  <span className="mono">ISN_s = 5000</span>). Client then writes 500 bytes occupying offsets{' '}
                  <span className="mono">1001..1500</span>; Server replies with 200 bytes (<span className="mono">5001..5200</span>)
                  and cumulative <span className="mono">ack = 1501</span> (“I have every byte through 1500; send 1501 next”).
                  Finally, Client’s <span className="mono">FIN(seq=1501)</span> consumes 1 phantom byte so Server’s{' '}
                  <span className="mono">ack = 1502</span> proves the close signal itself arrived!
                </li>
                <li>
                  <strong>Right Panel — Framing (UDP vs. TCP):</strong> In UDP, two <span className="mono">sendto(100B)</span>{' '}
                  calls arrive as two separate <span className="mono">recvfrom(100B)</span> datagrams—message walls are
                  preserved. In TCP, two <span className="mono">write(100B)</span> calls merge into one flat byte stream
                  that the receiver’s kernel may split or coalesce arbitrarily—for example returning{' '}
                  <span className="mono">read(70B)</span> followed by <span className="mono">read(130B)</span>! Application
                  protocols must therefore add explicit <strong>length prefixes</strong> (like gRPC/Protobuf) or{' '}
                  <strong>delimiters</strong> (like HTTP <span className="mono">\r\n</span>) to reconstruct messages.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'two-generals-and-3whs-correctness',
          title: 'Connection Formalism: Two-Generals Impossibility & Why 3WHS + MSL Are Required',
          subtitle:
            'Why no finite handshake guarantees simultaneous common knowledge over lossy IP—and how Cerf–Kahn (1974), Tomlinson (1975), and Sunshine–Dalal (1978) proved 3WHS uniqueness.',
          tag: 'Formal Theory',
          takeaway:
            'Gray’s Two-Generals impossibility proves common knowledge is impossible over lossy links; Tomlinson / Sunshine–Dalal proved 3WHS + monotonic ISNs + 2·MSL quiet-time prevents delayed duplicate SYNs from opening ghost connections.',
          terms: ['Two-Generals Impossibility', '3-Way Handshake', 'MSL Quiet-Time'],
          visual: (
            <Derivation
              title="From Two-Generals Impossibility (Gray 1978) to 3WHS + MSL Correctness"
              revealAllByDefault
              steps={[
                {
                  label: '1. Two-Generals / Coordinated Attack Impossibility (Gray, 1978)',
                  tex: '\\forall k \\in \\mathbb{N},\\; \\text{finite } k\\text{-message protocol} \\;\\not\\!\\!\\implies \\text{common knowledge over lossy channel}',
                  note: 'If the last ACK can be lost, the sender of that ACK never knows for certain that the peer received it. Thus TCP gives up simultaneous perfection and relies on idempotent retries + timeouts.',
                },
                {
                  label: '2. Why 2-Way Handshake Fails on Asynchronous Unbounded-Delay Networks',
                  tex: '\\text{Delayed } \\text{SYN}(x_{\\text{old}}) \\xrightarrow{\\text{2WHS}} \\text{Server opens ghost session!}',
                  note: 'Over IP, old packets can arrive minutes later. Without a 3rd-leg ACK echoing the server’s fresh ISN y, the server cannot tell a live SYN from a delayed duplicate.',
                },
                {
                  label: '3. Tomlinson (1975) & Sunshine–Dalal (1978) 3WHS + Quiet-Time Theorem',
                  tex: '\\text{3WHS} + \\text{monotonic ISN} + 2\\cdot\\text{MSL TIME\\_WAIT} \\implies \\text{zero stale-incarnation collision}',
                  note: 'Three messages verify live ISNs on both sides; bounding packet lifetime to Maximum Segment Lifetime (MSL) and holding TIME_WAIT for 2·MSL guarantees no stray segments survive into the next 5-tuple incarnation (building on Cerf & Kahn, IEEE ToC 1974).',
                },
              ]}
            />
          ),
          references: [
            {
              label: 'A Protocol for Packet Network Intercommunication',
              authors: 'V. G. Cerf, R. E. Kahn',
              venue: 'IEEE Transactions on Communications, Vol. COM-22, No. 5, pp. 637–648',
              year: 1974,
              note: 'Foundational internetworking / TCP sliding-window & gateway architecture paper.',
            },
            {
              label: 'Connection Management in Transport Protocols',
              authors: 'C. A. Sunshine, Y. K. Dalal',
              venue: 'Computer Networks, Vol. 2, No. 6, pp. 454–473',
              year: 1978,
              note: 'Formal correctness proof of 3-way handshake + ISN clock + MSL quiet-time (extending Tomlinson 1975).',
            },
            {
              label: 'Notes on Data Base Operating Systems (Two-Generals Impossibility)',
              authors: 'J. Gray',
              venue: 'Operating Systems: An Advanced Course, Springer LNCS 60',
              year: 1978,
            },
          ],
          notes: (
            <>
              <p>
                Walk step-by-step through the three-part <strong>Derivation</strong> above, because interviews frequently
                blur impossibility results with connection-safety proofs:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Two-Generals / Coordinated Attack Impossibility (Gray, 1978):</strong> Over a channel
                  that can drop packets, no finite <span className="mono">k</span>-message handshake can create
                  simultaneous <em>common knowledge</em>: whoever sends the final ACK never knows whether that ACK
                  survived. In TCP, if the client’s 3rd-leg <span className="mono">ACK</span> drops, the client enters{' '}
                  <code>ESTABLISHED</code> immediately while the server remains in <code>SYN_RCVD</code> until the
                  client’s first data packet or a <span className="mono">SYN-ACK</span> retry heals the asymmetry.
                </li>
                <li>
                  <strong>Step 2 — Why a 2-Way Handshake Fails:</strong> On an asynchronous IP network where packets can be
                  delayed minutes in routing loops, a stray duplicate <span className="mono">SYN(x_old)</span> from an
                  earlier session would trick a 2-way server into opening a phantom connection and leaking memory forever.
                </li>
                <li>
                  <strong>Step 3 — Tomlinson (1975) &amp; Sunshine–Dalal (1978) 3WHS + Quiet-Time Theorem:</strong> Requiring
                  a 3rd-leg <span className="mono">ACK</span> echoing the server’s fresh random ISN <span className="mono">y</span>{' '}
                  lets the active client reject any stale <span className="mono">SYN-ACK(ack = x_old + 1)</span> with an{' '}
                  <span className="mono">RST</span>. Pairing 3WHS with monotonic ISNs and a{' '}
                  <code>2·MSL</code> (2 × Maximum Segment Lifetime) <code>TIME_WAIT</code> pause guarantees old
                  incarnation packets die before the 5-tuple is reused.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'tcp-3whs',
          title: '3-Way Handshake (SYN → SYN-ACK → ACK) & Cryptographic ISN',
          subtitle:
            'Why both peers must synchronize random Initial Sequence Numbers in 3 messages—and why a 2-way handshake fails on delayed duplicates.',
          tag: 'Connection Setup',
          takeaway:
            'The 3rd leg (ACK) proves both liveness and mutual ISN agreement; without it, a delayed duplicate SYN creates a half-open ghost connection.',
          terms: ['3-Way Handshake', 'ISN Randomization'],
          visual: (
            <SequenceDiagram
              title="TCP 3-Way Handshake & Why 2-Way Fails"
              actors={[
                { id: 'client', label: 'Client', sublabel: 'Active Open' },
                { id: 'server', label: 'Server (:443)', sublabel: 'LISTEN' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'server',
                  label: 'SYN (seq = x, MSS=1460, Window Scale WS=7 [×128], SACK_OK)',
                  detail:
                    'Client picks a cryptographically random 32-bit Initial Sequence Number x, enters SYN_SENT, and advertises its MSS, Window Scale shift (S=7 → ×128), SACK, and Timestamp capabilities.',
                  cost: '0.5 RTT',
                },
                {
                  from: 'server',
                  to: 'client',
                  label: 'SYN-ACK (seq = y, ack = x + 1, MSS=1460, WS=7 [×128])',
                  detail:
                    'Server allocates half-open state in the SYN queue (SYN_RCVD), picks its own random ISN y, and acknowledges Client’s SYN (which consumes 1 phantom sequence number → x + 1).',
                  cost: '1.0 RTT',
                  kind: 'return',
                },
                {
                  from: 'client',
                  to: 'server',
                  label: 'ACK (seq = x + 1, ack = y + 1) [+ first data]',
                  detail:
                    'Client enters ESTABLISHED immediately and may piggyback its first application bytes (e.g., TLS ClientHello). Server enters ESTABLISHED on receipt and moves socket to the accept() queue.',
                  cost: '1.5 RTT to server',
                },
                {
                  from: 'client',
                  to: 'server',
                  label: 'WHY 2-WAY FAILS: Delayed duplicate SYN(seq = x_old) arrives!',
                  detail:
                    'If IP delivered a stale duplicate SYN from an earlier closed connection, a 2-way server would immediately open a ghost session and allocate memory forever. With 3-way, Server sends SYN-ACK(ack = x_old + 1), Client rejects it with RST, and Server cleans up!',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why does TCP pick a random <strong>Initial Sequence Number (ISN)</strong> instead of starting every
                connection at <span className="mono">seq = 0</span>? There are two fundamental reasons:
              </p>
              <ol>
                <li>
                  <strong>Correctness (Stale Segment Rejection):</strong> If a host crashes or rapidly reopens a
                  connection on the same 5-tuple, stray delayed segments from the previous incarnation could fall inside
                  the new connection’s receive window and corrupt the stream if both started at byte 0.
                </li>
                <li>
                  <strong>Security (Preventing Blind Session Hijacking):</strong> Original RFC 793 incremented the ISN
                  by a predictable 4 µs clock counter. In the famous 1995 Kevin Mitnick attack, an off-path attacker
                  predicted the server’s ISN <span className="mono">y</span>, forged the 3rd-leg{' '}
                  <span className="mono">ACK(ack = y + 1)</span> from a spoofed trusted IP, and injected arbitrary
                  commands without ever seeing the server’s <span className="mono">SYN-ACK</span>!
                </li>
              </ol>
              <Callout kind="production" title="RFC 6528 Cryptographic ISN Generation">
                Modern Linux computes <span className="mono">ISN = M(clock) + SipHash(src_ip, src_port, dst_ip, dst_port, secret_key)</span>{' '}
                (where <strong>SipHash</strong> is a fast, keyed cryptographic hash function resistant to hash-flooding).
                The monotonic clock component <span className="mono">M</span> preserves wraparound safety across rapid
                reconnects on the same 5-tuple, while the keyed hash makes <span className="mono">y</span>{' '}
                cryptographically unpredictable to off-path attackers.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 6528 — Defending Against Sequence Number Attacks',
              authors: 'F. Gont, S. Bellovin',
              venue: 'IETF',
              year: 2012,
            },
          ],
        },
        {
          id: 'tcp-teardown-time-wait',
          title: '4-Way Teardown, TIME_WAIT (2 MSL) & Port Exhaustion',
          subtitle:
            'Full-duplex close requires two independent FIN/ACK pairs—and forces the active closer to hold TIME_WAIT for 60 seconds.',
          tag: 'Teardown & Scale',
          fragments: 3,
          takeaway:
            'TIME_WAIT (2 MSL) guarantees final-ACK retransmission and drains stray packets; high-QPS proxies hit ephemeral port exhaustion unless they pool connections.',
          terms: ['4-Way Teardown', 'TIME_WAIT (2 MSL)', 'SO_REUSEADDR', 'SO_REUSEPORT'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SequenceDiagram
                title="Full-Duplex 4-Way TCP Teardown"
                actors={[
                  { id: 'active', label: 'Active Closer', sublabel: 'Calls close() first' },
                  { id: 'passive', label: 'Passive Closer', sublabel: 'Receives FIN first' },
                ]}
                steps={[
                  {
                    from: 'active',
                    to: 'passive',
                    label: 'FIN (seq = u) — Active enters FIN_WAIT_1',
                    detail: 'Write half closed; Active can still receive remaining bytes.',
                  },
                  {
                    from: 'passive',
                    to: 'active',
                    label: 'ACK (ack = u + 1) — Half-Closed (FIN_WAIT_2 ↔ CLOSE_WAIT)',
                    detail: 'Passive kernel ACKs immediately; app flushes remaining response before calling close().',
                    kind: 'return',
                  },
                  {
                    from: 'passive',
                    to: 'active',
                    label: 'FIN (seq = v) — Passive enters LAST_ACK',
                    detail: 'Passive app calls close(), emitting its own FIN.',
                    kind: 'return',
                  },
                  {
                    from: 'active',
                    to: 'passive',
                    label: 'ACK (ack = v + 1) — Active holds TIME_WAIT for 2 × MSL (60 s)',
                    detail: 'Keeps 5-tuple alive to re-ACK retransmitted FINs and drain stray segments.',
                    cost: '2 MSL = 60 s',
                  },
                ]}
              />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      Why TIME_WAIT Exists
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>1. Reliable Final ACK:</strong> Re-ACKs if Passive retries FIN.<br />
                      <strong>2. Drain Strays:</strong> <span className="mono">2×MSL</span> (60 s Linux) lets delayed packets die before 5-tuple reuse.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      Ephemeral Port Exhaustion
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      500 short conn/s to 1 backend fills <span className="mono">500×60 = 30k</span> <span className="mono">TIME_WAIT</span> slots—exhausting ~28,232 Linux ephemeral ports (<span className="mono">EADDRNOTAVAIL</span>)!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      SO_REUSEADDR vs. REUSEPORT
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>REUSEADDR:</strong> Restarting server can <span className="mono">bind(:443)</span> while old sockets sit in <span className="mono">TIME_WAIT</span>.<br />
                      <strong>REUSEPORT:</strong> N workers bind the <em>same</em> IP:port with kernel hash balancing.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Because TCP is <strong>full-duplex</strong>, each direction closes independently, yielding a 4-way
                teardown (sometimes compressed to 3 segments if the passive side immediately closes and piggybacks its{' '}
                <span className="mono">FIN</span> onto its <span className="mono">ACK</span>). Notice that only the{' '}
                <strong>active closer</strong> (the peer that sends the first <span className="mono">FIN</span>) enters{' '}
                <span className="mono">TIME_WAIT</span>.
              </p>
              <Callout kind="pitfall" title="Never Enable tcp_tw_recycle (Use tcp_tw_reuse=2 & IP_BIND_ADDRESS_NO_PORT)">
                When teams hit ephemeral port exhaustion, legacy blog posts still recommend{' '}
                <span className="mono">net.ipv4.tcp_tw_recycle = 1</span>. That option cached per-source-IP TCP
                timestamps and silently dropped SYNs from distinct users sharing a corporate or carrier NAT (Chapter 3)
                because their clocks disagreed! Linux removed it permanently in 4.12. The <strong>real fixes</strong>{' '}
                are: (1) HTTP keep-alive / connection pooling, (2) setting{' '}
                <span className="mono">net.ipv4.tcp_tw_reuse = 2</span> (loopback-only safe <span className="mono">TIME_WAIT</span>{' '}
                reuse, or <span className="mono">= 1</span> strictly for outbound clients behind NAT-free servers), (3){' '}
                <span className="mono">IP_BIND_ADDRESS_NO_PORT</span> before <span className="mono">connect()</span> on
                multi-target proxies so ports are shared across distinct destinations, and (4) widening{' '}
                <span className="mono">net.ipv4.ip_local_port_range</span> or adding source IPs.
              </Callout>
            </>
          ),
        },
        {
          id: 'tcp-fsm-svg',
          title: 'The TCP Finite State Machine (FSM) & CLOSE_WAIT Forensics',
          subtitle:
            'Every kernel socket lives in one of 11 RFC 9293 states—and knowing which side owns each state turns ss/netstat output into an instant X-ray.',
          tag: 'State Machine',
          takeaway:
            'Thousands of TIME_WAIT sockets signal rapid connection churn (missing pooling); thousands of CLOSE_WAIT sockets signal an application bug leaking unclosed file descriptors.',
          terms: ['CLOSE_WAIT'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TcpFsmSvg />
              <div className="lab-grid-2">
                <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.8rem', padding: '0.5rem 0.8rem' }}>
                  <div>
                    <strong>CLOSE_WAIT Pileup = Local App Bug:</strong> Remote peer sent <span className="mono">FIN</span>, your kernel ACKed it, and now the kernel waits <em>indefinitely</em> for your process to call <span className="mono">close()</span> (e.g., forgotten <span className="mono">resp.Body.Close()</span> in Go).
                  </div>
                </div>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.8rem', padding: '0.5rem 0.8rem' }}>
                  <div>
                    <strong>TIME_WAIT vs. SYN_RCVD Pileup:</strong> <span className="mono">TIME_WAIT</span> is healthy active-close hygiene (fix with keep-alive pooling). <span className="mono">SYN_RCVD</span> floods point to missing final ACKs (SYN flood or asymmetric routing).
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every TCP connection is managed by a per-socket <strong>Finite State Machine (FSM)</strong> inside the
                operating system kernel. Running <span className="mono">ss -tan | awk &apos;NR&gt;1 &#123;print $1&#125;&apos; | sort | uniq -c</span>{' '}
                during an outage is one of the highest-signal diagnostics in production systems engineering:
              </p>
              <ul>
                <li>
                  <strong><span className="mono">CLOSE_WAIT</span> growing monotonically:</strong> There is{' '}
                  <em>no kernel timeout</em> on <span className="mono">CLOSE_WAIT</span>! The remote side already closed
                  its write half, and your kernel is waiting for your application code to close the file descriptor.
                  Tuning kernel sysctls will never fix a <span className="mono">CLOSE_WAIT</span> leak—you must patch the
                  application’s missing <span className="mono">close()</span> / <span className="mono">finally</span>{' '}
                  block.
                </li>
                <li>
                  <strong><span className="mono">FIN_WAIT_2</span> stuck:</strong> Your app called{' '}
                  <span className="mono">close()</span> and the peer ACKed your <span className="mono">FIN</span>, but
                  the remote peer never sent its own <span className="mono">FIN</span> (governed on Linux by{' '}
                  <span className="mono">net.ipv4.tcp_fin_timeout</span>, default 60 s, for orphaned sockets).
                </li>
                <li>
                  <strong><span className="mono">CLOSING</span> (11th state — Simultaneous Close):</strong> If both peers
                  call <span className="mono">close()</span> at the exact same instant and their <span className="mono">FIN</span>{' '}
                  segments cross in flight, each transitions <span className="mono">FIN_WAIT_1 → CLOSING</span> upon
                  receiving the other’s <span className="mono">FIN</span>, then enters <span className="mono">TIME_WAIT</span>{' '}
                  once its own <span className="mono">FIN</span> is ACKed. Conversely, when a passive peer closes
                  immediately and piggybacks <span className="mono">FIN+ACK</span> together (a 3-way teardown), the
                  active closer shortcuts directly from <span className="mono">FIN_WAIT_1 → TIME_WAIT</span>.
                </li>
                <li>
                  <strong><span className="mono">SYN_RCVD</span> spiking:</strong> Clients are sending{' '}
                  <span className="mono">SYN</span> but their 3rd-leg <span className="mono">ACK</span> never arrives—the
                  classic signature of a SYN flood (Section 4.2.3) or a firewall dropping return traffic.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'tcp-queues-rst-keepalive',
          title: 'Kernel Queues (Linux Dual-Queue), RST Semantics & Half-Open Dead Peers',
          subtitle:
            'Separating RFC 9293 TCB state from Linux’s dual-queue listen() architecture—plus why tcp_retries2=15 hangs 15–30 min without TCP_USER_TIMEOUT.',
          tag: 'Kernel Production',
          fragments: 2,
          takeaway:
            'Linux implements RFC 9293 LISTEN→ESTABLISHED with dual SYN/Accept queues (unlike classic single-queue BSD); SO_KEEPALIVE stays silent when Send-Q > 0, so use TCP_USER_TIMEOUT to avoid ~15–30 min tcp_retries2 hangs.',
          terms: ['SYN vs. Accept Queue', 'SO_KEEPALIVE', 'TCP_USER_TIMEOUT'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <SynAcceptQueuesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      RST vs. FIN &amp; Linux Dual-Queue Note
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>RFC 9293</strong> defines <strong>TCB</strong> (Transmission Control Block — per-connection state) transitions (<code>LISTEN→SYN_RCVD→ESTABLISHED</code>);{' '}
                      <strong>Linux</strong> specifically splits <code>listen()</code> into SYN + Accept queues
                      (classic BSD used one queue). <strong><span className="mono">RST</span></strong> aborts without{' '}
                      <span className="mono">TIME_WAIT</span> on closed ports, crash/unread data, or LB eviction.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Dead Peers: SO_KEEPALIVE vs. TCP_USER_TIMEOUT
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong><span className="mono">SO_KEEPALIVE</span></strong> probes <em>idle</em> sockets (behind a
                      350 s <strong>NLB</strong> [Network Load Balancer] / NAT), but <strong>stays silent when Send-Q &gt; 0!</strong> With unACKed data, Linux’s{' '}
                      <span className="mono">tcp_retries2 = 15</span> backs off for <strong>~13–30 min</strong> before
                      failing—always set <strong><span className="mono">TCP_USER_TIMEOUT</span></strong> (RFC 5482)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Protocol vs. OS Implementation Boundary:</strong> RFC 9293 specifies the universal TCB state
                machine (<code>LISTEN → SYN_RCVD → ESTABLISHED</code>), whereas modern <strong>Linux</strong>{' '}
                implements <code>listen()</code> using <strong>two separate queues</strong> (historic BSD stacks
                used a single queue with incomplete/completed flags):
              </p>
              <ol>
                <li>
                  <strong>SYN Queue (Incomplete Connections):</strong> Holds <span className="mono">SYN_RCVD</span>{' '}
                  entries awaiting the 3rd-leg <span className="mono">ACK</span> (sized by{' '}
                  <span className="mono">net.ipv4.tcp_max_syn_backlog</span>, capped by{' '}
                  <span className="mono">somaxconn</span>).
                </li>
                <li>
                  <strong>Accept Queue (Completed Connections):</strong> Holds <span className="mono">ESTABLISHED</span>{' '}
                  sockets waiting for the server process to dequeue them via <span className="mono">accept()</span>{' '}
                  (sized by <span className="mono">min(listen(fd, backlog), net.core.somaxconn)</span>).
                </li>
              </ol>
              <Callout kind="pitfall" title="The 15–30 Minute Blackhole Hang: tcp_retries2=15 vs. TCP_USER_TIMEOUT">
                Many engineers enable <code>SO_KEEPALIVE</code> (with <code>TCP_KEEPIDLE=60</code>) thinking it caps
                every dead-peer stall to ~90 s. In reality, <strong>Linux disables keepalive probes whenever unACKed
                bytes sit in the send queue (<code>Send-Q &gt; 0</code>)</strong>! Instead, TCP runs RTO exponential
                retransmission backoff controlled by <code>net.ipv4.tcp_retries2 = 15</code>—which takes{' '}
                <strong>~13–30 minutes</strong> before returning <code>ETIMEDOUT</code>! For databases, RPCs, and
                consensus pools, always pair <code>SO_KEEPALIVE</code> with{' '}
                <code>setsockopt(fd, IPPROTO_TCP, TCP_USER_TIMEOUT, ms)</code> (RFC 5482) to bound unACKed
                retransmission hangs to a few seconds.
              </Callout>
              <Callout kind="pitfall" title="Silent Accept-Queue Overflow (ListenOverflows / ListenDrops)">
                If an application stalls in garbage collection or single-threaded CPU work and fails to call{' '}
                <span className="mono">accept()</span> fast enough, the Accept Queue fills up. By default (
                <span className="mono">net.ipv4.tcp_abort_on_overflow = 0</span>), Linux <em>silently drops</em> the
                client’s 3rd-leg <span className="mono">ACK</span> and increments{' '}
                <span className="mono">TcpExtListenOverflows</span> and <span className="mono">TcpExtListenDrops</span>{' '}
                (visible via <span className="mono">nstat -az TcpExtListen*</span>). The client already transitioned to{' '}
                <span className="mono">ESTABLISHED</span> and writes its request into a black hole until the server
                retransmits <span className="mono">SYN-ACK</span> 1+ second later!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-tcp-state',
          title: 'Retrieval Check: Diagnosing a 42,000-Socket Pileup',
          subtitle: 'Interpret live production socket states before touching kernel sysctls.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An API gateway crashes with 'too many open files' (EMFILE). Running `ss -s` right before restart shows: ESTAB 1,400 · TIME-WAIT 210 · CLOSE-WAIT 42,800 (all pointing to internal auth-svc:8443)."
              prompt="What is the exact root cause of the 42,800 CLOSE_WAIT sockets, and what fixes it?"
              options={[
                {
                  id: 'a',
                  label: 'The gateway’s 60 s TIME_WAIT timer is too long; enable tcp_tw_reuse=2 safely',
                  detail: 'TIME_WAIT only has 210 sockets and is unrelated to CLOSE_WAIT.',
                },
                {
                  id: 'b',
                  label: 'auth-svc closed cleanly, while the gateway leaked sockets by skipping close()',
                  detail: 'Kernel stays in CLOSE_WAIT indefinitely until the local process closes the FD.',
                },
                {
                  id: 'c',
                  label: 'auth-svc is under a SYN flood and dropping the final 3rd-leg ACK packets',
                  detail: 'A SYN flood piles up SYN_RCVD sockets on the server, not CLOSE_WAIT on the client.',
                },
                {
                  id: 'd',
                  label: 'The gateway exhausted all 65,535 listening server slots on port 443',
                  detail: 'Listening port 443 is not capped at 65,535 clients due to 5-tuple demux.',
                },
              ]}
              correctId="b"
              explanation="CLOSE_WAIT occurs strictly on the PASSIVE closer after receiving a peer's FIN and sending ACK. Here, auth-svc (the active closer) finished and closed its side (e.g., idle keep-alive timeout), sending FIN. The gateway's kernel ACKed the FIN and entered CLOSE_WAIT, waiting for the gateway's application code to close the HTTP response body / socket. Fixing the missing close() (e.g., defer resp.Body.Close() on non-200 error branches) immediately eliminates the leak."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the live <span className="mono">ss -s</span> telemetry step by step: out of ~44,410 sockets,{' '}
                <span className="mono">ESTAB</span> is modest (1,400) and <span className="mono">TIME-WAIT</span> is tiny
                (210), immediately ruling out option (a). Meanwhile, <strong>42,800 sockets are stuck in <span className="mono">CLOSE_WAIT</span></strong>{' '}
                pointing to <span className="mono">auth-svc:8443</span>.
              </p>
              <p>
                Recall from the TCP FSM diagram that <code>CLOSE_WAIT</code> happens <em>strictly on the passive closer</em>:
                the remote <span className="mono">auth-svc</span> sent a clean <code>FIN</code> (e.g., an idle keep-alive
                timeout), the API gateway’s kernel automatically sent <code>ACK</code>, and now the kernel waits{' '}
                <em>indefinitely</em> for the gateway process to call <code>close()</code>. Options (c) and (d) are
                impossible too: SYN floods create <code>SYN_RCVD</code> on the listening server, and 5-tuple demultiplexing
                allows far more than 65,535 connections.
              </p>
              <p>
                Memorize this one-line Staff diagnostic rule: <strong><span className="mono">CLOSE_WAIT</span> is always a
                local application FD leak</strong> (e.g., missing <span className="mono">defer resp.Body.Close()</span> on
                error paths—find the owning PID with <span className="mono">ss -tp</span> or <span className="mono">lsof</span>);{' '}
                <strong><span className="mono">TIME_WAIT</span> is normal active-close churn</strong>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tcp-flow-control-rto-nagle',
      number: '4.2.2',
      title: 'Flow Control, Adaptive RTO, SACK & The 40 ms Nagle Trap',
      depth: 'internals',
      summary:
        'Breaking the 64 KiB rwnd wall with Window Scaling, Zero-Window Probes & Silly Window Syndrome, Jacobson & Karels (1988) EWMA RTO + worked numeric trace & Karn’s Algorithm, Fast Retransmit + SACK, the 40 ms Nagle + Delayed ACK deadlock, and a POSIX Socket control bridge.',
      prerequisites: [
        'TCP Header & Options (Section 4.2.1)',
        'Sliding Window ARQ (Section 4.1.2)',
        'BDP & RTT (Ch 1)',
      ],
      terms: [
        'Flow Control (rwnd)',
        'Window Scaling',
        'Zero-Window Probe',
        'Silly Window Syndrome',
        'SRTT',
        'RTTVAR',
        'RTO',
        "Karn's Algorithm",
        'Fast Retransmit',
        'SACK',
        "Nagle's Algorithm",
        'Delayed ACK',
        'TCP_NODELAY',
        'TCP_QUICKACK',
        'TCP_CORK',
      ],
      slides: [
        {
          id: 'flow-control-rwnd',
          title: 'Flow Control (rwnd), Window Scaling & Silly Window Syndrome',
          subtitle:
            'Protecting the receiver’s memory buffer from a faster sender—and why a 16-bit header field stalls 10 Gbps links without Window Scaling.',
          tag: 'Flow Control',
          fragments: 3,
          takeaway:
            'Flow control (rwnd) prevents overflowing the receiver’s socket buffer; RFC 7323 Window Scaling breaks the 64 KiB cap so high-BDP paths can reach line rate.',
          terms: ['Flow Control (rwnd)', 'Window Scaling', 'Zero-Window Probe', 'Silly Window Syndrome'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FlowControlBufferSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Breaking the 64 KiB Wall (Window Scale)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Unscaled 16-bit <span className="mono">rwnd ≤ 65,535 B</span> caps a 50 ms link at{' '}
                      <span className="mono">65,535 B / 0.05 s ≈ 10.5 Mbps</span> (0.1% of 10 Gbps!). <strong>RFC 7323 Window Scaling</strong> shifts <span className="mono">rwnd</span> left by <MathFormula tex="S \in [0..14]" /> (up to <strong>1 GiB</strong>)—negotiated <em>only in SYN</em>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Zero-Window Probes (Persist Timer)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If the receiver’s app stops calling <span className="mono">read()</span>, it advertises{' '}
                      <span className="mono">rwnd = 0</span>. Because a later pure-ACK window update can be dropped, the sender runs a <strong>Persist Timer</strong> sending 1-byte probes so the flow never deadlocks.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Silly Window Syndrome (SWS)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Advertising 1-byte openings wastes 40 B of headers per 1 B of payload. <strong>Clark’s Solution</strong> (receiver waits until <MathFormula tex="\ge \min(\text{MSS}, \frac{1}{2}\text{RcvBuf})" /> is free) + sender-side small-write coalescing (<em>Nagle’s Algorithm</em>, upcoming) stop tiny-segment storms.
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.78rem', padding: '0.48rem 0.8rem' }}>
                <div>
                  <strong>Worked BDP → Window Scale Sizing (10 Gbps × 50 ms):</strong>{' '}
                  <span className="mono">BDP = 10¹⁰ bps × 0.05 s = 62.5 MB</span>. Set{' '}
                  <span className="mono">SO_RCVBUF ≥ 64 MiB</span> and negotiate shift <span className="mono">S = 10</span>{' '}
                  (<span className="mono">2¹⁰ = 1024</span>): receiver puts{' '}
                  <span className="mono">hdr_win = 62,500,000 &gt;&gt; 10 = 61,035</span> (fits in 16 bits!), and sender
                  computes <span className="mono">rwnd = 61,035 × 1024 ≈ 62.5 MB</span>!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Do not confuse <strong>Flow Control</strong> (this chapter) with <strong>Congestion Control</strong>{' '}
                (Chapter 5):
              </p>
              <ul>
                <li>
                  <strong>Flow Control (<span className="mono">rwnd</span>):</strong> End-to-end backpressure from the{' '}
                  <em>receiver’s kernel buffer</em> so a fast sender does not overwrite unread bytes when the receiving
                  process is slow.
                </li>
                <li>
                  <strong>Congestion Control (<span className="mono">cwnd</span>, Ch 5):</strong> Sender-side rate
                  adaptation to avoid overflowing <em>intermediate router queues</em>. In Chapter 5 we will see that the
                  sender’s true flight limit is <span className="mono">min(rwnd, cwnd)</span>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Mid-Stream Packet Captures & Window Scaling">
                Because the Window Scale shift factor <MathFormula tex="S" /> is carried <em>exclusively</em> in the{' '}
                <span className="mono">SYN</span> and <span className="mono">SYN-ACK</span> segments, if you start{' '}
                <span className="mono">tcpdump</span>/Wireshark <em>after</em> the handshake, Wireshark displays raw
                unscaled 16-bit window numbers—making a healthy 4 MiB receive window look like a tiny 32 KiB bottleneck!
                Similarly, a broken legacy firewall that strips TCP Options from SYN silently caps throughput to 64 KiB /
                RTT.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 7323 — TCP Extensions for High Performance',
              authors: 'D. Borman, R. Braden, V. Jacobson, R. Scheffenegger',
              venue: 'IETF',
              year: 2014,
            },
          ],
        },
        {
          id: 'rtt-rto-derivation',
          title: 'Adaptive RTT Estimation & RTO: Jacobson & Karels (1988)',
          subtitle:
            'Setting the Retransmission Timeout too short triggers spurious retransmissions; too long stalls loss recovery. Variance is the secret.',
          tag: 'RTO Math',
          fragments: 1,
          takeaway:
            'RTO = SRTT + 4·RTTVAR adapts to both mean latency and queueing jitter using integer Exponentially Weighted Moving Average (EWMA) bit-shifts—while Karn’s Algorithm skips ambiguous retransmits.',
          terms: ['SRTT', 'RTTVAR', 'RTO', "Karn's Algorithm"],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Jacobson & Karels (SIGCOMM 1988) / RFC 6298 Adaptive RTO"
                steps={[
                  {
                    label: 'Initialization on first RTT measurement R',
                    tex: '\\text{SRTT} \\leftarrow R, \\qquad \\text{RTTVAR} \\leftarrow \\frac{R}{2}',
                    note: 'Seed the smoothed RTT estimate and initial mean deviation from the first clean sample (usually the SYN/SYN-ACK RTT).',
                  },
                  {
                    label: 'Mean Deviation / Jitter Update (Exponentially Weighted Moving Average, β = 1/4)',
                    tex: '\\text{RTTVAR} \\leftarrow (1 - \\beta)\\,\\text{RTTVAR} + \\beta\\,|\\text{SRTT} - R| \\qquad (\\beta = \\tfrac{1}{4})',
                    note: 'EWMA weights the newest error by β while decaying older samples exponentially as (1 − β)ⁿ—tracking jitter cheaply without square roots.',
                  },
                  {
                    label: 'Smoothed RTT Update (EWMA with α = 1/8)',
                    tex: '\\text{SRTT} \\leftarrow (1 - \\alpha)\\,\\text{SRTT} + \\alpha\\,R \\qquad (\\alpha = \\tfrac{1}{8})',
                    note: 'Both α = 1/8 (>> 3) and β = 1/4 (>> 2) compile to pure integer bit-shifts in C.',
                  },
                  {
                    label: 'Retransmission Timeout (RTO) & Exponential Backoff',
                    tex: '\\text{RTO} = \\max\\!\\big(\\text{RTO}_{\\min},\\; \\text{SRTT} + 4 \\cdot \\text{RTTVAR}\\big), \\qquad \\text{on timeout: } \\text{RTO} \\leftarrow 2 \\cdot \\text{RTO}',
                    note: 'Linux sets RTO_min = 200 ms (RFC 6298 recommends 1 s). Consecutive timeouts double RTO up to net.ipv4.tcp_retries2 (15 → ~13–30 min blackhole hang unless TCP_USER_TIMEOUT is set!).',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.82rem' }}>
                  <div>
                    <strong>Karn’s Algorithm (1987) — Retransmission Ambiguity:</strong> If a segment is retransmitted and
                    an ACK arrives, was it acknowledging the <em>original</em> transmission (huge RTT) or the{' '}
                    <em>retransmission</em> (tiny RTT)? <strong>Rule:</strong> Never update <span className="mono">SRTT</span>{' '}
                    from retransmitted segments (unless RFC 7323 Timestamps <span className="mono">TSval/TSecr</span>{' '}
                    unambiguously tag which copy was ACKed!).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step <strong>Jacobson &amp; Karels (1988) / RFC 6298</strong> derivation above—and notice
                why original RFC 793 (<span className="mono">RTO = 2 × SRTT</span>) triggered the 1986 Internet Congestion
                Collapse (Chapter 5): once a router queue nears 70–80% load, RTT <em>variance</em> spikes far faster than
                mean RTT, causing fixed <span className="mono">2 × SRTT</span> timers to fire prematurely and flood the
                network with duplicates.
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Initialize):</strong> The very first clean RTT sample <MathFormula tex="R" /> (usually from
                  the <span className="mono">SYN / SYN-ACK</span> handshake) seeds <MathFormula tex="\text{SRTT} \leftarrow R" />{' '}
                  and sets a wide initial jitter estimate <MathFormula tex="\text{RTTVAR} \leftarrow R/2" />.
                </li>
                <li>
                  <strong>Step 2 (Update Jitter First):</strong> <span className="mono">RTTVAR</span> blends 75% of its
                  prior estimate with 25% (<MathFormula tex="\beta = 1/4" />) of the current prediction error{' '}
                  <MathFormula tex="|\text{SRTT} - R|" /> using an EWMA (Exponentially Weighted Moving Average)—updating{' '}
                  <span className="mono">RTTVAR</span> <em>before</em> <span className="mono">SRTT</span> shifts so the
                  error term reflects the surprise accurately.
                </li>
                <li>
                  <strong>Step 3 (Update Mean):</strong> <span className="mono">SRTT</span> blends 87.5% prior mean with
                  12.5% (<MathFormula tex="\alpha = 1/8" />) of the new sample <MathFormula tex="R" />.
                </li>
                <li>
                  <strong>Step 4 (Compute RTO &amp; Backoff):</strong> <span className="mono">RTO</span> adds{' '}
                  <span className="mono">4 × RTTVAR</span> of safety headroom on top of <span className="mono">SRTT</span>{' '}
                  (clamped at <span className="mono">RTO_min = 200 ms</span> on Linux) and doubles on consecutive timeouts.
                  Under <strong>Karn’s Algorithm</strong>, ambiguous ACKs from retransmitted segments never update{' '}
                  <span className="mono">SRTT</span> unless RFC 7323 <span className="mono">TSval/TSecr</span> timestamps
                  tag which transmission was ACKed.
                </li>
              </ol>
              <Callout kind="research" title="Kernel-Friendly Fixed-Point Math">
                Jacobson specifically chose <MathFormula tex="\alpha = \frac{1}{8}" />,{' '}
                <MathFormula tex="\beta = \frac{1}{4}" />, and mean absolute deviation{' '}
                <MathFormula tex="|\text{SRTT} - R|" /> instead of standard deviation so the entire RTT estimator runs in
                a handful of integer additions and right-shifts (<span className="mono">&gt;&gt; 3</span>,{' '}
                <span className="mono">&gt;&gt; 2</span>) inside the kernel <span className="mono">softirq</span>{' '}
                (deferred network-interrupt) path with zero floating-point (FPU) CPU register saves!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Congestion Avoidance and Control',
              authors: 'V. Jacobson, M. J. Karels',
              venue: 'ACM SIGCOMM',
              year: 1988,
            },
            {
              label: 'Improving Round-Trip Time Estimates in Reliable Transport Protocols',
              authors: 'P. Karn, C. Partridge',
              venue: 'ACM SIGCOMM',
              year: 1987,
            },
            {
              label: 'RFC 6298 — Computing TCP’s Retransmission Timer',
              authors: 'V. Paxson, M. Allman, J. Chu, M. Sargent',
              venue: 'IETF',
              year: 2011,
            },
          ],
        },
        {
          id: 'rtt-rto-worked-trace',
          title: 'Worked RTO Calculation: Surviving a Queueing Jitter Spike',
          subtitle:
            'Step 3 real RTT samples (100 ms → 100 ms → 220 ms spike) through Jacobson/Karels vs. legacy RFC 793 (2·SRTT).',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'When RTT jumps from 100 ms to 220 ms, legacy 2·SRTT misfires a spurious timeout at 200 ms and barely moves to 230 ms—while SRTT + 4·RTTVAR absorbs the spike and jumps safely to 347.5 ms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                  Step-by-Step Numeric Trace{' '}
                  <span style={{ textTransform: 'none' }}>(α = 1/8, β = 1/4, Linux RTO_min = 200 ms)</span>
                </div>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '0.79rem',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Sample R</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>|SRTT − R|</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>RTTVAR</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>SRTT</th>
                      <th style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)' }}>RFC 6298 RTO</th>
                      <th style={{ padding: '0.4rem 0.45rem', color: 'var(--danger)' }}>Legacy 2·SRTT</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.48rem 0.45rem', fontWeight: 700 }}>R₁ = 100 ms (init)</td>
                      <td style={{ padding: '0.48rem 0.45rem', color: 'var(--text-muted)' }}>—</td>
                      <td style={{ padding: '0.48rem 0.45rem' }}>100 / 2 = <strong>50.0</strong></td>
                      <td style={{ padding: '0.48rem 0.45rem' }}><strong>100.0</strong></td>
                      <td style={{ padding: '0.48rem 0.45rem', color: 'var(--ok)', fontWeight: 750 }}>100 + 4(50) = 300 ms</td>
                      <td style={{ padding: '0.48rem 0.45rem', color: 'var(--text-secondary)' }}>200 ms</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.48rem 0.45rem', fontWeight: 700 }}>R₂ = 100 ms (steady)</td>
                      <td style={{ padding: '0.48rem 0.45rem' }}>0 ms</td>
                      <td style={{ padding: '0.48rem 0.45rem' }}>¾(50)+¼(0) = <strong>37.5</strong></td>
                      <td style={{ padding: '0.48rem 0.45rem' }}>⅞(100)+⅛(100) = <strong>100.0</strong></td>
                      <td style={{ padding: '0.48rem 0.45rem', color: 'var(--ok)', fontWeight: 750 }}>100 + 4(37.5) = 250 ms</td>
                      <td style={{ padding: '0.48rem 0.45rem', color: 'var(--danger)', fontWeight: 700 }}>200 ms (fragile!)</td>
                    </tr>
                    <tr style={{ background: 'var(--warn-soft)' }}>
                      <td style={{ padding: '0.48rem 0.45rem', fontWeight: 750, color: 'var(--warn)' }}>R₃ = 220 ms (SPIKE!)</td>
                      <td style={{ padding: '0.48rem 0.45rem', fontWeight: 700 }}>120 ms</td>
                      <td style={{ padding: '0.48rem 0.45rem' }}>¾(37.5)+¼(120) = <strong>58.1</strong></td>
                      <td style={{ padding: '0.48rem 0.45rem' }}>⅞(100)+⅛(220) = <strong>115.0</strong></td>
                      <td style={{ padding: '0.48rem 0.45rem', color: 'var(--ok)', fontWeight: 800 }}>115 + 4(58.1) = 347.5 ms ✓</td>
                      <td style={{ padding: '0.48rem 0.45rem', color: 'var(--danger)', fontWeight: 800 }}>230 ms (FIRED at 200!)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.8rem', padding: '0.58rem 0.85rem' }}>
                    <div>
                      <strong>Why 1986 TCP Collapsed (Legacy 2·SRTT):</strong> At <span className="mono">t = 200 ms</span>,
                      before the 220 ms packet even returned, legacy TCP falsely timed out and injected a duplicate copy
                      into the congested queue—and after updating, <span className="mono">230 ms</span> is still barely
                      above 220 ms!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem', padding: '0.58rem 0.85rem' }}>
                    <div>
                      <strong>Why 4·RTTVAR Works:</strong> <span className="mono">RTO₂ = 250 ms</span> absorbed the 220 ms
                      spike with zero spurious retransmit, and <span className="mono">RTTVAR</span> immediately boosted{' '}
                      <span className="mono">RTO₃</span> by <strong>+97.5 ms</strong> to <span className="mono">347.5 ms</span>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk row-by-row through the numeric trace table above to watch how variance protects against a sudden
                queueing spike:
              </p>
              <ol>
                <li>
                  <strong>Row 1 (<span className="mono">R₁ = 100 ms</span>, init):</strong> Both algorithms start with{' '}
                  <span className="mono">SRTT = 100.0 ms</span>. RFC 6298 initializes{' '}
                  <span className="mono">RTTVAR = 100 / 2 = 50.0 ms</span>, setting a generous{' '}
                  <span className="mono">RTO = 100 + 4(50) = 300 ms</span>, whereas legacy{' '}
                  <span className="mono">2·SRTT</span> sits tightly at <span className="mono">200 ms</span>.
                </li>
                <li>
                  <strong>Row 2 (<span className="mono">R₂ = 100 ms</span>, steady):</strong> The prediction error{' '}
                  <span className="mono">|SRTT − R| = 0</span> keeps <span className="mono">SRTT = 100.0 ms</span> and
                  decays <span className="mono">RTTVAR</span> by ¾ to <span className="mono">37.5 ms</span>, giving{' '}
                  <span className="mono">RTO₂ = 250 ms</span> (vs. legacy <span className="mono">200 ms</span>).
                </li>
                <li>
                  <strong>Row 3 (<span className="mono">R₃ = 220 ms</span>, SPIKE!):</strong> While the packet is in flight
                  for 220 ms, legacy <span className="mono">2·SRTT</span> already expired at <span className="mono">200 ms</span>{' '}
                  and injected a spurious duplicate! By contrast, <span className="mono">RTO₂ = 250 ms</span> safely
                  absorbs the 220 ms arrival. Then the <span className="mono">120 ms</span> error bumps{' '}
                  <span className="mono">SRTT</span> by only <span className="mono">+15 ms</span> (to{' '}
                  <span className="mono">115.0</span>), while <span className="mono">RTTVAR</span> jumps from{' '}
                  <span className="mono">37.5</span> to <span className="mono">58.1 ms</span>—contributing{' '}
                  <span className="mono">4 × 20.6 = +82.5 ms</span> of immediate headroom and pushing{' '}
                  <span className="mono">RTO₃</span> safely to <strong>347.5 ms</strong>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'fast-retransmit-sack',
          title: 'Fast Retransmit (3 Dup ACKs) & Selective Acknowledgments (SACK)',
          subtitle:
            'Inferring packet loss in 1 RTT from incoming duplicate ACKs instead of stalling 200+ ms for RTO—and recovering multiple drops per RTT with SACK.',
          tag: 'Loss Recovery',
          fragments: 3,
          takeaway:
            '3 Duplicate ACKs trigger Fast Retransmit in ~1 RTT without waiting for RTO; RFC 2018 SACK blocks let the sender surgically refill multiple holes in a single RTT.',
          terms: ['Fast Retransmit', 'SACK'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FastRetransmitSackSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Exactly 3 Duplicate ACKs?
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      1 or 2 out-of-order arrivals might merely be benign IP packet reordering across paths. Waiting for{' '}
                      <strong>3 duplicate ACKs</strong> trades slight delay for high confidence that a segment actually dropped.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Cumulative ACK Blind Spot
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Without SACK, if <em>both</em> <span className="mono">Seq 2000</span> and{' '}
                      <span className="mono">Seq 4000</span> drop in one window, classic TCP learns about{' '}
                      <span className="mono">4000</span> only <em>after</em> <span className="mono">2000</span> is recovered—limiting recovery to 1 loss per RTT!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Surgical Multi-Loss Recovery (SACK)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Each SACK block carries <span className="mono">[Left Edge, Right Edge)</span> (8 bytes). The sender builds an exact map of gaps and retransmits <strong>every missing hole</strong> in 1 RTT with zero wasted resends.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a TCP receiver receives a segment with a sequence number higher than its expected byte, it{' '}
                <strong>immediately</strong> sends a duplicate cumulative ACK (bypassing Delayed ACK!) naming the
                missing hole. When the sender observes <strong>3 consecutive duplicate ACKs</strong> (meaning 4 total
                ACKs carrying the same <span className="mono">ack</span> number), it invokes{' '}
                <strong>Fast Retransmit</strong> before the <span className="mono">RTO</span> timer expires.
              </p>
              <p>
                With <strong>SACK (RFC 2018)</strong> enabled (default on every modern OS via{' '}
                <span className="mono">net.ipv4.tcp_sack = 1</span>), the receiver appends up to 3 contiguous received
                byte ranges (4 if TCP Timestamps are off) in the TCP Options field, ordered with the most recently
                received block first. That transforms TCP’s cumulative-ACK recovery into true Selective Repeat behavior
                without changing the 20-byte base header!
              </p>
              <Callout kind="pitfall" title="TCP SACK Panic (CVE-2019-11477) — Remote Kernel DoS">
                Complex TCP state machines are a prime kernel attack surface! In June 2019, Netflix researcher Jonathan
                Looney disclosed <strong>SACK Panic (CVE-2019-11477)</strong> affecting Linux 2.6.29–5.1: an attacker
                advertised a tiny 48-byte <span className="mono">MSS</span> during the handshake, filled the server’s
                retransmission queue, and sent crafted SACK sequences forcing Linux to coalesce{' '}
                <span className="mono">sk_buff</span> fragments until the 17-fragment counter overflowed a{' '}
                <span className="mono">u8</span>/<span className="mono">BUG_ON</span> assertion—instantly crashing the
                entire host kernel with a single remote TCP connection!
              </Callout>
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
          id: 'nagle-delayed-ack-deadlock',
          title: 'The Nagle + Delayed ACK Deadlock (40 ms on Linux)',
          subtitle:
            'Two well-intentioned optimizations collide whenever an RPC client issues two small write() calls in a row—with OS-specific Delayed ACK timers (Linux 40 ms vs. RFC 1122 < 500 ms).',
          tag: 'Production Trap',
          takeaway:
            'Nagle waits for an ACK before sending a second small write; Delayed ACK stalls the ACK (Linux TCP_DELACK_MIN = 40 ms; BSD/Windows 100–200 ms; RFC 1122 bound < 500 ms) unless TCP_NODELAY is set.',
          terms: ["Nagle's Algorithm", 'Delayed ACK', 'TCP_NODELAY'],
          visual: (
            <SequenceDiagram
              title="write(header) + write(body) Stalling 40 ms on Linux (100–200 ms on BSD/Windows)"
              actors={[
                { id: 'cli', label: 'RPC Client', sublabel: 'Nagle ON (default)' },
                { id: 'srv', label: 'RPC Server', sublabel: 'Linux DelACK = 40 ms' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'srv',
                  label: 'write(header, 64 B) → Sends Seg 1 (seq = 1..64, len = 64 B)',
                  detail:
                    'No unACKed data is in flight yet, so Nagle allows Seg 1 (64 B < MSS; first data byte after SYN is seq=1) to be transmitted immediately.',
                  cost: 't = 0.0 ms',
                },
                {
                  from: 'cli',
                  to: 'cli',
                  label: 'write(body, 200 B) → NAGLE HOLDS Seg 2!',
                  detail:
                    'Client calls write(body, 200 B) 5 µs later. Nagle sees: (1) unACKed data in flight (Seg 1) AND (2) queued bytes (200 B) < MSS (1460 B). Nagle refuses to transmit until Seg 1 is ACKed!',
                  cost: 't = 0.01 ms',
                  kind: 'fault',
                },
                {
                  from: 'srv',
                  to: 'srv',
                  label: 'Server receives Seg 1 → DELAYED ACK HOLDS ACK!',
                  detail:
                    'Server has only the 64 B header—it cannot compute the RPC reply until the 200 B body arrives! Meanwhile, Server’s TCP stack holds the bare ACK for 40 ms hoping to piggyback it on the RPC response.',
                  cost: 'DEADLOCK (40 ms!)',
                  kind: 'fault',
                },
                {
                  from: 'srv',
                  to: 'cli',
                  label: '40 ms timer expires → Server sends bare ACK(65)',
                  detail:
                    'After wasting 40 ms doing nothing on a 0.2 ms LAN, Linux’s TCP_DELACK_MIN (40 ms) timer finally fires and ACKs bytes 1..64 (next expected byte = 65).',
                  cost: 't = 40.1 ms',
                  kind: 'return',
                },
                {
                  from: 'cli',
                  to: 'srv',
                  label: 'Nagle unblocks → Sends Seg 2 (200 B) → Server replies!',
                  detail:
                    'FIX: Set setsockopt(fd, IPPROTO_TCP, TCP_NODELAY, 1) to disable Nagle, OR coalesce header + body in one writev() (scatter-gather single-syscall I/O)!',
                  cost: 't = 40.3 ms',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Few TCP interactions have burned more production engineering hours than the collision between{' '}
                <strong>Nagle’s Algorithm (RFC 896, 1984)</strong> and <strong>Delayed ACKs (RFC 1122, 1989)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Nagle’s Algorithm (Sender):</strong> Designed for 1980s Telnet keystrokes (1 byte payload + 40
                  byte header = 41× overhead). Rule: <em>Allow at most one small (&lt; MSS) unacknowledged segment in
                  flight at a time</em>; buffer subsequent small writes until either an ACK arrives or a full MSS
                  accumulates.
                </li>
                <li>
                  <strong>Delayed ACK (Receiver — OS Constant vs. RFC 1122):</strong> RFC 1122 §4.2.3.2
                  merely mandates a bound of <strong>&lt; 500 ms</strong> (and ACKing at least every 2nd full
                  segment). Individual OSes choose different defaults: <strong>40 ms</strong> is specifically{' '}
                  <strong>Linux’s <code>TCP_DELACK_MIN</code></strong> constant, whereas BSD/macOS and
                  Windows default to <strong>100–200 ms</strong>!
                </li>
              </ul>
              <Callout kind="production" title="Always Set TCP_NODELAY on Interactive RPC / DB / HTTP Sockets">
                Whenever a client performs a <strong>write–write–read</strong> pattern (e.g., writing an HTTP header
                buffer then a JSON body, or a length prefix then a Protobuf payload), Nagle and Delayed ACK enter a
                temporary deadlock of 40 ms on <em>every single request</em>! Setting{' '}
                <span className="mono">TCP_NODELAY = 1</span> (which Go’s <span className="mono">net</span> package,
                gRPC, PostgreSQL libpq, Redis, and HFT gateways all enable by default) eliminates the stall immediately.
                Better yet, combine <span className="mono">TCP_NODELAY</span> with application-level buffering or{' '}
                <span className="mono">writev()</span> scatter-gather I/O so headers and bodies leave in one packet. For
                HFT / ultra-low-latency Linux servers, also know receiver-side{' '}
                <span className="mono">TCP_QUICKACK</span> (bypasses Delayed ACK—note Linux resets it after each read!)
                and sender-side <span className="mono">TCP_CORK</span> / <span className="mono">MSG_MORE</span> (holds
                partial frames explicitly until uncorked, e.g., HTTP headers + <span className="mono">sendfile()</span>).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 896 — Congestion Control in IP/TCP Internetworks (Nagle)',
              authors: 'J. Nagle',
              venue: 'IETF',
              year: 1984,
            },
            {
              label: 'RFC 1122 — Requirements for Internet Hosts (Delayed ACK)',
              authors: 'R. Braden',
              venue: 'IETF',
              year: 1989,
            },
          ],
        },
        {
          id: 'posix-socket-bridge',
          title: 'POSIX Socket Bridge: Kernel Queues & Low-Latency TCP Options',
          subtitle:
            'How user-space syscalls (socket, listen, setsockopt) directly steer Linux’s TCP state machine and packet scheduling.',
          tag: 'Kernel API',
          fragments: 2,
          takeaway:
            'Know the exact split: listen(backlog)/somaxconn govern Accept-queue capacity, TCP_NODELAY disables sender Nagle, TCP_QUICKACK disables receiver Delayed ACK, TCP_CORK batches frames, and TCP_DEFER_ACCEPT filters empty connections.',
          terms: ['TCP_QUICKACK', 'TCP_CORK'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. socket() / listen(fd, backlog) &amp; somaxconn
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <span className="mono">listen()</span> transitions the socket to <span className="mono">LISTEN</span>{' '}
                      and allocates the <strong>SYN Queue</strong> (<span className="mono">tcp_max_syn_backlog</span>) +{' '}
                      <strong>Accept Queue</strong> capped at <span className="mono">min(backlog, net.core.somaxconn)</span>.
                      Pair with Linux’s <span className="mono">epoll</span> event loop and non-blocking{' '}
                      <span className="mono">accept4()</span> (which pops completed sockets without blocking the worker
                      and sets non-blocking flags atomically in one syscall).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. TCP_NODELAY vs. TCP_QUICKACK
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong><span className="mono">TCP_NODELAY</span> (Sender):</strong> Persistent; disables Nagle
                      so small writes flush immediately.<br />
                      <strong><span className="mono">TCP_QUICKACK</span> (Receiver):</strong> Disables Linux’s 40 ms
                      Delayed ACK—<em>non-persistent</em> (kernel re-arms Delayed ACK automatically, so HFT loops re-set
                      it after <span className="mono">recv()</span>!).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. TCP_CORK / MSG_MORE (Explicit Batching)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Holds partial segments (up to 200 ms safety timeout) until full MSS or explicitly uncorked—ideal
                      for NGINX combining an HTTP response header with a zero-copy <span className="mono">sendfile()</span>{' '}
                      body (which streams file page-cache bytes straight to the NIC buffer inside the kernel without
                      copying to user space) into full 1460 B frames!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      4. TCP_DEFER_ACCEPT (Filter Empty Handshakes)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instructs Linux to keep a newly handshaked connection <em>out</em> of the{' '}
                      <span className="mono">accept()</span> queue until the client sends its first application payload
                      bytes (e.g., TLS ClientHello / HTTP GET)—saving worker wakeups against idle-socket DoS!
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.8rem', padding: '0.52rem 0.85rem' }}>
                <div>
                  <strong>Inside the Linux Kernel:</strong> Every <span className="mono">setsockopt()</span> above mutates
                  fields in <span className="mono">struct tcp_sock</span> (the kernel’s per-connection state struct holding{' '}
                  <span className="mono">rwnd</span>, <span className="mono">SRTT</span>, and pacing flags), while{' '}
                  <span className="mono">epoll_wait()</span> sleeps a server thread until{' '}
                  <span className="mono">sk_receive_queue</span> (incoming arrived segments waiting for{' '}
                  <span className="mono">read()</span>) or the Accept Queue becomes non-empty.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four cards and kernel summary above to see how user-space POSIX syscalls directly steer
                the kernel TCP engine:
              </p>
              <ul>
                <li>
                  <strong>Connection Ingestion (Card 1 &amp; Card 4):</strong> <span className="mono">listen()</span> sizes
                  the SYN and Accept queues, while <span className="mono">epoll_wait()</span> + non-blocking{' '}
                  <span className="mono">accept4()</span> drain ready sockets out of the kernel without thread-per-connection
                  overhead. Adding <span className="mono">TCP_DEFER_ACCEPT</span> prevents empty half-idle sockets from
                  waking workers until real request bytes arrive in <span className="mono">sk_receive_queue</span>.
                </li>
                <li>
                  <strong>Wire Pacing Controls (Card 2 &amp; Card 3):</strong> <span className="mono">TCP_NODELAY</span> and{' '}
                  <span className="mono">TCP_CORK</span> are mutually exclusive sender-side styles stored in{' '}
                  <span className="mono">struct tcp_sock</span> (flush immediately vs. pack headers + zero-copy{' '}
                  <span className="mono">sendfile()</span> into full MSS frames), whereas{' '}
                  <span className="mono">TCP_QUICKACK</span> acts on the receiver side as a one-shot hint that Linux
                  resets during subsequent ACK processing.
                </li>
              </ul>
              <Callout kind="production" title="Database Connection Poolers & Silent Cloud NLB/NAT Idle Timeouts">
                In production cloud architectures (AWS NLB 350 s idle timeout, NAT Gateway 350 s, GCP Cloud NAT),
                intermediate L4 load balancers silently evict idle flow entries <strong>without sending RST or FIN</strong>.
                Database connection poolers like <strong>PgBouncer</strong> and <strong>ProxySQL</strong> keep warm
                backend pools open for minutes or hours—so when traffic spikes after a quiet window, dozens of pooled
                sockets turn out to be <em>half-open zombies</em>, causing sudden query-timeout storms and cascading
                retries! <strong>Fix:</strong> Enable <span className="mono">SO_KEEPALIVE</span> with aggressive probe
                intervals (<span className="mono">TCP_KEEPIDLE = 60 s</span>, <span className="mono">TCP_KEEPINTVL = 10 s</span>,{' '}
                <span className="mono">TCP_KEEPCNT = 3</span>) strictly <em>below</em> the cloud LB’s 350 s cutoff so
                keepalive probes refresh healthy NAT/NLB mappings and evict dead backends in ~90 s instead of Linux’s
                default 2 hours!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-internals-nagle-rto',
          title: 'Retrieval Check: The 40.2 ms Latency Floor on a 0.2 ms LAN',
          subtitle: 'Spot a classic TCP socket-option bug from latency & throughput telemetry alone.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A C++ microservice sends sequential 180-byte binary RPCs over a 0.2 ms Linux datacenter LAN by calling `write(fd, &hdr, 16)` followed immediately by `write(fd, payload, 164)`. Packet loss is 0.00%, CPU is 3%, yet throughput is locked at exactly 24.8 RPCs/sec (p50 = p99 = 40.2 ms)."
              prompt="What explains the eerie 40.2 ms per-RPC floor, and what is the cleanest fix?"
              options={[
                {
                  id: 'a',
                  label: 'Nagle + Linux 40 ms Delayed ACK deadlock — enable TCP_NODELAY (or use writev)',
                  detail: '1,000 ms / 40.2 ms ≈ 24.8 RPCs/s—exact fingerprint of write-write-read under Nagle + Delayed ACK.',
                },
                {
                  id: 'b',
                  label: 'Linux TCP_RTO_MIN is firing every 40 ms due to Karn’s timestamp filtering',
                  detail: 'Linux TCP_RTO_MIN is 200 ms, and packet loss is 0.00%.',
                },
                {
                  id: 'c',
                  label: 'Window Scaling was stripped by a middlebox, capping rate at 64 KiB/RTT',
                  detail: '64 KiB / 0.2 ms would allow >2.5 Gbps, not 24.8 RPCs/s.',
                },
                {
                  id: 'd',
                  label: 'Receiver SO_RCVBUF hit zero bytes, triggering 40 ms Zero-Window Probes',
                  detail: '180-byte sequential RPCs cannot fill a multi-kilobyte receive buffer.',
                },
              ]}
              correctId="a"
              explanation="Two consecutive sub-MSS write() calls followed by waiting for a reply is the textbook write-write-read Nagle + Delayed ACK deadlock! Seg 1 (16 B) goes out, Nagle holds Seg 2 (164 B) waiting for ACK, and the Linux server holds its ACK for TCP_DELACK_MIN (40 ms) waiting to compute a reply it cannot start without Seg 2. Enabling TCP_NODELAY (or issuing one writev() syscall) collapses latency from 40.2 ms to ~0.2 ms—a 200× speedup!"
            />
          ),
          notes: (
            <>
              <p>
                Trace the two back-to-back syscalls step by step: (1) <span className="mono">write(fd, &amp;hdr, 16)</span>{' '}
                sends immediately because nothing is unACKed yet. (2) Microseconds later,{' '}
                <span className="mono">write(fd, payload, 164)</span> arrives in the kernel send buffer, but{' '}
                <strong>Nagle’s Algorithm</strong> refuses to send it because the 16-byte header is still unACKed and{' '}
                <span className="mono">164 B &lt; MSS (1460 B)</span>. (3) Meanwhile, the Linux server cannot reply until
                the 164-byte payload arrives, so its TCP stack holds the bare ACK until Linux’s{' '}
                <span className="mono">TCP_DELACK_MIN = 40 ms</span> timer expires!
              </p>
              <p>
                Each RPC therefore takes <span className="mono">40 ms + 0.2 ms LAN RTT = 40.2 ms</span>, locking
                throughput at <span className="mono">1,000 / 40.2 ≈ 24.8 RPCs/s</span>. Notice why the distractors fail:
                Linux <span className="mono">TCP_RTO_MIN</span> is 200 ms (and loss is 0%), unscaled 64 KiB allows{' '}
                <span className="mono">&gt;2.5 Gbps</span> over 0.2 ms, and 180-byte RPCs cannot fill{' '}
                <span className="mono">SO_RCVBUF</span>. Whenever you see a sharp latency floor at <strong>40 ms</strong>{' '}
                (Linux), <strong>100 ms</strong> (macOS/BSD), or <strong>200 ms</strong> (Windows), enable{' '}
                <span className="mono">TCP_NODELAY</span> or coalesce writes via <span className="mono">writev()</span>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tcp-sota-syn-cookies-rack-tfo',
      number: '4.2.3',
      title: 'SYN Cookies, RACK-TLP (RFC 8985) & TCP’s Structural Ceiling',
      depth: 'sota',
      summary:
        'Stateless cryptographic SYN Cookies against SYN floods, replacing brittle 3-Dup-ACK counting with time-based RACK-TLP, TCP Fast Open (TFO), and why TCP Head-of-Line blocking motivates Chapter 6 QUIC.',
      prerequisites: [
        '3-Way Handshake & ISN Randomization (Section 4.2.1)',
        'Fast Retransmit, SACK & Adaptive RTO (Section 4.2.2)',
      ],
      terms: [
        'SYN Flood',
        'SYN Cookies',
        'RACK-TLP (RFC 8985)',
        'Tail Loss Probe (TLP)',
        'TCP Fast Open (TFO)',
        'Head-of-Line (HoL) Blocking',
      ],
      slides: [
        {
          id: 'syn-flood-cookies',
          title: 'SYN Floods & Stateless SYN Cookies',
          subtitle:
            'How Bernstein & Schenk eliminated kernel memory allocation during TCP handshakes by hiding state inside a cryptographic ISN.',
          tag: 'Security SOTA',
          takeaway:
            'SYN Cookies turn a stateful half-open SYN queue into a zero-memory cryptographic challenge—allocating kernel socket RAM only after a valid 3rd-leg ACK proves source IP reachability.',
          terms: ['SYN Flood', 'SYN Cookies'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SynCookieSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Linux Production Behavior (tcp_syncookies = 1)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    By default, Linux uses the normal SYN queue during peacetime (preserving full TCP options and SYN-ACK retries) and <strong>seamlessly engages SYN Cookies</strong> only when the SYN backlog overflows!
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Subtle Trade-offs &amp; Timestamp Extension
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Because zero state is kept, the server cannot retransmit a lost <span className="mono">SYN-ACK</span>. Modern Linux also packs Window Scale, SACK, and ECN flags into the lower bits of the <span className="mono">TSval</span> (TCP Timestamp Value) option so high-BDP performance survives under attack!
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>SYN Flood</strong> exploits the asymmetry of the 3-Way Handshake: sending a single 40-byte
                spoofed <span className="mono">SYN</span> costs the attacker almost nothing, yet forces a naive server to
                allocate a <span className="mono">request_sock</span> entry in its bounded half-open SYN queue (
                <span className="mono">net.ipv4.tcp_max_syn_backlog</span>) and hold it across multiple{' '}
                <span className="mono">SYN-ACK</span> retries. Once the queue fills, legitimate clients cannot connect.
              </p>
              <p>
                Invented by <strong>Daniel J. Bernstein</strong> and implemented in Linux by{' '}
                <strong>Eric Schenk</strong> (1996), <strong>SYN Cookies</strong> exploit the fact that the client must
                echo back <span className="mono">y + 1</span> in its 3rd-leg <span className="mono">ACK</span>. By making{' '}
                <span className="mono">y</span> a short-lived keyed hash of the 5-tuple, client ISN, timestamp counter{' '}
                <span className="mono">t</span> (incrementing every 64 seconds), and a 3-bit encoded MSS index, the
                server offloads connection-setup memory onto the client and the network wire itself!
              </p>
              <Callout kind="production" title="DDoS Mitigation at Edge Load Balancers (Preview Ch 9)">
                Edge proxies and eBPF/XDP scrubbers (like Cloudflare’s Gatebot / SYN Proxy) run stateless SYN-Cookie
                validation directly on the NIC driver at tens of millions of packets per second before bad traffic ever
                touches the kernel TCP stack.
              </Callout>
              <Callout kind="pitfall" title="RFC 5961 Challenge ACKs & CVE-2016-5696 Global Rate-Limit Side Channel">
                Once a connection is <span className="mono">ESTABLISHED</span> (e.g., long-lived BGP peering sessions in
                Ch 3!), classic RFC 793 accepted any <span className="mono">RST</span> whose sequence number fell
                anywhere inside the multi-megabyte receive window—letting blind off-path attackers tear down BGP sessions
                by guessing sequence numbers. <strong>RFC 5961</strong> hardens TCP so an in-window{' '}
                <span className="mono">RST</span> only tears down the socket on an <em>exact</em>{' '}
                <span className="mono">seq == RCV.NXT</span> match; otherwise the receiver sends a rate-limited{' '}
                <strong>Challenge ACK</strong> forcing the true peer to confirm before aborting! However, Linux&apos;s
                initial implementation (<strong>CVE-2016-5696</strong>) enforced a shared <em>global</em>{' '}
                <span className="mono">net.ipv4.tcp_challenge_ack_limit</span> (100/sec across all sockets), letting an
                off-path attacker probe whether guessed <span className="mono">SEQ/ACK</span> windows triggered
                Challenge ACKs by observing dips in their own probe connection&apos;s quota — recovering exact 32-bit
                sequence numbers in tens of seconds until Linux patched the limit per-connection with jitter.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 4987 — TCP SYN Flooding Attacks and Common Mitigations',
              authors: 'W. Eddy',
              venue: 'IETF',
              year: 2007,
            },
          ],
        },
        {
          id: 'rack-tlp',
          title: 'RACK-TLP (RFC 8985): Time-Based Loss Detection',
          subtitle:
            'Why modern Linux & Google replaced brittle 3-Dup-ACK packet counting with timestamp-driven RACK and Tail Loss Probes.',
          tag: 'Linux Default SOTA',
          fragments: 3,
          takeaway:
            '3-Dup-ACK counting breaks on tail losses (stalling 200+ ms for RTO) and datacenter packet reordering; RACK-TLP detects loss by elapsed transmit time and recovers tail drops in ~2 RTT.',
          terms: ['RACK-TLP (RFC 8985)', 'Tail Loss Probe (TLP)'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <RackTlpTimelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.25rem' }}>
                      RACK Loss Criterion (RFC 8985 §6.2 / §7.2)
                    </div>
                    <MathFormula
                      display
                      tex="\text{now} - A.\text{xmit\_ts} \ge \text{RACK.rtt} + W_{\text{reorder}} \;\iff\; B.\text{xmit\_ts} - A.\text{xmit\_ts} \ge W_{\text{reorder}}"
                    />
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <span className="mono">RACK.rtt</span> is the RTT of the most recently ACKed/SACKed packet{' '}
                      <span className="mono">B</span> (<em>never</em> <span className="mono">RTT_min</span>, which would
                      misfire under queueing delay!). <span className="mono">RTT_min</span> sizes only{' '}
                      <MathFormula tex="W_{\text{reorder}} = \frac{1}{4}\text{RTT}_{\min}" />.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      TLP Probe Timeout (PTO) &amp; FlightSize == 1 Nuance
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      When <span className="mono">FlightSize &gt; 1</span>, TLP arms a <strong>Probe Timeout</strong>{' '}
                      <span className="mono">PTO = max(2·SRTT, 10 ms)</span> and retransmits the last unACKed segment.
                      When <span className="mono">FlightSize == 1</span> (a lone tail segment), RFC 8985 §7.3 sets{' '}
                      <span className="mono">PTO = max(2·SRTT, 1.5·SRTT + WCDelAckT)</span> (adding worst-case Delayed
                      ACK time <span className="mono">WCDelAckT</span>) so a receiver’s Delayed ACK doesn’t trigger a
                      spurious probe!
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={3}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.79rem', padding: '0.48rem 0.8rem' }}>
                  <div>
                    <strong>Unified Recovery:</strong> RACK timestamps <em>retransmissions</em> identically to original
                    transmissions (so even a lost retransmit recovers in ~1 RTT instead of stalling for RTO!) and is now
                    default across Linux (<span className="mono">tcp_recovery = 1</span>) and QUIC.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                For nearly 30 years, TCP loss detection assumed that packets arrive largely in order and flows are long
                bulk transfers—assumptions shattered by modern microservice RPCs (typically 1–4 packets) and multi-path
                ECMP datacenter fabrics.
              </p>
              <p>
                <strong>RACK-TLP (RFC 8985)</strong>—designed by Yuchung Cheng, Neal Cardwell, Nandita Dukkipati, and
                Priyaranjan Jha at Google and enabled by default in Linux (<span className="mono">net.ipv4.tcp_recovery = 1</span>)
                and QUIC—replaces sequence-count heuristics with a unified <strong>time-based</strong> model:
              </p>
              <ul>
                <li>
                  <strong>Recovers lost retransmissions too:</strong> Classic 3-Dup-ACK couldn’t fast-retransmit a{' '}
                  <em>retransmitted</em> packet that dropped a second time; RACK timestamps retransmissions identically
                  to originals and recovers them in ~1 RTT!
                </li>
                <li>
                  <strong>Tail Loss Probe (TLP):</strong> Eliminates up to ~90% of tail-loss RTOs on short HTTP/RPC
                  responses by probing after <span className="mono">max(2 × SRTT, 10 ms)</span> when{' '}
                  <span className="mono">FlightSize &gt; 1</span>, and adding worst-case Delayed ACK time (
                  <span className="mono">WCDelAckT</span>, ~40 ms on Linux / 200 ms RFC conservative bound) when{' '}
                  <span className="mono">FlightSize == 1</span> per RFC 8985 §7.3 so a lone packet’s Delayed ACK is not
                  mistaken for a drop.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'RFC 8985 — The RACK-TLP Loss Detection Algorithm for TCP',
              authors: 'Y. Cheng, N. Cardwell, N. Dukkipati, P. Jha',
              venue: 'IETF',
              year: 2021,
            },
          ],
        },
        {
          id: 'tfo-and-hol-bridge',
          title: 'TCP Fast Open (TFO) & The Head-of-Line Blocking Ceiling',
          subtitle:
            'Shaving 1 RTT off repeat handshakes with TFO—and confronting the one TCP limitation no kernel patch can ever remove.',
          tag: 'Bridge to Ch 5 & Ch 6',
          fragments: 2,
          takeaway:
            'Even with SACK, RACK-TLP, and TFO, TCP enforces a single strictly ordered byte stream—so losing 1 packet stalls every multiplexed stream (motivating QUIC over UDP in Ch 6).',
          terms: ['TCP Fast Open (TFO)', 'Head-of-Line (HoL) Blocking'],
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.72rem 0.9rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    TCP Fast Open (TFO — RFC 7413): 0-RTT Data on Repeat Connections
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    On the first connection, the server issues an encrypted <strong>TFO Cookie</strong> (a{' '}
                    <strong>Message Authentication Code (MAC)</strong> of the client IP—not an L2 Ethernet MAC!)
                    in a TCP Option. On subsequent connections, the client attaches the cookie <em>plus its HTTP GET /
                    TLS ClientHello payload inside the initial <span className="mono">SYN</span> packet</em>—saving 1
                    full RTT! <strong>Why TFO stalled on the open Internet (protocol ossification):</strong> rigid legacy
                    middleboxes/NATs drop SYNs carrying data or unfamiliar TCP options, and replayed SYNs restrict TFO to{' '}
                    <em>idempotent</em> requests.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <HolBlockingBridgeSvg />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>TCP Fast Open (RFC 7413)</strong> showed that TCP’s 1-RTT handshake tax can be bypassed for
                repeat peers using cryptographic cookies, but its deployment uncovered an even deeper constraint:{' '}
                <strong>protocol ossification</strong>. Millions of home routers, firewalls, and carrier NATs inspect
                plaintext TCP headers and silently drop packets containing unfamiliar TCP options or data-bearing SYNs.
              </p>
              <p>
                Worse, TCP’s core abstraction—a <strong>single, strictly ordered byte stream</strong>—causes{' '}
                <strong>Transport Head-of-Line (HoL) Blocking</strong> whenever an application (such as HTTP/2)
                multiplexes independent logical requests onto one TCP socket. If a single packet belonging to Stream A is
                dropped, the kernel receives and ACKs Stream B and Stream C’s segments cleanly, yet{' '}
                <em>cannot expose them to <span className="mono">read()</span></em> until Stream A’s hole is filled.
              </p>
              <Callout kind="invariant" title="Where We Go Next (Chapters 5 & 6)">
                We have now solved <em>reliable, flow-controlled delivery</em> between two hosts. Two huge questions
                remain:
                <ol style={{ marginTop: '0.35rem', marginBottom: 0 }}>
                  <li>
                    <strong>Chapter 5 (Congestion Control):</strong> How does TCP choose how fast to send so millions of
                    flows share Internet router buffers fairly without collapsing the network (<span className="mono">cwnd</span>,
                    AIMD, CUBIC, BBR, ECN)?
                  </li>
                  <li>
                    <strong>Chapter 6 (DNS, TLS 1.3, HTTP/2 &amp; QUIC):</strong> How does <strong>QUIC (HTTP/3)</strong>{' '}
                    escape middlebox ossification and eliminate TCP Head-of-Line blocking by rebuilding multi-stream
                    reliability and TLS 1.3 encryption directly on top of UDP?
                  </li>
                </ol>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 7413 — TCP Fast Open',
              authors: 'Y. Cheng, J. Chu, S. Radhakrishnan, A. Jain',
              venue: 'IETF',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-sota-loss',
          title: 'Retrieval Check: Tail Loss on a 2-Packet Microservice RPC',
          subtitle: 'Compare classic 3-Dup-ACK TCP against modern RACK-TLP (RFC 8985).',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A backend service sends a 3-packet gRPC response (Pkt 1, Pkt 2, Pkt 3) over a 10 ms RTT path (Linux TCP_RTO_MIN = 200 ms). Pkt 1 arrives cleanly and is ACKed (leaving FlightSize = 2: Pkt 2 & Pkt 3 in flight), and Pkt 3 is dropped by a congested switch."
              prompt="How does classic 3-Dup-ACK TCP recover the tail drop (Pkt 3), and how does RACK-TLP (RFC 8985) transform the tail latency?"
              options={[
                {
                  id: 'a',
                  label: 'Classic TCP triggers Fast Retransmit in 10 ms via Dup ACKs; RACK-TLP acts the same',
                  detail: 'Pkt 1 and Pkt 2 arrived in order—they generate normal cumulative ACKs, not 3 duplicate ACKs!',
                },
                {
                  id: 'b',
                  label: 'SYN Cookies retransmit Pkt 3 statelessly in 0 RTT without any sender retransmit timer',
                  detail: 'SYN Cookies protect only the initial 3-Way Handshake against SYN floods.',
                },
                {
                  id: 'c',
                  label: 'TCP Window Scaling cuts the RTO down to 10 ms automatically on short RPC responses',
                  detail: 'Window Scaling adjusts rwnd capacity, not RTO loss timers.',
                },
                {
                  id: 'd',
                  label: 'Classic TCP stalls ≥200 ms for RTO (no trailing packets); TLP probes at ~2×SRTT',
                  detail: 'Tail Loss Probe breaks the 200 ms RTO cliff by proactively probing the tail segment (and adds WCDelAckT if FlightSize == 1).',
                },
              ]}
              correctId="d"
              explanation="Because Pkt 3 is the LAST packet of the RPC response, no subsequent packets (#4, #5, #6) exist to arrive out of order and generate 3 Duplicate ACKs! Classic TCP is completely blind to the tail drop and must wait for its full RTO timer (≥200 ms on Linux—20× the RTT!). With RACK-TLP (RFC 8985), once FlightSize > 1 (or after adding Linux's ~40 ms Delayed ACK margin WCDelAckT when FlightSize == 1), the Tail Loss Probe timer fires at ~2 × SRTT (~20 ms here; ~55 ms if FlightSize == 1) and retransmits Pkt 3—slashing tail latency far below the 200 ms RTO cliff!"
            />
          ),
          notes: (
            <>
              <p>
                Walk through why tail drops hit short microservice RPCs so harshly: here, <span className="mono">Pkt 1</span>{' '}
                arrived and was ACKed, leaving <span className="mono">FlightSize = 2</span> (<span className="mono">Pkt 2</span>{' '}
                and <span className="mono">Pkt 3</span> in flight), and <span className="mono">Pkt 3</span> (the final
                segment) dropped. Because no later packets (<span className="mono">#4, #5, #6</span>) exist behind{' '}
                <span className="mono">Pkt 3</span>, no out-of-order arrivals can generate 3 Duplicate ACKs—ruling out
                option (a). Options (b) and (c) confuse handshake DoS protection and receive-window scaling with loss
                timers.
              </p>
              <p>
                Classic TCP must therefore stall for its full <span className="mono">RTO_MIN = 200 ms</span> on Linux—a
                20× cliff over a 10 ms RTT path! Under <strong>RACK-TLP (RFC 8985 §7.3)</strong>, because{' '}
                <span className="mono">FlightSize = 2 &gt; 1</span>, the sender arms{' '}
                <span className="mono">PTO = max(2 × SRTT, 10 ms) = 20 ms</span> and probes <span className="mono">Pkt 3</span>{' '}
                in ~2 RTTs. (If only 1 lone packet remained in flight, TLP instead sets{' '}
                <span className="mono">PTO = max(2 × SRTT, 1.5 × SRTT + WCDelAckT)</span>, adding Linux’s ~40 ms
                worst-case Delayed ACK time so a normal Delayed ACK isn’t mistaken for loss.)
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
