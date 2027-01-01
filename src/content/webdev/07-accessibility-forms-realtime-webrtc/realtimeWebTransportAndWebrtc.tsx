import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { A11yFormsAndRealtimeWebLab } from './labs/A11yFormsAndRealtimeWebLab';

function TransportSpectrumSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Short Polling, Long Polling, Server-Sent Events, WebSockets, and WebRTC across directionality, transport protocol, and use cases"
    >
      <rect x="10" y="8" width="800" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Real-Time Web Transport Matrix (HTTP Polling → SSE → WebSockets → WebRTC &amp; WebTransport)
      </text>

      {[
        {
          name: 'Short / Long Polling',
          proto: 'HTTP/1.1 or HTTP/2',
          dir: 'Client → Server (Pull)',
          fit: 'Legacy firewalls / rare jobs',
          tone: 'warn',
        },
        {
          name: 'Server-Sent Events (SSE)',
          proto: 'H2 / H3 (TCP or QUIC)',
          dir: 'Server → Client (Push)',
          fit: 'LLM tokens, feeds, tickers',
          tone: 'ok',
        },
        {
          name: 'WebSockets (RFC 6455)',
          proto: 'TCP + TLS (or H2 RFC 8441)',
          dir: 'Full-Duplex Bidirectional',
          fit: 'Chat, collab cursors, RPC',
          tone: 'accent',
        },
        {
          name: 'WebRTC & WebTransport',
          proto: 'UDP (ICE/DTLS) or QUIC H3',
          dir: 'P2P / Unreliable Datagrams',
          fit: 'Audio/video, games, telemetry',
          tone: 'purple',
        },
      ].map((card, i) => {
        const x = 22 + i * 195;
        return (
          <g key={card.name}>
            <rect
              x={x}
              y="46"
              width="186"
              height="134"
              rx="8"
              fill={`var(--${card.tone}-soft)`}
              stroke={`var(--${card.tone})`}
              strokeWidth="1.5"
            />
            <text
              x={x + 93}
              y="68"
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fill={`var(--${card.tone})`}
            >
              {card.name}
            </text>
            <rect x={x + 10} y="80" width="166" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 93} y="97" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
              {card.proto}
            </text>
            <rect x={x + 10} y="112" width="166" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 93} y="129" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {card.dir}
            </text>
            <text x={x + 93} y="160" textAnchor="middle" fontSize="8.3" fontWeight="600" fill="var(--text)">
              {card.fit}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function WebRtcIceStunTurnSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="WebRTC NAT traversal using Signaling Server for SDP exchange, STUN for public reflexive IP discovery, and TURN relay for symmetric NAT fallback"
    >
      <defs>
        <marker id="rtc-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rtc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="rtc-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        WebRTC NAT Traversal: Signaling (SDP) + ICE Candidate Discovery (STUN) + Relay Fallback (TURN)
      </text>

      {/* Peer A */}
      <rect x="24" y="64" width="166" height="126" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="107" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Peer A (Behind NAT)
      </text>
      <text x="107" y="104" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        192.168.1.42 (host)
      </text>
      <text x="107" y="122" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--teal)">
        203.0.113.9:51422 (srflx)
      </text>
      <rect x="34" y="136" width="146" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="107" y="154" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ICE Priorities:
      </text>
      <text x="107" y="168" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        host &gt; srflx &gt; relay
      </text>

      {/* Peer B */}
      <rect x="630" y="64" width="166" height="126" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="713" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        Peer B (Symmetric NAT)
      </text>
      <text x="713" y="104" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        10.24.0.18 (host)
      </text>
      <text x="713" y="122" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Port changes per dst!
      </text>
      <rect x="640" y="136" width="146" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="713" y="154" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        STUN direct check fails
      </text>
      <text x="713" y="168" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Use TURN relay fallback
      </text>

      {/* Center top: Signaling Server */}
      <rect x="284" y="46" width="252" height="42" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="65" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Signaling Server (HTTPS / WS)
      </text>
      <text x="410" y="80" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SDP Offer/Answer + ICE Candidates
      </text>
      <line x1="190" y1="74" x2="280" y2="67" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#rtc-arr-acc)" />
      <line x1="630" y1="74" x2="540" y2="67" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#rtc-arr-acc)" />

      {/* Center middle: Direct P2P via STUN */}
      <rect x="284" y="102" width="252" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        STUN Direct P2P (~80–85% calls)
      </text>
      <text x="410" y="134" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        DTLS-SRTP media + SCTP DataChannel
      </text>
      <line x1="190" y1="122" x2="280" y2="122" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#rtc-arr-ok)" />
      <line x1="536" y1="122" x2="626" y2="122" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#rtc-arr-ok)" />

      {/* Center bottom: TURN Relay */}
      <rect x="284" y="154" width="252" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="172" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        TURN Relay Server (~15–20% calls)
      </text>
      <text x="410" y="187" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Relays UDP/TLS 443 across NATs
      </text>
      <line x1="190" y1="168" x2="280" y2="174" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#rtc-arr-warn)" />
      <line x1="536" y1="174" x2="626" y2="168" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#rtc-arr-warn)" />
    </svg>
  );
}

function WebRtcDtlsSctpSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="WebRTC mandatory encryption and transport layering: SRTP media and SCTP DataChannel riding over DTLS over ICE/UDP"
    >
      <rect x="10" y="8" width="800" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        WebRTC Security &amp; Multiplexing Stack: Mandatory DTLS-SRTP + Configurable SCTP DataChannel
      </text>

      {/* Left: Protocol Layer Stack */}
      <rect x="24" y="46" width="380" height="134" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="38" y="58" width="168" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="122" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        SRTP (Audio / Video)
      </text>
      <rect x="220" y="58" width="170" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="305" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        SCTP (DataChannel)
      </text>
      <rect x="38" y="98" width="352" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="214" y="117" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        DTLS 1.2 / 1.3 (Key Exchange + Fingerprint Verify)
      </text>
      <rect x="38" y="136" width="352" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="214" y="155" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ICE (STUN / TURN) over UDP (TLS 443 Fallback)
      </text>

      {/* Right: Key Handshake & DataChannel Modes */}
      <rect x="420" y="46" width="376" height="134" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="436" y="66" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        Why WebRTC Encryption Is Non-Optional &amp; Per-Channel Tunable
      </text>
      <rect x="436" y="76" width="344" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="448" y="94" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • DTLS exports SRTP keys directly P2P (no CA trust needed)
      </text>
      <text x="448" y="109" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • SDP a=fingerprint pins peer cert hash against MitM
      </text>
      <rect x="436" y="126" width="344" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="448" y="144" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        • SCTP Reliable: ordered: true (chat / file transfer)
      </text>
      <text x="448" y="159" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        • SCTP Unreliable: ordered: false, maxRetransmits: 0
      </text>
    </svg>
  );
}

function WebRtcVsWebTransportStackSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Protocol stack comparison between WebRTC (ICE, DTLS, SRTP and SCTP over UDP) and 2024-2026 WebTransport (QUIC streams and unreliable datagrams over HTTP/3)"
    >
      <rect x="10" y="8" width="800" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Left: WebRTC */}
      <rect x="24" y="22" width="376" height="154" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="212" y="42" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. WebRTC Stack (Peer-to-Peer Media &amp; Data)
      </text>
      <rect x="42" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="124" y="73" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SRTP (Audio / Video)
      </text>
      <rect x="218" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="300" y="73" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SCTP (DataChannel)
      </text>
      <rect x="42" y="92" width="340" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="212" y="110" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        DTLS 1.2 / 1.3 (Key Exchange &amp; Encryption)
      </text>
      <rect x="42" y="128" width="340" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="212" y="147" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ICE (STUN / TURN) over UDP (or TCP 443 fallback)
      </text>

      {/* Right: WebTransport */}
      <rect x="420" y="22" width="376" height="154" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="608" y="42" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        B. WebTransport (2024–2026 Client-Server SOTA)
      </text>
      <rect x="438" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="520" y="73" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Unreliable Datagrams
      </text>
      <rect x="614" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="696" y="73" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Multi-Stream (No HoL)
      </text>
      <rect x="438" y="92" width="340" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="608" y="110" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        HTTP/3 Extended CONNECT (No SDP / No ICE!)
      </text>
      <rect x="438" y="128" width="340" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="608" y="147" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        QUIC (TLS 1.3 Built-In) over UDP 443
      </text>
    </svg>
  );
}

function StickyLbVsStatelessEdgeSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Sticky Load Balancer pinning versus Stateless Edge WebSocket/SSE fan-out gateways backed by Redis or NATS pub-sub"
    >
      <rect x="10" y="8" width="800" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Left: Sticky LB */}
      <rect x="24" y="22" width="376" height="158" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="40" y="42" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        A. Sticky Load Balancer (Pinning Anti-Pattern at Scale)
      </text>
      <rect x="40" y="54" width="344" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="212" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        L7 LB (Cookie / IP Hash) → Pod #1 (Hotspots!)
      </text>
      <rect x="40" y="96" width="344" height="70" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="50" y="114" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Pod #4 scales out, yet old sockets stay pinned!
      </text>
      <text x="50" y="131" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Deploying Pod #1 severs 100k sockets at once
      </text>
      <text x="50" y="148" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • App logic coupled to stateful TCP socket life
      </text>

      {/* Right: Stateless Edge Fan-out + PubSub */}
      <rect x="420" y="22" width="376" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="42" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        B. Stateless Edge Fan-Out + Pub-Sub (Staff Pattern)
      </text>
      <rect x="436" y="54" width="164" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="518" y="73" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Anycast Edge Gateways
      </text>
      <text x="518" y="88" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Holds TLS + PING/PONG
      </text>

      <rect x="616" y="54" width="164" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="698" y="73" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Pub-Sub Bus
      </text>
      <text x="698" y="88" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Redis / NATS / Durable Obj
      </text>

      <rect x="436" y="108" width="344" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="446" y="126" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Workers deploy freely with ZERO socket drops
      </text>
      <text x="446" y="142" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        • Reconnect hits ANY edge &amp; resubscribes room
      </text>
      <text x="446" y="157" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Short-TTL ring buffer replays Last-Event-ID
      </text>
    </svg>
  );
}

const SSE_STREAM_PYTHON = `import asyncio, json
from fastapi import APIRouter, Header
from fastapi.responses import StreamingResponse

router = APIRouter()

@router.get("/chat/{thread_id}/stream")
async def stream_llm_tokens(
    thread_id: str,
    last_event_id: str | None = Header(None, alias="Last-Event-ID"),
):
    async def event_generator():
        cursor = int(last_event_id) if last_event_id else 0
        yield "retry: 1500\\n\\n"  # Browser reconnect delay (ms)

        # 1. Replay missed tokens from short-TTL Redis Stream on mobile handoff
        for ev_id, token in await redis_replay_after(thread_id, cursor):
            yield f"id: {ev_id}\\nevent: token\\ndata: {json.dumps({'t': token})}\\n\\n"
            cursor = ev_id

        # 2. Stream live tokens + periodic keepalive comments to defeat NAT idle timeouts
        while True:
            item = await wait_next_token_or_timeout(thread_id, timeout=15.0)
            if item is None:
                yield ": keepalive\\n\\n"  # Comment line ignored by EventSource.onmessage
                continue
            ev_id, token, done = item
            yield f"id: {ev_id}\\nevent: token\\ndata: {json.dumps({'t': token})}\\n\\n"
            if done:
                yield f"id: {ev_id + 1}\\nevent: done\\ndata: {{}}\\n\\n"
                break

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )`;

