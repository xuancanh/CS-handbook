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
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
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
          proto: 'HTTP/2 or HTTP/3 (TCP/QUIC)',
          dir: 'Server → Client (Push)',
          fit: 'LLM tokens, feeds, tickers',
          tone: 'ok',
        },
        {
          name: 'WebSockets (RFC 6455)',
          proto: 'TCP + TLS (or RFC 8441 H2)',
          dir: 'Full-Duplex (Bidirectional)',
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
              fontSize="9.8"
              fontWeight="700"
              fill={`var(--${card.tone})`}
            >
              {card.name}
            </text>
            <rect x={x + 10} y="80" width="166" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 93} y="97" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
              {card.proto}
            </text>
            <rect x={x + 10} y="112" width="166" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 93} y="129" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {card.dir}
            </text>
            <text x={x + 93} y="160" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--text)">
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
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        WebRTC NAT Traversal: Signaling (SDP) + ICE Candidate Discovery (STUN) + Relay Fallback (TURN)
      </text>

      {/* Peer A */}
      <rect x="24" y="64" width="166" height="126" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="107" y="86" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Peer A (Behind NAT)
      </text>
      <text x="107" y="104" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        192.168.1.42 (host)
      </text>
      <text x="107" y="122" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        203.0.113.9:51422 (srflx)
      </text>
      <rect x="36" y="136" width="142" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="107" y="154" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ICE Priorities:
      </text>
      <text x="107" y="168" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        host &gt; srflx &gt; relay
      </text>

      {/* Peer B */}
      <rect x="630" y="64" width="166" height="126" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="713" y="86" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        Peer B (Symmetric NAT)
      </text>
      <text x="713" y="104" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        10.24.0.18 (host)
      </text>
      <text x="713" y="122" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Port changes per dst!
      </text>
      <rect x="642" y="136" width="142" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="713" y="154" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        STUN direct check fails
      </text>
      <text x="713" y="168" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Falls back to TURN relay
      </text>

      {/* Center top: Signaling Server */}
      <rect x="290" y="46" width="240" height="42" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Signaling Server (HTTPS / WS)
      </text>
      <text x="410" y="80" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Exchanges SDP Offer/Answer + ICE Candidates
      </text>
      <line x1="190" y1="74" x2="286" y2="67" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#rtc-arr-acc)" />
      <line x1="630" y1="74" x2="534" y2="67" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#rtc-arr-acc)" />

      {/* Center middle: Direct P2P via STUN */}
      <rect x="290" y="102" width="240" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        STUN Direct P2P (~80–85% calls)
      </text>
      <text x="410" y="134" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        DTLS-SRTP media + SCTP DataChannel
      </text>
      <line x1="190" y1="122" x2="286" y2="122" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#rtc-arr-ok)" />
      <line x1="530" y1="122" x2="626" y2="122" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#rtc-arr-ok)" />

      {/* Center bottom: TURN Relay */}
      <rect x="290" y="154" width="240" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        TURN Relay Server (~15–20% calls)
      </text>
      <text x="410" y="187" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Relays UDP/TCP/TLS 443 across firewalls
      </text>
      <line x1="190" y1="168" x2="286" y2="174" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#rtc-arr-warn)" />
      <line x1="530" y1="174" x2="626" y2="168" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#rtc-arr-warn)" />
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
      <text x="212" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        A. WebRTC Stack (Peer-to-Peer Media &amp; Data)
      </text>
      <rect x="42" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="124" y="73" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SRTP (Audio / Video)
      </text>
      <rect x="218" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="300" y="73" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SCTP (DataChannel)
      </text>
      <rect x="42" y="92" width="340" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="212" y="110" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        DTLS 1.2 / 1.3 (Key Exchange &amp; Encryption)
      </text>
      <rect x="42" y="128" width="340" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="212" y="147" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ICE (STUN / TURN) over UDP (or TCP 443 fallback)
      </text>

      {/* Right: WebTransport */}
      <rect x="420" y="22" width="376" height="154" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="608" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        B. WebTransport (2024–2026 Client-Server SOTA)
      </text>
      <rect x="438" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="520" y="73" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Unreliable Datagrams
      </text>
      <rect x="614" y="54" width="164" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="696" y="73" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Multi-Stream (No HoL)
      </text>
      <rect x="438" y="92" width="340" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="608" y="110" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        HTTP/3 Extended CONNECT (No SDP / No ICE!)
      </text>
      <rect x="438" y="128" width="340" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="608" y="147" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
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
      <text x="40" y="42" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        A. Sticky Load Balancer (Pinning Anti-Pattern at Scale)
      </text>
      <rect x="40" y="54" width="344" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="212" y="75" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        L7 LB (Cookie / IP Hash) → Pod #1 (Hotspots!)
      </text>
      <rect x="40" y="96" width="344" height="70" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="52" y="114" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Autoscaling adds Pod #4, but long-lived sockets stay pinned!
      </text>
      <text x="52" y="131" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Deploying Pod #1 severs 100k sockets simultaneously
      </text>
      <text x="52" y="148" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • App business logic coupled to stateful TCP socket lifetime
      </text>

      {/* Right: Stateless Edge Fan-out + PubSub */}
      <rect x="420" y="22" width="376" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="42" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        B. Stateless Edge Fan-Out + Pub-Sub (Staff Pattern)
      </text>
      <rect x="436" y="54" width="164" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="518" y="73" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Anycast Edge Gateways
      </text>
      <text x="518" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Holds TLS + PING/PONG
      </text>

      <rect x="616" y="54" width="164" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="698" y="73" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Pub-Sub Bus
      </text>
      <text x="698" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Redis / NATS / Durable Obj
      </text>

      <rect x="436" y="108" width="344" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="448" y="126" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Backend workers deploy freely with ZERO socket drops
      </text>
      <text x="448" y="143" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Reconnect lands on ANY healthy edge &amp; resubscribes room
      </text>
      <text x="448" y="158" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Short-TTL ring buffer replays missed Last-Event-ID tokens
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
  number: '7.2',
  title: 'Real-Time Web Transport: Polling, SSE, WebSockets & WebRTC',
  summary:
    'Comparing Short/Long Polling, Server-Sent Events (SSE over HTTP/2/3), WebSockets (RFC 6455), WebRTC (ICE/STUN/TURN, DTLS-SRTP), and WebTransport (HTTP/3), plus Staff gateway sizing, ws.bufferedAmount backpressure, mobile handoffs, and jittered reconnects.',
  status: 'ready',
  sections: [
    {
      id: 'polling-sse-websockets-mechanics',
      number: '7.2.1',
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
            'Choosing between Hypertext Transfer Protocol (HTTP) Polling, Server-Sent Events (SSE), WebSockets (Request for Comments / RFC 6455), and Web Real-Time Communication (WebRTC)',
          tag: 'Mechanism · Transport Trade-Offs',
          fragments: 1,
          takeaway:
            'Pick the simplest transport matching your data flow: SSE for unidirectional server-to-client streams (LLM tokens, live feeds), WebSockets for low-latency bidirectional messaging, and WebRTC/WebTransport when UDP/datagram semantics matter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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
                A frequent architecture mistake is reaching for WebSockets by default for every live feature. If clients
                send requests infrequently (e.g., submitting a prompt) and receive high-rate updates (LLM tokens, CI
                build logs, stock quotes), <strong>SSE over HTTP/2</strong> rides existing TLS connections, passes cleanly
                through corporate HTTP proxies, and gives automatic reconnect + <code>Last-Event-ID</code> for free.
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
            'Unicode Transformation Format 8-bit (UTF-8) text/event-stream framing, HTTP/2 stream multiplexing, HTTP/3 Quick UDP Internet Connections (QUIC) resilience, and proxy buffering traps',
          tag: 'Mechanism · Streaming AI',
          fragments: 1,
          takeaway:
            'Never serve SSE over HTTP/1.1 (6-connection-per-origin browser cap stalls tabs); run SSE over HTTP/2 or HTTP/3, emit id: cursors + : keepalive heartbeats, and set X-Accel-Buffering: no.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Production Async SSE Endpoint with Last-Event-ID Replay & Keepalives"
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
                    title: 'Set Native retry: 1500 & Replay Buffered Events',
                    lines: [14, 17, 18, 19],
                    tag: 'Lossless',
                    explanation:
                      'Server tells browser the reconnect interval (ms) and replays missed tokens from a short-TTL Redis Stream.',
                  },
                  {
                    title: 'Emit SSE Comment Keepalives (: keepalive)',
                    lines: [23, 24, 25],
                    tag: 'NAT / Proxy',
                    explanation:
                      'Lines starting with ":" are ignored by EventSource.onmessage yet reset idle 30–60s NAT/ALB timers.',
                  },
                  {
                    title: 'Disable Reverse-Proxy Response Buffering',
                    lines: [32, 33, 34, 35],
                    tag: 'Pitfall Fix',
                    explanation:
                      'Without X-Accel-Buffering: no (Nginx) and Cache-Control: no-cache, proxies hold tokens in 4 KB buffers until EOF!',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="The HTTP/1.1 6-Connection Tab Freeze Trap">
                  In HTTP/1.1, browsers allow only <strong>6 concurrent TCP connections per origin</strong>. Opening two
                  browser tabs with 3 SSE streams each exhausts all 6 slots—blocking every subsequent{' '}
                  <code>fetch()</code> and image load across the entire domain! Over <strong>HTTP/2</strong>, 100+ SSE
                  streams multiplex over a single TCP connection; over <strong>HTTP/3 (QUIC)</strong>, packet loss on one
                  stream does not even stall the others (zero Head-of-Line / HoL blocking). Also remember native{' '}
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
                <strong>UTF-8 &amp; Base64 note:</strong> SSE strictly carries UTF-8 text separated by{' '}
                <code>\n\n</code>. Never stream raw binary over SSE (newlines inside payloads break frame boundaries;
                JSON-encode payloads or Base64-encode small binary blobs).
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
            'WebSockets upgrade once via HTTP 101 (or HTTP/2 CONNECT), require client-to-server XOR masking to prevent proxy cache poisoning, and use 2–14 byte binary frames with PING/PONG heartbeats.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="WebSocket Lifecycle: Upgrade Handshake, Masked Data & PING/PONG"
                actors={[
                  { id: 'cli', label: 'Browser Client', sublabel: 'Mask=1 Required' },
                  { id: 'pxy', label: 'Reverse Proxy / LB', sublabel: 'Timeout: 60s' },
                  { id: 'srv', label: 'WS Gateway', sublabel: 'RFC 6455' },
                ]}
                steps={[
                  {
                    from: 'cli',
                    to: 'srv',
                    label: 'GET /ws (Upgrade: websocket, Sec-WebSocket-Key)',
                    detail:
                      'HTTP/1.1 upgrade request (or HTTP/2 RFC 8441 Extended CONNECT :protocol=websocket) passes through LB.',
                    cost: '1 RTT',
                  },
                  {
                    from: 'srv',
                    to: 'cli',
                    label: '101 Switching Protocols (Sec-WebSocket-Accept)',
                    detail:
                      'Server hashes Key + RFC 6455 magic GUID (258EAFA5-E914-47DA-95CA-C5AB0DC85B11) with SHA-1 + Base64 to prove WS awareness.',
                    kind: 'return',
                  },
                  {
                    from: 'cli',
                    to: 'srv',
                    label: 'Client Frame (MASK=1, 32-bit XOR Masking Key)',
                    detail:
                      'RFC 6455 §5.3 mandates client-to-server XOR masking so attackers cannot forge HTTP GET requests inside WS payloads to poison broken transparent proxies.',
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
                      description: 'Reserved bits; RSV1=1 signals permessage-deflate compression extension (RFC 7692).',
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
                      description: '32-bit random key XORed cyclically across every 4 payload bytes (absent server→client).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Compression memory pitfall (<code>permessage-deflate</code>):</strong> Enabling RFC 7692{' '}
                <code>permessage-deflate</code> saves JSON bandwidth, but each socket allocates sliding LZ77 compression
                windows (up to ~256 KB per connection with default window bits!). On 100k connections, that consumes{' '}
                <strong>tens of GB of RAM</strong>—use <code>server_no_context_takeover</code> or disable deflate for
                small binary frames.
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
      ],
    },
    {
      id: 'webrtc-and-webtransport-sota',
      number: '7.2.2',
      title: 'WebRTC (ICE / STUN / TURN, DTLS-SRTP) & WebTransport (HTTP/3)',
      depth: 'sota',
      summary:
        'Peer-to-peer NAT traversal using SDP signaling, ICE connectivity checks, STUN reflexive candidates, and TURN relays; DTLS-SRTP media + SCTP DataChannels; and 2024–2026 WebTransport over HTTP/3 QUIC datagrams.',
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
            'Interactive Connectivity Establishment (ICE) discovers Network Address Translation (NAT) mappings via Session Traversal Utilities for NAT (STUN), Session Description Protocol (SDP) offers, and Traversal Using Relays around NAT (TURN)',
          tag: 'SOTA · WebRTC Traversal',
          fragments: 1,
          takeaway:
            'Interactive Connectivity Establishment (ICE) probes host → STUN reflexive (srflx) → TURN relay candidates in parallel; TURN handles the ~15–20% of symmetric NAT/firewall paths and drives infrastructure egress cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WebRtcIceStunTurnSvg />

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Why STUN Alone Fails Symmetric NAT</div>
                    <p style={{ fontSize: '0.79rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Under Full-Cone / Address-Restricted NAT, the external port learned from the STUN server stays
                      valid for Peer A. Under <strong>Symmetric NAT</strong> (common on corporate firewalls &amp; 4G/5G
                      carrier-grade NAT), the router assigns a <em>brand-new external port</em> per destination IP—so
                      Peer A cannot reach the port STUN saw! Only a <strong>TURN relay</strong> works.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Staff Cost Reality: TURN Egress &amp; SFU Topology
                    </div>
                    <p style={{ fontSize: '0.79rem', margin: 0, color: 'var(--text-secondary)' }}>
                      P2P mesh fails past ~4–6 video participants (O(N²) uplinks). Group calls use a{' '}
                      <strong>Selective Forwarding Unit (SFU)</strong> (e.g., LiveKit / mediasoup) that receives 1
                      uplink per user and forwards selected simulcast layers—often colocated with TURN over TLS 443.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Trickle ICE optimization:</strong> Instead of waiting for every STUN/TURN timeout before sending
                the SDP offer (adding 2–5 seconds to call setup), browsers emit ICE candidates incrementally via{' '}
                <code>onicecandidate</code> over the signaling channel so connectivity checks start within{' '}
                <code>~100 ms</code>.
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
          id: 'webrtc-dtls-sctp-and-webtransport',
          title: 'DTLS-SRTP, SCTP DataChannels & WebTransport (2024–2026 SOTA)',
          subtitle:
            'Mandatory Datagram Transport Layer Security – Secure Real-time Transport Protocol (DTLS-SRTP) + Stream Control Transmission Protocol (SCTP) vs. WebTransport over HTTP/3 QUIC',
          tag: '2024–2026 SOTA · Low-Latency Transport',
          fragments: 1,
          takeaway:
            'WebRTC secures media via DTLS-SRTP and configurable DataChannels via SCTP; 2024–2026 WebTransport brings unreliable QUIC datagrams and HoL-free streams to client-server apps without SDP/ICE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WebRtcVsWebTransportStackSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 SOTA: WebTransport (HTTP/3) vs. WebSockets & WebRTC">
                  In fast-paced multiplayer games, XR/VR telemetry, or live audio, a single lost packet over{' '}
                  <strong>WebSocket (TCP)</strong> stalls <em>every subsequent message</em> for an entire RTT (TCP
                  Head-of-Line blocking). <strong>WebTransport</strong> over HTTP/3 (<code>QUIC</code>) offers{' '}
                  <code>createBidirectionalStream()</code> (reliable, independent streams) AND{' '}
                  <code>datagrams.writable</code> (unreliable, unordered, zero-HoL frames) using standard TLS 1.3 + URL
                  endpoints—no SDP/ICE dance needed. <em>Production caveat (2025–2026):</em> Always retain a WebSocket
                  / SSE fallback when corporate firewalls block UDP port 443 or on older Safari versions.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>RTCDataChannel</code> achieves partial reliability via{' '}
                <code>{'{ ordered: false, maxRetransmits: 0 }'}</code> on top of <strong>SCTP</strong> over DTLS/UDP,
                whereas WebTransport exposes native <strong>QUIC Unreliable Datagrams (RFC 9221)</strong> directly over
                a standard client-server HTTP/3 session.
              </p>
            </>
          ),
          terms: ['DTLS-SRTP', 'SCTP DataChannel', 'WebTransport (HTTP/3)'],
          references: [
            {
              label: 'RFC 8831: WebRTC Data Channels & RFC 8825: Overview for WebRTC Protocols',
              venue: 'IETF',
              year: 2021,
            },
            {
              label: 'RFC 9221: An Unreliable Datagram Extension to QUIC & W3C WebTransport',
              venue: 'IETF / W3C',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-sse-ws-webrtc-webtransport',
          title: 'Diagnostic Check: SSE, WebSockets, WebRTC NAT & WebTransport',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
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
              explanation="1) Symmetric NAT maps each destination IP:port to a different external port, so STUN-discovered reflexive candidates fail—only a TURN relay (ideally supporting TCP/TLS 443 fallback) traverses strict corporate firewalls. 2) Over TCP (WebSockets or HTTP/2 SSE), a single dropped packet stalls the entire stream (TCP HoL blocking); WebTransport's unreliable QUIC datagrams deliver the freshest 60 Hz state immediately without waiting for retransmission of obsolete frames."
            />
          ),
          notes: (
            <>
              <p>
                Now let&apos;s move into Section 7.2.3: Staff/Principal distributed edge fan-out architectures, kernel
                sizing math, slow-consumer backpressure, mobile handoffs, the interactive POE Lab, and the final
                synthesis check!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-realtime-ops-lab-synthesis',
      number: '7.2.3',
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
            'Decoupling long-lived Transmission Control Protocol (TCP) / Transport Layer Security (TLS) termination from stateless application workers using Load Balancer (LB) edge fan-out + Pub-Sub',
          tag: 'Staff App · Distributed Scale',
          fragments: 1,
          takeaway:
            'Replace Sticky LB pinning with Stateless Edge Gateways + Redis/NATS Pub-Sub, budget ~48 KiB RAM per idle connection (~4.8 GB per 100k sockets), and allocate multiple backend IPs to bypass the 64k ephemeral port cap.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StickyLbVsStatelessEdgeSvg />

              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Gateway Memory Sizing & Linux Ephemeral Port Ceiling"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Per-Connection RAM Budget (100,000 Concurrent Idle Sockets)',
                      tex: String.raw`M_{\text{100k}} \approx 100{,}000 \times (\underbrace{16\text{ KiB}}_{\text{TLS + buffers}} + \underbrace{20\text{ KiB}}_{\text{kernel rmem/wmem}} + \underbrace{12\text{ KiB}}_{\text{app state}}) \approx 4.8\text{ GiB}`,
                      note: 'Enabling permessage-deflate with 32 KiB+ LZ77 windows can triple RAM per socket—tune tcp_rmem/wmem and disable context takeover at scale.',
                    },
                    {
                      label: '4-Tuple Ephemeral Port Bound (Proxy → Single Backend IP:Port)',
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
                <strong>File Descriptor (FD) check:</strong> On Linux gateways, default <code>ulimit -n</code> (1,024 or
                4,096) drops new connections under load with <code>EMFILE: Too many open files</code>. Set{' '}
                <code>LimitNOFILE=1048576</code> in systemd/container specs and raise <code>fs.nr_open</code> +{' '}
                <code>net.core.somaxconn</code>.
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
            'Preventing Out-of-Memory (OOM) crashes from ws.bufferedAmount, surviving Wi-Fi → 5G drops, and debugging live streams with Command-Line Interface (CLI) tools',
          tag: 'Staff App · Diagnostics & Ops',
          fragments: 1,
          takeaway:
            'Gate writes on ws.bufferedAmount (coalesce deltas & evict slow consumers), heartbeat every 15–25s + resume with Last-Event-ID on mobile handoffs, and stagger gateway drains + Full-Jitter reconnects.',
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
                      <code>ws.bufferedAmount</code> balloons until tab/pod OOMs.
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
                <Callout kind="production" title="Staff CLI Diagnostics & Gateway Observability">
                  Verify live streaming endpoints and socket ceilings directly from the terminal:{' '}
                  <code>curl -N -H &quot;Last-Event-ID: 43&quot; https://api.example.com/stream</code> (tests unbuffered
                  SSE flush + replay), <code>websocat wss://api.example.com/ws</code> (tests PING/PONG &amp; Close
                  codes), and <code>ss -tanp | wc -l</code> vs. <code>ulimit -n</code> on edge hosts. Alert on{' '}
                  <code>outbound_queue_bytes_p99</code>, <code>reconnects_per_sec</code>, and{' '}
                  <code>axe_core_violations == 0</code> in CI.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Graceful rolling deploy trick:</strong> Before terminating an edge WebSocket pod, stop accepting
                new upgrades on readiness probe failure, then drip-close existing sockets with RFC 6455 code{' '}
                <code>1001 Going Away</code> at e.g. <code>2,000 sockets/sec</code> rather than dropping all 100,000
                simultaneously—turning a vertical spike into a flat background reconnect trickle!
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
          tag: 'Interactive Lab · Chapter 7',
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
          id: 'check-final-chapter-7-synthesis',
          title: 'Final Synthesis Check: Accessible Real-Time AI & Resilient Upload Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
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
              explanation="Option D integrates every Chapter 7 invariant: (1) 10 MiB tus/S3 presigned chunks with SHA-256 and jittered backoff eliminate app-server OOM and 1.5 GB restart waste; (2) HTTP/2 SSE avoids the 6-connection HTTP/1.1 cap and uses Last-Event-ID for lossless Wi-Fi→5G replay, paired with aria-live='polite' sentence-level commits so Screen Readers are never interrupted per token; (3) Stateless WS edge gateways + Pub-Sub decouple socket termination from workers while ws.bufferedAmount high-water coalescing prevents slow-consumer OOM."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 7! You now connect the full Staff engineering arc from browser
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
