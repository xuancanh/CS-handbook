import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { HttpQuicHolLab } from './labs/HttpQuicHolLab';

function Http11BottleneckSvg() {
  return (
    <svg
      viewBox="0 0 860 234"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="HTTP/1.1 pipelining Head-of-Line blocking versus browser 6-connection domain sharding hack"
    >
      {/* Left: HTTP/1.1 Pipelining HoL Failure */}
      <rect x="12" y="12" width="408" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="35" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. HTTP/1.1 Pipelining: Application HoL Blocking
      </text>
      <text x="28" y="51" fontSize="8.7" fill="var(--text-muted)">
        Responses MUST arrive in strict FIFO order on a single TCP connection
      </text>

      {/* Request pipe */}
      <rect x="28" y="66" width="376" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="84" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">
        Client →
      </text>
      <rect x="88" y="70" width="96" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="136" y="83" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        GET /slow-api
      </text>
      <rect x="192" y="70" width="96" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="240" y="83" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        GET /style.css
      </text>
      <rect x="296" y="70" width="98" height="20" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="345" y="83" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        GET /logo.svg
      </text>

      {/* Response pipe stalled */}
      <rect x="28" y="106" width="376" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="40" y="125" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Server ← STALLED 300 ms waiting on DB query for /slow-api!
      </text>
      <text x="40" y="141" fontSize="8.2" fill="var(--text-secondary)">
        Static style.css &amp; logo.svg are ready in RAM, but CANNOT overtake /slow-api!
      </text>

      <rect x="28" y="162" width="376" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="180" fontSize="8.2" fill="var(--text-secondary)">
        + Broken transparent proxies corrupted pipelined responses →
      </text>
      <text x="40" y="196" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Browsers permanently disabled HTTP/1.1 pipelining!
      </text>

      {/* Right: Browser 6-Connection + Domain Sharding Hack */}
      <rect x="436" y="12" width="412" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="452" y="35" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. The Workaround: 6 TCP Conns × Domain Sharding
      </text>
      <text x="452" y="51" fontSize="8.7" fill="var(--text-muted)">
        static1.site.com + static2.site.com → 12–18 parallel TCP sockets!
      </text>

      {[0, 1, 2, 3, 4, 5].map((idx) => (
        <g key={idx}>
          <rect
            x="452"
            y={62 + idx * 19}
            width="380"
            height="15"
            rx="3"
            fill={idx < 3 ? 'var(--accent-soft)' : 'var(--warn-soft)'}
            stroke={idx < 3 ? 'var(--accent-border)' : 'var(--warn-border)'}
          />
          <text
            x="464"
            y={73 + idx * 19}
            fontSize="7.9"
            fontFamily="var(--font-mono)"
            fontWeight="650"
            fill={idx < 3 ? 'var(--accent)' : 'var(--warn)'}
          >
            TCP #{idx + 1}: 3WHS + TLS 1.3 + Cold Slow Start (IW10) → 1 req at a time
          </text>
        </g>
      ))}

      <rect x="452" y="182" width="380" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="642" y="197" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--text-secondary)">
        Cost: 6× handshakes, 6× server socket RAM, 6× competing cwnd windows!
      </text>
    </svg>
  );
}

function HpackAndRapidResetSvg() {
  return (
    <svg
      viewBox="0 0 860 238"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked HTTP/2 HPACK Static and Dynamic Table compression trace alongside HTTP/2 Rapid Reset CVE-2023-44487 attack loop"
    >
      <defs>
        <marker id="rrArrDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Panel: Worked HPACK 2-Request Byte Trace */}
      <rect x="12" y="12" width="422" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="34" fontSize="10.7" fontWeight="700" fill="var(--purple)">
        1. Worked HPACK Trace (RFC 7541): 210 B → 14 B (93% Saved!)
      </text>

      <rect x="26" y="46" width="394" height="60" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="38" y="63" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Request #1 (Cold Connection — 210 B Plaintext → 62 B Wire)
      </text>
      <text x="38" y="79" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        :method: GET → Static #2 (1 B) · :scheme: https → Static #7 (1 B)
      </text>
      <text x="38" y="94" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Insert Dynamic #62 (authority), #63 (cookie=9f8a…), #64 (user-agent)
      </text>

      <rect x="26" y="116" width="394" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="133" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Request #2 (Warm Dynamic Table — 210 B Plaintext → 14 B Wire!)
      </text>
      <text x="38" y="149" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [0x82] [0x87] [0xBE=#62] [0xBF=#63] [0xC0=#64] + :path /cart (9 B)
      </text>
      <text x="38" y="164" fontSize="7.7" fill="var(--ok)">
        Exact-match table indices + fixed Huffman → zero LZ77 CRIME oracle!
      </text>

      <rect x="26" y="186" width="394" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="203" fontSize="7.8" fill="var(--text-muted)">
        Tradeoff: Dynamic Table requires strict TCP order → QUIC uses QPACK!
      </text>

      {/* Right Panel: HTTP/2 Rapid Reset (CVE-2023-44487) */}
      <rect x="448" y="12" width="400" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="464" y="34" fontSize="10.7" fontWeight="700" fill="var(--danger)">
        2. HTTP/2 Rapid Reset DDoS (CVE-2023-44487 · 398M RPS)
      </text>
      <text x="464" y="49" fontSize="8.2" fill="var(--text-muted)">
        Bypasses MAX_CONCURRENT_STREAMS = 100 by cancelling instantly!
      </text>

      <rect x="464" y="62" width="112" height="86" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="520" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Botnet Client
      </text>
      <text x="520" y="99" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 TCP socket
      </text>
      <text x="520" y="114" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0 open streams
      </text>
      <text x="520" y="131" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">
        Tiny upload BW!
      </text>

      <path d="M 576 82 L 712 82" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rrArrDanger)" />
      <text x="644" y="75" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        1. HEADERS (S1, S3, S5…)
      </text>

      <path d="M 576 120 L 712 120" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#rrArrDanger)" />
      <text x="644" y="113" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        2. RST_STREAM (1 ms later!)
      </text>
      <text x="644" y="135" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Frees slot immediately!
      </text>

      <rect x="716" y="62" width="116" height="86" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="774" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        Edge / Origin
      </text>
      <text x="774" y="99" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Parses HPACK,
      </text>
      <text x="774" y="112" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        spawns backend RPC
      </text>
      <text x="774" y="131" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        CPU 100% MELT!
      </text>

      <rect x="464" y="160" width="368" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="476" y="179" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Production Fix (Google / Cloudflare / AWS Oct 2023):
      </text>
      <text x="476" y="196" fontSize="7.8" fill="var(--text-secondary)">
        Rate-limit RST_STREAM per conn → close w/ GOAWAY(ENHANCE_YOUR_CALM)
      </text>
    </svg>
  );
}

function TcpHolWallSvg() {
  return (
    <svg
      viewBox="0 0 860 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="HTTP/2 over TCP Head-of-Line blocking stalling unrelated streams inside the kernel TCP receive buffer"
    >
      {/* Sender */}
      <rect x="10" y="14" width="184" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="102" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        HTTP/2 Server
      </text>
      <rect x="24" y="48" width="156" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="102" y="69" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Stream 1: app.js
      </text>
      <rect x="24" y="92" width="156" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="102" y="113" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
        Stream 2: style.css
      </text>
      <rect x="24" y="136" width="156" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="102" y="157" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--teal)">
        Stream 3: hero.webp
      </text>
      <text x="102" y="194" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Interleaved into 1 TCP socket
      </text>

      {/* Single Ordered TCP Pipe */}
      <rect x="212" y="38" width="388" height="146" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="406" y="58" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        ONE Ordered TCP Byte Stream (Zero Stream Awareness!)
      </text>

      {/* Packets in TCP sequence */}
      <rect x="226" y="72" width="82" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="267" y="90" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        SEQ 1000
      </text>
      <text x="267" y="106" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        S1 DROP ✕
      </text>

      <rect x="318" y="72" width="84" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="360" y="90" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        SEQ 2460
      </text>
      <text x="360" y="106" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        S2 Arrived ✓
      </text>

      <rect x="412" y="72" width="84" height="44" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="454" y="90" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        SEQ 3920
      </text>
      <text x="454" y="106" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        S3 Arrived ✓
      </text>

      <rect x="506" y="72" width="82" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="547" y="90" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        SEQ 5380
      </text>
      <text x="547" y="106" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        S2 Done ✓
      </text>

      {/* Kernel lock bar */}
      <rect x="226" y="128" width="362" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="407" y="146" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        TCP Kernel Receive Queue LOCKED Behind Missing SEQ 1000!
      </text>
      <text x="407" y="162" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        SACK tells sender not to resend SEQ 2460–5380, but recv() STILL returns 0 bytes!
      </text>

      {/* Browser */}
      <rect x="618" y="14" width="232" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="734" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Browser (User Space)
      </text>
      <rect x="632" y="54" width="204" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="734" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        app.js — STALLED (+1 RTT)
      </text>
      <rect x="632" y="98" width="204" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="734" y="120" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        style.css — INNOCENT VICTIM!
      </text>
      <rect x="632" y="142" width="204" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="734" y="164" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        hero.webp — INNOCENT VICTIM!
      </text>
      <text x="734" y="194" textAnchor="middle" fontSize="8.1" fontWeight="650" fill="var(--danger)">
        Loss &gt;2%: H/2 loses to 6× H/1.1!
      </text>
    </svg>
  );
}

function QuicStackComparisonSvg() {
  return (
    <svg
      viewBox="0 0 860 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of TCP plus TLS 1.3 plus HTTP/2 stack versus UDP plus QUIC plus HTTP/3 stack"
    >
      {/* Left: Legacy Layered Stack */}
      <rect x="14" y="12" width="398" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="213" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        HTTP/2 over TCP + TLS 1.3 (Ossified Split Stack)
      </text>

      <rect x="34" y="46" width="358" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="213" y="66" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        HTTP/2 (User Space: Multiplexed Streams + HPACK)
      </text>

      <rect x="34" y="84" width="358" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="213" y="104" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        TLS 1.3 (User Space: Encrypts HTTP/2 Payload Only)
      </text>

      <rect x="34" y="122" width="358" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="213" y="138" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        TCP (OS Kernel: Cleartext Headers, 1 Ordered Stream)
      </text>
      <text x="213" y="151" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Middleboxes inspect/rewrite SEQ, Window, Options → cannot evolve!
      </text>

      <rect x="34" y="164" width="358" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="213" y="182" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--text-muted)">
        IP (IPv4 / IPv6)
      </text>

      {/* Right: QUIC + HTTP/3 Stack */}
      <rect x="448" y="12" width="398" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="647" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        HTTP/3 over QUIC + UDP (RFC 9000 — Encrypted Transport)
      </text>

      <rect x="468" y="46" width="358" height="30" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="647" y="65" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        HTTP/3 (Thin Mapping: QPACK + Frame Semantics)
      </text>

      <rect x="468" y="82" width="358" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="647" y="100" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        QUIC (User Space: TLS 1.3 Embedded + Independent Streams)
      </text>
      <text x="647" y="114" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Encrypts Packet #, ACKs, Stream IDs, Flow Control!
      </text>
      <text x="647" y="127" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Ships at app release speed (weeks, not 10-year OS upgrades!)
      </text>

      <rect x="468" y="140" width="358" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="647" y="156" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        UDP Port 443 (Thin 8-Byte Outer Envelope NATs Pass!)
      </text>

      <rect x="468" y="168" width="358" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="647" y="184" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--text-muted)">
        IP (IPv4 / IPv6)
      </text>
    </svg>
  );
}