export const realtimeWebTransportAndWebrtcTopic: Topic = {
  id: 'realtime-web-transport-and-webrtc',
  number: '8.2',
  title: 'Real-Time Web Transport: Polling, SSE, WebSockets & WebRTC',
  summary:
    'Comparing Short/Long Polling, Server-Sent Events (SSE over HTTP/2/3), WebSockets (RFC 6455), WebRTC (ICE/STUN/TURN, DTLS-SRTP), and WebTransport (HTTP/3), plus Staff gateway sizing, ws.bufferedAmount backpressure, mobile handoffs, and jittered reconnects.',
  status: 'ready',
  sections: [
    {
      id: 'polling-sse-websockets-mechanics',
      number: '8.2.1',
      title: 'Transport Matrix: Polling, Server-Sent Events (SSE) & WebSockets (RFC 6455)',
      depth: 'mechanism',
      summary:
        'Trade-offs across Short/Long Polling, Server-Sent Events (SSE) over HTTP/2 and HTTP/3 for LLM token streaming, and WebSocket (RFC 6455) upgrade handshakes, XOR masking, and binary frame headers.',
      terms: [
        'Server-Sent Events (SSE)',
        'Last-Event-ID',
        'WebSocket (RFC 6455)',
        'RFC 8441 Extended CONNECT',
        'WebSocket Frame Masking',
      ],
      slides: [
        {
          id: 'realtime-transport-matrix',
          title: 'The Real-Time Web Transport Matrix: Polling vs. SSE vs. WebSockets vs. WebRTC',
          subtitle:
            'Choosing between HTTP Polling, Server-Sent Events (SSE), WebSockets (Request for Comments / RFC 6455), WebRTC, and WebTransport across TCP, UDP, and QUIC',
          tag: 'Mechanism · Transport Trade-Offs',
          fragments: 1,
          takeaway:
            'Pick the simplest transport matching your data flow: SSE for unidirectional server-to-client streams (LLM tokens, live feeds), WebSockets for low-latency bidirectional messaging, and WebRTC/WebTransport when UDP/datagram semantics matter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">On-Canvas Protocol &amp; Transport Glossary</div>
                <div className="lab-grid-2" style={{ fontSize: '0.76rem', gap: '0.45rem' }}>
                  <div style={{ minWidth: 0 }} className="kv-list">
                    <div>
                      <strong>TCP vs. UDP vs. QUIC:</strong> Transmission Control Protocol (TCP) is a reliable,
                      in-order byte stream (one lost packet triggers <strong>TCP Head-of-Line / HoL blocking</strong>,
                      stalling all streams on that socket). User Datagram Protocol (UDP) sends independent packets with
                      no retransmission stall. <strong>QUIC</strong> is a UDP-based multiplexed, encrypted transport
                      powering <strong>HTTP/3 (H3)</strong>.
                    </div>
                    <div>
                      <strong>TLS, HTTP/2 (H2) &amp; HPACK:</strong> Transport Layer Security (TLS) encrypts
                      connections; HTTP/2 (H2) multiplexes streams over TCP using <strong>HPACK</strong> (HTTP/2 header
                      compression).
                    </div>
                  </div>
                  <div style={{ minWidth: 0 }} className="kv-list">
                    <div>
                      <strong>WebRTC &amp; WebTransport Acronyms:</strong> Peer-to-Peer (P2P) Web Real-Time
                      Communication uses <strong>ICE</strong> (Interactive Connectivity Establishment),{' '}
                      <strong>DTLS</strong> (Datagram TLS), and <strong>SCTP</strong> (Stream Control Transmission
                      Protocol).
                    </div>
                    <div>
                      <strong>Workload Terms:</strong> Large Language Model (<strong>LLM</strong>) token streams,
                      Remote Procedure Call (<strong>RPC</strong>), Continuous Integration (<strong>CI</strong>) build
                      logs, and bitwise exclusive-OR (<strong>XOR</strong>) frame masking.
                    </div>
                  </div>
                </div>
              </div>

              <TransportSpectrumSvg />

              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Per-Update Wire Overhead After Connection Setup (128-Byte Payload)"
                  defaultScale="log"
                  allowScaleToggle={true}
                  items={[
                    {
                      label: 'HTTP/1.1 Short Polling (1 req/s)',
                      sublabel: 'Repeated HTTP headers + empty 304/200 polls',
                      value: 650,
                      displayValue: '~650 B / tick (mostly wasted)',
                      tone: 'danger',
                    },
                    {
                      label: 'Server-Sent Events (SSE over HTTP/2)',
                      sublabel: 'HPACK compressed; id: + data: framing',
                      value: 145,
                      displayValue: '~145 B / event (auto-reconnect)',
                      tone: 'ok',
                    },
                    {
                      label: 'WebSocket (RFC 6455 Server → Client)',
                      sublabel: '2-byte base frame header (no XOR mask server→client)',
                      value: 130,
                      displayValue: '130 B total (2 B header!)',
                      tone: 'accent',
                    },
                    {
                      label: 'WebRTC DataChannel (SCTP/DTLS/UDP)',
                      sublabel: 'No TCP Head-of-Line blocking; unordered mode',
                      value: 170,
                      displayValue: '~170 B (UDP/DTLS/SCTP headers)',
                      tone: 'purple',
                    },
                  ]}
                  footnote="Note: Short Polling wastes bandwidth and battery on mobile radios; SSE adds native Last-Event-ID recovery; WebSockets minimize framing bytes for rapid duplex traffic."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking through the 4 columns of the Transport Matrix SVG:</strong> Moving left to right trades
                simplicity for lower latency and specialized delivery guarantees. Column 1 (Short/Long Polling) opens
                repeated HTTP pull requests—simple through legacy firewalls, but wasteful on mobile batteries and radio
                wakeups. Column 2 (<strong>Server-Sent Events / SSE</strong>) opens one long-lived HTTP response stream
                for server-to-client push over HTTP/2 (TCP) or HTTP/3 (QUIC). Column 3 (<strong>WebSockets</strong>,
                RFC 6455) upgrades to a full-duplex bidirectional socket for chat, collaborative cursors, and{' '}
                <strong>RPC</strong>. Column 4 (<strong>WebRTC &amp; WebTransport</strong>) drops down to UDP/QUIC when
                losing a single packet must not stall subsequent frames.
              </p>
              <p>
                <strong>Walking through the MetricChart (log scale, 128-byte payload):</strong> Short Polling burns
                ~650 bytes per tick re-sending full HTTP headers even when zero events occurred. SSE over HTTP/2 keeps
                the connection open and uses <strong>HPACK</strong> header compression, paying only ~17 B of{' '}
                <code>id:</code> + <code>data:</code> framing (~145 B total) while giving free browser reconnection.
                WebSocket server-to-client frames skip <strong>XOR</strong> masking and add just a 2-byte header (130 B
                total). WebRTC DataChannel adds DTLS + SCTP headers (~170 B total), a tiny tax for eliminating{' '}
                <strong>TCP Head-of-Line (HoL) blocking</strong> on unordered game or telemetry packets.
              </p>
            </>
          ),
          terms: ['Server-Sent Events (SSE)', 'WebSocket (RFC 6455)'],
          references: [
            {
              label: 'HTML Living Standard — Server-Sent Events (EventSource)',
              venue: 'WHATWG',
              year: 2025,
            },
            {
              label: 'RFC 6455: The WebSocket Protocol',
              authors: 'I. Fette, A. Melnikov',
              venue: 'IETF',
              year: 2011,
            },
          ],
        },
        {
          id: 'sse-http2-http3-llm-streaming',
          title: 'Server-Sent Events (SSE) Over HTTP/2 & HTTP/3: Why Large Language Models (LLMs) Prefer It',
          subtitle:
            'Unicode Transformation Format 8-bit (UTF-8) text/event-stream framing, HTTP/2 multiplexing, HTTP/3 QUIC resilience, NAT/ALB keepalives, and End-of-File (EOF) proxy traps',
          tag: 'Mechanism · Streaming AI',
          fragments: 1,
          takeaway:
            'Never serve SSE over HTTP/1.1 (6-connection-per-origin browser cap stalls tabs); run SSE over HTTP/2 or HTTP/3, emit id: cursors + : keepalive heartbeats, and set X-Accel-Buffering: no.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Production Async SSE Endpoint with Last-Event-ID Replay & NAT/ALB Keepalives"
                filename="sse_stream.py"
                language="python"
                code={SSE_STREAM_PYTHON}
                steps={[
                  {
                    title: 'Read Browser-Managed Last-Event-ID Header',
                    lines: [7, 10, 13],
                    tag: 'Recovery',
                    explanation:
                      'EventSource automatically sends Last-Event-ID on reconnect. If present, resume from cursor + 1.',
                  },
                  {
                    title: 'Set Native retry: 1500 & Replay Short-TTL Buffer',
                    lines: [14, 17, 18, 19],
                    tag: 'Lossless',
                    explanation:
                      'Server tells browser the reconnect interval (ms) and replays missed tokens from a short Time to Live (TTL) Redis Stream.',
                  },
                  {
                    title: 'Emit SSE Comment Keepalives (: keepalive)',
                    lines: [23, 24, 25],
                    tag: 'NAT / ALB',
                    explanation:
                      'Lines starting with ":" are ignored by EventSource.onmessage yet reset idle 30–60s Network Address Translation (NAT) and Application Load Balancer (ALB) timers.',
                  },
                  {
                    title: 'Disable Reverse-Proxy Response Buffering',
                    lines: [32, 33, 34, 35],
                    tag: 'Pitfall Fix',
                    explanation:
                      'Without X-Accel-Buffering: no (Nginx) and Cache-Control: no-cache, proxies hold tokens in 4 KB buffers until End-of-File (EOF)!',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="The HTTP/1.1 6-Connection Tab Freeze Trap & Text Framing Rules">
                  In HTTP/1.1, browsers allow only <strong>6 concurrent TCP connections per origin</strong>. Opening two
                  browser tabs with 3 SSE streams each exhausts all 6 slots—blocking every subsequent{' '}
                  <code>fetch()</code> and image load across the entire domain! Over <strong>HTTP/2</strong>, 100+ SSE
                  streams multiplex over one TCP socket; over <strong>HTTP/3 (QUIC)</strong>, packet loss on one stream
                  never stalls sibling streams (zero TCP HoL blocking). Also note: SSE carries UTF-8 text delimited by{' '}
                  <code>\n\n</code> (use <strong>Base64</strong> ASCII encoding for small binary blobs), and native{' '}
                  <code>EventSource</code> only supports <code>GET</code> without custom <code>Authorization</code>{' '}
                  headers—use <code>fetch()</code> + <code>ReadableStream</code> when Bearer headers or{' '}
                  <code>POST</code> bodies are required.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking through <code>sse_stream.py</code> step by step:</strong> Lines 7–13 extract the{' '}
                <code>Last-Event-ID</code> header sent automatically by browser <code>EventSource</code> after any drop.
                Line 14 sets <code>retry: 1500</code> (1.5 seconds) so the server controls client reconnect cadence, and
                Lines 17–19 replay every missed token from a short-<strong>TTL</strong> (Time to Live) Redis Stream
                without re-running expensive LLM inference.
              </p>
              <p>
                Lines 23–25 emit an SSE comment line (<code>: keepalive\n\n</code>) every 15 seconds while waiting for
                model tokens; <code>EventSource.onmessage</code> ignores comment lines, yet those bytes reset 30–60s idle
                timers on home <strong>NAT</strong> routers and cloud <strong>Application Load Balancers (ALBs)</strong>.
                Lines 32–35 disable proxy buffering via <code>X-Accel-Buffering: no</code> and{' '}
                <code>Cache-Control: no-cache</code>—otherwise Nginx accumulates chunks in a 4 KB buffer and the user sees
                zero tokens until <strong>End-of-File (EOF)</strong> when the stream closes!
              </p>
              <p>
                <strong>Reviewing the Callout pitfalls:</strong> Never ship SSE over HTTP/1.1 because of the 6-socket
                per-origin browser limit. Remember SSE frames strictly use <code>UTF-8</code> text separated by blank
                lines (<code>\n\n</code>), so binary data must be <strong>Base64</strong>-encoded or JSON-escaped. When
                sending a <code>POST</code> prompt with an <code>Authorization: Bearer</code> header, bypass{' '}
                <code>EventSource</code> and parse <code>response.body.getReader()</code> from <code>fetch()</code>.
              </p>
            </>
          ),
          terms: ['Last-Event-ID'],
          references: [
            {
              label: 'RFC 9113: HTTP/2 & RFC 9114: HTTP/3',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'websockets-rfc6455-framing-handshake',
          title: 'WebSockets (RFC 6455): Upgrade Handshake, XOR Masking & Binary Framing',
          subtitle:
            'Full-duplex binary/text framing after HTTP 101 Switching Protocols (or RFC 8441 Extended CONNECT over HTTP/2)',
          tag: 'Mechanism · RFC 6455',
          fragments: 1,
          takeaway:
            'WebSockets upgrade once via HTTP 101 (or HTTP/2 CONNECT), require client-to-server XOR masking to prevent proxy cache poisoning, and use 2-14 byte binary frames with PING/PONG heartbeats.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="WebSocket Lifecycle: Upgrade Handshake, Masked Data & PING/PONG"
                actors={[
                  { id: 'cli', label: 'Browser Client', sublabel: 'Mask=1 Required' },
                  { id: 'pxy', label: 'Reverse Proxy / LB', sublabel: 'Load Balancer · 60s Idle' },
                  { id: 'srv', label: 'WS Gateway', sublabel: 'RFC 6455' },
                ]}
                steps={[
                  {
                    from: 'cli',
                    to: 'srv',
                    label: 'GET /ws (Upgrade: websocket, Sec-WebSocket-Key)',
                    detail:
                      'HTTP/1.1 upgrade request (or HTTP/2 RFC 8441 Extended CONNECT :protocol=websocket) passes through the Load Balancer (LB).',
                    cost: '1 RTT (Round-Trip Time)',
                  },
                  {
                    from: 'srv',
                    to: 'cli',
                    label: '101 Switching Protocols (Sec-WebSocket-Accept)',
                    detail:
                      'Server hashes Key + RFC 6455 magic GUID (Globally Unique Identifier: 258EAFA5-...) with SHA-1 (160-bit legacy hash) + Base64 to prove WebSocket awareness.',
                    kind: 'return',
                  },
                  {
                    from: 'cli',
                    to: 'srv',
                    label: 'Client Frame (MASK=1, 32-bit XOR Masking Key)',
                    detail:
                      'RFC 6455 §5.3 mandates client-to-server bitwise XOR masking using a 4-byte PRNG (Pseudorandom Number Generator) key so attackers cannot forge HTTP GET requests inside WS payloads to poison broken transparent proxies.',
                  },
                  {
                    from: 'srv',
                    to: 'cli',
                    label: 'Control PING (0x9) → Client PONG (0xA)',
                    detail:
                      'Heartbeat frames keep NAT/LB mappings alive and detect dead half-open mobile TCP connections.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <BitField
                  title="RFC 6455 WebSocket Frame Header (Bytes 0–5 When Client Masked)"
                  wordWidthLabel="48-bit header (bytes 0–5)"
                  segments={[
                    {
                      id: 'ws-fin',
                      name: 'FIN',
                      bits: '0',
                      widthWeight: 1,
                      value: '1',
                      tone: 'ok',
                      description: '1 = Final fragment of message; 0 = continuation frames follow (Opcode 0x0).',
                    },
                    {
                      id: 'ws-rsv',
                      name: 'RSV1-3',
                      bits: '1:3',
                      widthWeight: 1.4,
                      value: '000',
                      tone: 'teal',
                      description: 'Reserved bits; RSV1=1 signals permessage-deflate (LZ77 sliding-window compression, RFC 7692).',
                    },
                    {
                      id: 'ws-opcode',
                      name: 'Opcode',
                      bits: '4:7',
                      widthWeight: 1.6,
                      value: '0x1 / 0x2',
                      tone: 'accent',
                      description: '0x1=UTF-8 text, 0x2=Binary, 0x8=Close, 0x9=Ping, 0xA=Pong.',
                    },
                    {
                      id: 'ws-mask',
                      name: 'MASK',
                      bits: '8',
                      widthWeight: 1.2,
                      value: '1 (C→S)',
                      tone: 'warn',
                      description: 'MUST be 1 from client to server (anti-cache-poisoning); MUST be 0 from server to client.',
                    },
                    {
                      id: 'ws-len',
                      name: 'Payload Len',
                      bits: '9:15',
                      widthWeight: 2,
                      value: '0–127',
                      tone: 'purple',
                      description: '0–125 exact length; 126 → next 16 bits uint16; 127 → next 64 bits uint64.',
                    },
                    {
                      id: 'ws-key',
                      name: 'Masking-Key',
                      bits: '16:47',
                      widthWeight: 3,
                      value: '4B PRNG',
                      tone: 'danger',
                      description: '32-bit Pseudorandom Number Generator (PRNG) key XORed cyclically across every 4 payload bytes (absent server→client).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking through the SequenceDiagram:</strong> Step 1 sends a 1-RTT HTTP/1.1{' '}
                <code>Upgrade: websocket</code> request (or an HTTP/2 <code>RFC 8441 Extended CONNECT</code>) through the
                <strong>Load Balancer (LB)</strong>. In Step 2, the server appends a fixed{' '}
                <strong>GUID (Globally Unique Identifier)</strong> to the client&apos;s random key, hashes it with{' '}
                <strong>SHA-1</strong>, <strong>Base64</strong>-encodes the digest into{' '}
                <code>Sec-WebSocket-Accept</code>, and replies <code>101 Switching Protocols</code>—proving to
                intermediaries that a genuine WebSocket server accepted the socket. In Step 3, every client-to-server
                payload is XORed with a fresh 4-byte <strong>PRNG</strong> key so an attacker page cannot smuggle a raw
                HTTP <code>GET /evil</code> string that confuses legacy transparent caches. Step 4 uses control frames{' '}
                <code>PING (0x9)</code> / <code>PONG (0xA)</code> to detect silent mobile disconnects.
              </p>
              <p>
                <strong>Walking through the BitField (48-bit client-masked header):</strong> Bit 0 (<code>FIN</code>)
                marks message completion; bits 1–3 (<code>RSV1-3</code>) stay <code>000</code> unless{' '}
                <code>permessage-deflate</code> compression sets <code>RSV1=1</code>; bits 4–7 (<code>Opcode</code>)
                distinguish text (<code>0x1</code>), binary (<code>0x2</code>), close (<code>0x8</code>), and heartbeats;
                bit 8 (<code>MASK</code>) is <code>1</code> client-to-server (adding bits 16–47 for the 4-byte{' '}
                <code>Masking-Key</code>) and <code>0</code> server-to-client (making server frames only 2 bytes!). Bits
                9–15 encode payload length (<code>0–125</code> directly, <code>126</code> for 16-bit length,{' '}
                <code>127</code> for 64-bit length).
              </p>
              <p>
                <strong>Compression memory pitfall:</strong> Enabling RFC 7692 <code>permessage-deflate</code> allocates
                per-socket <strong>LZ77</strong> sliding-window compression state (up to ~256 KB per connection!). Across
                100,000 connections, that burns tens of GB of RAM—use <code>server_no_context_takeover</code> or disable
                compression for already-compact binary frames.
              </p>
            </>
          ),
          terms: ['RFC 8441 Extended CONNECT', 'WebSocket Frame Masking'],
          references: [
            {
              label: 'RFC 6455: The WebSocket Protocol (§5 Base Framing & Masking)',
              venue: 'IETF',
              year: 2011,
            },
            {
              label: 'RFC 8441: Bootstrapping WebSockets with HTTP/2',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-polling-sse-websockets',
          title: 'Diagnostic Check: SSE vs. WebSockets Framing, Proxies & Recovery',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Serve SSE over HTTP/2 or HTTP/3 with X-Accel-Buffering: no and id:/Last-Event-ID recovery; use WebSockets when low-overhead bidirectional framing is needed.',
          visual: (
            <CheckQuestion
              scenario="An AI chat app serves Server-Sent Events (SSE) over HTTP/1.1 through Nginx with default proxy settings. Users report two bugs: (1) tokens arrive all at once in a single chunk after the response finishes, and (2) opening 7 browser tabs freezes all API fetch() calls across the site."
              prompt="Which pair of root causes and protocol behaviors explains both failures?"
              options={[
                {
                  id: 'a',
                  label: 'Nginx is buffering the SSE stream until EOF (fix with X-Accel-Buffering: no), and HTTP/1.1 caps browsers at 6 TCP connections per origin (fix by serving SSE over HTTP/2 or HTTP/3)',
                  detail: 'Reverse-proxy response buffers hold small SSE events until 4 KB/EOF unless disabled, and HTTP/1.1 6-socket limits starve tabs.',
                },
                {
                  id: 'b',
                  label: 'EventSource requires client-to-server XOR masking under RFC 6455, and Nginx blocks UTF-8 text/event-stream unless Base64-encoded',
                  detail: 'SSE uses WebSocket XOR masking rules over HTTP/1.1.',
                },
                {
                  id: 'c',
                  label: 'HTTP/2 limits origins to 1 SSE stream total, whereas HTTP/1.1 allows unlimited concurrent EventSource connections',
                  detail: 'HTTP/2 multiplexing prevents concurrent SSE responses on one origin.',
                },
                {
                  id: 'd',
                  label: 'WebSocket PING/PONG frames broke Last-Event-ID, forcing EventSource to fall back to Short Polling after 6 tabs',
                  detail: 'EventSource sends RFC 6455 binary PING frames automatically.',
                },
              ]}
              correctId="a"
              explanation="Option A nails both production failures: (1) Nginx buffers upstream HTTP responses by default until its buffer fills or the upstream closes (EOF)—adding X-Accel-Buffering: no and Cache-Control: no-cache flushes every SSE token immediately. (2) HTTP/1.1 enforces a strict 6-TCP-connection-per-origin browser limit, so open SSE tabs starve all other fetch() requests; HTTP/2 (multiplexed TCP) or HTTP/3 (QUIC) multiplexes 100+ streams cleanly."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly SSE and WebSockets complement each other: SSE gives automatic reconnection +{' '}
                <code>Last-Event-ID</code> over standard HTTP/2/3 when traffic is server-to-client, while WebSockets
                minimize per-message framing bytes for bidirectional chat and collaborative state. Next, Section 8.2.2
                explores UDP-based WebRTC and QUIC-based WebTransport.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'webrtc-and-webtransport-sota',
      number: '8.2.2',
      title: 'WebRTC (ICE / STUN / TURN, DTLS-SRTP) & WebTransport (HTTP/3)',
      depth: 'sota',
      summary:
        'Peer-to-peer NAT traversal using SDP signaling, ICE connectivity checks, STUN reflexive candidates, and TURN relays; mandatory DTLS-SRTP media + configurable SCTP DataChannels; and 2024–2026 WebTransport over HTTP/3 QUIC datagrams.',
      terms: [
        'ICE / STUN / TURN',
        'Symmetric NAT',
        'DTLS-SRTP',
        'SCTP DataChannel',
        'WebTransport (HTTP/3)',
      ],
      slides: [
        {
          id: 'webrtc-nat-ice-stun-turn',
          title: 'WebRTC NAT Traversal: SDP Signaling, ICE, STUN & TURN',
          subtitle:
            'Interactive Connectivity Establishment (ICE) discovers Network Address Translation (NAT) paths via Session Traversal Utilities for NAT (STUN), Session Description Protocol (SDP), and Traversal Using Relays around NAT (TURN)',
          tag: 'SOTA · WebRTC Traversal',
          fragments: 1,
          takeaway:
            'ICE probes host -> STUN reflexive (srflx) -> TURN relay candidates in parallel; TURN handles the ~15-20% of Symmetric NAT/firewall paths and drives infrastructure egress cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WebRtcIceStunTurnSvg />

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why STUN Alone Fails Symmetric NAT</div>
                    <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Under <strong>Full-Cone</strong> or <strong>Address-Restricted NAT</strong> (router mapping
                      private LAN IPs to public ports), the external port learned from the STUN server stays valid for
                      Peer A. Under <strong>Symmetric NAT</strong> (common on corporate firewalls &amp; 4G/5G
                      carrier-grade NAT), the router allocates a <em>brand-new external port</em> per destination IP—so
                      Peer A cannot reach the port STUN observed! Only a <strong>TURN relay</strong> works.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Staff Cost Reality: TURN Egress &amp; SFU Topology
                    </div>
                    <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Full-mesh P2P fails past ~4–6 video callers (<code>O(N²)</code> uplinks). Group calls route
                      through a <strong>Selective Forwarding Unit (SFU)</strong> (e.g., LiveKit / mediasoup) that
                      ingests 1 uplink per participant and forwards selected <strong>simulcast</strong> streams
                      (encoding multiple video resolutions simultaneously so receivers pick what fits their link)—often
                      colocated with TURN over TLS 443.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking through the NAT Traversal SVG step by step:</strong> Browsers live behind home/office{' '}
                <strong>NAT (Network Address Translation)</strong> routers and do not even know their own public IP
                addresses. First, both peers exchange <strong>SDP (Session Description Protocol)</strong> offers/answers
                and candidate addresses through a lightweight <strong>Signaling Server</strong> (HTTPS or WebSocket—WebRTC
                intentionally leaves signaling transport up to you).
              </p>
              <p>
                Each peer gathers three candidate types ranked by <strong>ICE</strong> priority:{' '}
                <code>host</code> (local LAN IP like <code>192.168.1.42</code>), <code>srflx</code> (server-reflexive
                public IP:port learned by pinging a tiny <strong>STUN</strong> server, e.g.{' '}
                <code>203.0.113.9:51422</code>), and <code>relay</code> (a public IP:port allocated on a{' '}
                <strong>TURN</strong> relay server). Roughly 80–85% of calls connect direct P2P via STUN. However, when
                Peer B sits behind <strong>Symmetric NAT</strong>, every destination IP receives a different public port,
                so direct STUN hole-punching fails and traffic automatically falls back to the TURN relay (15–20% of
                calls, often tunneling over TCP/TLS port 443 to bypass strict enterprise UDP blocks).
              </p>
              <p>
                <strong>Walking through the two bottom panels &amp; Trickle ICE:</strong> Wait-free{' '}
                <strong>Trickle ICE</strong> streams each candidate over signaling as soon as it is found (via{' '}
                <code>onicecandidate</code>), starting checks in <code>~100 ms</code> rather than blocking 2–5 s. For
                group video (&gt;4 callers), replace <code>O(N²)</code> P2P mesh with a <strong>Selective Forwarding Unit
                (SFU)</strong> leveraging <strong>simulcast</strong> so slow mobile viewers pull 360p while fiber users
                pull 1080p.
              </p>
            </>
          ),
          terms: ['ICE / STUN / TURN', 'Symmetric NAT'],
          references: [
            {
              label: 'RFC 8445: Interactive Connectivity Establishment (ICE)',
              venue: 'IETF',
              year: 2018,
            },
            {
              label: 'RFC 8489 (STUN) & RFC 8656 (TURN)',
              venue: 'IETF',
              year: 2020,
            },
          ],
        },
        {
          id: 'webrtc-dtls-sctp-stack',
          title: 'WebRTC Transport Internals: Mandatory DTLS-SRTP & Configurable SCTP DataChannels',
          subtitle:
            'How Datagram Transport Layer Security (DTLS), Secure Real-time Transport Protocol (SRTP), and Stream Control Transmission Protocol (SCTP) secure media and customize DataChannel reliability over UDP',
          tag: 'SOTA · WebRTC Protocol Stack',
          fragments: 1,
          takeaway:
            'WebRTC forbids plaintext traffic: DTLS-SRTP authenticates peer keys via SDP fingerprints for low-latency media, while SCTP lets each RTCDataChannel trade strict ordering for zero HoL blocking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WebRtcDtlsSctpSvg />

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      DTLS-SRTP: Audio &amp; Video Encryption Without TCP Stalls
                    </div>
                    <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Once ICE establishes a UDP path, peers run a <strong>DTLS 1.2/1.3</strong> handshake (TLS adapted
                      for UDP) and verify each other&apos;s self-signed certificate against the{' '}
                      <code>a=fingerprint:sha-256</code> hash delivered inside the signaling SDP—preventing
                      Man-in-the-Middle attacks without requiring public Certificate Authorities on every laptop. DTLS
                      exports symmetric keys into <strong>SRTP</strong>, encrypting voice/video packets with zero
                      retransmission stalls.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      SCTP DataChannels: Tunable Reliability Modes
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.77rem', gap: '0.3rem' }}>
                      <div>
                        <code>&#123; ordered: true &#125;</code> (default): Reliable, in-order delivery for P2P file
                        transfers and chat messages.
                      </div>
                      <div>
                        <code>&#123; ordered: false, maxRetransmits: 0 &#125;</code>: Unreliable, unordered UDP-like
                        frames—ideal for 60 Hz player positions or live cursors.
                      </div>
                      <div>
                        <code>&#123; ordered: false, maxPacketLifeTime: 100 &#125;</code>: Timed partial reliability
                        (drops packets older than 100 ms!).
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking through the WebRTC Layer Stack SVG (left side):</strong> Once ICE selects a winning UDP
                (or TURN TLS 443) socket pair, WebRTC layers <strong>DTLS 1.2 / 1.3</strong> directly over ICE/UDP. Above
                DTLS sit two parallel transports: <strong>SRTP</strong> carries real-time audio and video frames, while{' '}
                <strong>SCTP (Stream Control Transmission Protocol)</strong> multiplexes arbitrary binary/text messages
                for <code>RTCDataChannel</code>.
              </p>
              <p>
                <strong>Walking through the two bottom panels:</strong> First, why can&apos;t WebRTC use ordinary TLS
                certificates? Because two laptops behind residential routers don&apos;t own public domain names or CA-signed
                certs! Instead, each browser generates an ephemeral keypair, embeds its SHA-256 hash in the SDP{' '}
                <code>a=fingerprint</code> line, and authenticates the <strong>DTLS</strong> handshake against that
                signaling fingerprint before exporting session keys to <strong>SRTP</strong>. Second, unlike TCP
                WebSockets (which force strict ordering on every byte), <strong>SCTP</strong> lets you tune reliability
                per DataChannel—setting <code>ordered: false, maxRetransmits: 0</code> makes stale game telemetry drop
                cleanly instead of stalling fresher packets.
              </p>
            </>
          ),
          terms: ['DTLS-SRTP', 'SCTP DataChannel'],
          references: [
            {
              label: 'RFC 8831: WebRTC Data Channels & RFC 8825: Overview for WebRTC Protocols',
              venue: 'IETF',
              year: 2021,
            },
            {
              label: 'RFC 5764: Datagram Transport Layer Security (DTLS) Extension for SRTP',
              venue: 'IETF',
              year: 2010,
            },
          ],
        },
        {
          id: 'webtransport-http3-quic-sota',
          title: 'WebTransport (2024–2026 SOTA): HTTP/3 QUIC Streams & Unreliable Datagrams',
          subtitle:
            'Eliminating TCP Head-of-Line (HoL) blocking and WebRTC SDP/ICE setup in client-server apps using HTTP/3 Extended CONNECT and QUIC Unreliable Datagrams',
          tag: '2024–2026 SOTA · Low-Latency Transport',
          fragments: 1,
          takeaway:
            'WebTransport brings unreliable QUIC datagrams and HoL-free multiplexed streams to standard client-server URLs over HTTP/3 TLS 1.3—no SDP or ICE dance required.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WebRtcVsWebTransportStackSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 SOTA: WebTransport (HTTP/3) vs. WebSockets & WebRTC">
                  In fast-paced multiplayer games, <strong>Extended / Virtual Reality (XR/VR)</strong> telemetry, or
                  live audio ingestion, a single lost packet over <strong>WebSocket (TCP)</strong> stalls{' '}
                  <em>every subsequent message</em> for an entire Round-Trip Time (TCP HoL blocking).{' '}
                  <strong>WebTransport</strong> over HTTP/3 (<code>QUIC</code>) offers{' '}
                  <code>createBidirectionalStream()</code> (reliable, independent streams with zero cross-stream HoL
                  blocking) AND <code>datagrams.writable</code> (unreliable, unordered <strong>RFC 9221</strong> QUIC
                  datagrams) using standard TLS 1.3 + URL endpoints—no SDP/ICE dance needed!{' '}
                  <em>Production caveat (2025–2026):</em> Always retain a WebSocket / SSE fallback when corporate
                  firewalls block UDP port 443 or on older Safari versions.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Comparing Stack A (WebRTC) vs. Stack B (WebTransport) in the SVG:</strong> Previously, if a
                browser client needed unreliable datagrams to talk to a <em>server</em> (not P2P), engineers had to misuse
                WebRTC DataChannels—dragging in SDP offer/answer signaling, STUN/TURN servers, ICE candidate checks, and
                SCTP-over-DTLS just to connect to a cloud endpoint!
              </p>
              <p>
                <strong>WebTransport</strong> (Stack B) solves this natively over <strong>HTTP/3</strong> and{' '}
                <strong>QUIC</strong> on UDP port 443. Because QUIC already includes TLS 1.3 encryption, congestion
                control, and stream multiplexing in user space, the browser simply opens an{' '}
                <code>HTTP/3 Extended CONNECT</code> request to a standard <code>https://</code> URL—no SDP, no STUN, no
                ICE. On that single session, your app gets both independent reliable streams (a packet loss on Stream 1
                never stalls Stream 2) and native unreliable datagrams (<code>RFC 9221</code>) for sub-frame{' '}
                <strong>XR/VR</strong> or 60 Hz state telemetry. Just remember the Callout&apos;s production fallback
                rule: corporate proxies sometimes block outbound UDP 443, so gracefully fall back to WebSockets or
                HTTP/2 SSE when <code>new WebTransport(url).ready</code> rejects.
              </p>
            </>
          ),
          terms: ['WebTransport (HTTP/3)'],
          references: [
            {
              label: 'RFC 9221: An Unreliable Datagram Extension to QUIC & W3C WebTransport',
              venue: 'IETF / W3C',
              year: 2024,
            },
            {
              label: 'RFC 9297: HTTP Datagrams and the Capsule Protocol',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-sse-ws-webrtc-webtransport',
          title: 'Diagnostic Check: SSE, WebSockets, WebRTC NAT & WebTransport',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Symmetric NAT requires TURN relays; HTTP/2 SSE avoids HTTP/1.1 6-connection caps; WebTransport datagrams prevent TCP Head-of-Line stalls for real-time state updates.',
          visual: (
            <CheckQuestion
              scenario="A startup builds a real-time 60 Hz multiplayer telemetry dashboard and a 2-person P2P video support tool. In production, enterprise users behind Symmetric NATs cannot connect P2P, and TCP packet loss freezes all 60 Hz telemetry frames for 400 ms."
              prompt="Which pair of architectural choices fixes BOTH problems accurately?"
              options={[
                {
                  id: 'a',
                  label: 'Deploy more STUN servers for Symmetric NAT and switch telemetry to HTTP/1.1 SSE',
                  detail: 'Multiple STUN servers force Symmetric NATs to keep the same external port; SSE over HTTP/1.1 eliminates TCP HoL.',
                },
                {
                  id: 'b',
                  label: 'Disable DTLS-SRTP on WebRTC and enable permessage-deflate on WebSockets',
                  detail: 'Removing DTLS skips Symmetric NAT checks, and compression makes TCP ignore lost packets.',
                },
                {
                  id: 'c',
                  label: 'Provision TURN relay (TLS 443) for Symmetric NAT P2P fallback and move 60 Hz telemetry to WebTransport datagrams (with WS fallback)',
                  detail: 'TURN relays symmetric NAT traffic when direct ICE checks fail; QUIC datagrams drop stale lost frames instead of blocking newer ones.',
                },
                {
                  id: 'd',
                  label: 'Use WebSocket RFC 6455 XOR masking on UDP and omit ICE candidates from SDP',
                  detail: 'WebSockets natively run over UDP when client masking is enabled.',
                },
              ]}
              correctId="c"
              explanation="1) Symmetric NAT maps each destination IP:port to a different external port, so STUN-discovered reflexive candidates fail—only a TURN relay (ideally supporting TCP/TLS 443 fallback) traverses strict corporate firewalls. 2) Over TCP (WebSockets or HTTP/2 SSE), a single dropped packet stalls the entire stream (TCP HoL blocking); WebTransport unreliable QUIC datagrams deliver the freshest 60 Hz state immediately without waiting for retransmission of obsolete frames."
            />
          ),
          notes: (
            <>
              <p>
                Now let&apos;s move into Section 8.2.3: Staff/Principal distributed edge fan-out architectures, kernel
                sizing math, slow-consumer backpressure, mobile handoffs, the interactive POE Lab, and the final
                synthesis check.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-realtime-ops-lab-synthesis',
      number: '8.2.3',
      title: 'Staff Production Realities, Interactive Lab & Chapter Synthesis',
      depth: 'sota',
      summary:
        'Scaling stateful connections with stateless edge gateways + pub-sub fan-out, sizing socket RAM & ephemeral ports, handling ws.bufferedAmount backpressure, mobile Last-Event-ID handoffs & jittered reconnect storms, verifying in A11yFormsAndRealtimeWebLab, and completing the final check.',
      terms: [
        'Stateless Edge Fan-Out',
        'WebSocket Backpressure (bufferedAmount)',
        'Thundering-Herd Jittered Reconnect',
        'Ephemeral Port Exhaustion',
      ],
      slides: [
        {
          id: 'sticky-lb-vs-stateless-edge-sizing',
          title: 'Staff Architecture: Sticky Load Balancers vs. Stateless Edge Fan-Out & Sizing',
          subtitle:
            'Decoupling long-lived TCP / TLS sockets from stateless application workers using Layer 7 (L7) Load Balancer (LB) edge fan-out, Anycast edge POPs, and Pub-Sub',
          tag: 'Staff App · Distributed Scale',
          fragments: 1,
          takeaway:
            'Replace Sticky L7 LB pinning with Anycast Stateless Edge Gateways + Redis/NATS Pub-Sub, budget ~48 KiB RAM per idle socket (~4.8 GiB per 100k), and use multiple backend IPs to bypass the 64k 4-Tuple port ceiling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.76rem' }}>
                <div className="panel-box-title">On-Canvas Infrastructure Terms</div>
                <div>
                  <strong>Layer 7 (L7) LB:</strong> Application-layer HTTP Load Balancer. <strong>Anycast:</strong>{' '}
                  BGP routing where multiple global edge Points of Presence (POPs) share one IP so users hit the nearest
                  POP. <strong>NATS / Durable Objects:</strong> Distributed high-throughput pub-sub messaging bus /
                  Cloudflare stateful edge actors. <strong>4-Tuple:</strong>{' '}
                  <code>(srcIP, srcPort, dstIP, dstPort)</code> uniquely identifying each TCP socket.{' '}
                  <strong>ulimit -n / EMFILE:</strong> Per-process open file descriptor limit and OS error when full.
                </div>
              </div>

              <StickyLbVsStatelessEdgeSvg />

              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Gateway Memory Sizing & Linux 4-Tuple Ephemeral Port Ceiling"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Per-Connection RAM Budget (100,000 Concurrent Idle Sockets)',
                      tex: String.raw`M_{\text{100k}} \approx 100{,}000 \times (\underbrace{16\text{ KiB}}_{\text{TLS + buffers}} + \underbrace{20\text{ KiB}}_{\text{kernel rmem/wmem}} + \underbrace{12\text{ KiB}}_{\text{app state}}) \approx 4.8\text{ GiB}`,
                      note: 'Enabling permessage-deflate with 32 KiB+ LZ77 (sliding-window dictionary) state can triple RAM per socket—tune tcp_rmem/wmem and disable context takeover at scale.',
                    },
                    {
                      label: '4-Tuple Ephemeral Port Bound (Proxy IP → Single Backend IP:Port)',
                      tex: String.raw`\text{Max Conns per (Proxy IP, Backend IP, Backend Port)} \le 65{,}535 - 1024 \approx 64{,}511`,
                      note: 'A single NGINX/Envoy proxy IP talking to one backend IP:8080 stalls around ~28k–64k connections (ip_local_port_range)! Fix: bind multiple proxy/backend IPs or terminate TLS directly at multi-IP edge pods.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Comparing Panel A vs. Panel B in the SVG:</strong> In Panel A, pinning long-lived WebSockets or
                SSE streams through a <strong>Layer 7 (L7) Load Balancer</strong> using sticky cookies or IP hashing
                creates severe scaling headaches: when autoscaling launches Pod #4, existing sockets stay glued to Pod #1
                (creating CPU/memory hotspots), and rolling a deploy on Pod #1 drops 100,000 sockets simultaneously. In
                Panel B, thin <strong>Anycast Edge Gateways</strong> hold only TLS, <code>PING/PONG</code>, and room
                subscriptions, bridging events over a <strong>Pub-Sub Bus</strong> (Redis, <strong>NATS</strong>, or
                Cloudflare <strong>Durable Objects</strong>). Now backend application workers are 100% stateless and
                deploy without dropping a single user socket!
              </p>
              <p>
                <strong>Walking through the 2-step Derivation:</strong> Step 1 sums the true per-socket memory cost:
                ~16 KiB TLS session/record buffers + ~20 KiB Linux kernel <code>rmem/wmem</code> buffers + ~12 KiB
                userspace struct = <strong>48 KiB/socket</strong>, or <code>4.8 GiB</code> for 100,000 idle sockets
                (which triples if <strong>LZ77</strong> <code>permessage-deflate</code> windows stay enabled). Step 2
                explains a classic production wall: a TCP socket is identified by the <strong>4-Tuple</strong>{' '}
                <code>(srcIP, srcPort, dstIP, dstPort)</code>. Between one proxy IP and one backend{' '}
                <code>IP:8080</code>, only ~64,511 (often ~28,232 under default Linux <code>ip_local_port_range</code>)
                ephemeral source ports exist—fix by assigning multiple proxy/backend IPs. Also raise{' '}
                <code>ulimit -n</code> (<code>LimitNOFILE=1048576</code>) and <code>net.core.somaxconn</code> or new
                sockets fail with <code>EMFILE: Too many open files</code>.
              </p>
            </>
          ),
          terms: ['Stateless Edge Fan-Out', 'Ephemeral Port Exhaustion'],
          references: [
            {
              label: 'Linux Kernel IP Sysctl Documentation (ip_local_port_range, tcp_rmem)',
              venue: 'kernel.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'backpressure-mobile-handoff-thundering-herd',
          title: 'Production Failure Modes: Backpressure, Mobile Handoffs & Thundering-Herd Reconnects',
          subtitle:
            'Preventing Out-of-Memory (OOM) crashes from ws.bufferedAmount, surviving Wi-Fi → 5G drops, and debugging live streams with Command-Line Interface (CLI) & Continuous Integration (CI) checks',
          tag: 'Staff App · Diagnostics & Ops',
          fragments: 1,
          takeaway:
            'Gate writes on ws.bufferedAmount (coalesce deltas & evict slow consumers), heartbeat every 15-25s + resume with Last-Event-ID on mobile handoffs, and stagger gateway drains + Full-Jitter reconnects.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Slow-Consumer Backpressure
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Failure:</strong> Producer emits faster than 3G link drains;{' '}
                      <code>ws.bufferedAmount</code> balloons until browser tab or pod suffers{' '}
                      <strong>Out-of-Memory (OOM)</strong>.
                    </div>
                    <div>
                      <strong>Fix:</strong> Enforce high-water mark (e.g., <code>256 KiB</code>); coalesce state
                      snapshots client-side and close slow server subscribers (<code>1008</code>/<code>1011</code>).
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Mobile Cellular Handoffs
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Failure:</strong> Wi-Fi → 5G switches source IP silently, leaving half-open TCP sockets
                      hanging for minutes.
                    </div>
                    <div>
                      <strong>Fix:</strong> Listen to <code>online</code>/<code>visibilitychange</code>, send{' '}
                      <code>15–25s</code> heartbeats (timeout after 1 missed), and replay via{' '}
                      <code>Last-Event-ID</code>.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    3. Thundering-Herd Reconnect
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Failure:</strong> Gateway restart drops 100k sockets; all clients reconnect at{' '}
                      <code>t = 1.0s</code>, melting auth + TLS handshakes!
                    </div>
                    <div>
                      <strong>Fix:</strong> Stagger graceful drains (<code>1001 Going Away</code> over 60 s) +{' '}
                      <strong>Full-Jitter Exponential Backoff</strong>.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Staff Command-Line Interface (CLI) Diagnostics & CI Observability">
                  Verify live streaming endpoints and socket ceilings directly from the terminal:{' '}
                  <code>curl -N -H &quot;Last-Event-ID: 43&quot; https://api.example.com/stream</code> (tests unbuffered
                  SSE flush + replay), <code>websocat wss://api.example.com/ws</code> (tests PING/PONG &amp; Close
                  codes), and <code>ss -tanp | wc -l</code> vs. <code>ulimit -n</code> on edge hosts. Alert on{' '}
                  <code>outbound_queue_bytes_p99</code>, <code>reconnects_per_sec</code>, and enforce{' '}
                  <code>axe_core_violations == 0</code> (automated accessibility audit violation count from axe-core) in{' '}
                  <strong>Continuous Integration (CI)</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking through all 3 production failure cards:</strong>
              </p>
              <ol>
                <li>
                  <strong>Slow-Consumer Backpressure:</strong> Calling <code>ws.send()</code> never blocks JavaScript—it
                  copies payloads into an internal queue. If a user on a 3G subway link drains 1 MB/s while your app
                  emits 6 MB/s, <code>ws.bufferedAmount</code> climbs until <strong>OOM</strong>. Check{' '}
                  <code>ws.bufferedAmount &lt; 256 * 1024</code> client-side (coalescing intermediate cursor updates into
                  one latest state) and drop stalled server subscribers with RFC 6455 close codes <code>1008</code> or{' '}
                  <code>1011</code>.
                </li>
                <li>
                  <strong>Mobile Cellular Handoffs:</strong> Switching from Wi-Fi to 5G silently changes the phone&apos;s
                  IP without sending a TCP <code>FIN</code>/<code>RST</code>. Wire <code>15–25s</code> heartbeats (close
                  after 1 missed reply), listen to browser <code>online</code> events, and recover gaps via{' '}
                  <code>Last-Event-ID</code>.
                </li>
                <li>
                  <strong>Thundering-Herd Reconnect:</strong> Never drop 100,000 sockets at once during a deploy! Fail
                  the load-balancer readiness probe first, then drip-close existing sockets with RFC 6455 code{' '}
                  <code>1001 Going Away</code> at ~2,000 sockets/sec while clients wait{' '}
                  <strong>Full-Jitter Exponential Backoff</strong>—flattening a catastrophic TLS/auth spike into a
                  gentle trickle.
                </li>
              </ol>
              <p>
                <strong>Walking through the CLI &amp; CI Callout:</strong> Use <code>curl -N</code> (disable output
                buffering) to confirm SSE tokens flush immediately, <code>websocat</code> to test close codes, and{' '}
                <code>ss -tanp | wc -l</code> against <code>ulimit -n</code> on edge nodes. In <strong>CI</strong>,
                gate PRs on <code>axe_core_violations == 0</code> so accessibility regressions fail builds just like
                broken unit tests.
              </p>
            </>
          ),
          terms: ['WebSocket Backpressure (bufferedAmount)', 'Thundering-Herd Jittered Reconnect'],
          references: [
            {
              label: 'Exponential Backoff And Jitter',
              authors: 'Marc Brooker',
              venue: 'AWS Architecture Blog',
              year: 2015,
            },
            {
              label: 'RFC 6455 §5.5.2 (Ping/Pong) & §7.4.1 (Status Code 1001 Going Away)',
              venue: 'IETF',
              year: 2011,
            },
          ],
        },
        {
          id: 'a11y-forms-realtime-web-lab',
          title: 'Interactive Lab: Accessibility Focus Traps, tus Retries, SSE Resume & WebSocket (WS) Backpressure',
          subtitle:
            'Predict at Step 0 before inspecting modal inert traps, aria-live interruptions, tus HEAD offset recovery, Last-Event-ID replay, and ws.bufferedAmount bloat',
          tag: 'Interactive Lab · Chapter 8',
          fragments: 0,
          takeaway:
            'Modal inert + polite sentence-buffered aria-live protect Screen Readers, tus HEAD + SHA-256 skip committed chunks, SSE Last-Event-ID heals mobile drops, and ws.bufferedAmount gates prevent OOM.',
          visual: <A11yFormsAndRealtimeWebLab />,
          notes: (
            <>
              <p>
                Work through all four presets from <strong>Step 0 (Inspect &amp; Predict)</strong> to{' '}
                <strong>Step 3 (Fix &amp; Verdict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Focus Trap &amp; aria-live:</strong> Observe why <code>inert</code> keeps background controls
                  unreachable while <code>aria-live=&quot;assertive&quot;</code> collides with focus speech on AI
                  streams.
                </li>
                <li>
                  <strong>tus Chunk Retry:</strong> See why a dropped <code>PATCH</code> at 12 MiB recovers at
                  authoritative server <code>Upload-Offset: 10485760</code> via <code>HEAD</code>.
                </li>
                <li>
                  <strong>SSE Last-Event-ID:</strong> Trace automatic Wi-Fi → 5G reconnect replay without restarting LLM
                  generation.
                </li>
                <li>
                  <strong>WebSocket Backpressure:</strong> Quantify <code>ws.bufferedAmount</code> growth under a 6.4
                  MB/s producer over a 1.0 MB/s 3G link and apply a 256 KiB high-water cap.
                </li>
              </ol>
            </>
          ),
          terms: [
            'inert Attribute',
            'tus Resumable Upload Protocol',
            'Last-Event-ID',
            'WebSocket Backpressure (bufferedAmount)',
          ],
        },
        {
          id: 'check-final-chapter-8-synthesis',
          title: 'Final Synthesis Check: Accessible Real-Time AI & Resilient Upload Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Combine HTTP/2 SSE + Last-Event-ID + Redis replay for AI streams, aria-live="polite" buffered commits for Screen Readers, ws.bufferedAmount + Full-Jitter backoff for edge WS stability, and tus/S3 + Idempotency-Key for uploads.',
          visual: (
            <CheckQuestion
              scenario="You are reviewing a Staff design for a mobile-first collaborative AI studio: users upload 1.5 GB videos, watch live LLM transcription stream token-by-token, and receive 30 Hz shared canvas cursor updates over WebSockets behind an autoscaling gateway."
              prompt="Which end-to-end architecture satisfies WCAG 2.2 AA, resilient uploads, lossless mobile handoffs, and bounded gateway memory?"
              options={[
                {
                  id: 'a',
                  label: 'Stream 1.5 GB via multipart/form-data to Express, render tokens in aria-live="assertive", and use sticky IP-hash LBs without PING/PONG',
                  detail: 'Express buffers uploads safely, assertive announces fast tokens, and IP-hash keeps cursors pinned.',
                },
                {
                  id: 'b',
                  label: 'Use WebRTC STUN-only for uploads, HTTP/1.1 Short Polling for LLM tokens, and tabindex="5" on canvas tools',
                  detail: 'STUN traverses Symmetric NAT without servers, and positive tabindex enforces toolbar order.',
                },
                {
                  id: 'c',
                  label: 'Require ws.send() without checking bufferedAmount, disable Last-Event-ID, and omit Idempotency-Key on form submits',
                  detail: 'RFC 6455 automatically throttles JavaScript when TCP sockets slow down.',
                },
                {
                  id: 'd',
                  label: 'Upload 10 MiB tus/S3 chunks with SHA-256 & jittered backoff; stream LLM over HTTP/2 SSE (Last-Event-ID + aria-live="polite" sentence buffer); fan out 30 Hz cursors via stateless WS edge + Pub-Sub with bufferedAmount high-water coalescing',
                  detail: 'Resumable chunks avoid 1.5 GB restarts; SSE+Last-Event-ID survives 5G handoffs; polite buffering respects Screen Readers; edge fan-out + bufferedAmount bounds memory.',
                },
              ]}
              correctId="d"
              explanation="Option D integrates every Chapter 8 invariant: (1) 10 MiB tus/S3 presigned chunks with SHA-256 and jittered backoff eliminate app-server OOM and 1.5 GB restart waste; (2) HTTP/2 SSE avoids the 6-connection HTTP/1.1 cap and uses Last-Event-ID for lossless Wi-Fi->5G replay, paired with aria-live='polite' sentence-level commits so Screen Readers are never interrupted per token; (3) Stateless WS edge gateways + Pub-Sub decouple socket termination from workers while ws.bufferedAmount high-water coalescing prevents slow-consumer OOM."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 8! You now connect the full Staff engineering arc from browser
                Accessibility Trees, keyboard focus contracts, and resilient chunked uploads down through SSE, WebSockets,
                WebRTC NAT traversal, WebTransport, and distributed edge gateway sizing.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
