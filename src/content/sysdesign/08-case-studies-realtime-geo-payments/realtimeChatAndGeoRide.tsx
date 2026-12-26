import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function TransportComparisonSvg() {
  const rows = [
    {
      name: 'Short Polling',
      proto: 'HTTP/1.1 GET /msgs every 2 s',
      overhead: '98% empty 304/200 responses',
      latency: 'Avg 1.0 s · Worst 2.0 s',
      tone: 'var(--danger)',
      bg: 'var(--danger-soft)',
    },
    {
      name: 'Long Polling',
      proto: 'HTTP GET held open 30 s until event',
      overhead: 'Header + TCP tear/re-open on each msg',
      latency: '1 RTT + reconnect jitter',
      tone: 'var(--warn)',
      bg: 'var(--warn-soft)',
    },
    {
      name: 'Server-Sent Events (SSE)',
      proto: 'HTTP/2 unidirectional text stream',
      overhead: 'Lightweight; browser auto-reconnects',
      latency: 'Server->Client 0.5 RTT (No client push)',
      tone: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      name: 'WebSocket (RFC 6455)',
      proto: 'HTTP Upgrade -> Full-Duplex TCP/TLS',
      overhead: '2–6 byte frame header · zero polling',
      latency: 'Bi-directional sub-100 ms delivery',
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Short Polling, Long Polling, Server-Sent Events, and WebSocket RFC 6455"
    >
      <rect x="12" y="12" width="816" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--accent-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Transport Evolution: Why Real-Time Chat Requires Stateful Full-Duplex WebSockets
      </text>

      {rows.map((r, idx) => {
        const y = 56 + idx * 48;
        return (
          <g key={r.name}>
            <rect x="24" y={y} width="792" height="40" rx="7" fill={r.bg} stroke={r.tone} strokeWidth="1.2" />
            <text x="38" y={y + 24} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
              {r.name}
            </text>
            <text x="236" y={y + 24} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.proto}
            </text>
            <text x="488" y={y + 24} fontSize="9" fill="var(--text-secondary)">
              {r.overhead}
            </text>
            <text x="802" y={y + 24} textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
              {r.latency}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SpatialIndexComparisonSvg() {
  return (
    <svg
      viewBox="0 0 840 288"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Geohash, Dynamic Quadtree, and Uber H3 Hexagonal Hierarchical Spatial Index"
    >
      {/* Left: Geohash */}
      <rect x="12" y="12" width="260" height="264" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <rect x="12" y="12" width="260" height="32" rx="10" fill="var(--warn-soft)" />
      <text x="142" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        1. Geohash (Z-Order Base32)
      </text>

      {/* 3x3 square grid */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`gh-${r}-${c}`}
            x={94 + c * 32}
            y={56 + r * 28}
            width="30"
            height="26"
            rx="3"
            fill={r === 1 && c === 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={r === 1 && c === 1 ? 'var(--accent)' : 'var(--border-strong)'}
          />
        ))
      )}
      <text x="142" y="102" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        9q8yyk
      </text>
      <text x="142" y="158" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Prefix = Bit Interleave(lat, lng)
      </text>
      <text x="142" y="178" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        + Easy Redis GEOADD / ZSET key
      </text>
      <text x="142" y="196" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        − Diagonal corner distance = √2·d
      </text>
      <text x="142" y="214" textAnchor="middle" fontSize="8.7" fill="var(--danger)">
        − Boundary jumps break prefix match
      </text>
      <rect x="26" y="228" width="232" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="142" y="249" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Requires 9-cell (3×3) neighbor fanout
      </text>

      {/* Center: Quadtree */}
      <rect x="290" y="12" width="260" height="264" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="290" y="12" width="260" height="32" rx="10" fill="var(--teal-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        2. Dynamic Quadtree (In-RAM)
      </text>

      {/* Adaptive subdivision box */}
      <rect x="372" y="56" width="96" height="84" rx="4" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="420" y1="56" x2="420" y2="140" stroke="var(--teal)" strokeWidth="1.2" />
      <line x1="372" y1="98" x2="468" y2="98" stroke="var(--teal)" strokeWidth="1.2" />
      {/* Dense top-right quadrant subdivided */}
      <line x1="444" y1="56" x2="444" y2="98" stroke="var(--accent)" strokeWidth="1" />
      <line x1="420" y1="77" x2="468" y2="77" stroke="var(--accent)" strokeWidth="1" />

      <text x="420" y="158" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Split leaf when drivers &gt; 100
      </text>
      <text x="420" y="178" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        + Adapts to Manhattan vs. rural
      </text>
      <text x="420" y="196" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        + Fast local k-NN traversal in RAM
      </text>
      <text x="420" y="214" textAnchor="middle" fontSize="8.7" fill="var(--danger)">
        − Tree rebalancing locks on 400k/s writes
      </text>
      <rect x="304" y="228" width="232" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="420" y="249" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Harder to shard cleanly across nodes
      </text>

      {/* Right: Uber H3 */}
      <rect x="568" y="12" width="260" height="264" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="568" y="12" width="260" height="32" rx="10" fill="var(--ok-soft)" />
      <text x="698" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Uber H3 Hexagons (SOTA)
      </text>

      {/* 7-hex ring */}
      <polygon points="687,56 709,56 720,71 709,86 687,86 676,71" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <polygon points="687,118 709,118 720,133 709,148 687,148 676,133" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <polygon points="651,72 673,72 684,87 673,102 651,102 640,87" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <polygon points="651,103 673,103 684,118 673,133 651,133 640,118" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <polygon points="723,72 745,72 756,87 745,102 723,102 712,87" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <polygon points="723,103 745,103 756,118 745,133 723,133 712,118" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <polygon points="687,87 709,87 720,102 709,117 687,117 676,102" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="698" y="106" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        k=0
      </text>

      <text x="698" y="164" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        64-bit uint64 Cell ID · Res 8 ≈ 461m edge
      </text>
      <text x="698" y="182" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        + All 6 neighbors equidistant (d)
      </text>
      <text x="698" y="199" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        + O(1) bit-op shard routing by cell ID
      </text>
      <text x="698" y="216" textAnchor="middle" fontSize="8.7" fill="var(--ok)">
        + Smooth kRing(1) surge &amp; dispatch
      </text>
      <rect x="582" y="228" width="232" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="698" y="249" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        7-cell kRing(1) · Zero tree rebalancing
      </text>
    </svg>
  );
}

export const realtimeChatAndGeoRideTopic: Topic = {
  id: 'realtime-chat-and-geo-ride',
  number: '8.1',
  title: 'Case Studies 1 & 2: Real-Time Chat & Geospatial Ride-Hailing',
  summary:
    'Worked Staff/Principal architectures for stateful WebSocket messaging (5M concurrent sockets, Redis Pub/Sub vs. Kafka fanout, per-conversation monotonic sequence IDs, heartbeat presence storm suppression) and geospatial ride-hailing (400k/s GPS writes, Geohash vs. Quadtree vs. Uber H3, ephemeral RAM index vs. persistent trip DB, and atomic dispatch locks).',
  status: 'ready',
  sections: [
    {
      id: 'chat-foundations-and-sizing',
      number: '8.1.1',
      title: 'Case Study 1: Real-Time Chat & Presence — Transport & Capacity',
      depth: 'concept',
      prerequisites: [
        'Chapter 1 (Infrastructure Building Blocks)',
        'Chapter 2 (Little’s Law Concurrency & Memory Sizing)',
        'Section 3.1.1 (API Protocols)',
      ],
      summary:
        'Requirements, HTTP polling vs. Server-Sent Events vs. RFC 6455 WebSockets, kernel memory sizing for 5M concurrent sockets, and debunking the 65,535 inbound port myth.',
      terms: ['WebSocket (RFC 6455)', 'Server-Sent Events (SSE)', '4-Tuple Socket', 'Back-of-the-Envelope'],
      slides: [
        {
          id: 'chat-requirements-and-transport',
          title: 'Real-Time Chat & Presence: Requirements & Transport Selection',
          subtitle:
            '50M Daily Active Users (DAU), 5M peak WebSocket (WS) sockets, < 150 ms 99th Percentile (P99) Service Level Objective (SLO), comparing Hypertext Transfer Protocol (HTTP) polling, Server-Sent Events (SSE), and full-duplex Transmission Control Protocol (TCP) + Transport Layer Security (TLS)',
          tag: 'Case Study 1 · Basics & Transport',
          fragments: 1,
          takeaway:
            'Bidirectional chat requires full-duplex RFC 6455 WebSockets over persistent TCP/TLS sockets because HTTP polling wastes bandwidth and SSE is server-to-client only.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TransportComparisonSvg />

              <Fragment index={1} focusMode="highlight">
                <div className="cards-row">
                  <div className="card">
                    <div className="card-title" style={{ color: 'var(--accent)' }}>
                      Functional Scope
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      1:1 Direct Messages (DM), groups up to 500 members, sent/delivered/read receipts, online/typing
                      presence, and multi-device history sync after offline periods.
                    </p>
                  </div>
                  <div className="card">
                    <div className="card-title" style={{ color: 'var(--ok)' }}>
                      Non-Functional Targets
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      50M DAU, 5M concurrent WS sockets, &lt; 150 ms P99 intra-region delivery Round-Trip Time (RTT),
                      strict per-conversation message ordering, and zero lost committed messages.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>HTTP Long Polling</strong> fails at 5M concurrent users: every single delivered
                message closes the HTTP request and forces the client to re-establish a request (paying HTTP header
                overhead + server allocation churn). <strong>WebSocket (RFC 6455)</strong> performs one HTTP/1.1{' '}
                <code>Upgrade: websocket</code> handshake and keeps a raw full-duplex framed TCP/TLS stream open with
                only 2–6 bytes of framing overhead per chat message.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 6455: The WebSocket Protocol',
              authors: 'I. Fette, A. Melnikov',
              venue: 'IETF Standards Track',
              year: 2011,
              note: 'Defines the HTTP Upgrade handshake and 2-byte minimal binary/UTF-8 frame framing over TCP.',
            },
          ],
        },
        {
          id: 'chat-capacity-and-ports',
          title: 'Back-of-the-Envelope Sizing: Socket RAM, QPS & The 64K Port Myth',
          subtitle:
            'Quantifying Random Access Memory (RAM) per socket, Queries Per Second (QPS), Terabytes (TB) per day, and Internet Protocol (IP) 4-tuple connection limits',
          tag: 'Case Study 1 · Theory & Sizing',
          fragments: 1,
          takeaway:
            'A single server listening on port 443 accepts hundreds of thousands of WebSockets via unique 4-tuples, sizing fleet capacity by kernel/TLS RAM (~10 KB/conn) rather than port 65,535.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="50M DAU Chat Fleet & Storage Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Average & Peak Message QPS',
                    tex: '\\text{QPS}_{\\text{avg}} = \\frac{50\\times 10^6 \\times 40\\text{ msgs/day}}{86{,}400\\text{ s}} \\approx 23{,}150\\text{ msg/s},\\quad \\text{QPS}_{\\text{peak}} \\approx 3\\times \\approx 70{,}000\\text{ msg/s}',
                    note: 'At 500 bytes/message (IDs + metadata + UTF-8 text), ingress is ~35 MB/s peak (~1 TB/day raw, ~365 TB/yr).',
                  },
                  {
                    label: 'WebSocket Gateway Fleet RAM Sizing',
                    tex: '\\text{RAM}_{\\text{total}} = 5\\times 10^6\\text{ sockets} \\times (4\\text{ KB kernel rmem/wmem} + 6\\text{ KB TLS/app}) \\approx 50\\text{ GB}',
                    note: 'At 100k sockets/pod (~1 GB socket state + CPU headroom), 50 pods saturate peak; provision 100 pods across 3 Availability Zones for N+1 rolling deploys.',
                  },
                  {
                    label: 'Why Inbound Connections Exceed 65,535 on Port 443',
                    tex: '\\text{Conn ID} = (\\text{src\\_ip},\\; \\text{src\\_port},\\; \\text{dst\\_ip},\\; 443)',
                    note: 'Only outbound client->backend connections from one source IP to one (dst_ip, dst_port) hit the 64k ephemeral port cap; inbound clients vary (src_ip, src_port), scaling to 500k+ FDs per tuned Linux host.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Linux Kernel Tuning for 100k+ WebSockets/Node">
                  Raise <code>fs.file-max</code> and <code>ulimit -n</code> above 250,000, tune{' '}
                  <code>net.ipv4.tcp_rmem</code> / <code>tcp_wmem</code> defaults down to 4 KB min so idle sockets do not
                  pin 64 KB buffers, and assign multiple internal Virtual IPs when gateways fan out outbound gRPC
                  streams to downstream backends.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic Staff interview trap is claiming a WebSocket gateway maxes out at 65,535 clients because TCP
                ports are 16-bit. Every TCP connection is keyed by the <strong>4-tuple</strong>{' '}
                <code>(src_ip, src_port, dst_ip, dst_port)</code>. Port <code>443</code> is shared by millions of
                distinct client <code>(src_ip, src_port)</code> pairs; the real limits are file descriptors, kernel
                socket buffer RAM, and TLS encryption CPU.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chat-routing-sequencing-and-presence',
      number: '8.1.2',
      title: 'Sticky WebSocket Routing, Sequencing & Presence Storm Suppression',
      depth: 'mechanism',
      prerequisites: [
        'Section 8.1.1 (WebSocket Capacity & 4-Tuple Sockets)',
        'Section 1.2.2 (Wide-Column Cassandra/ScyllaDB)',
        'Section 5.1.2 (Partitioned Event Logs)',
        'Section 7.1.2 (Time-Ordered IDs)',
      ],
      summary:
        'Cross-gateway message delivery via Redis Pub/Sub vs. Apache Kafka, Cassandra/ScyllaDB per-channel monotonic sequence IDs, heartbeat presence storm suppression, and End-to-End Encryption (E2EE) Messaging Layer Security (MLS).',
      terms: ['Monotonic Sequence ID', 'Redis Pub/Sub', 'Presence Storm', 'Messaging Layer Security (MLS)'],
      slides: [
        {
          id: 'chat-sticky-routing-sequence',
          title: 'Stateful WebSocket Routing & Redis Pub/Sub vs. Kafka Fanout',
          subtitle:
            'Delivering a message when Alice sits on WS-GW-1 and Bob sits on WS-GW-4 via Google Remote Procedure Call (gRPC) internal streams, Publish–Subscribe (Pub/Sub) notification, and durable Database (DB) storage',
          tag: 'Case Study 1 · Internals',
          fragments: 1,
          takeaway:
            'Persist chat messages synchronously to partitioned storage BEFORE pushing ephemeral delivery hints via Redis Pub/Sub or Kafka so offline devices catch up reliably.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Cross-Gateway 1:1 Message Delivery & Rolling Deploy Hazard"
                actors={[
                  { id: 'alice', label: 'Alice Client', sublabel: 'WS-GW-1' },
                  { id: 'gw1', label: 'WS-GW-1', sublabel: 'Stateful Pod' },
                  { id: 'store', label: 'ChatSvc + DB', sublabel: 'Cassandra / Seq' },
                  { id: 'reg', label: 'Session + Pub/Sub', sublabel: 'Redis / Kafka' },
                  { id: 'gw4', label: 'WS-GW-4', sublabel: 'Bob Socket' },
                ]}
                steps={[
                  {
                    from: 'alice',
                    to: 'gw1',
                    label: 'SEND {channel_id, client_msg_id, body}',
                    detail: 'Alice sends message over persistent TLS WebSocket frame with client-generated dedup ID.',
                    cost: '15 ms',
                  },
                  {
                    from: 'gw1',
                    to: 'store',
                    label: 'Persist(channel_id) -> seq_id = 419',
                    detail: 'Chat Service assigns monotonic per-channel seq_id=419 and commits to Cassandra quorum BEFORE acknowledging.',
                    cost: '8 ms',
                  },
                  {
                    from: 'store',
                    to: 'gw1',
                    label: 'ACK {seq_id: 419, server_ts}',
                    detail: 'Alice sees single checkmark (persisted). Even if Bob is offline, message is safe.',
                    cost: '2 ms',
                    kind: 'return',
                  },
                  {
                    from: 'store',
                    to: 'reg',
                    label: 'GET session:bob -> WS-GW-4 + PUBLISH',
                    detail: 'Looks up Bob’s active gateway pod in Redis (or pushes to Bob’s inbox topic in Kafka).',
                    cost: '1.5 ms',
                  },
                  {
                    from: 'reg',
                    to: 'gw4',
                    label: 'Push frame {channel, seq_id: 419, body}',
                    detail: 'WS-GW-4 pushes over open WebSocket to Bob; Bob sends DELIVERED_ACK(419) back.',
                    cost: '18 ms',
                  },
                  {
                    from: 'gw4',
                    to: 'gw4',
                    label: 'FAULT: WS-GW-4 restarts -> 100k TLS storm!',
                    detail: 'Without randomized reconnect jitter (0–30 s), 100k mobile clients reconnect simultaneously and CPU-starve TLS handshakes.',
                    cost: 'THUNDERING HERD',
                    kind: 'fault',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Redis Pub/Sub (Live Hint) vs. Kafka (Durable Inbox)">
                  <strong>Redis Pub/Sub</strong> has zero retention—if Bob disconnects for 200 ms during handoff from
                  Wi-Fi to 5G, the packet is dropped. Production architectures use Redis Pub/Sub only as a{' '}
                  <strong>best-effort live wakeup</strong> while persisting every message to storage so Bob’s client
                  fetches missed sequence IDs on reconnect (or routes through a durable per-user Kafka sync stream).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the graceful shutdown pattern on stateful WebSocket gateways: on Kubernetes{' '}
                <code>SIGTERM</code>, stop accepting new upgrades, drip-disconnect existing sockets over 60 seconds with
                a server-supplied <code>reconnect_jitter_ms</code> payload, and let clients distribute evenly across
                healthy pods.
              </p>
            </>
          ),
        },
        {
          id: 'chat-monotonic-seq-and-schema',
          title: 'Per-Conversation Monotonic Sequence IDs & Offline Gap Sync',
          subtitle:
            'Structured Query Language (SQL) / Wide-Column storage layout, per-channel Identifier (ID) sequencing, and Coordinated Universal Time (UTC) clock-skew immunity',
          tag: 'Case Study 1 · Schema & Ordering',
          fragments: 1,
          takeaway:
            'Client clocks skew by minutes and distributed timestamps collide; only a per-conversation monotonic seq_id guarantees gap-free unread counts and deterministic sync.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Cassandra / ScyllaDB Partitioned Message Schema + Gap Sync Query"
                filename="chat_messages.sql"
                language="sql"
                code={`-- Partition by (channel_id, month_bucket) to bound partition size < 100 MB
CREATE TABLE chat_messages (
  channel_id    BIGINT,
  month_bucket  INT,        -- e.g. 202612 (YYYYMM)
  seq_id        BIGINT,     -- strictly monotonic per channel_id
  client_msg_id UUID,       -- idempotency dedup on client retry
  sender_id     BIGINT,
  payload_enc   BLOB,       -- E2EE ciphertext or UTF-8 body
  created_utc   TIMESTAMP,
  PRIMARY KEY ((channel_id, month_bucket), seq_id)
) WITH CLUSTERING ORDER BY (seq_id DESC);

-- Client reconnect sync: fetch strictly missed sequence numbers
SELECT seq_id, sender_id, payload_enc, created_utc
FROM chat_messages
WHERE channel_id = ? AND month_bucket = ? AND seq_id > ?
ORDER BY seq_id ASC LIMIT 100;`}
                steps={[
                  {
                    title: 'Composite Partition Key Prevents Unbounded Wide Rows',
                    lines: [2, 3, 10],
                    tag: 'STORAGE',
                    explanation:
                      'A multi-year active group chat would grow past Cassandra’s ~100 MB partition recommendation; bucketing by YYYYMM keeps hot reads in one SSTable partition.',
                  },
                  {
                    title: 'Monotonic seq_id Replaces Wall-Clock Ordering',
                    lines: [4, 11],
                    tag: 'ORDERING',
                    explanation:
                      'Assigning seq_id via sharded Redis INCR / Raft-backed Sequencer gives 1, 2, 3... per channel. Clients instantly detect gaps (got 419 after 417 -> request 418) and compute unread_count = max_seq - last_read_seq.',
                  },
                  {
                    title: 'client_msg_id Prevents Duplicate Sends on Retry',
                    lines: [5],
                    tag: 'IDEMPOTENCY',
                    explanation:
                      'If Alice’s mobile client retries after a 3G timeout, the Sequencer checks a short-lived cache (channel_id, client_msg_id) and returns the original seq_id=419 without inserting twice.',
                  },
                  {
                    title: 'Deterministic Offline Catch-Up Query',
                    lines: [14, 15, 16, 17],
                    tag: 'SYNC',
                    explanation:
                      'On reconnect, Bob sends last_acked_seq=417; storage performs a sequential disk slice on seq_id > 417 with zero full-table scans.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="How Discord Scaled Trillions of Messages">
                  Discord migrated from MongoDB to Cassandra and later to <strong>ScyllaDB</strong> (C++ shard-per-core
                  without JVM Garbage Collection pauses) plus Request Coalescing data-services in Rust to eliminate hot
                  partition read spikes in massive servers.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1:1 chats, some teams generate <strong>Snowflake IDs</strong> instead of a stateful per-channel counter
                to avoid a single sequencer bottleneck. That works for rough timeline ordering, but Snowflake IDs have
                gaps (<code>412, 498, 503...</code>), so clients cannot tell whether a packet was dropped vs. no message
                existed in between. Per-conversation sequential IDs solve gap detection cleanly.
              </p>
            </>
          ),
          references: [
            {
              label: 'How Discord Stores Trillions of Messages',
              authors: 'Bo Ingram (Discord Engineering)',
              venue: 'Discord Engineering Blog',
              year: 2023,
              note: 'Documents bucketed Cassandra/ScyllaDB partitions, request coalescing, and eliminating JVM GC tail latency.',
            },
          ],
        },
        {
          id: 'chat-presence-storm-and-e2ee',
          title: 'Heartbeat Presence Storm Suppression & Group Encryption SOTA',
          subtitle:
            'Eliminating 100M/s presence broadcasts via Time To Live (TTL) state transitions, lazy viewport pull, and Request for Comments (RFC) 9420 Messaging Layer Security (MLS) End-to-End Encryption (E2EE)',
          tag: 'Case Study 1 · Adv & SOTA',
          fragments: 1,
          takeaway:
            'Never broadcast every periodic heartbeat to all contacts; store presence with a 45 s TTL, publish only state transitions, and lazy-pull visible rosters every 5 s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Presence Fanout Ops/Sec (5M Concurrent Users × Avg 200 Contacts)"
                defaultScale="log"
                items={[
                  {
                    label: 'Naive Heartbeat Push (10 s tick × 200 friends)',
                    sublabel: '500k ticks/s × 200 fanout = 100,000,000 msgs/sec!',
                    value: 100000000,
                    displayValue: '100M ops/s (Collapse)',
                    tone: 'danger',
                  },
                  {
                    label: 'Edge-Triggered Transition Push + 30 s TTL',
                    sublabel: 'Only emit offline<->online flips (~2% users/min)',
                    value: 1500000,
                    displayValue: '1.5M ops/s (66× less)',
                    tone: 'warn',
                  },
                  {
                    label: 'Lazy Viewport Pull (Active Screen ≤ 20 Peers)',
                    sublabel: 'Client polls visible list on open + 30 s debounce',
                    value: 180000,
                    displayValue: '180k MGET/s (Healthy)',
                    tone: 'ok',
                  },
                ]}
                footnote="Presence is eventually consistent (~15–45 s staleness tolerance), making it ideal for TTL keys + lazy viewport pull."
              />

              <Fragment index={1} focusMode="highlight">
                <div className="cards-row">
                  <div className="card">
                    <div className="card-title" style={{ color: 'var(--teal)' }}>
                      Group Chat Fanout (≤ 500 Members)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Write payload <strong>once</strong> to <code>chat_messages(channel_id, seq_id)</code>; fan out
                      lightweight 64-byte pointer notifications to online group members via Kafka consumer groups.
                    </p>
                  </div>
                  <div className="card">
                    <div className="card-title" style={{ color: 'var(--accent)' }}>
                      2024–2026 SOTA: E2EE Groups via MLS (RFC 9420)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pairwise Double Ratchet scales at <code>O(N)</code> encryptions per message. Signal Sender Keys
                      and IETF <strong>MLS (RFC 9420)</strong> TreeKEM achieve <code>O(log N)</code> key updates for
                      large E2EE groups up to thousands of devices.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how presence storm suppression exploits human perception: nobody notices if a friend’s green
                dot flips to offline 30 seconds after closing the app, and you cannot possibly look at more than ~15
                contacts on a mobile screen at once—so subscribing only to the visible viewport cuts fanout by orders of
                magnitude.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9420: The Messaging Layer Security (MLS) Protocol',
              authors: 'R. Barnes, B. Beurdouche, R. Robert, J. Millican, E. Omara, K. Cohn-Gordon',
              venue: 'IETF Standards Track',
              year: 2023,
              note: 'Standardizes TreeKEM continuous group key agreement with O(log N) member add/remove complexity.',
            },
          ],
        },
        {
          id: 'chat-check-question',
          title: 'Retrieval Check: Real-Time Chat Architecture',
          subtitle: 'Verify socket sizing, ordering guarantees, and presence storm suppression',
          tag: 'Check · Case Study 1',
          fragments: 0,
          takeaway:
            'Stateful WebSockets + persistent per-channel monotonic sequence IDs + lazy TTL presence keep 5M concurrent users fast and ordered without storming the network.',
          visual: (
            <CheckQuestion
              scenario="A messaging app with 5M concurrent users sees severe database CPU spikes during morning rush hour and duplicate/out-of-order messages whenever users switch from Wi-Fi to 5G."
              prompt="Which combination of fixes resolves presence overload, client reconnect gaps, and ordering drift?"
              correctId="d"
              options={[
                {
                  id: 'a',
                  label: 'Reduce HTTP short-polling interval to 500 ms and sort messages by client Date.now()',
                  detail: 'Increases empty HTTP load and breaks ordering when mobile clocks skew.',
                },
                {
                  id: 'b',
                  label: 'Broadcast every 10 s heartbeat to all 200 friends via Redis Pub/Sub without storing messages',
                  detail: 'Generates 100M/s presence broadcasts and loses messages during 5G handoffs.',
                },
                {
                  id: 'c',
                  label: 'Limit each WebSocket gateway to 65,535 total inbound users due to 16-bit TCP ports',
                  detail: 'Confuses outbound ephemeral port limits with inbound 4-tuple listening capacity.',
                },
                {
                  id: 'd',
                  label: 'Assign per-channel monotonic seq_id in partitioned storage, sync gaps via after_seq on reconnect, and use 45 s TTL + lazy viewport presence pulls',
                  detail: 'Guarantees gap-free ordering across network handoffs and eliminates O(N) presence fanout.',
                },
              ]}
              explanation="Per-channel monotonic seq_id values let reconnecting clients request exact missing slices (seq_id > last_acked_seq) without relying on skewed client clocks, while storing presence as TTL keys queried lazily for visible peers eliminates 100M/s heartbeat storms."
            />
          ),
          notes: (
            <>
              <p>
                Now let’s pivot from real-time text streams to <strong>Geospatial Ride-Hailing</strong>, where 2M moving
                vehicles generate 400,000 coordinate updates per second and dispatch requires atomic single-winner
                locking.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geo-ride-hailing-foundations-and-index',
      number: '8.1.3',
      title: 'Case Study 2: Geospatial Ride-Hailing — Spatial Indexing & Storage Split',
      depth: 'internals',
      prerequisites: [
        'Section 1.2.1 (PostgreSQL OLTP vs. In-Memory KV)',
        'Section 2.1.2 (Write QPS & Storage Sizing)',
        'Section 4.1.1 (In-Memory Ephemeral Caching with TTL)',
      ],
      summary:
        '400k/s Global Positioning System (GPS) write sizing, separating the ephemeral in-RAM driver location index from the persistent Online Transaction Processing (OLTP) trip database, and comparing Geohash, Quadtree, and Uber H3 hexagons.',
      terms: ['Geohash', 'Quadtree', 'Uber H3', 'Ephemeral Spatial Index'],
      slides: [
        {
          id: 'geo-gps-sizing-and-storage-split',
          title: '5-Second GPS Write Storm & Ephemeral RAM vs. Persistent Trip DB',
          subtitle:
            'Handling 400,000 Global Positioning System (GPS) writes/sec without crushing Solid-State Drive (SSD) Write-Ahead Log (WAL) or Online Transaction Processing (OLTP) Estimated Time of Arrival (ETA) queries',
          tag: 'Case Study 2 · Basics & Sizing',
          fragments: 1,
          takeaway:
            'Split the 400k/s ephemeral driver index (in-RAM with 15 s TTL) from the 2k/s persistent trip state machine (ACID SQL DB) so B-Tree disk I/O never sees raw GPS noise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Ride-Hailing Fleet Telemetry & Dispatch Sizing"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '5-Second GPS Ingestion QPS',
                    tex: '\\text{QPS}_{\\text{GPS}} = \\frac{2{,}000{,}000\\text{ active drivers}}{5\\text{ s}} = 400{,}000\\text{ updates/sec}',
                    note: 'At 64 bytes/ping (driver_id, lat, lng, bearing, ts), raw network ingress is ~25.6 MB/s—tiny bandwidth, massive random-write IOPS if indexed on disk!',
                  },
                  {
                    label: 'Ephemeral In-RAM Index Memory Footprint',
                    tex: '\\text{RAM}_{\\text{index}} = 2\\times 10^6 \\times (64\\text{ B record} + 64\\text{ B hash/cell overhead}) \\approx 256\\text{ MB}',
                    note: 'All 2M active driver coordinates fit comfortably inside 256 MB of RAM (or sharded across 16 city-region pods with ~16 MB each!).',
                  },
                  {
                    label: 'Persistent OLTP Trip Rate (200× Smaller)',
                    tex: '\\text{QPS}_{\\text{trip}} \\approx 20\\text{M rides/day} \\approx 230\\text{ rides/s} \\implies \\sim 2{,}000\\text{ state transitions/s}',
                    note: 'Only REQUESTED -> MATCHED -> ARRIVED -> COMPLETED transitions hit the durable PostgreSQL/Spanner trip ledger; raw 5 s breadcrumbs batch-append to S3/ClickHouse for ETA ML.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Why Writing 400k/s GPS Updates to PostgreSQL B-Trees Fails">
                  Updating a secondary spatial index (R-Tree / GiST) in PostgreSQL 400,000 times per second causes severe
                  random page dirtying, MVCC dead-tuple bloat (requiring aggressive <code>VACUUM</code>), and WAL fsync
                  saturation—while dispatch only ever cares about each driver’s <strong>latest</strong> position!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the architectural beauty of separating <strong>volatile spatial state</strong> (256 MB total in
                RAM, rebuilt from live driver pings in 5 seconds if a node crashes!) from <strong>financial/legal trip
                state</strong> (receipts, fares, driver payouts in ACID SQL).
              </p>
            </>
          ),
        },
        {
          id: 'geo-spatial-index-comparison',
          title: 'Spatial Indexes Compared: Geohash vs. Dynamic Quadtree vs. Uber H3',
          subtitle:
            'Evaluating Hilbert/Z-order prefix grids, Central Processing Unit (CPU)-locked adaptive trees, and 64-bit Uber H3 hexagonal discrete global grids',
          tag: 'Case Study 2 · Mechanisms & Internals',
          fragments: 1,
          takeaway:
            'Uber H3 hexagons give 6 equidistant neighbors per cell (zero diagonal corner bias), shard cleanly by 64-bit cell ID, and require zero dynamic tree locks on 400k/s writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SpatialIndexComparisonSvg />

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Worked H3 Resolution &amp; Sharding Example</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                    <div>
                      <strong>H3 Resolution 8:</strong> Average area = <code>0.737 km²</code>, edge length ={' '}
                      <code>461 m</code>. Querying <code>kRing(origin, k=1)</code> inspects <strong>7 hexes</strong>{' '}
                      (~5.16 km², ~1.2 km search radius).
                    </div>
                    <div>
                      <strong>Update Cost:</strong> Driver moves from <code>h3_old</code> to <code>h3_new</code> →{' '}
                      <code>SREM cell:h3_old driver_id</code> + <code>SADD cell:h3_new driver_id</code> (or overwrite in
                      city-sharded RAM hash map in <strong>O(1)</strong>).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do hexagons beat squares for radius search and surge pricing? Squares have 4 edge neighbors at
                distance <code>d</code> and 4 diagonal neighbors at <code>√2·d</code>, creating corner overshoot. Triangles
                have 3 different neighbor distances. Hexagons are the highest-order regular polygon that tiles a plane
                with <strong>one uniform center-to-center distance</strong> to all 6 neighbors.
              </p>
            </>
          ),
          references: [
            {
              label: 'H3: Uber’s Hexagonal Hierarchical Spatial Index',
              authors: 'Isaac Brodsky (Uber Engineering)',
              venue: 'Uber Engineering Open Source Documentation',
              year: 2018,
              note: 'Defines the icosahedral aperture-7 hexagonal discrete global grid and 64-bit uint64 hierarchical index.',
            },
          ],
        },
      ],
    },
    {
      id: 'geo-dispatch-lock-and-failures',
      number: '8.1.4',
      title: 'Atomic Dispatch Locking, Surge Windows & Edge-Case Failures',
      depth: 'sota',
      prerequisites: [
        'Section 8.1.3 (Spatial Indexing & Ephemeral vs. Trip Storage)',
        'Section 3.2.1 (Distributed Leases & Optimistic Concurrency)',
        'Section 6.2.1 (Cell-Based Blast-Radius Isolation)',
      ],
      summary:
        'Preventing double-booking races with atomic Redis SET NX PX leases + optimistic SQL version fences, OSRM/Valhalla road-network ETA filtering, smoothed H3 surge pricing, and Kalman GPS tunnel filtering.',
      terms: ['Dispatch Lease (SETNX)', 'Contraction Hierarchies', 'Surge Smoothing', 'Map Matching'],
      slides: [
        {
          id: 'geo-dispatch-sequence-and-lock',
          title: 'End-to-End Dispatch Sequence & Atomic Single-Winner Locking',
          subtitle:
            'From H3 kRing(1) candidate recall and Open Source Routing Machine (OSRM) road-network ETA to Redis Not Exists / Expire in Milliseconds (NX / PX) driver leases',
          tag: 'Case Study 2 · Dispatch Internals',
          fragments: 1,
          takeaway:
            'Never dispatch solely by straight-line Haversine distance across rivers; rank top kRing(1) candidates by road-graph ETA and fence offers with an atomic TTL lease.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Concurrent Rider Match Race & Atomic Dispatch Lease"
                actors={[
                  { id: 'riderA', label: 'Rider A', sublabel: 'Trip #88' },
                  { id: 'riderB', label: 'Rider B', sublabel: 'Trip #89' },
                  { id: 'disp', label: 'Dispatch Svc', sublabel: 'H3 + OSRM' },
                  { id: 'lock', label: 'Redis Lease', sublabel: 'SET NX PX' },
                  { id: 'db', label: 'Trip DB', sublabel: 'ACID SQL' },
                ]}
                steps={[
                  {
                    from: 'riderA',
                    to: 'disp',
                    label: 'RequestRide(lat, lng)',
                    detail: 'Rider A requests ride; Dispatch computes H3 Res-8 cell + kRing(1) (7 hexes) -> 28 nearby drivers.',
                    cost: '3 ms',
                  },
                  {
                    from: 'disp',
                    to: 'disp',
                    label: 'Road ETA Matrix (OSRM / Valhalla)',
                    detail: 'Contraction hierarchies compute true driving ETA (rejecting drivers across a river/highway); D-402 wins at 2.1 min.',
                    cost: '12 ms',
                  },
                  {
                    from: 'disp',
                    to: 'lock',
                    label: 'SET lock:driver:402 "trip_88" NX PX 15000',
                    detail: 'Rider A acquires atomic 15 s offer lease on Driver D-402 before sending push offer to driver app.',
                    cost: '1 ms',
                  },
                  {
                    from: 'riderB',
                    to: 'lock',
                    label: 'CONCURRENT: Rider B tries SET NX for D-402',
                    detail: 'Rider B’s dispatch thread picked the same D-402; Redis returns nil (key exists) -> Rider B immediately fails over to #2 driver!',
                    cost: 'REJECTED ✓',
                    kind: 'fault',
                  },
                  {
                    from: 'disp',
                    to: 'db',
                    label: 'Driver Accepts -> COMMIT Trip #88 (status=MATCHED)',
                    detail: 'SQL updates trips SET driver_id=402 WHERE id=88 AND status="SEARCHING", and removes D-402 from available H3 cells.',
                    cost: '6 ms',
                    kind: 'return',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Driver State Machine & Lease Expiry Transition"
                  columns={['State Field', 'Active Value', 'Transition Note']}
                  steps={[
                    {
                      label: 'AVAILABLE',
                      summary: 'Driver pings every 5 s; registered in H3 Res-8 bucket and eligible for dispatch.',
                      status: 'normal',
                      state: {
                        driver_status: 'AVAILABLE',
                        h3_cell_res8: '8828308281fffff',
                        redis_lease: 'none',
                        trip_id: 'null',
                      },
                    },
                    {
                      label: 'OFFER_LOCKED',
                      summary: '15 s atomic NX lease acquired for Trip #88; driver receives offer pop-up.',
                      status: 'ok',
                      state: {
                        driver_status: 'OFFER_LOCKED (15s)',
                        h3_cell_res8: '8828308281fffff',
                        redis_lease: 'trip_88 (TTL 15000ms)',
                        trip_id: '88 (pending)',
                      },
                    },
                    {
                      label: 'LEASE_TIMEOUT_FAULT',
                      summary: 'If driver ignores offer or loses cellular signal, TTL auto-expires at 15 s—returning driver to pool without manual lock cleanup.',
                      status: 'fault',
                      state: {
                        driver_status: 'AVAILABLE (re-queued)',
                        h3_cell_res8: '8828308281fffff',
                        redis_lease: 'expired -> nil',
                        trip_id: 'reassigned_to_D519',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>TTL-bounded leases</strong> (<code>PX 15000</code>) are critical: if the dispatch pod
                holding an in-memory lock crashes right after locking Driver D-402, or if D-402 enters an underground
                garage and drops the offer, the lease automatically clears after 15 seconds rather than stranding the
                driver forever.
              </p>
            </>
          ),
        },
        {
          id: 'geo-sota-surge-and-failures',
          title: '2024–2026 SOTA: Spatially Smoothed Surge, Map Matching & Cell Isolation',
          subtitle:
            'Preventing street-crossing surge cliffs, snapping noisy tunnel GPS via Hidden Markov Model (HMM) map matching, and isolating city-level outages',
          tag: 'Case Study 2 · SOTA & Failure Modes',
          fragments: 1,
          takeaway:
            'Compute surge multipliers in streaming windows over H3 Res-7 cells smoothed across kRing(1), snap raw GPS via Kalman/HMM map matching, and shard dispatch cleanly by city cell.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="cards-row">
                <div className="card">
                  <div className="card-title" style={{ color: 'var(--accent)' }}>
                    1. Spatial Surge Smoothing (H3 Res-7)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Aggregate 1-minute sliding windows of <code>open_requests / available_drivers</code> per H3 Res-7
                    hex (~5.16 km²), then apply Gaussian smoothing over <code>kRing(1)</code> so crossing one street
                    never flips fare multipliers from 1.0× to 2.8×.
                  </p>
                </div>
                <div className="card">
                  <div className="card-title" style={{ color: 'var(--teal)' }}>
                    2. Tunnel Drift &amp; HMM Map Matching
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Urban canyons bounce GPS ±50 m onto parallel streets or wrong-way ramps. Snap raw coordinates with
                    a <strong>Kalman Filter + Hidden Markov Model (HMM)</strong> onto road graph segments before
                    computing ETA.
                  </p>
                </div>
                <div className="card">
                  <div className="card-title" style={{ color: 'var(--ok)' }}>
                    3. City-Partitioned Cell Architecture
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Ride-hailing has natural geographic isolation: Tokyo drivers never serve London riders. Route every
                    city into an independent regional <strong>DISCO / Ringpop cell</strong> so a bad deploy affects at
                    most one metro zone.
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="Uber Ringpop &amp; Fulcrum Geospatial Evolution">
                  Uber originally built its stateful dispatch tier on consistent-hash gossip rings (Ringpop) routing
                  each H3/S2 city shard to a primary memory owner, and later evolved toward partitioned stateful actors
                  with deterministic failover and Valhalla/OSRM contraction-hierarchy ETA microservices.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly city-level cell isolation pairs with Chapter 6’s Shuffle-Sharded Cells: a driver
                surge spike during New Year’s Eve in NYC cannot exhaust dispatch worker pools or RAM in San Francisco
                or Tokyo.
              </p>
            </>
          ),
          references: [
            {
              label: 'Newson & Krumm: Hidden Markov Map Matching Through Noise and Sparseness',
              authors: 'Paul Newson, John Krumm',
              venue: 'ACM SIGSPATIAL GIS',
              year: 2009,
              note: 'Foundational Viterbi/HMM algorithm snapping noisy GPS traces onto road-network graphs.',
            },
          ],
        },
        {
          id: 'geo-check-question',
          title: 'Retrieval Check: Geospatial Ride-Hailing Design',
          subtitle: 'Verify spatial indexing, RAM vs. disk split, and dispatch concurrency safety',
          tag: 'Check · Case Study 2',
          fragments: 0,
          takeaway:
            'In-RAM H3 spatial buckets handle 400k/s ephemeral GPS writes effortlessly while atomic Redis leases + ACID SQL transitions prevent driver double-booking.',
          visual: (
            <CheckQuestion
              scenario="A ride-hailing platform tracks 2M drivers sending GPS pings every 5 s (400k writes/s). Two nearby riders frequently request rides in the same second near a city block boundary, causing occasional double-bookings and missed nearby drivers."
              prompt="Which architecture eliminates boundary misses, disk I/O saturation, and double-booking races?"
              correctId="a"
              options={[
                {
                  id: 'a',
                  label: 'In-RAM H3 kRing(1) ephemeral driver index (15 s TTL) + atomic Redis SET NX PX dispatch lease + ACID SQL trip commit',
                  detail: 'Scans 7 equidistant hexes in RAM, absorbs 400k/s pings without disk B-Tree thrash, and fences offers atomically.',
                },
                {
                  id: 'b',
                  label: 'Write every 5 s GPS coordinate to a single PostgreSQL GiST spatial index and query exact Geohash-6 equality',
                  detail: 'Saturates SSD WAL/VACUUM at 400k/s and misses drivers just across Geohash borders.',
                },
                {
                  id: 'c',
                  label: 'Use a global single-threaded Quadtree on one primary server and assign drivers by straight-line Haversine distance',
                  detail: 'Fails to scale beyond one host’s write lock and matches drivers separated by rivers/highways.',
                },
                {
                  id: 'd',
                  label: 'Let two riders both send push offers to the top driver and cancel whoever loses the SQL commit 10 seconds later',
                  detail: 'Creates terrible driver/rider UX with phantom cancelled offers.',
                },
              ]}
              explanation="An in-RAM H3 kRing(1) index absorbs 400k/s ephemeral pings in ~256 MB with equidistant 6-neighbor coverage, while an atomic Redis SET NX PX 15000 lease grants exclusive offer ownership to one trip before persisting the match in SQL."
            />
          ),
          notes: (
            <>
              <p>
                Next in Topic 8.2, we cover <strong>Video Upload, Chunked DAG Transcoding &amp; HLS/DASH CDN</strong>{' '}
                followed by <strong>Global Double-Entry Payments Ledger &amp; Sub-Account Sharding</strong> plus the
                interactive <code>GeoPaymentsArchitectureLab</code>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