function Http3DiscoverySvg() {
  return (
    <svg
      viewBox="0 0 860 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="HTTP/3 discovery via Alt-Svc and DNS HTTPS records with Happy Eyeballs fallback over UDP-blocking firewalls"
    >
      <defs>
        <marker id="h3ArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="h3ArrAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="h3ArrDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top: Discovery Paths */}
      <rect x="12" y="12" width="404" height="88" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="32" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        1. Legacy: Alt-Svc (Alternative Services, Visit #2)
      </text>
      <text x="26" y="50" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Visit #1: TCP+TLS+HTTP/2 → Server replies:
      </text>
      <rect x="26" y="58" width="376" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="38" y="77" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Alt-Svc: h3=&quot;:443&quot;; ma=86400
      </text>

      <rect x="432" y="12" width="416" height="88" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="446" y="32" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        2. Modern Discovery: DNS HTTPS RR (Visit #1 QUIC!)
      </text>
      <text x="446" y="50" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Browser resolves HTTPS RR in parallel with A/AAAA:
      </text>
      <rect x="446" y="58" width="388" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="458" y="77" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        example.com. IN HTTPS 1 . alpn=&quot;h3,h2&quot; ipv4hint=...
      </text>

      {/* Bottom: Happy Eyeballs Race */}
      <rect x="12" y="112" width="836" height="104" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="134" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Happy Eyeballs Racing: Surviving Corporate Firewalls That Block UDP/443 (~3–7% of Networks)
      </text>

      {/* Browser */}
      <rect x="28" y="146" width="110" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="83" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Browser
      </text>
      <text x="83" y="184" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        t = 0 ms
      </text>

      {/* QUIC Attempt */}
      <path d="M 138 158 L 488 158" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#h3ArrDanger)" />
      <text x="150" y="150" textAnchor="start" fontSize="8" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--danger)">
        UDP/443 QUIC Initial (t = 0 ms) → Blackholed by Hotel Firewall ✕
      </text>

      {/* TCP Fallback */}
      <path d="M 138 182 L 686 182" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#h3ArrOk)" />
      <text x="150" y="199" textAnchor="start" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        TCP/443 HTTP/2 starts after ~150–300 ms head-start → Wins &amp; cancels QUIC!
      </text>

      <rect x="692" y="146" width="140" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="762" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Origin Edge
      </text>
      <text x="762" y="184" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero user failure!
      </text>
    </svg>
  );
}

function WebTransportMasqueSvg() {
  return (
    <svg
      viewBox="0 0 860 232"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="WebTransport reliable streams and unreliable datagrams plus MASQUE two-hop HTTP/3 CONNECT-UDP proxy"
    >
      {/* Left: WebTransport */}
      <rect x="12" y="12" width="404" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="36" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. WebTransport over HTTP/3 (Browser &amp; Native)
      </text>
      <text x="28" y="52" fontSize="8.5" fill="var(--text-muted)">
        Replaces WebSockets (TCP HoL) &amp; WebRTC Data Channels (heavy ICE/SDP)
      </text>

      <rect x="28" y="64" width="372" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="40" y="83" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Reliable Multiplexed Streams (QUIC Streams)
      </text>
      <text x="40" y="99" fontSize="8.2" fill="var(--text-secondary)">
        Control RPCs, chat messages, asset chunks — zero cross-stream HoL!
      </text>
      <text x="40" y="113" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bidirectional &amp; Unidirectional · Encrypted TLS 1.3
      </text>

      <rect x="28" y="132" width="372" height="72" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="40" y="152" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Unreliable QUIC Datagrams (RFC 9221)
      </text>
      <text x="40" y="169" fontSize="8.2" fill="var(--text-secondary)">
        Congestion-controlled &amp; encrypted, but NEVER retransmitted on drop!
      </text>
      <text x="40" y="187" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Ideal for: Cloud Gaming · Real-Time Video · Live Telemetry
      </text>

      {/* Right: MASQUE (RFC 9298) */}
      <rect x="432" y="12" width="416" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="448" y="36" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        2. MASQUE: Multiplexed Substrate over QUIC (RFC 9298)
      </text>
      <text x="448" y="52" fontSize="8.5" fill="var(--text-muted)">
        Powers Apple iCloud Private Relay &amp; Cloudflare WARP over HTTP/3
      </text>

      {/* 3-node hop */}
      <rect x="446" y="66" width="84" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="488" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Device
      </text>
      <text x="488" y="106" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Knows IP+Dest
      </text>

      <rect x="554" y="66" width="114" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="611" y="85" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Ingress Proxy
      </text>
      <text x="611" y="101" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Sees IP only (Apple)
      </text>
      <text x="611" y="114" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HTTP/3 MASQUE
      </text>

      <rect x="692" y="66" width="142" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="763" y="85" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        Egress Proxy → Site
      </text>
      <text x="763" y="101" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Sees Dest only (CDN)
      </text>
      <text x="763" y="114" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Neither sees both!
      </text>

      <line x1="530" y1="95" x2="554" y2="95" stroke="var(--accent)" strokeWidth="2" />
      <line x1="668" y1="95" x2="692" y2="95" stroke="var(--teal)" strokeWidth="2" />

      <rect x="446" y="136" width="388" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="460" y="155" fontSize="9" fontWeight="700" fill="var(--ok)">
        Why MASQUE Kills &quot;TCP-over-TCP Meltdown&quot;:
      </text>
      <text x="460" y="173" fontSize="8.1" fill="var(--text-secondary)">
        Inner packets ride inside unreliable RFC 9221 QUIC Datagrams — outer QUIC
      </text>
      <text x="460" y="189" fontSize="8.1" fill="var(--text-secondary)">
        never double-retransmits inner TCP segments, while blending into UDP/443!
      </text>
    </svg>
  );
}

function QuicFrontierSvg() {
  return (
    <svg
      viewBox="0 0 860 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Modern QUIC Frontier covering Multipath QUIC simultaneous Wi-Fi and 5G aggregation, RFC 9218 Extensible HTTP Priorities, and RFC 9484 CONNECT-IP L3 tunneling"
    >
      {/* Panel 1: Single-Path Migration vs Multipath QUIC */}
      <rect x="12" y="12" width="274" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="34" fontSize="10.3" fontWeight="700" fill="var(--ok)">
        1. Multipath QUIC (MP-QUIC)
      </text>
      <text x="26" y="50" fontSize="8" fill="var(--text-muted)">
        Simultaneous Wi-Fi + 5G vs. single-path failover
      </text>

      <rect x="26" y="62" width="246" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="79" fontSize="8.2" fontWeight="700" fill="var(--text-secondary)">
        RFC 9000 Migration (1 Active Path):
      </text>
      <text x="38" y="95" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Wi-Fi drops → switch DCID → 5G takes over
      </text>

      <rect x="26" y="118" width="246" height="74" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="135" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        MP-QUIC (Simultaneous Aggregation!):
      </text>
      <text x="38" y="151" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Path A (Wi-Fi): CID_A · PN_A · cwnd_A
      </text>
      <text x="38" y="166" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Path B (5G):    CID_B · PN_B · cwnd_B
      </text>
      <text x="38" y="182" fontSize="7.6" fill="var(--text-secondary)">
        Aggregates BW &amp; smooths Wi-Fi fadeouts!
      </text>

      {/* Panel 2: RFC 9218 Extensible Priorities */}
      <rect x="298" y="12" width="268" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="314" y="34" fontSize="10.3" fontWeight="700" fill="var(--accent)">
        2. Extensible Priorities (RFC 9218)
      </text>
      <text x="314" y="50" fontSize="8" fill="var(--text-muted)">
        Flat urgency u=0..7 + incremental flag i
      </text>

      {[
        { y: 62, u: 'u=0', label: 'HTML / CSS (Render-Blocking)', tone: 'danger' },
        { y: 98, u: 'u=2, i', label: 'Progressive Hero Image', tone: 'accent' },
        { y: 134, u: 'u=5', label: 'Analytics / Prefetch JSON', tone: 'purple' },
      ].map((row) => (
        <g key={row.u}>
          <rect
            x="312"
            y={row.y}
            width="240"
            height="30"
            rx="5"
            fill={`var(--${row.tone}-soft)`}
            stroke={`var(--${row.tone}-border)`}
          />
          <text x="324" y={row.y + 18} fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill={`var(--${row.tone})`}>
            {row.u}
          </text>
          <text x="370" y={row.y + 18} fontSize="7.7" fill="var(--text)">
            {row.label}
          </text>
        </g>
      ))}
      <text x="314" y="188" fontSize="7.8" fill="var(--text-secondary)">
        Header: Priority: u=0, i (replaces HTTP/2 trees!)
      </text>

      {/* Panel 3: RFC 9484 CONNECT-IP */}
      <rect x="578" y="12" width="270" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.3" />
      <text x="594" y="34" fontSize="10.3" fontWeight="700" fill="var(--teal)">
        3. MASQUE CONNECT-IP (RFC 9484)
      </text>
      <text x="594" y="50" fontSize="8" fill="var(--text-muted)">
        Full Layer-3 IP VPN inside HTTP/3 UDP/443
      </text>

      <rect x="592" y="62" width="242" height="60" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="604" y="80" fontSize="8.2" fontWeight="700" fill="var(--teal)">
        HTTP/3 Capsule Control Plane:
      </text>
      <text x="604" y="96" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ADDRESS_ASSIGN · ROUTE_ADVERTISEMENT
      </text>
      <text x="604" y="111" fontSize="7.6" fill="var(--text-secondary)">
        Negotiates virtual VPN IP &amp; subnet routes
      </text>

      <rect x="592" y="132" width="242" height="60" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="604" y="150" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Data Plane (RFC 9221 QUIC Datagrams):
      </text>
      <text x="604" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Raw Inner IPv4/IPv6 → Unreliable Datagram
      </text>
      <text x="604" y="181" fontSize="7.6" fill="var(--text-secondary)">
        Zero TCP-over-TCP meltdown + NAT-proof!
      </text>
    </svg>
  );
}

const LINUX_UDP_GSO_CODE = `// 1. Enable UDP GRO on receiver socket (Linux 5.0+)
int gro = 1;
setsockopt(fd, SOL_UDP, UDP_GRO, &gro, sizeof(gro));

// 2. Enable EDT packet pacing via SO_TXTIME + fq qdisc
struct sock_txtime txtime_cfg = { .clockid = CLOCK_MONOTONIC };
setsockopt(fd, SOL_SOCKET, SO_TXTIME, &txtime_cfg, sizeof(txtime_cfg));

// 3. Batch a BBR pacing burst (e.g. 4–10 pkts; up to 64 KiB max) via UDP GSO!
struct msghdr msg = { .msg_iov = &iov, .msg_iovlen = 1,
                      .msg_control = cbuf, .msg_controllen = sizeof(cbuf) };
struct cmsghdr *cm = CMSG_FIRSTHDR(&msg);
cm->cmsg_level = SOL_UDP;
cm->cmsg_type  = UDP_SEGMENT;            // Linux 4.18+ UDP GSO
cm->cmsg_len   = CMSG_LEN(sizeof(uint16_t));
*(uint16_t *)CMSG_DATA(cm) = 1200;       // Slice super-buffer into 1200B QUIC pkts

// 4. Attach Earliest Departure Time (nanoseconds) for BBR pacing burst
cm = CMSG_NXTHDR(&msg, cm);
cm->cmsg_level = SOL_SOCKET;
cm->cmsg_type  = SCM_TXTIME;
*(uint64_t *)CMSG_DATA(cm) = target_departure_ns;

sendmsg(fd, &msg, 0);                    // 1 syscall emits paced burst (no 64 KiB spike!)`;

export const http2AndQuicHttp3Topic: Topic = {
  id: 'http2-and-quic-http3',
  number: '6.2',
  title: 'HTTP/1.1 → HTTP/2 → QUIC (HTTP/3)',
  summary:
    'From HTTP/1.1 pipelining & 6-connection hacks to HTTP/2 binary frames, HPACK & the unfixable TCP HoL wall, into QUIC (RFC 9000) UDP transport, merged 1-RTT handshakes, monotonic packet numbers, QPACK, 64-bit CID migration, Linux UDP GSO/GRO, WebTransport, and MASQUE.',
  status: 'ready',
  sections: [
    // =========================================================================
    // SECTION 6.2.1 — MECHANISM (5 Slides)
    // =========================================================================
    {
      id: 'http11-http2-tcp-hol',
      number: '6.2.1',
      title: 'HTTP/1.1, HTTP/2 Multiplexing & The TCP HoL Wall',
      depth: 'mechanism',
      summary:
        'Why HTTP/1.1 forced 6 parallel TCP connections, how HTTP/2 (RFC 9113) multiplexed binary frames with HPACK over 1 TCP connection, and why TCP’s ordered byte stream turns single-packet loss into a catastrophic cross-stream stall.',
      prerequisites: [
        'TCP ordered byte stream, SACK & Fast Retransmit (Chapter 4)',
        'TCP Slow Start & Congestion Control (Chapter 5)',
        'TLS 1.3 1-RTT handshake (Section 6.1.2)',
      ],
      terms: [
        'HTTP/1.1 Keep-Alive',
        'HTTP Pipelining',
        'Domain Sharding',
        'HTTP/2 (RFC 9113)',
        'Binary Framing',
        'Stream Multiplexing',
        'HPACK',
        'TCP Head-of-Line Blocking',
      ],
      slides: [
        {
          id: 'http11-limits',
          title: 'HTTP/1.1: Keep-Alive, Pipelining Failure & The 6-Connection Hack',
          subtitle: 'Why text-delimited FIFO framing forced browsers to open 6–18 competing TCP sockets',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'HTTP/1.1’s strict FIFO response ordering killed pipelining, forcing browsers into 6 parallel TCP connections per origin — paying 6× handshakes and 6× cold Slow Starts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Http11BottleneckSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Keep-Alive Saved Handshakes, Not Concurrency
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      HTTP/1.0 opened a fresh TCP socket for <em>every</em> image and script.{' '}
                      <strong>HTTP/1.1 Keep-Alive</strong> reused one TCP connection across sequential requests,
                      avoiding repeated <strong>3WHS</strong> (TCP 3-Way Handshake: <code>SYN → SYN-ACK → ACK</code>) +
                      TLS + Slow Start — yet only <strong>one response</strong> could occupy the wire at a time (
                      <strong>HoL</strong> = Head-of-Line blocking).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Domain Sharding Backfired
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A modern page loads 80–120 assets. Opening 6 sockets × 3 sharded hostnames = 18 TCP sockets that
                      each start with <strong>IW10</strong> (Initial Congestion Window = 10 segments, ~14.6 KB), never
                      share congestion feedback, and re-send 1–4 KB of uncompressed plaintext{' '}
                      <code>Cookie</code>/<code>User-Agent</code> headers!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>HTTP/1.1 (RFC 9112, originally RFC 2068/2616)</strong> was designed in the 1990s as a
                human-readable, newline-delimited text protocol. Because HTTP/1.1 messages carry no stream identifiers,
                the client and server implicitly pair responses to requests strictly by arrival order (FIFO).
              </p>
              <p>
                <strong>HTTP Pipelining</strong> tried to let clients fire 3 <code>GET</code> requests back-to-back
                without waiting for the first response. It failed in practice for two reasons: (1){' '}
                <strong>Application-Layer Head-of-Line (HoL) Blocking</strong> — if request #1 hit a slow database
                query, tiny static assets #2 and #3 sat idle behind it; and (2) buggy corporate proxies misparsed
                pipelined responses, scrambling user data across pages.
              </p>
              <Callout kind="pitfall" title="CRLF Text Parsing & HTTP/1.1 Request Smuggling (CL.TE / TE.CL)">
                Because HTTP/1.1 delimits headers with <code>CRLF</code> (<code>\r\n</code>) and supports two
                competing body-length mechanisms (<code>Content-Length</code> vs. <code>Transfer-Encoding: chunked</code>),
                disagreements between a front-end reverse proxy and back-end server let attackers smuggle a hidden second
                HTTP request inside the first — hijacking other users&apos; sessions! HTTP/2&apos;s strict length-prefixed
                binary framing eliminates this entire parser class.
              </Callout>
              <Callout kind="production" title="From Sprite Sheets & Inlining to Anti-Patterns">
                Every classic 2010s web optimization — CSS sprites, JS/CSS concatenation, base64 data-URI inlining, and
                domain sharding (<code>cdn1.</code>, <code>cdn2.</code>) — existed purely to work around HTTP/1.1&apos;s
                1-request-per-socket serialization limit! Under HTTP/2 and HTTP/3, domain sharding becomes an{' '}
                <em>anti-pattern</em> because it destroys connection coalescing and header compression.
              </Callout>
            </>
          ),
          terms: ['HTTP/1.1 Keep-Alive', 'HTTP Pipelining', 'Application HoL Blocking', 'Domain Sharding'],
        },
        {
          id: 'http2-framing-hpack',
          title: 'HTTP/2 (RFC 9113): Binary Frames, Multiplexing & HPACK',
          subtitle: 'Interleaving dozens of concurrent streams over ONE TCP connection with stateful header compression',
          tag: 'Mechanism',
          fragments: 3,
          takeaway:
            'HTTP/2 splits messages into length-prefixed binary frames tagged with a 31-bit Stream ID, multiplexing all page assets over one TCP connection while HPACK shrinks headers by ~85%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BitField
                title="HTTP/2 Binary Frame Header (RFC 9113 §4.1 — Fixed 9 Bytes)"
                wordWidthLabel="72-bit Frame Header"
                defaultSelectedId="h2-stream"
                segments={[
                  {
                    id: 'h2-len',
                    bits: '71:48',
                    name: 'Length (24b)',
                    value: '≤ 16 KiB',
                    widthWeight: 2.2,
                    tone: 'accent',
                    description:
                      '24-bit unsigned payload length (default max 16,384 bytes via SETTINGS_MAX_FRAME_SIZE). Length-prefixing eliminates fragile HTTP/1.1 CRLF text scanning and request-smuggling parser ambiguities!',
                  },
                  {
                    id: 'h2-type',
                    bits: '47:40',
                    name: 'Type (8b)',
                    value: 'DATA / HEADERS',
                    widthWeight: 1.4,
                    tone: 'purple',
                    description:
                      'Identifies frame semantics: DATA (0x0), HEADERS (0x1), RST_STREAM (0x3), SETTINGS (0x4), PING (0x6), GOAWAY (0x7), WINDOW_UPDATE (0x8).',
                  },
                  {
                    id: 'h2-flags',
                    bits: '39:32',
                    name: 'Flags (8b)',
                    value: 'END_STREAM',
                    widthWeight: 1.2,
                    tone: 'warn',
                    description:
                      'Frame-specific boolean flags such as END_STREAM (0x1, half-closes stream) and END_HEADERS (0x4).',
                  },
                  {
                    id: 'h2-r',
                    bits: '31',
                    name: 'R',
                    value: '0',
                    widthWeight: 0.45,
                    tone: 'default',
                    description: '1 reserved bit (must remain 0x0 on send and be ignored on receipt).',
                  },
                  {
                    id: 'h2-stream',
                    bits: '30:0',
                    name: 'Stream Identifier (31b)',
                    value: 'Odd=Client / Even=Server',
                    widthWeight: 2.8,
                    tone: 'ok',
                    description:
                      'Uniquely tags which logical HTTP request/response this frame belongs to (0 = connection control; odd IDs 1, 3, 5… = client-initiated streams). Enables true frame-level interleaving on one TCP socket!',
                  },
                ]}
              />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Multiplexing + Flow Control
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Frames from <code>Stream 1</code> (HTML), <code>Stream 3</code> (CSS), and <code>Stream 5</code>{' '}
                      (JS) interleave on <strong>1 TCP connection</strong> — sharing one warm <code>cwnd</code> with
                      per-stream <code>WINDOW_UPDATE</code> credits.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      HPACK Header Compression (RFC 7541)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      HTTP/2&apos;s header compression format combines a 61-entry <strong>Static Table</strong>, a
                      per-connection <strong>Dynamic Table</strong>, and <strong>static Huffman</strong> bit-coding —
                      sending 1-byte indices instead of repeating 2 KB of <code>Cookie</code> headers, while immune to{' '}
                      <strong>CRIME</strong> (compression side-channel) leaks!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Stream Prioritization
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Lets browsers prioritize render-blocking <code>CSS/JS</code> ahead of below-the-fold images.
                      RFC 7540&apos;s complex dependency trees proved buggy and were deprecated in{' '}
                      <strong>RFC 9113</strong> in favor of simpler <strong>Extensible Priorities (RFC 9218)</strong>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Evolved from Google&apos;s SPDY experiment and standardized as RFC 7540 (2015) and updated in{' '}
                <strong>RFC 9113 (2022)</strong>, <strong>HTTP/2</strong> kept HTTP semantics (methods, status codes,
                headers, URIs) completely unchanged while replacing the wire format with a binary framing layer.
              </p>
              <Callout kind="invariant" title="Why HPACK Avoids gzip/DEFLATE (CRIME & BREACH Immunity)">
                Early SPDY compressed HTTP headers using stateful <code>DEFLATE</code> (LZ77 sliding-window back-references).
                Security researchers demonstrated the <strong>CRIME attack (2012)</strong>: an attacker injecting
                chosen bytes into a request URL could brute-force secret session cookies byte-by-byte by observing
                compressed TLS ciphertext lengths! <strong>HPACK (RFC 7541)</strong> replaced LZ77 with explicit
                exact-match table indices (Static + FIFO Dynamic Table) and a fixed Huffman code — achieving ~85% header
                reduction with zero substring-matching oracle leak.
              </Callout>
              <Callout kind="production" title="Staff+ Kubernetes Pitfall: HTTP/2 Breaks Naive L4 Load Balancers!">
                Because HTTP/2 (and gRPC) multiplexes thousands of RPCs onto <strong>one long-lived TCP connection</strong>,
                a Layer-4 load balancer (like default Kubernetes <code>ClusterIP</code> / <code>kube-proxy</code>{' '}
                iptables/IPVS) only load-balances <em>once at TCP SYN time</em> — pinning 100% of a client&apos;s traffic
                to a single backend pod even when you autoscale to 50 replicas! Production systems solve this with{' '}
                <strong>L7 proxies</strong> (Envoy / Linkerd / Istio) that distribute individual HTTP/2 streams across
                pods, or client-side gRPC load balancing.
              </Callout>
              <Callout kind="pitfall" title="HTTP/2 Rapid Reset DDoS (CVE-2023-44487)">
                Because HTTP/2 lets a client open a stream (<code>HEADERS</code>) and cancel it milliseconds later (
                <code>RST_STREAM</code>) without ever exceeding <code>MAX_CONCURRENT_STREAMS</code> (typically 100),
                attackers in 2023 generated record-shattering <strong>398 million RPS</strong> DDoS floods by
                opening and resetting millions of streams per second over a handful of TCP connections! Modern HTTP/2
                servers strictly rate-limit rapid stream resets and abort abusive connections with <code>GOAWAY</code>.
              </Callout>
            </>
          ),
          terms: ['HTTP/2', 'RFC 9113', 'Binary Framing', 'Stream ID', 'HPACK', 'Static / Dynamic Table', 'Huffman Coding', 'Rapid Reset'],
          references: [
            {
              label: 'RFC 9113 — HTTP/2',
              authors: 'Martin Thomson, Cory Benfield',
              venue: 'IETF',
              year: 2022,
            },
            {
              label: 'RFC 7541 — HPACK: Header Compression for HTTP/2',
              authors: 'Roberto Peon, Hervé Ruellan',
              venue: 'IETF',
              year: 2015,
            },
          ],
        },
        {
          id: 'http2-hpack-and-rapid-reset',
          title: 'Worked HPACK Trace & HTTP/2 Rapid Reset (CVE-2023-44487)',
          subtitle: 'How Static/Dynamic tables shrink headers 93% — and how 1 TCP socket fueled a 398M RPS DDoS',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'HPACK compresses repeated 210 B headers down to 14 B via 1-byte table indices without CRIME leaks, while Rapid Reset showed why servers must rate-limit HEADERS + RST_STREAM abuse and use L7 load balancers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <HpackAndRapidResetSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why HPACK Is Ordered (And Breaks Over UDP)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Client and server mutate the FIFO <strong>Dynamic Table</strong> (entries #62+) in lockstep as
                      each <code>HEADERS</code> frame arrives. That works cleanly over ordered TCP — but on out-of-order
                      QUIC packets, a dropped insert would corrupt every later stream (motivating <strong>QPACK</strong>,
                      HTTP/3&apos;s out-of-order header compression format, in §6.2.2!).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Rapid Reset DDoS &amp; L4 Load Balancer Stickiness
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Over 1 TCP socket, Rapid Reset launches a <strong>DDoS</strong> (Distributed Denial-of-Service)
                      flood by cancelling streams immediately, while default Kubernetes <code>ClusterIP</code> L4
                      balancing pins all multiplexed streams to one pod — requiring <strong>L7 proxies</strong> (Envoy)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walking concrete bytes makes HPACK tangible: on Request #1, <code>:method: GET</code> encodes as 1 byte
                (<code>0x82</code> = Static Index #2) and <code>:scheme: https</code> as <code>0x87</code> (Static Index
                #7), while custom headers (<code>:authority</code>, <code>cookie</code>, <code>user-agent</code>) are
                Huffman-encoded and inserted into the per-connection Dynamic Table at indices <code>#62, #63, #64</code>.
                On Request #2, those same 210 bytes collapse to <strong>5 index bytes + the new 9-byte <code>:path</code></strong>{' '}
                = <strong>14 bytes total</strong> (93% reduction)!
              </p>
              <Callout kind="production" title="Anatomy of the Oct 2023 Rapid Reset DDoS (CVE-2023-44487)">
                In August–October 2023, Google Cloud mitigated a record <strong>398 million RPS</strong> attack (Cloudflare
                201M RPS, AWS 155M RPS) from a modest botnet of ~20,000 machines. By piping thousands of{' '}
                <code>HEADERS</code> + immediate <code>RST_STREAM</code> pairs inside a single TCP segment, attackers
                kept active concurrency near zero (evading <code>SETTINGS_MAX_CONCURRENT_STREAMS = 100</code>) while
                forcing reverse proxies to decode HPACK, allocate request contexts, and dispatch backend work. Servers
                mitigated this via strict per-connection reset-rate budgets and immediate{' '}
                <code>GOAWAY(ENHANCE_YOUR_CALM)</code> teardown.
              </Callout>
            </>
          ),
          terms: ['HPACK Worked Trace', 'Static / Dynamic Table', 'HTTP/2 Rapid Reset (CVE-2023-44487)', 'RST_STREAM', 'L4 vs. L7 Load Balancing'],
          references: [
            {
              label: 'RFC 7541 — HPACK: Header Compression for HTTP/2',
              authors: 'Roberto Peon, Hervé Ruellan',
              venue: 'IETF',
              year: 2015,
            },
            {
              label: 'CVE-2023-44487 — HTTP/2 Rapid Reset Vulnerability Advisory',
              authors: 'Google Cloud / Cloudflare / AWS Joint Disclosure',
              venue: 'NVD / IETF HTTPBIS',
              year: 2023,
            },
          ],
        },
        {
          id: 'http2-tcp-hol-wall',
          title: 'The Unfixable TCP Head-of-Line Blocking Wall',
          subtitle: 'Why merging 6 connections into 1 TCP socket makes HTTP/2 lose to HTTP/1.1 on lossy cellular links',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'HTTP/2 eliminated application-layer HoL blocking, but TCP’s single ordered byte stream forces ONE dropped packet on Stream 1 to stall ALL unrelated HTTP/2 streams for a full RTT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TcpHolWallSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Crossover Paradox (&gt;2% Packet Loss)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      On clean fiber (0% loss), HTTP/2 crushes HTTP/1.1. On a lossy 2–5% cellular or train link, a
                      single drop freezes <strong>100% of HTTP/2 streams</strong> — whereas HTTP/1.1&apos;s 6 separate
                      TCP connections leave the other 5 pipes flowing unhindered!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why TCP SACK Cannot Fix This!
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Remember Chapter 4: <strong>TCP SACK</strong> only tells the sender not to waste bandwidth
                      retransmitting <code>SEQ 2460–5380</code>. The POSIX socket contract (<code>recv()</code>) STILL
                      forbids the kernel from handing out-of-order bytes to user-space HTTP/2 until <code>SEQ 1000</code>{' '}
                      arrives!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This slide captures the exact causal bridge from Chapter 4 (TCP reliability) to QUIC (HTTP/3): HTTP/2
                solved <em>Layer 7</em> Head-of-Line blocking, only to expose an unfixable bottleneck at{' '}
                <em>Layer 4</em>. Walk through <code>TcpHolWallSvg</code> from left to right:
              </p>
              <ol>
                <li>
                  <strong>HTTP/2 Server Multiplexing (Left Panel):</strong> The server interleaves frames from three
                  independent assets — Stream 1 (<code>app.js</code>), Stream 2 (<code>style.css</code>), and Stream 3 (
                  <code>hero.webp</code>) — onto a single TCP socket.
                </li>
                <li>
                  <strong>One Ordered TCP Pipe (Middle Panel):</strong> <code>SEQ 1000</code> (carrying Stream 1) drops
                  on the wire, while <code>SEQ 2460</code> (Stream 2), <code>SEQ 3920</code> (Stream 3), and{' '}
                  <code>SEQ 5380</code> (Stream 2 completion) all arrive cleanly at the receiver.
                </li>
                <li>
                  <strong>Kernel Receive Queue Locked (Bottom &amp; Right Panel):</strong> Even though{' '}
                  <strong>TCP SACK</strong> tells the sender not to retransmit <code>SEQ 2460–5380</code>, the POSIX{' '}
                  <code>recv()</code> contract forbids the kernel from delivering out-of-order bytes past the gap at{' '}
                  <code>SEQ 1000</code>. Both <code>style.css</code> and <code>hero.webp</code> become innocent victims
                  stalled in user space for a full RTT — explaining why above ~2% packet loss, 1-connection HTTP/2 loses
                  to 6 parallel HTTP/1.1 sockets!
                </li>
              </ol>
              <Callout kind="invariant" title="Layer Abstraction Violation Is the Root Cause">
                TCP&apos;s fundamental abstraction is a <strong>single, reliable, strictly in-order byte stream</strong>.
                Because HTTP/2 frames are encrypted inside TLS 1.3 records sitting on top of TCP, the OS kernel has
                zero knowledge that bytes <code>1000..2459</code> belong to <code>Stream 1 (app.js)</code> while bytes{' '}
                <code>2460..5379</code> belong to completely independent <code>Stream 2 (style.css)</code> and{' '}
                <code>Stream 3 (hero.webp)</code>. Fixing this requires moving <strong>stream awareness down into the
                transport layer itself</strong> — which is impossible inside TCP without breaking the global Internet!
              </Callout>
            </>
          ),
          terms: ['TCP Head-of-Line Blocking', 'Ordered Byte Stream', 'Kernel Receive Buffer', 'Packet Loss Crossover'],
        },
        {
          id: 'http2-check-question',
          title: 'Retrieval Check: Mobile HTTP/2 p99 Regression on Lossy Links',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An e-commerce platform migrates its mobile web app from HTTP/1.1 (6 parallel TCP connections) to HTTP/2 (1 multiplexed TCP connection with TCP SACK enabled). Median (p50) load time on fiber Wi-Fi drops 25%, but p99 load time for commuters on 3% packet-loss cellular links gets 40% WORSE."
              prompt="Why did HTTP/2 regress at p99 on 3% loss links even though TCP SACK was enabled on both client and server?"
              options={[
                {
                  id: 'a',
                  label: 'HPACK dynamic table compression fails above 2% loss, forcing HTTP/2 down to uncompressed text headers',
                  detail: 'TCP delivers an ordered lossless byte stream to HPACK, so HPACK never sees packet loss directly.',
                },
                {
                  id: 'b',
                  label: 'HTTP/2 must re-run a 3-RTT binary SETTINGS negotiation over TLS 1.3 whenever a cellular packet drops',
                  detail: 'HTTP/2 SETTINGS frames are exchanged once at connection start, not on packet loss.',
                },
                {
                  id: 'c',
                  label: 'TCP SACK options are stripped by TLS 1.3 AEAD encryption on cellular carrier gateways and edge proxies',
                  detail: 'SACK operates in clear TCP options below TLS and works seamlessly with TLS 1.3.',
                },
                {
                  id: 'd',
                  label: 'One lost packet stalls all HTTP/2 streams in TCP’s ordered buffer — SACK cannot bypass in-order recv()',
                  detail: 'Under HTTP/1.1, a drop on 1 of 6 TCP sockets still left the other 5 connections delivering assets.',
                },
              ]}
              correctId="d"
              explanation="Moving from 6 TCP connections to 1 TCP connection eliminates application-layer HoL blocking and handshake duplication, winning easily on low-loss fiber. However, on a 3% loss link, a single dropped packet stalls the ENTIRE TCP byte stream inside the kernel receive buffer until retransmitted. TCP SACK prevents wasted bandwidth retransmissions, but POSIX TCP still cannot deliver out-of-order bytes from Stream 2 or Stream 3 to HTTP/2!"
            />
          ),
          notes: (
            <>
              <p>
                Walk through why <strong>D</strong> explains the mobile tail-latency regression while options{' '}
                <strong>A</strong>, <strong>B</strong>, and <strong>C</strong> fail:
              </p>
              <ol>
                <li>
                  <strong>Why p50 Improved but p99 Regressed:</strong> On 0% loss fiber, HTTP/2&apos;s single warm TCP
                  connection and multiplexed framing beat HTTP/1.1 by 25%. On a 3% loss cellular link, however, dropping
                  just one packet stalls the <em>entire</em> kernel TCP receive buffer until retransmitted — freezing
                  unrelated CSS/image streams that had already arrived. Under HTTP/1.1, a drop on 1 of 6 sockets left
                  the other 5 sockets delivering assets normally.
                </li>
                <li>
                  <strong>Why SACK Did Not Save It:</strong> TCP SACK avoids wasting bandwidth retransmitting already
                  received out-of-order segments, but POSIX <code>recv()</code> still cannot hand those buffered bytes
                  to user-space HTTP/2 ahead of the missing sequence gap.
                </li>
                <li>
                  <strong>Why Distractors Fail:</strong> HPACK sits above TCP&apos;s lossless stream and never sees wire
                  drops (<strong>A</strong>); HTTP/2 <code>SETTINGS</code> is not re-run per drop (<strong>B</strong>);
                  and TLS 1.3 never encrypts TCP header options like SACK (<strong>C</strong>).
                </li>
              </ol>
              <p>
                This exact mobile tail-latency regression on lossy cellular networks was Google&apos;s primary production
                motivation for inventing <strong>QUIC</strong> (Langley et al., SIGCOMM 2017) and moving HTTP/3 onto UDP.
              </p>
            </>
          ),
        },
      ],
    },

    // =========================================================================
    // SECTION 6.2.2 — INTERNALS (6 Slides)
    // =========================================================================
    {
      id: 'quic-rfc9000-internals',
      number: '6.2.2',
      title: 'QUIC (RFC 9000) Transport Internals & HTTP/3',
      depth: 'internals',
      summary:
        'Why QUIC builds an encrypted reliable transport in user space over UDP (defeating middlebox ossification), merges transport + TLS 1.3 into 1 RTT, kills Karn’s ambiguity with monotonic packet numbers, replaces HPACK with QPACK, and migrates across IPs via 64-bit CIDs.',
      prerequisites: [
        'TCP Head-of-Line blocking & HTTP/2 HPACK (Section 6.2.1)',
        'Karn’s Algorithm, SACK & RTT estimation (Chapter 4)',
        'TLS 1.3 key schedule & NAT translation (Chapters 3 & 6.1.2)',
      ],
      terms: [
        'QUIC (RFC 9000)',
        'Middlebox Ossification',
        '3× Anti-Amplification Limit',
        'Monotonic Packet Number',
        'QPACK (RFC 9204)',
        'Connection ID (CID)',
        'Connection Migration',
        'PATH_CHALLENGE / PATH_RESPONSE',
      ],
      slides: [
        {
          id: 'quic-over-udp-ossification',
          title: 'Why QUIC Runs Over UDP: Middlebox Ossification',
          subtitle: 'Langley et al. (SIGCOMM 2017) & RFC 9000: Evolving L4 by encrypting transport headers in user space',
          tag: 'Internals',
          fragments: 3,
          takeaway:
            'QUIC runs over UDP port 443 because ossified NATs and firewalls drop unknown IP protocols and strip new TCP options — and QUIC encrypts its own transport headers so middleboxes can never ossify QUIC either.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <QuicStackComparisonSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Not New IP Proto (SCTP)?
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>SCTP (Stream Control Transmission Protocol</strong>, IP proto 132) already supported
                      multi-streaming in 2000 — yet failed on the public web because millions of home NAT routers only
                      pass <strong>TCP (6)</strong> and <strong>UDP (17)</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Not Extend TCP?
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Middleboxes choke on unknown TCP options (killing TCP Fast Open &amp;{' '}
                      <strong>MPTCP — Multipath TCP</strong> on ~15% of paths), and kernel TCP upgrades take{' '}
                      <strong>5–10 years</strong> to reach deployed phones and servers.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Anti-Ossification Encryption
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>QUIC</strong> (encrypted, multi-stream UDP-based transport protocol powering HTTP/3) encrypts{' '}
                      <em>almost all</em> transport metadata (Packet Numbers, ACKs, Stream IDs, flow control) using TLS
                      1.3 keys — denying middleboxes the ability to inspect, tamper, or freeze QUIC!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that &ldquo;QUIC is fast because UDP is unreliable.&rdquo; That is completely
                false! <strong>QUIC (RFC 9000, 2021)</strong> implements full reliability (retransmissions, selective
                ACKs), two-level flow control, and modern congestion control (CUBIC / BBR) — it merely uses{' '}
                <strong>UDP</strong> as a thin 8-byte outer framing substrate that passes through existing Internet
                routers and NAT gateways untouched.
              </p>
              <Callout kind="research" title="Google QUIC at Internet Scale (Langley et al., SIGCOMM 2017)">
                Google deployed early QUIC across Chrome and YouTube/Search between 2013 and 2017, publishing landmark
                production measurements at ACM SIGCOMM 2017: QUIC reduced Google Search latency by{' '}
                <strong>8.0% on desktop</strong> (3.6% on mobile) and slashed YouTube video rebuffer rates by{' '}
                <strong>18.0% on desktop and 15.3% on mobile</strong> — with the largest gains in high-RTT, high-loss
                emerging mobile markets (e.g., India and Brazil). The IETF subsequently standardized QUIC v1 (RFC 9000)
                with TLS 1.3 embedded in May 2021.
              </Callout>
              <Callout kind="production" title="User-Space Velocity: Weeks Instead of Decades">
                Because QUIC lives inside the browser (Chrome/Firefox/Safari) and edge proxy (Cloudflare/Envoy/NGINX)
                in user space, teams can ship a new congestion controller (like BBRv3) or loss-recovery algorithm to
                billions of clients in a 4-week browser release instead of waiting a decade for OS kernel updates!
              </Callout>
            </>
          ),
          terms: ['QUIC', 'RFC 9000', 'Middlebox Ossification', 'Header Protection', 'User-Space Transport'],
          references: [
            {
              label: 'The QUIC Transport Protocol: Design and Internet-Scale Deployment',
              authors: 'Adam Langley, Alistair Riddoch, Alyssa Wilk, Antonio Vicente, Charles Krasic, et al.',
              venue: 'ACM SIGCOMM',
              year: 2017,
            },
            {
              label: 'RFC 9000 — QUIC: A UDP-Based Multiplexed and Secure Transport',
              authors: 'Jana Iyengar, Martin Thomson',
              venue: 'IETF',
              year: 2021,
            },
          ],
        },
        {
          id: 'quic-1rtt-handshake',
          title: 'Merged 1-RTT Handshake & The 3× Anti-Amplification Invariant',
          subtitle: 'Embedding TLS 1.3 CRYPTO frames directly inside QUIC Initial UDP datagrams',
          tag: 'Internals',
          takeaway:
            'QUIC merges transport parameter negotiation and TLS 1.3 ECDHE into 1 RTT (0 RTT on resumption), while enforcing a strict 3× anti-amplification cap before client IP validation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <SequenceDiagram
                title="QUIC 1-RTT Merged Transport + TLS 1.3 Handshake (RFC 9000 & RFC 9001)"
                actors={[
                  { id: 'cli', label: 'QUIC Client', sublabel: 'UDP Ephemeral Port' },
                  { id: 'srv', label: 'QUIC Server', sublabel: 'UDP :443' },
                ]}
                steps={[
                  {
                    from: 'cli',
                    to: 'srv',
                    label: 'Initial [Padded ≥ 1,200 B]: SCID, DCID + CRYPTO(TLS 1.3 ClientHello + X25519 + QUIC Params)',
                    cost: '0.5 RTT →',
                    detail:
                      'Client embeds TLS 1.3 ClientHello + QUIC transport parameters (max_idle_timeout, initial_max_data) inside a QUIC Initial packet — MANDATORILY padded to ≥ 1,200 bytes to test Path MTU and give the server a 3,600 B anti-amplification budget!',
                  },
                  {
                    from: 'srv',
                    to: 'cli',
                    label: 'Initial(ServerHello) + Handshake({EncryptedExt, Cert, CertVerify, Finished}) [≤ 3× recv bytes!]',
                    kind: 'return',
                    cost: '← 1.0 RTT',
                    detail:
                      'In ONE coalesced UDP flight, the server finishes the transport + TLS 1.3 handshake! Crucially, before the client proves it owns its source IP, RFC 9000 §8.1 forbids the server from sending more than 3× the bytes received (preventing UDP DDoS reflection amplification!).',
                  },
                  {
                    from: 'cli',
                    to: 'srv',
                    label: 'Handshake({Finished}) + 1-RTT App Data: HTTP/3 GET /app.js, /style.css, /hero.webp',
                    cost: 'App Data @ 1 RTT!',
                    detail:
                      'Client verifies the server’s certificate, sends Handshake Finished, and immediately opens independent 1-RTT HTTP/3 streams (Stream IDs 0, 4, 8) in the very same flight — 1 full RTT faster than TCP + TLS 1.3!',
                  },
                  {
                    from: 'srv',
                    to: 'cli',
                    label: '1-RTT Encrypted Responses + NEW_SESSION_TICKET (enables 0-RTT on next visit!)',
                    kind: 'return',
                    cost: 'Next visit = 0 RTT',
                    detail:
                      'Server streams HTTP/3 responses independently and issues a PSK session ticket + address validation token so future connections can send idempotent GETs at 0 RTT!',
                  },
                ]}
              />
              <div className="lab-banner">
                <span style={{ fontSize: '0.78rem' }}>
                  <strong>CIDs &amp; QUIC 2-Bit Stream IDs (RFC 9000 §2.1):</strong>{' '}
                  <code>SCID</code> / <code>DCID</code> = Source / Destination <strong>Connection ID</strong> (routing
                  tokens independent of IP/port). The lowest 2 bits of every QUIC Stream ID encode initiator &amp;
                  direction: <code>00</code> = Client Bidi (<strong>0, 4, 8…</strong>), <code>01</code> = Server Bidi (
                  <strong>1, 5, 9…</strong>), <code>10</code> = Client Uni (<strong>2, 6, 10…</strong>),{' '}
                  <code>11</code> = Server Uni (<strong>3, 7, 11…</strong>).
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did TCP + TLS 1.3 take <strong>2 RTTs</strong> even though TLS 1.3 itself only needs 1 RTT? Because
                TCP&apos;s 3-Way Handshake (<code>SYN → SYN-ACK → ACK</code>) consumes 1 full RTT purely to synchronize
                sequence numbers and prove source IP ownership before TLS is allowed to transmit <code>ClientHello</code>.
                QUIC fuses both handshakes into a single round-trip using <strong>TLS 1.3&apos;s state machine</strong>{' '}
                (RFC 9001) fed via QUIC <code>CRYPTO</code> frames instead of TLS record framing.
              </p>
              <Callout kind="invariant" title="Anti-Amplification (3× Limit) & Why Initial Packets Are Padded to 1,200 Bytes">
                Unlike TCP&apos;s 3WHS, a UDP server has no proof that the source IP of packet #1 isn&apos;t spoofed by
                a DDoS attacker aiming a giant X.509 certificate chain at a victim! RFC 9000 §8.1 enforces a hard
                security invariant: until the server validates the client&apos;s address (either via a cryptographic{' '}
                <code>Retry</code> token or receiving a client <code>Handshake</code> packet), the server MUST NOT send
                more than <strong>3× the number of bytes received</strong>. That is why every QUIC client pads its
                opening <code>Initial</code> datagram to at least <strong>1,200 bytes</strong> — granting the server a
                3,600-byte flight budget to transmit its certificate chain in 1 RTT without stalling!
              </Callout>
              <Callout kind="pitfall" title="Post-Quantum ML-KEM + Large Cert Chains Hit the 3× Ceiling">
                If a server uses a bloated X.509 certificate chain (&gt;3.5 KB) combined with a 1,120-byte{' '}
                <code>X25519MLKEM768</code> ServerHello ciphertext, the server&apos;s flight 1 exceeds the 3,600-byte
                anti-amplification budget — forcing an extra stalled RTT! Production operators trim intermediate certs
                and use compact ECDSA P-256 certificates to keep flight 1 comfortably under 3,600 bytes.
              </Callout>
            </>
          ),
          terms: ['QUIC 1-RTT Handshake', 'CRYPTO Frame', '3× Anti-Amplification Limit', '1,200-Byte Initial Padding', 'Retry Token'],
          references: [
            {
              label: 'RFC 9001 — Using TLS to Secure QUIC',
              authors: 'Martin Thomson, Sean Turner',
              venue: 'IETF',
              year: 2021,
            },
          ],
        },
        {
          id: 'quic-streams-pktnum-qpack',
          title: 'Independent Streams, Monotonic Packet Numbers & QPACK',
          subtitle: 'Killing TCP HoL blocking, eliminating Karn’s RTT ambiguity, and making header compression HoL-free',
          tag: 'Internals',
          takeaway:
            'QUIC decouples packet transmission order (strictly monotonic Packet Numbers) from logical stream byte offsets (Stream ID + Offset), eliminating Karn’s ambiguity while QPACK decodes headers out of order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <StateTrace
                title="Tracing a Dropped Stream 0 Packet in QUIC (Zero Cross-Stream HoL + Exact RTT)"
                columns={['QUIC Mechanism', 'Live Protocol State', 'Transition']}
                steps={[
                  {
                    label: 'Flight Sent (PN#42–#44)',
                    summary:
                      'Server sends three UDP packets carrying frames from Client Bidi Streams 0 (app.js), 4 (style.css), and 8 (hero.webp). Every packet gets a unique monotonic Packet Number.',
                    state: {
                      'Wire Packets': 'PN#42 [S0 off=1200] · PN#43 [S4 off=0] · PN#44 [S8 off=0]',
                      'Stream 0 (app.js)': 'Offset 0..1199 delivered; awaiting 1200..2399',
                      'Stream 4 (style.css)': 'In flight (Offset 0..1199)',
                      'Stream 8 (hero.webp)': 'In flight (Offset 0..1199)',
                      'QPACK Dynamic Table': 'Insert Count = 4 (Acknowledged via Decoder Stream)',
                      'RTT / Loss Estimator': 'Tracking send timestamps t_send(PN#42..#44)',
                    },
                  },
                  {
                    label: 'PN#42 DROPS; PN#43 & #44 Arrive!',
                    status: 'fault',
                    summary:
                      'PN#42 (Stream 0) drops on the cellular link! PN#43 (Stream 4) and PN#44 (Stream 8) arrive cleanly and are DELIVERED IMMEDIATELY to HTTP/3 (zero HoL stall!). QPACK decodes their headers using acknowledged entries ≤ 4.',
                    state: {
                      'Wire Packets': 'PN#42 LOST ✕ · PN#43 RECEIVED ✓ · PN#44 RECEIVED ✓',
                      'Stream 0 (app.js)': 'Waiting for Offset 1200..2399 (ONLY Stream 0 paused)',
                      'Stream 4 (style.css)': 'DELIVERED to Browser immediately! (0 ms stall)',
                      'Stream 8 (hero.webp)': 'DELIVERED to Browser immediately! (0 ms stall)',
                      'QPACK Dynamic Table': 'Decoded out-of-order safely (Required Insert Count ≤ 4)',
                      'RTT / Loss Estimator': 'ACK gap at PN#42 triggers fast loss detection',
                    },
                  },
                  {
                    label: 'ACK Frame & Monotonic Retransmit (PN#47)',
                    status: 'ok',
                    summary:
                      'Client sends encrypted ACK frame acknowledging PN#43..#44 (leaving gap at #42). Server retransmits Stream 0 Offset 1200..2399 inside a BRAND-NEW Packet Number PN#47!',
                    state: {
                      'Wire Packets': 'PN#47 [S0 off=1200 RETX] (NEW monotonic Packet Number!)',
                      'Stream 0 (app.js)': 'Retransmitted via PN#47 (same Stream ID & Offset)',
                      'Stream 4 (style.css)': 'Already rendered in browser ✓',
                      'Stream 8 (hero.webp)': 'Already rendered in browser ✓',
                      'QPACK Dynamic Table': 'Zero HoL desync across streams ✓',
                      'RTT / Loss Estimator': 'Records fresh timestamp t_send(PN#47) for unambiguous RTT',
                    },
                  },
                  {
                    label: 'ACK(PN#47) → Exact RTT Sample!',
                    status: 'ok',
                    summary:
                      'Client ACKs PN#47 (never ambiguous with lost PN#42!). Karn’s Algorithm ambiguity from TCP is GONE — QUIC measures exact RTT even during active packet loss and updates BBR/CUBIC cleanly!',
                    state: {
                      'Wire Packets': 'ACK(PN#47, ack_delay = 1.2 ms)',
                      'Stream 0 (app.js)': 'Offset 1200..2399 delivered → app.js complete ✓',
                      'Stream 4 (style.css)': 'Finished 1 RTT earlier ✓',
                      'Stream 8 (hero.webp)': 'Finished 1 RTT earlier ✓',
                      'QPACK Dynamic Table': 'All 3 streams decoded cleanly — zero header HoL stall ✓',
                      'RTT / Loss Estimator': 'Exact RTT measured: (t_ack − t_send(PN#47)) − ack_delay',
                    },
                  },
                ]}
              />
              <div className="lab-banner">
                <span style={{ fontSize: '0.78rem' }}>
                  <strong>Karn&apos;s RTT Ambiguity &amp; QPACK (RFC 9204):</strong> In TCP, a retransmitted packet
                  reuses the same sequence number, making it ambiguous whether an ACK measured the original send or the
                  retry (<strong>Karn&apos;s RTT ambiguity</strong>) — solved by QUIC&apos;s strictly monotonic packet
                  numbers. Meanwhile, <strong>QPACK</strong> (HTTP/3&apos;s header compression format) pushes dynamic
                  table updates on dedicated unidirectional Encoder/Decoder streams (<code>bits 10/11</code>) and tags
                  headers with a <code>Required Insert Count</code> so Streams 4 &amp; 8 decode immediately even while
                  Stream 0 is missing!
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Three subtle RFC 9000/9002/9204 design decisions make QUIC dramatically cleaner than TCP internally:
              </p>
              <ul>
                <li>
                  <strong>Two-Level Flow Control (Per-Stream + Connection):</strong> Just like TCP&apos;s{' '}
                  <code>rwnd</code> prevents a fast sender from overflowing receiver RAM, QUIC enforces{' '}
                  <code>MAX_STREAM_DATA</code> on each individual stream (preventing one stalled download stream from
                  hogging all buffer memory and starving other streams) plus <code>MAX_DATA</code> across the entire
                  connection.
                </li>
                <li>
                  <strong>Monotonic Packet Numbers Kill Karn&apos;s Ambiguity:</strong> In Chapter 4 we saw{' '}
                  <strong>Karn&apos;s Algorithm</strong>: because TCP retransmits a lost segment using the <em>exact same</em>{' '}
                  <code>SEQ</code> number, when an ACK returns, the sender cannot tell if it was for the original packet
                  or the retransmission — forcing TCP to throw away RTT samples during loss! In QUIC, packet numbers{' '}
                  <strong>strictly increase on every single packet ever sent</strong>. Lost stream data is placed into a{' '}
                  <em>new</em> packet with a <em>new</em> packet number (e.g., <code>PN#47</code> carrying{' '}
                  <code>Stream 0, Offset 1200</code>). Every ACK unambiguously identifies the exact transmission, AND
                  QUIC ACK frames can encode hundreds of non-contiguous SACK-like ranges (vs. TCP&apos;s cramped 40-byte
                  options limit allowing at most 3–4 SACK blocks!).
                </li>
                <li>
                  <strong>QPACK (RFC 9204) Replaces HPACK:</strong> HTTP/2&apos;s HPACK relied on TCP&apos;s in-order
                  delivery to keep the shared dynamic header table synchronized. Under QUIC, if Stream 4 overtakes a
                  dropped Stream 0 packet containing an HPACK table update, Stream 4 would fail to decompress!{' '}
                  <strong>QPACK</strong> splits table mutations onto dedicated unidirectional Encoder/Decoder control
                  streams and tags each HTTP/3 header block with a <code>Required Insert Count</code>: headers only
                  reference already-acknowledged dynamic entries (or static entries), preserving out-of-order decoding
                  with zero cross-stream HoL blocking!
                </li>
              </ul>
            </>
          ),
          terms: ['Monotonic Packet Number', 'Karn’s Ambiguity', 'MAX_STREAM_DATA', 'QPACK', 'Required Insert Count'],
          references: [
            {
              label: 'RFC 9002 — QUIC Loss Detection and Congestion Control',
              authors: 'Jana Iyengar, Ian Swett',
              venue: 'IETF',
              year: 2021,
            },
            {
              label: 'RFC 9204 — QPACK: Field Compression for HTTP/3',
              authors: 'Charles Krasic, Mike Bishop, Alan Frindell',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'quic-connection-migration',
          title: 'Connection Migration via 64-Bit Connection IDs',
          subtitle: 'Surviving Wi-Fi ↔ 5G handoffs and silent carrier NAT rebinding without dropping a single stream',
          tag: 'Internals',
          fragments: 3,
          takeaway:
            'By identifying connections with a 64-bit Destination Connection ID (DCID) in the QUIC Short Header instead of an IP/Port 4-tuple, QUIC survives Wi-Fi ↔ 5G switches and NAT rebinding seamlessly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BitField
                title="QUIC 1-RTT Short Header Packet Layout (RFC 9000 §17.3)"
                wordWidthLabel="Variable-Length Encrypted QUIC Packet"
                defaultSelectedId="q-dcid"
                segments={[
                  {
                    id: 'q-flags',
                    bits: '7:0',
                    name: 'Flags (1B)',
                    value: '0 | 1 | S | K',
                    widthWeight: 1.3,
                    tone: 'default',
                    description:
                      'Form=0 (Short Header), Fixed=1, Spin Bit (optional passive RTT observability bit), Reserved (protected), Key Phase (toggles on 1-RTT key rotation), Packet Number Length (protected).',
                  },
                  {
                    id: 'q-dcid',
                    bits: 'DCID (0–20 B)',
                    name: 'Destination Connection ID',
                    value: '64-bit CID (e.g. 0x7a3f…b105)',
                    widthWeight: 2.6,
                    tone: 'ok',
                    description:
                      'Uniquely identifies the QUIC connection independent of source IP or UDP port! Even when a phone jumps from Wi-Fi (192.168.1.42) to 5G (172.20.14.88), the server and L4 load balancers route the packet to the exact same QUIC session!',
                  },
                  {
                    id: 'q-pn',
                    bits: '1–4 B',
                    name: 'Packet Number',
                    value: 'Header-Protected',
                    widthWeight: 1.5,
                    tone: 'purple',
                    description:
                      'Masked via ChaCha20 or single-block AES-ECB header protection (sampling ciphertext) so passive sniffers cannot track packet counts or ossify sequence logic.',
                  },
                  {
                    id: 'q-payload',
                    bits: 'Payload',
                    name: 'AEAD Encrypted QUIC Frames',
                    value: 'STREAM / ACK / PATH_CHALLENGE',
                    widthWeight: 3.0,
                    tone: 'accent',
                    description:
                      'Contains multiplexed STREAM frames, ACK frames, flow-control updates, and PATH_CHALLENGE / PATH_RESPONSE validation frames — all authenticated by a 16-byte AEAD tag.',
                  },
                ]}
              />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Seamless Wi-Fi ↔ 5G Handoff
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Walk out of your house during a video call or download: TCP&apos;s <code>4-tuple</code> dies
                      instantly, forcing a brand-new 2-RTT reconnect. QUIC keeps streaming over 5G with the same{' '}
                      <code>DCID</code> — zero stall!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. PATH_CHALLENGE Verification
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      When packets arrive from the new 5G IP, the server sends an 8-byte random{' '}
                      <code>PATH_CHALLENGE</code> and caps rate (3× limit) until the client echoes{' '}
                      <code>PATH_RESPONSE</code> — preventing spoofed-IP traffic-redirection attacks!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Privacy + Anycast Load Balancing
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      The server pre-issues a pool of unused CIDs via <code>NEW_CONNECTION_ID</code> frames so the
                      client rotates CIDs on 5G (preventing ISP linkability) — while <strong>QUIC-LB</strong> (QUIC Load
                      Balancing) encodes backend server IDs inside the DCID for stateless L4 routing!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Beyond intentional Wi-Fi ↔ 5G roaming, Connection Migration quietly fixes one of the internet&apos;s
                most frequent silent killers: <strong>Carrier-Grade NAT (CGNAT) UDP Rebinding</strong>. Mobile carrier
                NAT gateways aggressively expire idle UDP port mappings (often after 30–60 seconds) and silently assign
                a new ephemeral external port on the next packet. Under TCP, a NAT rebind sends a fatal <code>RST</code>;
                under QUIC, the server simply recognizes the <code>DCID</code> and keeps going without missing a beat!
              </p>
              <Callout kind="invariant" title="Congestion Control Resets on Path Change (RFC 9000 §9.4)">
                A fast 500 Mbps Wi-Fi path and a congested 15 Mbps 5G tower have completely different bottleneck
                bandwidths and RTTs. Whenever a QUIC endpoint detects migration to a new network path, it MUST reset its
                congestion window (<code>cwnd</code>) and RTT estimator for the new path — preventing a giant Wi-Fi{' '}
                <code>cwnd</code> from blasting the 5G cell tower into instant packet loss.
              </Callout>
            </>
          ),
          terms: ['Destination Connection ID (DCID)', 'Connection Migration', 'NAT Rebinding', 'PATH_CHALLENGE', 'PATH_RESPONSE', 'QUIC-LB'],
          references: [
            {
              label: 'RFC 9000 §9 — Connection Migration',
              authors: 'Jana Iyengar, Martin Thomson',
              venue: 'IETF',
              year: 2021,
            },
          ],
        },
        {
          id: 'http-quic-hol-lab',
          title: 'Interactive Lab: HTTP/1.1 vs. HTTP/2 vs. QUIC (HTTP/3)',
          subtitle: 'Inject packet loss on Stream 1 and switch Wi-Fi → 5G mid-transfer to see TCP HoL & CID Migration live',
          tag: 'Lab',
          takeaway:
            'Test both faults: under 1 dropped packet on Stream 1, HTTP/2 stalls Streams 2 & 3 while QUIC delivers them immediately; on Wi-Fi → 5G, TCP dies while QUIC migrates seamlessly via CID.',
          visual: <HttpQuicHolLab />,
          notes: (
            <>
              <p>
                Now that you have mastered HTTP/1.1, HTTP/2, TCP Head-of-Line blocking, QUIC 1-RTT/0-RTT, monotonic
                Packet Numbers, and 64-bit CID Connection Migration, run these four guided experiments (fixed network{' '}
                <code>RTT = 60 ms</code> — use <strong>Step</strong> to inspect individual ticks!):
              </p>
              <ol>
                <li>
                  <strong>Baseline Handshake &amp; Multiplexing:</strong> Run <em>HTTP/1.1</em> (300 ms: 120 ms
                  handshake + 3 sequential 60 ms asset RTTs), then <em>HTTP/2</em> (180 ms: 120 ms handshake + 60 ms
                  multiplexed fetch), then <em>HTTP/3</em> (120 ms with 1-RTT, or <strong>60 ms</strong> with{' '}
                  <em>0-RTT Resumption</em>!).
                </li>
                <li>
                  <strong>TCP Head-of-Line Blocking:</strong> Select <em>HTTP/2 over TCP</em>, click{' '}
                  <strong>Drop 1 Pkt on Stream 1</strong>, then <strong>Start Fetch</strong> (or <strong>Step</strong>).
                  Watch <code>style.css</code> and <code>hero.webp</code> sit trapped in <code>BUF</code> (
                  <code>HoL STALL</code>) inside the kernel TCP receive queue until <code>S1-P2</code> finishes
                  retransmitting at 240 ms!
                </li>
                <li>
                  <strong>QUIC Independent Streams:</strong> Switch to <em>HTTP/3 over QUIC</em>, arm{' '}
                  <strong>Drop 1 Pkt on Stream 1</strong>, and run again. Notice <code>style.css</code> and{' '}
                  <code>hero.webp</code> complete immediately at 120 ms with <strong>0 ms cross-stream stall</strong>{' '}
                  while ONLY <code>app.js</code> waits 1 RTT (+60 ms) for monotonic <code>PN#10</code> retransmission!
                </li>
                <li>
                  <strong>Connection Migration (Wi-Fi → 5G):</strong> Arm <strong>Switch Wi-Fi → 5G</strong> on{' '}
                  <em>HTTP/2</em> vs. <em>HTTP/3</em>. Watch TCP shatter its 4-tuple, discard incomplete transfers, and
                  pay a full +120 ms reconnect penalty, whereas QUIC continues seamlessly using its 64-bit Connection ID!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'quic-internals-check',
          title: 'Retrieval Check: Monotonic Packet Numbers & Path Validation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A smartphone streaming live video over QUIC (HTTP/3) walks from office Wi-Fi (198.51.100.12) onto 5G (203.0.113.77) while simultaneously experiencing a dropped video frame on Stream 4."
              prompt="Which pair of RFC 9000 mechanisms allows the server to (1) measure an accurate RTT on the retransmitted Stream 4 data AND (2) safely migrate traffic to the new 5G IP?"
              options={[
                {
                  id: 'a',
                  label: 'Send Stream 4 in a new monotonic Packet Number (no Karn ambiguity) + match DCID with PATH_CHALLENGE',
                  detail: 'Unique Packet Numbers make every ACK unambiguous; PATH_CHALLENGE prevents off-path IP spoofing redirection.',
                },
                {
                  id: 'b',
                  label: 'Reuse the original Packet Number so TCP SACK tracks the retransmit + keep the Wi-Fi 4-tuple on 5G',
                  detail: 'QUIC never reuses Packet Numbers and the client’s IP/port 4-tuple physically changed on 5G.',
                },
                {
                  id: 'c',
                  label: 'Run a fresh 2-RTT TLS 1.3 handshake on 5G while QPACK pauses other streams until Stream 4 arrives',
                  detail: 'QUIC migration requires zero TLS re-handshake and QPACK avoids cross-stream HoL stalls.',
                },
                {
                  id: 'd',
                  label: 'Disable AEAD encryption during the 5G transition so carrier NATs can rewrite the QUIC Stream IDs',
                  detail: 'QUIC never disables AEAD encryption and NATs never see encrypted Stream IDs.',
                },
              ]}
              correctId="a"
              explanation="QUIC assigns a strictly monotonic Packet Number to every transmitted UDP packet — even retransmissions of Stream 4 carry a fresh Packet Number, completely eliminating Karn's Algorithm ambiguity so RTT samples stay accurate during packet loss. Meanwhile, the server identifies the existing session via its 64-bit Destination Connection ID (DCID) and validates ownership of the new 5G IP using an 8-byte PATH_CHALLENGE / PATH_RESPONSE exchange while resetting cwnd for the new path."
            />
          ),
          notes: (
            <>
              <p>
                Walk through both halves of option <strong>A</strong> to see why it is the exact RFC 9000 design:
              </p>
              <ol>
                <li>
                  <strong>1. Accurate RTT During Loss (Monotonic Packet Numbers):</strong> When a frame from Stream 4
                  drops, QUIC places the retransmitted Stream 4 data inside a <em>brand-new</em> strictly monotonic
                  Packet Number rather than reusing the lost packet&apos;s number. That eliminates Karn&apos;s RTT
                  ambiguity completely: the ACK identifies the exact retransmission timestamp, keeping BBR/CUBIC RTT
                  measurements accurate even during packet loss.
                </li>
                <li>
                  <strong>2. Safe Wi-Fi → 5G Roaming (<code>DCID</code> + <code>PATH_CHALLENGE</code>):</strong> When the
                  phone switches from <code>198.51.100.12</code> to <code>203.0.113.77</code>, the server still matches
                  the session via its 64-bit Destination Connection ID (<code>DCID</code>). To prevent an off-path
                  attacker from spoofing the 5G source IP and redirecting victim traffic, the server sends an 8-byte
                  random <code>PATH_CHALLENGE</code> (capped by the 3× anti-amplification limit) and resets{' '}
                  <code>cwnd</code> for the new path once <code>PATH_RESPONSE</code> returns.
                </li>
                <li>
                  <strong>Privacy &amp; Distractors:</strong> Per RFC 9000 §9.5, the client rotates to an unused{' '}
                  <code>DCID</code> from prior <code>NEW_CONNECTION_ID</code> frames so sniffers cannot correlate the
                  Wi-Fi and 5G IPs. Options <strong>B</strong>, <strong>C</strong>, and <strong>D</strong> fail because
                  QUIC never reuses packet numbers, never requires a TLS re-handshake on migration, and never disables
                  AEAD encryption.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },

    // =========================================================================
    // SECTION 6.2.3 — STATE OF THE ART (6 Slides)
    // =========================================================================
    {
      id: 'quic-sota-production-nextgen',
      number: '6.2.3',
      title: 'QUIC CPU Offloads, Discovery, WebTransport, MASQUE & Multipath Frontier',
      depth: 'sota',
      summary:
        'Why naive user-space QUIC burned 2–3× server CPU vs. kernel TCP, how Linux UDP GSO/GRO + SO_TXTIME + io_uring closed the gap, HTTP/3 discovery & Happy Eyeballs, WebTransport & MASQUE, plus the modern frontier: Multipath QUIC, Extensible Priorities (RFC 9218) & CONNECT-IP (RFC 9484).',
      prerequisites: [
        'QUIC architecture & 1-RTT handshake (Section 6.2.2)',
        'DNS HTTPS RR (Section 6.1.1)',
        'BBR packet pacing (Chapter 5)',
      ],
      terms: [
        'UDP GSO (UDP_SEGMENT)',
        'UDP GRO (UDP_GRO)',
        'SO_TXTIME / EDT',
        'sendmmsg / io_uring',
        'Alt-Svc',
        'Happy Eyeballs',
        'WebTransport',
        'RFC 9221 QUIC Datagrams',
        'MASQUE (RFC 9298)',
        'Multipath QUIC (MP-QUIC)',
        'Extensible Priorities (RFC 9218)',
        'CONNECT-IP (RFC 9484)',
      ],
      slides: [
        {
          id: 'quic-cpu-bottleneck-overview',
          title: 'Why Naive QUIC Burns 2–3× Server CPU vs. Kernel TCP',
          subtitle: 'Per-packet UDP syscalls & 1,200 B AEAD encryption vs. 64 KiB TCP TSO/GRO + kTLS offloads',
          tag: 'SOTA',
          fragments: 3,
          takeaway:
            'Naive UDP sockets execute ~100,000 syscalls/sec per Gbps while kernel TCP batches 64 KiB super-segments — so closing QUIC’s CPU tax required bringing GSO, GRO, and kernel pacing to UDP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <MetricChart
                title="Approximate TX Syscalls per Second at 1 Gbps Throughput (1,200 B QUIC vs. 64 KiB Batches)"
                defaultScale="log"
                allowScaleToggle={true}
                items={[
                  {
                    label: 'Naive User-Space QUIC (1 pkt / sendmsg)',
                    sublabel: '~100k kernel transitions/s + per-pkt 1,200 B AEAD + user-space timers',
                    value: 100000,
                    displayValue: '~100,000 /s',
                    tone: 'danger',
                  },
                  {
                    label: 'Optimized Linux QUIC (GSO 8–10 pkt burst + GRO)',
                    sublabel: 'Batched UDP_SEGMENT trains + SO_TXTIME pacing + io_uring async ring',
                    value: 11000,
                    displayValue: '~11,000 /s',
                    tone: 'ok',
                  },
                  {
                    label: 'Kernel TCP + 64 KiB TSO/GRO + kTLS',
                    sublabel: 'TSO (TCP Segmentation Offload: NIC slices 64 KiB writes) + 16 KiB kernel TLS',
                    value: 1950,
                    displayValue: '~1,950 /s',
                    tone: 'accent',
                  },
                ]}
                footnote="Each Linux syscall pays user↔kernel mode switch + Spectre/Meltdown isolation overhead — batching packets amortizes that fixed cost across an entire burst!"
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Per-Packet Syscalls &amp; Crypto
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Kernel TCP sends <strong>64 KiB</strong> via 1 write + <strong>kTLS</strong> (kernel TLS) 16 KiB
                      records. Naive QUIC paid 1 syscall, 1 AEAD pass, and 1 header mask per 1,200 B packet!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. GSO &amp; GRO Offloads
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>GSO (Generic Segmentation Offload)</strong> slices one large TX buffer into wire packets;{' '}
                      <strong>GRO (Generic Receive Offload)</strong> merges incoming RX packets before user space!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. cmsg Metadata &amp; io_uring
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Linux attaches per-burst metadata via <strong><code>cmsg</code></strong> (ancillary socket control
                      messages: segment size + pacing timestamp) and batches async I/O via{' '}
                      <strong><code>io_uring</code></strong> shared rings.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three bars of the <code>MetricChart</code> above to see why early QUIC (2018–2020)
                burned <strong>2–3× more CPU per Gbps</strong> than kernel TCP and how Linux offloads closed the gap:
              </p>
              <ol>
                <li>
                  <strong>Bar 1 — Naive User-Space QUIC (<code>~100,000 /s</code>):</strong> At 1 Gbps with ~1,200 B
                  packets, issuing one <code>sendmsg()</code> / <code>recvmsg()</code> per packet forces ~100k
                  user↔kernel transitions per second (each paying Spectre/Meltdown isolation overhead), plus per-packet
                  AEAD, per-packet header-protection masking, and user-space BBR pacing timers firing every ~50 µs.
                </li>
                <li>
                  <strong>Bar 2 — Optimized Linux QUIC (<code>~11,000 /s</code>):</strong> Batching 8–10 packet pacing
                  bursts via <code>UDP_SEGMENT</code> (GSO), coalescing RX packets via <code>UDP_GRO</code>, offloading
                  nanosecond BBR release to <code>SO_TXTIME</code>, and queuing via <code>io_uring</code> cuts syscall
                  rate by <strong>~9×</strong> — slashing QUIC TX/RX CPU by 50–65% in production edge servers.
                </li>
                <li>
                  <strong>Bar 3 — Kernel TCP + 64 KiB TSO/GRO + kTLS (<code>~1,950 /s</code>):</strong> Two decades of
                  NIC hardware segmentation offloads (<strong>TSO</strong>) plus 16 KiB in-kernel TLS (<code>kTLS</code>)
                  let a single 64 KiB <code>write()</code> emit ~44–53 wire segments, setting the efficiency baseline
                  that batched UDP offloads nearly match.
                </li>
              </ol>
              <Callout kind="invariant" title="Syscall Amortization & Why User-Space Timers Don't Scale">
                Post-2018 CPU mitigations for <strong>Spectre/Meltdown</strong> made every user↔kernel transition
                noticeably pricier. Amortizing that fixed transition cost across multi-packet GSO/GRO bursts is mandatory
                before deploying QUIC at multi-Tbps scale (code details on the next slide).
              </Callout>
            </>
          ),
          terms: ['QUIC CPU Tax', 'GSO (Generic Segmentation Offload)', 'GRO (Generic Receive Offload)', 'kTLS', 'cmsg (Ancillary Socket Data)', 'io_uring'],
        },
        {
          id: 'quic-cpu-gso-gro',
          title: 'Linux UDP Offloads in Code: UDP_SEGMENT, UDP_GRO & SO_TXTIME',
          subtitle: 'Implementing batched TX/RX and paced BBR bursts via POSIX cmsg ancillary socket options',
          tag: 'SOTA',
          takeaway:
            'Combining Linux UDP_SEGMENT (GSO), UDP_GRO, and SO_TXTIME pacing bursts (4–10 packets / ~1 ms of BBR rate) slashes QUIC server CPU by 50–65% without creating 64 KiB micro-bursts.',
          visual: (
            <CodeWalkthrough
              title="High-Throughput Production QUIC Socket Setup on Linux 5.x / 6.x"
              filename="quic_udp_offloads.c"
              language="c"
              code={LINUX_UDP_GSO_CODE}
              steps={[
                {
                  title: 'UDP GRO (Receive Coalescing)',
                  tag: 'Linux 5.0+',
                  lines: [1, 2, 3],
                  explanation:
                    'Without UDP GRO, every 1,200-byte incoming QUIC packet triggers a separate syscall/socket wakeup. UDP_GRO tells the Linux kernel to coalesce consecutive UDP packets for the same 4-tuple into one large super-buffer (up to 64 KiB) before crossing into user space — slashing RX syscall CPU by 3–5×!',
                },
                {
                  title: 'EDT Kernel Pacing (SO_TXTIME)',
                  tag: 'BBR Pacing',
                  lines: [5, 6, 7],
                  explanation:
                    'Modern BBR congestion control paces packets smoothly across microseconds. Firing user-space timers per packet burns massive CPU. SO_TXTIME + Linux fq qdisc (Earliest Departure Time) offloads nanosecond-accurate packet release directly to the kernel/NIC!',
                },
                {
                  title: 'UDP GSO (UDP_SEGMENT Paced Bursts)',
                  tag: 'Linux 4.18+',
                  lines: [9, 10, 11, 12, 13, 14, 15, 16],
                  explanation:
                    'UDP_SEGMENT passes segment size (1,200 B) via a cmsg control header so ONE sendmsg() slices a contiguous buffer into wire packets (~3× TX speedup!). Crucial production caveat: with SO_TXTIME, servers cap each GSO train to a small BBR pacing burst (e.g., 4–10 packets / ~1 ms of rate) rather than blasting all 53 packets (64 KiB) at one timestamp!',
                },
                {
                  title: 'Single Batched Syscall (+ io_uring)',
                  tag: 'Zero-Copy Path',
                  lines: [18, 19, 20, 21, 22, 24],
                  explanation:
                    'Pairing UDP_SEGMENT + SCM_TXTIME (with sendmmsg/recvmmsg or Linux io_uring async submission rings) amortizes user↔kernel syscall & Spectre/Meltdown isolation overhead across the entire burst — bringing production QUIC close to kernel TCP efficiency!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Staff engineers must never treat QUIC as a &ldquo;free lunch.&rdquo; When Cloudflare, Meta, and Fastly
                first deployed QUIC at multi-Tbps edge scale (2018–2020), QUIC consumed roughly{' '}
                <strong>2× to 3× more server CPU per Gbps</strong> than Linux kernel TCP + kTLS. Three bottlenecks drove
                that CPU tax:
              </p>
              <ol>
                <li>
                  <strong>Per-Packet Syscall Overhead:</strong> Naive UDP sockets made one <code>sendmsg()</code> /{' '}
                  <code>recvmsg()</code> kernel transition per 1,200-byte packet (~100,000 syscalls/sec per Gbps!),
                  whereas TCP used 64 KiB <code>TSO</code>/<code>GSO</code>/<code>GRO</code> super-segments.
                </li>
                <li>
                  <strong>Per-Packet Crypto + Header Protection:</strong> QUIC encrypts every ~1,200 B packet
                  individually (vs. TLS-over-TCP encrypting 16 KiB records) and applies per-packet header-protection
                  masking.
                </li>
                <li>
                  <strong>User-Space Timers &amp; Memory Copies:</strong> Fine-grained BBR pacing and copying buffers
                  across the kernel/user-space boundary.
                </li>
              </ol>
              <Callout kind="production" title="Production Results (Cloudflare & Fastly Engineering Reports)">
                Enabling Linux <strong>UDP GSO (<code>UDP_SEGMENT</code>)</strong>,{' '}
                <strong>UDP GRO (<code>UDP_GRO</code>)</strong>, <strong><code>SO_TXTIME</code></strong> pacing, and{' '}
                <strong><code>io_uring</code></strong> reduced QUIC TX/RX CPU usage by over 50–65% in production edge
                benchmarks — allowing modern servers (e.g., Cloudflare <code>quiche</code>, Meta <code>mvfst</code>,
                NGINX/Envoy) to serve 30–40%+ of global web traffic over HTTP/3 efficiently!
              </Callout>
            </>
          ),
          terms: ['UDP GSO', 'UDP_SEGMENT', 'UDP GRO', 'SO_TXTIME', 'sendmmsg / recvmmsg', 'io_uring'],
        },
        {
          id: 'http3-discovery-fallback',
          title: 'HTTP/3 Discovery (Alt-Svc vs. DNS HTTPS) & Happy Eyeballs',
          subtitle: 'Bootstrapping HTTP/3 on connection #1 while seamlessly surviving UDP-blocking firewalls',
          tag: 'SOTA',
          fragments: 2,
          takeaway:
            'DNS HTTPS records (RFC 9460) let browsers launch HTTP/3 on the very first visit without waiting for an Alt-Svc header, while Happy Eyeballs races TCP/443 in parallel to survive UDP-blocking firewalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Http3DiscoverySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why ~3–7% of Paths Still Block UDP/443
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Legacy corporate firewalls and hotel captive portals often block non-DNS UDP outright (to stop
                      VPNs or simplify <strong>DPI — Deep Packet Inspection</strong> TLS scanning) or aggressively
                      rate-limit UDP floods. Hard-requiring QUIC would break millions of enterprise users!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Automatic Fallback &amp; Live QUIC Observability
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Happy Eyeballs</strong> races TCP/443 if QUIC stalls (~100–300 ms) — upgrading from legacy{' '}
                      <strong>Alt-Svc</strong> (Alternative Services) headers to Visit-#1 DNS <code>HTTPS</code>{' '}
                      discovery. Inspect live: <code>curl -v --http3-only https://example.com</code>,{' '}
                      <code>SSLKEYLOGFILE</code> + <code>tshark -Y quic</code>, or <code>qlog</code> / <code>qvis</code>{' '}
                      (tracking 3× stalls &amp; <strong>PTOs</strong> — Probe Timeouts when ACKs stop arriving).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A URL like <code>https://example.com</code> does not specify whether to use HTTP/1.1, HTTP/2, or HTTP/3.
                Historically, browsers connected over TCP/443 first, negotiated HTTP/2 via TLS{' '}
                <strong>ALPN (Application-Layer Protocol Negotiation)</strong>, and learned about HTTP/3 from the
                server&apos;s <code>Alt-Svc: h3=&quot;:443&quot;; ma=86400</code> response header — meaning the critical{' '}
                <em>cold first visit</em> never got QUIC&apos;s 1-RTT speedup!
              </p>
              <p>
                <strong>RFC 9460 (DNS <code>HTTPS</code> Resource Record)</strong> solved cold-start discovery: browsers
                now issue an <code>HTTPS</code> DNS query in parallel with <code>A</code>/<code>AAAA</code>, receiving{' '}
                <code>alpn=&quot;h3,h2&quot;</code>, IP hints, and ECH configs before sending a single transport packet.
                Paired with <strong>Happy Eyeballs</strong> racing (QUIC UDP/443 vs. TCP/443 fallback), users get 1-RTT
                HTTP/3 on open networks and silent fallback behind restrictive corporate firewalls.
              </p>
              <Callout kind="pitfall" title="Watch Out for UDP MTU Blackholes on Asymmetric Networks">
                Some enterprise networks pass small UDP packets but silently drop 1,200+ byte UDP packets (or fragmented
                UDP). QUIC therefore mandates <strong>DPLPMTUD (Datagram Packetization Layer Path MTU Discovery, RFC 8899)</strong>{' '}
                — starting at 1,200 bytes (DF bit set, never relying on ICMP) and probing upward to ~1,350–1,452 bytes
                only when probe packets are explicitly acknowledged!
              </Callout>
            </>
          ),
          terms: ['Alt-Svc', 'DNS HTTPS RR', 'Happy Eyeballs', 'DPLPMTUD', 'UDP/443 Blocking'],
          references: [
            {
              label: 'RFC 9114 — HTTP/3',
              authors: 'Mike Bishop',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'webtransport-and-masque',
          title: 'Next-Gen Protocols Built on QUIC: WebTransport & MASQUE',
          subtitle: 'Unreliable datagrams in browsers and multiplexed HTTP/3 VPN tunneling without TCP-over-TCP meltdown',
          tag: 'SOTA',
          fragments: 2,
          takeaway:
            'QUIC is now a universal transport substrate: WebTransport exposes reliable streams + unreliable datagrams to web apps, while MASQUE (RFC 9298) powers modern HTTP/3 VPNs like Apple Private Relay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WebTransportMasqueSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      WebTransport vs. WebSockets &amp; WebRTC
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>WebSockets</strong> run over a single TCP stream (suffering full HoL stalls for live
                      feeds). <strong>WebRTC</strong> offers UDP datagrams but drags in heavy P2P{' '}
                      <code>ICE/STUN</code> (NAT-traversal protocols: Interactive Connectivity Establishment &amp;
                      Session Traversal Utilities for NAT), <code>SDP</code> (Session Description Protocol), &amp;{' '}
                      <code>SCTP</code> machinery. <strong>WebTransport</strong> gives client–server apps BOTH
                      multiplexed reliable streams AND unreliable RFC 9221 datagrams over standard HTTP/3!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      MASQUE (RFC 9298) in Production
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>MASQUE (Multiplexed Application Substrate over QUIC Encryption)</strong> extends HTTP/3
                      with <code>CONNECT-UDP</code> (RFC 9298) &amp; length-prefixed <strong>HTTP Capsules</strong>{' '}
                      (structured control/datagram frames) — powering <strong>Apple iCloud Private Relay</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once QUIC solved middlebox ossification, encryption, congestion control, and connection migration over
                UDP/443, the IETF realized QUIC was far bigger than just fetching HTML: it is the first deployable
                general-purpose L4 transport evolution since TCP in 1981!
              </p>
              <Callout kind="invariant" title="Why TCP-over-TCP Tunnels Cause Meltdown (And How RFC 9221 Fixes It)">
                Classic HTTP <code>CONNECT</code> proxies tunnel inner TCP connections inside an outer TCP connection.
                Under modest packet loss, the outer TCP stalls waiting for retransmission, causing the <em>inner</em>{' '}
                TCP&apos;s RTO timer to expire and inject duplicate retransmissions into the already-congested outer TCP
                buffer — triggering exponential queueing collapse known as <strong>TCP-over-TCP Meltdown</strong>!{' '}
                <strong>MASQUE (RFC 9298 / RFC 9484)</strong> avoids meltdown by encapsulating inner packets inside{' '}
                <strong>unreliable QUIC Datagrams (RFC 9221)</strong>: the outer QUIC layer encrypts and congestion-controls
                the datagrams, but <em>never retransmits dropped datagrams</em> — leaving loss recovery solely to the
                end-to-end inner protocol!
              </Callout>
              <Callout kind="research" title="Apple iCloud Private Relay Architecture">
                Apple iCloud Private Relay uses two-hop oblivious HTTP/3 MASQUE proxies: the user&apos;s device opens an
                encrypted QUIC/MASQUE tunnel to an <em>Ingress Proxy</em> (operated by Apple, which sees the user&apos;s
                IP address but cannot decrypt the target hostname) and nests a second encrypted tunnel through it to an{' '}
                <em>Egress Proxy</em> (operated by a third-party CDN like Cloudflare/Fastly/Akamai, which sees the
                destination hostname but never sees the user&apos;s real IP!).
              </Callout>
            </>
          ),
          terms: ['WebTransport', 'RFC 9221 QUIC Datagrams', 'MASQUE', 'RFC 9298 CONNECT-UDP', 'RFC 9484 CONNECT-IP', 'TCP-over-TCP Meltdown', 'Apple Private Relay'],
          references: [
            {
              label: 'RFC 9221 — An Unreliable Datagram Extension to QUIC',
              authors: 'Tommy Pauly, Eric Kinnear, David Schinazi',
              venue: 'IETF',
              year: 2022,
            },
            {
              label: 'RFC 9298 — Proxying UDP in HTTP (MASQUE CONNECT-UDP)',
              authors: 'David Schinazi',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'quic-frontier-mpquic-priorities-connectip',
          title: 'Modern QUIC Frontier: Multipath QUIC, Extensible Priorities (RFC 9218) & CONNECT-IP (RFC 9484)',
          subtitle: 'Simultaneous Wi-Fi + 5G aggregation, flat u=0..7 stream scheduling, and Layer-3 IP VPN capsules',
          tag: 'SOTA',
          fragments: 3,
          takeaway:
            'QUIC keeps evolving at app speed: Multipath QUIC aggregates Wi-Fi + 5G concurrently, RFC 9218 replaces complex HTTP/2 trees with Priority: u=0, i, and RFC 9484 turns HTTP/3 into a full L3 IP VPN.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <QuicFrontierSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Single-Path vs. Multipath QUIC
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      RFC 9000 Connection Migration switches <em>one</em> active path on failover.{' '}
                      <strong>Multipath QUIC (MP-QUIC)</strong> keeps Wi-Fi &amp; 5G active <em>simultaneously</em> with
                      per-path packet number spaces, CIDs, and independent congestion windows!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Extensible Priorities (RFC 9218)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Replaces buggy HTTP/2 priority trees with one compact header: <code>Priority: u=0, i</code>.{' '}
                      <code>u=0..7</code> sets urgency (0 highest) and boolean <code>i</code> marks incremental streams
                      (progressive images/HTML) safe to interleave!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      CONNECT-IP (RFC 9484) L3 Tunneling
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Negotiates virtual VPN IP addresses and routes via HTTP/3 Capsules (<code>ADDRESS_ASSIGN</code>,{' '}
                      <code>ROUTE_ADVERTISEMENT</code>) while carrying raw inner IP packets inside RFC 9221 unreliable
                      QUIC Datagrams (e.g., Cloudflare WARP over MASQUE)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Because QUIC lives in user space and encrypts its transport headers against middlebox ossification, the
                IETF QUIC and MASQUE working groups ship major L4/L7 transport innovations years faster than kernel TCP:
              </p>
              <ul>
                <li>
                  <strong>Multipath QUIC (<code>draft-ietf-quic-multipath</code>):</strong> Standard RFC 9000 Connection
                  Migration is <em>active-standby</em> (only one path carries data at a time). Multipath QUIC enables{' '}
                  <em>active-active</em> Wi-Fi + 5G path aggregation — assigning each path its own Packet Number space,
                  Destination Connection ID, RTT estimator, and congestion controller so a smartphone can seamlessly
                  stripe bandwidth or duplicate critical VoIP/gaming packets across both radios during Wi-Fi fadeout!
                </li>
                <li>
                  <strong>Extensible Prioritization Scheme for HTTP (RFC 9218, 2022):</strong> HTTP/2&apos;s original
                  RFC 7540 dependency-tree priority scheme proved notoriously complex to implement consistently across
                  CDNs and browsers. RFC 9218 replaces it with two simple Structured Field parameters carried in HTTP/2
                  and HTTP/3 (<code>Priority: u=0, i</code>): an urgency integer <code>u</code> from <code>0</code>{' '}
                  (render-blocking CSS/HTML) to <code>7</code> (background prefetch), plus an <code>i</code>{' '}
                  (incremental) boolean telling the server whether to serialize or round-robin concurrent streams at the
                  same urgency level.
                </li>
                <li>
                  <strong>MASQUE <code>CONNECT-IP</code> (RFC 9484, 2023):</strong> While RFC 9298 proxies individual
                  UDP flows, <code>CONNECT-IP</code> establishes a full Layer-3 IP tunnel inside an HTTP/3 request.
                  Control messages travel as length-prefixed <strong>HTTP Capsules (RFC 9297)</strong> on the stream
                  (assigning client VPN IPs and routing prefixes), while raw inner IPv4/IPv6 packets fly over unreliable{' '}
                  <strong>QUIC Datagrams (RFC 9221)</strong> — allowing Zero-Trust VPNs (like Cloudflare WARP and
                  enterprise SASE agents) to traverse strict HTTPS-only firewalls without WireGuard/IPsec UDP port blocks
                  or TCP-over-TCP meltdown!
                </li>
              </ul>
            </>
          ),
          terms: ['Multipath QUIC (MP-QUIC)', 'Extensible Priorities (RFC 9218)', 'Priority: u=0, i', 'CONNECT-IP (RFC 9484)', 'HTTP Capsules (RFC 9297)'],
          references: [
            {
              label: 'RFC 9218 — Extensible Prioritization Scheme for HTTP',
              authors: 'Kazuho Oku, Lucas Pardue',
              venue: 'IETF',
              year: 2022,
            },
            {
              label: 'RFC 9484 — Proxying IP in HTTP (MASQUE CONNECT-IP)',
              authors: 'Tommy Pauly, David Schinazi, Alex Chernyakhovsky, Mirja Kühlewind, Magnus Westerlund',
              venue: 'IETF',
              year: 2023,
            },
            {
              label: 'IETF QUIC WG — Multipath Extension for QUIC (draft-ietf-quic-multipath)',
              authors: 'Yanmei Liu, Yunfei Ma, Quentin De Coninck, Olivier Bonaventure, Christian Huitema, Mirja Kühlewind',
              venue: 'IETF',
              year: 2025,
            },
          ],
        },
        {
          id: 'quic-sota-check',
          title: 'Retrieval Check: High-Throughput QUIC Proxy & Avoiding TCP Meltdown',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An edge infrastructure team builds an encrypted HTTP/3 VPN proxy on Linux 6.x servers. Initial benchmarks show two problems: (1) QUIC servers consume 2.5× more CPU per Gbps than kernel TCP due to per-packet sendmsg()/recvmsg() syscalls, and (2) tunneling inner TCP flows inside reliable HTTP/2 TCP streams suffers severe throughput collapse under 2% packet loss."
              prompt="Which combination of Linux kernel offloads and QUIC protocol primitives resolves BOTH the server CPU bottleneck AND the nested-tunnel meltdown?"
              options={[
                {
                  id: 'a',
                  label: 'Revert to HTTP/1.1 with 6 parallel TCP sockets and disable TLS 1.3 Forward Secrecy to cut CPU',
                  detail: 'Running TCP-over-TCP on 6 HTTP/1.1 sockets still triggers TCP-over-TCP meltdown and destroys security.',
                },
                {
                  id: 'b',
                  label: 'Disable congestion control and set UDP_SEGMENT = 64 B so every packet bypasses Linux kernel queues',
                  detail: '64-byte packets worsen syscall overhead by 20× and disabling congestion control causes congestion collapse.',
                },
                {
                  id: 'c',
                  label: 'Enable UDP GSO/GRO + SO_TXTIME pacing + tunnel inner flows via MASQUE RFC 9221 QUIC Datagrams',
                  detail: 'GSO/GRO amortize syscalls across ~53 packets; unreliable QUIC datagrams eliminate outer double-retransmission meltdown.',
                },
                {
                  id: 'd',
                  label: 'Combine Alt-Svc headers with DNSSEC RRSIG records to compress inner TCP retransmits inside QPACK',
                  detail: 'Alt-Svc, DNSSEC, and QPACK handle discovery, DNS integrity, and HTTP header compression — not syscalls or tunnel meltdown.',
                },
              ]}
              correctId="c"
              explanation="Linux UDP GSO (UDP_SEGMENT) lets user-space QUIC send up to 64 KiB (~53 MTU-sized UDP packets) in one sendmsg() syscall, while UDP GRO coalesces incoming packets and SO_TXTIME offloads BBR pacing — slashing the 2.5× QUIC CPU tax. Simultaneously, tunneling traffic with MASQUE (RFC 9298/9484) over unreliable QUIC Datagrams (RFC 9221) eliminates TCP-over-TCP meltdown because outer QUIC never double-retransmits dropped inner packets."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why <strong>C</strong> solves both production bottlenecks in the scenario while{' '}
                <strong>A</strong>, <strong>B</strong>, and <strong>D</strong> fail:
              </p>
              <ol>
                <li>
                  <strong>1. Eliminating the 2.5× Server CPU Tax:</strong> Enabling Linux <code>UDP_SEGMENT</code>{' '}
                  (GSO) batches multi-packet BBR pacing bursts into one <code>sendmsg()</code> syscall,{' '}
                  <code>UDP_GRO</code> coalesces incoming packets in kernel before waking user space, and{' '}
                  <code>SO_TXTIME</code> offloads nanosecond packet pacing to the kernel/NIC — collapsing the ~100k/s
                  syscall overhead.
                </li>
                <li>
                  <strong>2. Eliminating TCP-over-TCP Meltdown:</strong> Tunneling inner TCP inside reliable HTTP/2
                  streams causes outer TCP retransmissions to stall the inner flow until inner RTOs fire duplicate
                  retransmits. Tunneling via <strong>MASQUE</strong> (RFC 9298/9484) inside{' '}
                  <strong>unreliable QUIC Datagrams (RFC 9221)</strong> ensures outer QUIC encrypts and
                  congestion-controls the tunnel without ever double-retransmitting dropped inner packets.
                </li>
                <li>
                  <strong>Why Distractors Fail:</strong> Reverting to 6 HTTP/1.1 TCP tunnels still melts down under loss
                  and strips security (<strong>A</strong>); 64-byte segments multiply syscalls 20× while disabling
                  congestion control collapses the network (<strong>B</strong>); and <code>Alt-Svc</code>, DNSSEC, and
                  QPACK do not address kernel syscalls or tunnel retransmissions (<strong>D</strong>).
                </li>
              </ol>
              <p>
                With DNS, TLS 1.3, HTTP/2, and QUIC/HTTP/3 mastered, Chapter 7 zooms inside the datacenter and cloud
                fabric — exploring how Clos networks, ECMP hashing, L4 DSR / L7 load balancers, VPC overlays, and AI GPU
                RoCEv2 fabrics carry these flows at 400–800 Gbps scale!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
