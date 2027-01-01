import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { WireEncodingRpcLab } from './labs/WireEncodingRpcLab';

function RestVsGrpcSvg() {
  return (
    <svg
      viewBox="0 0 860 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of HTTP/1.1 REST with text JSON versus gRPC over HTTP/2 with binary Protobuf and schema stubs"
    >
      {/* Left: REST / HTTP/1.1 + JSON */}
      <rect
        x="10"
        y="10"
        width="408"
        height="200"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.6"
      />
      <text
        x="214"
        y="31"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="var(--danger)"
      >
        HTTP/1.1 REST + JSON (Text Parsing &amp; Socket Pools)
      </text>

      <rect
        x="24"
        y="46"
        width="108"
        height="72"
        rx="7"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <text x="78" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Order Svc
      </text>
      <text x="78" y="88" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        JSON.stringify()
      </text>
      <text x="78" y="102" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        16 TCP sockets
      </text>

      {/* Multiple serial HTTP/1.1 pipes */}
      {[58, 76, 94, 112].map((y, i) => (
        <g key={y}>
          <line x1="132" y1={y} x2="290" y2={y} stroke="var(--danger)" strokeWidth="1.6" />
          <rect
            x="146"
            y={y - 7}
            width="130"
            height="13"
            rx="3"
            fill="var(--danger-soft)"
            stroke="var(--danger-border)"
          />
          <text
            x="211"
            y={y + 3}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="var(--font-mono)"
            fill="var(--danger)"
          >
            {i === 0 ? 'POST /orders 620 B' : `Req #${i + 1} (1/socket)`}
          </text>
        </g>
      ))}

      <rect
        x="290"
        y="46"
        width="112"
        height="72"
        rx="7"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <text x="346" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Risk Svc
      </text>
      <text x="346" y="88" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        JSON.parse()
      </text>
      <text x="346" y="102" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        Heap allocs + GC
      </text>

      <rect
        x="26"
        y="132"
        width="376"
        height="64"
        rx="7"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
      />
      <text x="38" y="151" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        Hidden Fan-Out Tax (1 click → 30 internal RPC hops):
      </text>
      <text x="38" y="168" fontSize="8.3" fill="var(--text-secondary)">
        • Repeats UTF-8 key names per message + verbose ASCII headers
      </text>
      <text x="38" y="184" fontSize="8.3" fill="var(--text-secondary)">
        • Heap allocs trigger GC pauses; no native bidi streaming
      </text>

      {/* Right: gRPC / HTTP/2 + Protobuf */}
      <rect
        x="442"
        y="10"
        width="408"
        height="200"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok-border)"
        strokeWidth="1.6"
      />
      <text
        x="646"
        y="31"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="var(--ok)"
      >
        gRPC over HTTP/2 + Protobuf (Typed Binary Multiplexing)
      </text>

      <rect
        x="456"
        y="46"
        width="112"
        height="72"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
      />
      <text x="512" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Client Stub
      </text>
      <text x="512" y="85" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        risk.Check(req)
      </text>
      <text x="512" y="101" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Generated from .proto
      </text>

      {/* Single multiplexed HTTP/2 tunnel */}
      <rect
        x="572"
        y="62"
        width="146"
        height="40"
        rx="6"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="645" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        1 Persistent HTTP/2 Conn
      </text>
      <text x="645" y="94" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Streams #1, #3, #5 (16 B)
      </text>

      <rect
        x="722"
        y="46"
        width="114"
        height="72"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
      />
      <text x="779" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Server Stub
      </text>
      <text x="779" y="85" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Check(ctx, req)
      </text>
      <text x="779" y="101" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        HPACK + Binary Decode
      </text>

      <rect
        x="458"
        y="132"
        width="376"
        height="64"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
      />
      <text x="470" y="151" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Why Hyperscalers Standardize on Binary RPC:
      </text>
      <text x="470" y="168" fontSize="8.3" fill="var(--text-secondary)">
        • .proto IDL generates Go/C++/Rust stubs + deadline budgets
      </text>
      <text x="470" y="184" fontSize="8.3" fill="var(--text-secondary)">
        • 3–5× smaller payloads, 5–10× faster decode, bidi streams
      </text>
    </svg>
  );
}

function GrpcL4SkewSvg() {
  return (
    <svg
      viewBox="0 0 860 212"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Diagram showing Kubernetes ClusterIP L4 load balancer pinning persistent HTTP/2 connections to old Pods 1 and 2 while leaving newly autoscaled Pod 3 at zero percent CPU"
    >
      {/* Left panel: L4 Pinning Bug */}
      <rect
        x="10"
        y="10"
        width="414"
        height="192"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.6"
      />
      <text x="217" y="30" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--danger)">
        The Trap: L4 LB (K8s ClusterIP / AWS NLB) + HTTP/2
      </text>

      {/* Clients */}
      <rect x="24" y="48" width="84" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="66" y="68" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">Client 1</text>
      <rect x="24" y="114" width="84" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="66" y="134" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">Client 2</text>

      {/* L4 Box */}
      <rect x="148" y="64" width="98" height="68" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="197" y="87" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--danger)">L4 LB</text>
      <text x="197" y="103" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Picks backend</text>
      <text x="197" y="117" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">ONLY on SYN!</text>

      {/* Lines */}
      <line x1="108" y1="64" x2="148" y2="85" stroke="var(--accent)" strokeWidth="2" />
      <line x1="108" y1="130" x2="148" y2="112" stroke="var(--accent)" strokeWidth="2" />

      <line x1="246" y1="84" x2="290" y2="62" stroke="var(--danger)" strokeWidth="2.8" />
      <line x1="246" y1="112" x2="290" y2="112" stroke="var(--danger)" strokeWidth="2.8" />
      <line x1="246" y1="122" x2="290" y2="164" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="5 4" />

      {/* Pods */}
      <rect x="290" y="44" width="122" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="351" y="59" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">Pod 1 (Old)</text>
      <text x="351" y="73" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">10k RPCs · 92% CPU</text>

      <rect x="290" y="94" width="122" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="351" y="109" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">Pod 2 (Old)</text>
      <text x="351" y="123" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">10k RPCs · 90% CPU</text>

      <rect x="290" y="146" width="122" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 3" />
      <text x="351" y="161" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">Pod 3 (Autoscaled)</text>
      <text x="351" y="176" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">0 RPCs · 0% CPU!</text>

      {/* Right panel: L7 / Client-Side Fix */}
      <rect
        x="436"
        y="10"
        width="414"
        height="192"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok-border)"
        strokeWidth="1.6"
      />
      <text x="643" y="30" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--ok)">
        The Fix: L7 Proxy (Envoy) or Client-Side gRPC LB
      </text>

      <rect x="450" y="48" width="84" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="492" y="68" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">Client 1</text>
      <rect x="450" y="114" width="84" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="492" y="134" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">Client 2</text>

      <rect x="574" y="64" width="104" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="626" y="87" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">L7 / Client LB</text>
      <text x="626" y="103" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Parses HTTP/2</text>
      <text x="626" y="117" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">HEADERS/RPC</text>

      <line x1="534" y1="64" x2="574" y2="85" stroke="var(--ok)" strokeWidth="2" />
      <line x1="534" y1="130" x2="574" y2="112" stroke="var(--ok)" strokeWidth="2" />

      <line x1="678" y1="84" x2="718" y2="62" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="678" y1="98" x2="718" y2="112" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="678" y1="116" x2="718" y2="164" stroke="var(--ok)" strokeWidth="2.2" />

      {[
        { label: 'Pod 1', y: 44 },
        { label: 'Pod 2', y: 94 },
        { label: 'Pod 3 (NEW)', y: 146 },
      ].map((p) => (
        <g key={p.label}>
          <rect x="718" y={p.y} width="122" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x="779" y={p.y + 15} textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
            {p.label}
          </text>
          <text x="779" y={p.y + 29} textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
            6.7k RPCs · 33% CPU
          </text>
        </g>
      ))}
    </svg>
  );
}

function FlatBuffersVtableSvg() {
  return (
    <svg
      viewBox="0 0 920 214"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Byte-level walkthrough of a FlatBuffers buffer showing the root offset, inline table with negative relative soffset32 pointing back to a uint16 field-offset vtable, and zero-copy O(1) field read"
    >
      <rect x="8" y="8" width="904" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="460" y="29" textAnchor="middle" fontSize="11.4" fontWeight="750" fill="var(--purple)">
        FlatBuffers Byte Layout: In-Place Field-Offset Table (NOT a C++ Virtual-Method Table!)
      </text>

      {/* Contiguous Receive Buffer Bar */}
      {/* 1. Root pointer */}
      <rect x="20" y="54" width="96" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="68" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">buf +0</text>
      <text x="68" y="87" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">uoffset32=24</text>
      <text x="68" y="102" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Root → table</text>

      {/* 2. vtable (byte +12..+23) */}
      <rect x="128" y="54" width="276" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="266" y="71" textAnchor="middle" fontSize="9.1" fontWeight="750" fill="var(--purple)">
        vtable @ buf +12 (uint16 field offsets)
      </text>
      <text x="266" y="87" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        [vlen=10 | tlen=16 | f0:+4 | f1:+8 | f2:+12]
      </text>
      <text x="266" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        0 = optional/absent field (schema evolution!)
      </text>

      {/* 3. Inline Table (byte +24..+39) */}
      <rect x="416" y="54" width="328" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="580" y="71" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--accent)">
        OrderEvent Table @ buf +24 (Little-Endian)
      </text>
      <text x="580" y="87" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        +0: soffset=-12 | +4: id=150 | +8: delta=-25 | +12: str→
      </text>
      <text x="580" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Negative offset (−12) jumps back to shared vtable
      </text>

      {/* 4. String Payload */}
      <rect x="756" y="54" width="146" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="829" y="72" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--teal)">String @ buf +40</text>
      <text x="829" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">len=4 | &quot;NVDA\0&quot;</text>
      <text x="829" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Read in-place!</text>

      {/* Connecting arrows */}
      {/* Root -> Table */}
      <path d="M 68 54 Q 270 34, 470 52" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Table -> vtable negative jump */}
      <path d="M 454 112 Q 360 132, 272 114" fill="none" stroke="var(--purple)" strokeWidth="2.1" />
      <polygon points="268,113 277,110 276,119" fill="var(--purple)" />
      {/* Table -> String */}
      <line x1="744" y1="83" x2="754" y2="83" stroke="var(--teal)" strokeWidth="2" />

      {/* Bottom worked step strip */}
      <rect x="20" y="138" width="882" height="48" rx="7" fill="var(--bg-code)" stroke="var(--border-strong)" />
      <text x="36" y="157" fontSize="9.2" fontWeight="750" fill="var(--ok)">
        Zero-Copy Read of order.price_delta() (field #1) in ~18 ns, 0 malloc(), 0 unpacking:
      </text>
      <text x="36" y="175" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        1) vtable = table − *(int32_t*)table  →  2) off = vtable[f1] (+8)  →  3) return *(int32_t*)(table + 8) = −25
      </text>
    </svg>
  );
}

export const rpcAndWireProtocolsTopic: Topic = {
  id: 'rpc-and-wire-protocols',
  number: '10.1',
  title: 'gRPC, HTTP/2 Multiplexing Traps & Zero-Copy Wire Formats',
  summary:
    'Why microservices replaced JSON/HTTP/1.1 with binary RPCs, gRPC framing & trailers over HTTP/2, the L4 connection-pinning skew bug, HTTP/2 64 KiB flow-control walls, and binary wire internals from Protobuf ZigZag varints to FlatBuffers, Cap’n Proto, and HFT SBE.',
  status: 'ready',
  sections: [
    {
      id: 'grpc-http2-mechanics',
      number: '10.1.1',
      title: 'gRPC over HTTP/2 & Load Balancing Mechanics',
      depth: 'mechanism',
      summary:
        'From REST/JSON fan-out CPU burn to binary RPC framing over HTTP/2, why L4 load balancers pin HTTP/2 traffic and starve newly autoscaled pods, and how default 64 KiB HTTP/2 flow-control windows cap high-BDP streams.',
      prerequisites: [
        'HTTP/2 binary frames, streams & HPACK (Ch 6)',
        'TCP flow control rwnd & BDP (Ch 1 & Ch 4)',
        'L4 vs. L7 load balancing (Ch 7)',
      ],
      terms: [
        'RPC',
        'IDL',
        'Serialization',
        'gRPC Framing',
        'HTTP/2 Trailers',
        'L4 Connection Pinning',
        'MAX_CONNECTION_AGE',
        'HTTP/2 Flow Control Window',
        'BDP Estimator',
      ],
      slides: [
        {
          id: 'rpc-rest-to-grpc',
          title: 'Why Microservices Moved Beyond JSON/REST over HTTP/1.1',
          subtitle: 'Defining RPC, IDL, stubs, and why text serialization becomes a fleet-wide tax',
          tag: 'Motivation',
          fragments: 3,
          takeaway:
            'In deep microservice fan-outs, binary RPCs (gRPC + HTTP/2) replace text parsing and ad-hoc HTTP contracts with compiled IDL stubs and multiplexed binary streams.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="panel-box" style={{ padding: '0.58rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.3rem' }}>
                  Zero-Jargon Intuition &amp; On-Canvas Vocabulary Primer (OrderEvent: 42 B JSON vs. 11 B Protobuf)
                </div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  A classic <strong>REST</strong> (Representational State Transfer — HTTP resource URLs + verbs like{' '}
                  <span className="mono">POST /orders</span>) call sends human-readable <strong>JSON</strong>{' '}
                  (JavaScript Object Notation — UTF-8 text like{' '}
                  <span className="mono">{'{"id":150,"price_delta":-25,"symbol":"NVDA"}'}</span> = <strong>42 B</strong>{' '}
                  + ~200 B text headers, ~1,400 ns to parse with heap allocations triggering <strong>GC</strong>{' '}
                  [Garbage Collection — runtime memory reclamation pausing CPU]). <strong>gRPC</strong> (Google Remote
                  Procedure Call framework) encodes the same struct in <strong>Protobuf</strong> (Protocol Buffers
                  binary wire format) = <strong>11 B</strong> (16 B with framing) + <strong>HPACK</strong> (HTTP/2
                  header compression) in ~180 ns over <strong>HTTP/2</strong> (multiplexed binary HTTP).
                </p>
              </div>
              <RestVsGrpcSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. RPC, IDL &amp; Stubs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An <strong>RPC (Remote Procedure Call)</strong> makes a network hop look like a local function. An{' '}
                      <strong>IDL (Interface Definition Language)</strong> schema (<span className="mono">.proto</span>)
                      compiles into type-safe client/server <strong>stubs</strong> (auto-generated boilerplate code)
                      across Go, C++, Rust, and Java.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Serialization &amp; GC Tax
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Serialization</strong> converts structs to wire bytes. JSON repeats every key in UTF-8 and
                      allocates throwaway strings/maps—burning 15–30% CPU and spiking <strong>GC</strong> pauses across
                      30-hop microservice fan-outs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. HTTP/2 Multiplexing &amp; HPACK
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Over <strong>HTTP/2</strong>, gRPC runs thousands of concurrent streams on one TCP socket,
                      compresses metadata with <strong>HPACK</strong>, propagates strict <strong>deadlines</strong>, and
                      supports native bidirectional streaming.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A single external API call at a modern cloud company routinely fans out into 20–100 internal service-to-service calls. When every hop speaks HTTP/1.1 + JSON, each service spends a huge share of CPU parsing ASCII delimiters, allocating temporary strings/maps on the heap, and maintaining large idle TCP connection pools because HTTP/1.1 can only run one request in flight per socket.
              </p>
              <Callout kind="production" title="Google Stubby → Open-Source gRPC">
                <p>
                  Google’s internal RPC fabric (<strong>Stubby</strong>) processes tens of billions of RPCs per second. When Google open-sourced <strong>gRPC</strong> in 2015, it layered Stubby’s semantics—compiled Protocol Buffer schemas, first-class streaming, cancellation, and deadline propagation (<span className="mono">grpc-timeout</span>)—directly onto standard <strong>HTTP/2</strong> (RFC 9113) so existing proxies, TLS stacks, and corporate firewalls could carry it without custom L4 protocols.
                </p>
              </Callout>
            </>
          ),
          terms: ['RPC', 'IDL', 'Serialization', 'Stub'],
          references: [
            {
              label: 'RFC 9113 — HTTP/2',
              authors: 'M. Thomson & C. Benfield',
              venue: 'IETF',
              year: 2022,
              note: 'Published June 2022; obsoletes RFC 7540 and defines the binary framing layer that gRPC rides on.',
            },
          ],
        },
        {
          id: 'grpc-http2-framing',
          title: 'gRPC Wire Framing Inside HTTP/2 Streams',
          subtitle: 'The 5-byte Length-Prefixed Message header, 4 RPC patterns, and why status lives in TRAILERS',
          tag: 'Wire Format',
          fragments: 2,
          takeaway:
            'Every gRPC message carries a 5-byte length prefix inside HTTP/2 DATA frames, and the final grpc-status code arrives in HTTP/2 TRAILERS so mid-stream failures stay representable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BitField
                title="gRPC Length-Prefixed Message (carried inside HTTP/2 DATA frame payload)"
                wordWidthLabel="5-byte prefix + N-byte body"
                defaultSelectedId="flag"
                segments={[
                  {
                    id: 'flag',
                    bits: 'Byte 0',
                    name: 'Compressed',
                    value: '0x00',
                    widthWeight: 1.2,
                    tone: 'purple',
                    description:
                      '1-byte flag: 0x00 = uncompressed payload; 0x01 = compressed using the algorithm negotiated in the grpc-encoding request header (e.g., gzip, snappy, zstd).',
                    hardwareEffect:
                      'Lets a server selectively skip compression on tiny messages (<128 B) where gzip would actually expand the payload.',
                  },
                  {
                    id: 'len',
                    bits: 'Bytes 1..4',
                    name: 'Message-Length (uint32 Big-Endian)',
                    value: '0x0000000B (11 B)',
                    widthWeight: 2.4,
                    tone: 'accent',
                    description:
                      '4-byte Big-Endian (BE: network byte order, most-significant byte first → 00 00 00 0B; opposite of x86/ARM Little-Endian 0B 00 00 00) unsigned integer giving exact message byte length—needed because Protobuf is not self-delimiting.',
                    hardwareEffect:
                      'Allows the receiver to reassemble a single gRPC message split across multiple HTTP/2 DATA frames—or unpack multiple small messages packed into one DATA frame.',
                  },
                  {
                    id: 'payload',
                    bits: 'Bytes 5..5+N-1',
                    name: 'Serialized Payload (Protobuf / FlatBuffers / SBE)',
                    value: '08 96 01 10 31 1A 04 4E 56 44 41',
                    widthWeight: 4.5,
                    tone: 'ok',
                    description:
                      'Opaque N-byte message body. gRPC is codec-agnostic: Protobuf is the default (content-type: application/grpc+proto), while zero-copy formats like FlatBuffers or SBE (Simple Binary Encoding — fixed-offset HFT wire codec covered in §10.1.2) plug straight in.',
                    hardwareEffect:
                      'Default max receive size is 4 MiB in most gRPC implementations to prevent unbounded heap allocation attacks.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Four Native RPC Streaming Modes (1 HTTP/2 Stream = 1 RPC)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row">
                        <strong className="mono">Unary</strong>
                        <span style={{ color: 'var(--text-secondary)' }}>1 req msg → 1 resp msg (classic RPC)</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono">Server Streaming</strong>
                        <span style={{ color: 'var(--text-secondary)' }}>1 req → N resp msgs (quotes, LLM [Large Language Model] tokens)</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono">Client Streaming</strong>
                        <span style={{ color: 'var(--text-secondary)' }}>N req msgs → 1 summary (chunked uploads, telemetry)</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono">Bidirectional</strong>
                        <span style={{ color: 'var(--text-secondary)' }}>Independent full-duplex streams on one stream ID</span>
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Why grpc-status Lives in HTTP/2 TRAILERS (Not Headers!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A server streaming 10,000 rows sends HTTP <span className="mono">:status 200</span> in its opening{' '}
                      <strong>HEADERS</strong> frame immediately. If the database crashes at row #4,512, it cannot rewrite the opening status! Instead, gRPC closes the stream with an HTTP/2{' '}
                      <strong>TRAILERS</strong> frame (<span className="mono">END_STREAM</span>) carrying{' '}
                      <span className="mono">grpc-status: 13 (INTERNAL)</span> and <span className="mono">grpc-message</span>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle architectural invariant: <strong>HTTP/2 frames and gRPC messages are decoupled</strong>. An HTTP/2 <span className="mono">DATA</span> frame has a default maximum payload of 16 KiB (<span className="mono">SETTINGS_MAX_FRAME_SIZE</span>). A 1 MiB Protobuf message is therefore prefixed once with its 5-byte gRPC header and sliced across ~64 consecutive HTTP/2 <span className="mono">DATA</span> frames on the same stream ID.
              </p>
              <Callout kind="pitfall" title="Legacy Proxies Stripping HTTP/2 Trailers">
                <p>
                  Older L7 reverse proxies, corporate WAFs, and naive HTTP/2-to-HTTP/1.1 downgraders often drop or mishandle trailing <span className="mono">HEADERS</span> frames. Because gRPC considers a response <em>incomplete</em> until it sees the trailing <span className="mono">grpc-status</span> header, any proxy that strips trailers breaks gRPC completely—which is why <strong>gRPC-Web</strong> exists to embed trailers inside a special <span className="mono">0x80</span>-flagged message frame for browsers.
                </p>
              </Callout>
            </>
          ),
          terms: ['gRPC Framing', 'HTTP/2 Trailers', 'grpc-status', 'Big-Endian vs. Little-Endian'],
        },
        {
          id: 'grpc-deadline-wire-trace',
          title: 'Worked Wire Trace: HTTP/2 Frames & Deadline Propagation',
          subtitle: 'Tracing HEADERS → DATA → TRAILERS and how a 200 ms grpc-timeout kills zombie fan-out RPCs',
          tag: 'Worked Trace',
          takeaway:
            'Every gRPC hop decrements the incoming grpc-timeout budget before calling downstream services—so when a 200 ms deadline expires mid-chain, RST_STREAM cancels zombie work across the whole call tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Concrete 3-Hop Microservice Trace: Edge → Order Svc → Risk Svc → Postgres (200 ms Budget)"
                columns={['Wire / RPC State', 'Observed Frame / Budget', 'Transition']}
                steps={[
                  {
                    label: '1. Edge → Order (HEADERS)',
                    summary:
                      'Client opens HTTP/2 Stream #1 with HEADERS carrying :path /order.Svc/Place, content-type: application/grpc+proto, and grpc-timeout: 200m (200 ms remaining budget).',
                    state: {
                      'HTTP/2 Frame': 'HEADERS (Stream #1, flags=END_HEADERS)',
                      'gRPC Payload': 'pending DATA frame',
                      'Remaining Deadline': '200 ms (t = 0 ms)',
                      'Downstream Work': 'Order Svc starts validation',
                      'Final grpc-status': 'in-flight',
                    },
                  },
                  {
                    label: '2. Edge → Order (DATA 5B+11B)',
                    summary:
                      'Client sends DATA frame containing the 5-byte gRPC prefix [00 00 00 00 0B] (uncompressed, 11 B Big-Endian) + 11-byte Protobuf payload, with END_STREAM=1.',
                    state: {
                      'HTTP/2 Frame': 'DATA (Stream #1, 16 B, END_STREAM=1)',
                      'gRPC Payload': '[00][00 00 00 0B] + [08 96 01 10 31 ...]',
                      'Remaining Deadline': '165 ms (35 ms elapsed at Order Svc)',
                      'Downstream Work': 'Order calls Risk Svc with grpc-timeout: 165m',
                      'Final grpc-status': 'in-flight',
                    },
                  },
                  {
                    label: '3. Risk → DB Timeout (t=200ms)',
                    summary:
                      'Risk Svc spends 45 ms and calls Postgres with 120 ms left, but a lock stall holds DB past t = 200 ms. Client timer fires → sends HTTP/2 RST_STREAM (CANCEL) down the chain!',
                    status: 'fault',
                    state: {
                      'HTTP/2 Frame': 'RST_STREAM (Stream #1, error=CANCEL)',
                      'gRPC Payload': 'aborted before response DATA',
                      'Remaining Deadline': '0 ms EXPIRED → zombie DB query killed!',
                      'Downstream Work': 'ctx.Done() cancels Risk & Postgres query',
                      'Final grpc-status': '4 (DEADLINE_EXCEEDED)',
                    },
                  },
                  {
                    label: '4. Healthy Path (TRAILERS)',
                    summary:
                      'When DB finishes in 40 ms (t = 120 ms), Order returns HEADERS (:status 200) → DATA (5B+resp) → TRAILERS (END_STREAM=1, grpc-status: 0 OK) with 80 ms to spare.',
                    status: 'ok',
                    state: {
                      'HTTP/2 Frame': 'HEADERS(:200) → DATA → TRAILERS(END_STREAM)',
                      'gRPC Payload': '5-byte prefix + PlaceOrderResponse bytes',
                      'Remaining Deadline': '80 ms spare (completed in 120 ms)',
                      'Downstream Work': 'All 3 hops clean & freed',
                      'Final grpc-status': '0 (OK) inside HTTP/2 TRAILERS',
                    },
                  },
                ]}
              />
              <div className="lab-banner" style={{ fontSize: '0.79rem' }}>
                <span>
                  <strong>Why Propagated Deadlines Matter:</strong> Without <span className="mono">grpc-timeout</span> propagation, a retry storm from timed-out clients piles onto <em>already-dead</em> downstream queries—turning a brief 200 ms lock stall into a cascading fleet-wide meltdown.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <span className="mono">grpc-timeout</span> is transmitted as a <strong>relative duration</strong> (e.g., <span className="mono">200m</span> = 200 milliseconds) rather than a wall-clock Unix timestamp. Why? Because microservice servers suffer clock skew (NTP drift of 5–50 ms); sending a remaining duration eliminates clock-sync bugs across datacenters!
              </p>
              <Callout kind="pitfall" title="Staff+ gRPC Security: Nesting DoS, Reflection & HTTP/2 Rapid Reset">
                <p>
                  Three production hardening rules for public-facing gRPC endpoints: (1) Enforce Protobuf’s <strong>max recursion/nesting depth</strong> (default 100 levels) and <span className="mono">MaxRecvMsgSize</span> (4 MiB) to stop crafted nested messages from exhausting stack/CPU; (2) <strong>Disable gRPC Server Reflection</strong> in production so attackers cannot enumerate internal <span className="mono">.proto</span> schemas and RPCs; (3) Patch HTTP/2 stacks against <strong>Rapid Reset (CVE-2023-44487, Ch 9)</strong> where clients flood <span className="mono">HEADERS + RST_STREAM</span> pairs faster than backend worker pools can cancel goroutines/threads!
                </p>
              </Callout>
            </>
          ),
          terms: ['grpc-timeout', 'Deadline Propagation', 'RST_STREAM', 'gRPC Server Reflection'],
        },
        {
          id: 'grpc-l4-lb-skew',
          title: 'The Infamous gRPC + L4 Load Balancer Skew Bug',
          subtitle: 'Why autoscaling Kubernetes pods behind ClusterIP or AWS NLB leaves new pods at 0% CPU',
          tag: 'Production Incident',
          fragments: 3,
          takeaway:
            'L4 load balancers only pick a backend on TCP SYN; because gRPC multiplexes all RPCs onto one persistent HTTP/2 socket, newly autoscaled pods receive zero traffic until you use L7/client-side LB or connection rotation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GrpcL4SkewSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Fix 1: L7 Proxy (Envoy / Gateway)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Terminate client HTTP/2 at an L7 proxy (Envoy, Linkerd, Istio, K8s Gateway API). The proxy parses each RPC’s <span className="mono">HEADERS</span> frame and balances <strong>per-RPC</strong> across all healthy pods.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Fix 2: Headless + Client-Side LB
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Use a K8s <strong>Headless Service</strong> (<span className="mono">clusterIP: None</span>) or <strong>xDS</strong> (Envoy Discovery Service APIs) so the gRPC client learns every Pod IP directly and balances across per-pod <strong>subchannels</strong> (independent HTTP/2 sockets) with zero proxy hop.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      Fix 3: MAX_CONNECTION_AGE
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even when stuck behind an L4 LB, configure server <span className="mono">MAX_CONNECTION_AGE</span> (e.g., 5 min ± 10% jitter). The server sends HTTP/2 <span className="mono">GOAWAY</span>, forcing clients to open fresh TCP connections that L4 hashes onto new pods.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.78rem' }}>
                <span>
                  <strong>Acronym Key:</strong> <strong>AWS NLB</strong> = Network Load Balancer (L4 TCP/UDP balancer);{' '}
                  <strong>IPVS</strong> = IP Virtual Server (Linux kernel L4 hash-table balancer used by K8s{' '}
                  <span className="mono">ClusterIP</span>); <strong>HPA</strong> = Horizontal Pod Autoscaler (auto-adds
                  Kubernetes pods on CPU/RPS spikes).
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This is arguably the single most common production incident when teams migrate an internal microservice from REST/HTTP/1.1 to gRPC inside Kubernetes. Under HTTP/1.1, short-lived connections or high-churn connection pools constantly initiated new TCP handshakes, so Kubernetes <span className="mono">ClusterIP</span> (which uses <span className="mono">iptables</span>, <strong>IPVS</strong> — Linux kernel Layer-4 IP Virtual Server hash tables, or eBPF L4 connection tracking) accidentally distributed traffic reasonably well.
              </p>
              <p>
                With gRPC over HTTP/2, a single client opens <strong>one</strong> persistent TCP connection (e.g., to Pod 1) and keeps reusing it for hours or days across millions of RPCs. When traffic spikes and the Horizontal Pod Autoscaler (HPA) spins up Pods 3 through 12, the L4 load balancer never sees a new TCP <span className="mono">SYN</span> packet from existing clients—so Pods 1 and 2 melt at 100% CPU while Pods 3–12 sit completely idle!
              </p>
              <Callout kind="invariant" title="Per-Connection vs. Per-Request Balancing">
                <p>
                  <strong>L4 load balancing balances connections; L7 load balancing balances requests.</strong> Whenever a protocol multiplexes arbitrarily many requests onto one long-lived TCP (or QUIC) connection—gRPC, HTTP/2, HTTP/3, or WebSockets—L4 load balancing cannot rebalance existing clients onto newly added backends without explicit connection draining (<span className="mono">GOAWAY</span>).
                </p>
              </Callout>
            </>
          ),
          terms: ['L4 Connection Pinning', 'Headless Service', 'xDS', 'MAX_CONNECTION_AGE', 'GOAWAY'],
        },
        {
          id: 'http2-flow-control-traps',
          title: 'HTTP/2 Flow-Control Windows & The 64 KiB Throughput Wall',
          subtitle: 'Why a 10 Gbps cross-region gRPC stream stalls at 13 Mbps unless BDP estimation is active',
          tag: 'Performance Trap',
          takeaway:
            'HTTP/2 enforces its own 64 KiB default flow-control window above TCP rwnd—without dynamic BDP PING estimation and WINDOW_UPDATE tuning, high-latency gRPC links collapse to <1% utilization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Worked BDP Proof: Why Default 64 KiB HTTP/2 Windows Starve High-BDP gRPC Links"
                revealAllByDefault
                steps={[
                  {
                    label: 'Link Bandwidth–Delay Product (10 Gbps, 40 ms cross-continent RTT)',
                    tex: '\\text{BDP} = 10\\times 10^9\\text{ b/s} \\times 0.040\\text{ s} = 400\\text{ Mb} = 50\\text{ MB}',
                    note: 'You must keep 50 MB of bytes in flight to keep a 10 Gbps pipe full—just like we derived in Chapter 1.',
                  },
                  {
                    label: 'RFC 9113 Default HTTP/2 Stream & Connection Flow-Control Window',
                    tex: 'W_{\\text{h2,default}} = 65{,}535\\text{ B} \\approx 64\\text{ KiB}',
                    note: 'Independent of Linux TCP rwnd! Even if TCP allows 16 MB in flight, HTTP/2 forbids sending byte 65,536 until a WINDOW_UPDATE frame returns.',
                  },
                  {
                    label: 'Throughput Ceiling on a Static 64 KiB Window',
                    tex: 'T_{\\max} = \\frac{65{,}535\\text{ B}}{0.040\\text{ s}} \\approx 1.64\\text{ MB/s} \\approx 13.1\\text{ Mbps}\\quad (0.13\\%\\text{ of 10 Gbps!})',
                    note: 'The sender transmits 64 KiB in 52 µs and sits completely idle for the remaining 39.95 ms waiting for WINDOW_UPDATE!',
                  },
                ]}
              />
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem' }}>
                <span>
                  <strong>Production Fixes:</strong> (1) Enable gRPC’s built-in <strong>BDP Estimator</strong> (measures RTT via HTTP/2{' '}
                  <span className="mono">PING</span>/<span className="mono">PING ACK</span> and grows windows up to 16+ MiB via{' '}
                  <span className="mono">WINDOW_UPDATE</span>); (2) Watch <span className="mono">SETTINGS_MAX_CONCURRENT_STREAMS</span> (often 100/conn—open a small channel pool when concurrent RPCs exceed 100).
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Engineers frequently debug slow cross-region gRPC bulk transfers (like ML checkpoint streaming or distributed database snapshot replication) by tuning Linux kernel TCP buffers (<span className="mono">net.ipv4.tcp_rmem</span>) and verifying <span className="mono">ss -ti</span> shows huge <span className="mono">cwnd</span>—yet throughput stays mysteriously capped at ~1.5 MB/s!
              </p>
              <p>
                The culprit sits one layer higher: <strong>HTTP/2’s own application-layer flow control</strong>. HTTP/2 maintains <em>two</em> credit counters per connection—one <strong>per-stream window</strong> and one <strong>connection-wide window</strong>—so one greedy stream cannot starve other streams sharing the TCP socket. Both default to 65,535 bytes in RFC 9113.
              </p>
              <Callout kind="production" title="gRPC BDP Estimator & Channel Pooling">
                <p>
                  Modern <span className="mono">grpc-go</span> and <span className="mono">grpc-c</span> run a dynamic <strong>BDP Estimator</strong> by default unless explicitly overridden with a static <span className="mono">InitialWindowSize</span> (a classic footgun: manually setting a fixed static window in <span className="mono">grpc-go</span> <em>disables</em> automatic BDP scaling!). Additionally, because servers default <span className="mono">MAX_CONCURRENT_STREAMS</span> to 100–250, high-QPS clients sending 5,000 concurrent RPCs will queue client-side unless they maintain a small pool of HTTP/2 connections.
                </p>
              </Callout>
            </>
          ),
          terms: ['HTTP/2 Flow Control Window', 'WINDOW_UPDATE', 'BDP Estimator', 'MAX_CONCURRENT_STREAMS'],
        },
        {
          id: 'grpc-mechanism-check',
          title: 'Diagnostic Check: The Idle Autoscaled Pod Mystery',
          subtitle: 'Apply HTTP/2 multiplexing and L4/L7 mechanics to a live Kubernetes incident',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-QPS Go microservice serves gRPC over a standard Kubernetes ClusterIP Service. Traffic doubles during a flash sale. HPA scales the Deployment from 4 pods to 12 pods. All 8 new pods pass Readiness probes, yet metrics show the 4 original pods pegged at 98% CPU with p99 latency > 2 s while the 8 new pods sit at 0% CPU."
              prompt="What is the root cause, and which change immediately restores even load distribution during future scale-ups?"
              options={[
                {
                  id: 'a',
                  label: 'HTTP/2 64 KiB flow-control window exhaustion; raise InitialWindowSize to 16 MiB on the client',
                  detail: 'Larger flow-control windows force kube-proxy to re-hash existing TCP connections.',
                },
                {
                  id: 'b',
                  label: 'HTTP/2 L4 connection pinning; switch to L7 Envoy/Gateway LB or Headless + client round-robin',
                  detail: 'ClusterIP only chooses a backend on TCP SYN, so existing multiplexed HTTP/2 sockets stay glued to the original 4 pods.',
                },
                {
                  id: 'c',
                  label: 'DNS TTL caching on the server pods; lower CoreDNS record TTL to 1 second across the cluster',
                  detail: 'Lowering DNS TTL tears down established HTTP/2 TCP connections immediately.',
                },
                {
                  id: 'd',
                  label: 'gRPC trailers are stripped by kube-proxy; switch internal microservices back to HTTP/1.1 REST',
                  detail: 'kube-proxy operates at L7 and strips HTTP/2 trailing HEADERS frames.',
                },
              ]}
              correctId="b"
              explanation="Kubernetes ClusterIP (iptables/IPVS/eBPF L4) performs destination NAT once when a TCP connection sends its SYN packet. Existing gRPC clients keep those long-lived HTTP/2 TCP sockets open and multiplex every new RPC onto them, so the 8 newly added pods receive zero SYN packets. Routing per-RPC via an L7 proxy (Envoy/Gateway API) or discovering Pod IPs via a Headless Service / xDS with client-side round-robin (optionally paired with server MAX_CONNECTION_AGE + jitter) eliminates connection pinning."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer: B.</strong> Kubernetes <span className="mono">ClusterIP</span> (implemented via <span className="mono">iptables</span>, <strong>IPVS</strong> [IP Virtual Server], or eBPF L4 NAT) picks a destination Pod IP <em>once</em> when a TCP connection sends its initial <span className="mono">SYN</span> packet. Because existing gRPC clients keep those long-lived HTTP/2 TCP sockets open indefinitely and multiplex every new RPC onto them, the 8 newly autoscaled pods receive zero <span className="mono">SYN</span> packets and sit idle at 0% CPU. Switching to an L7 HTTP/2-aware proxy (Envoy / Gateway API) or a Headless Service / xDS with client-side round-robin (plus optional server <span className="mono">MAX_CONNECTION_AGE</span> rotation) distributes traffic per-RPC across all 12 pods.
              </p>
              <p>
                <strong>Why the other options fail:</strong> Option A raises the HTTP/2 flow-control window (fixing the 64 KiB BDP throughput ceiling, not connection pinning) and never causes <span className="mono">kube-proxy</span> to re-hash live TCP sockets. Option C is a classic trap: lowering CoreDNS TTL to 1 second only affects <em>new</em> lookups—a client holding an already-open TCP socket to a <span className="mono">ClusterIP</span> VIP never re-resolves DNS! Option D is backwards: <span className="mono">kube-proxy</span> forwards L4 packets and never parses or strips L7 HTTP/2 <span className="mono">TRAILERS</span>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'binary-serialization-internals',
      number: '10.1.2',
      title: 'Binary Serialization: Protobuf, ZigZag & Zero-Copy Formats',
      depth: 'internals',
      summary:
        'Bit-level Protobuf Tag-Length-Value & Base-128 Varint mechanics, why negative int32 explodes to 10 bytes and how ZigZag fixes it, zero-copy memory layouts (FlatBuffers, Cap’n Proto, HFT SBE), and an interactive Wire Encoding + gRPC LB simulator.',
      prerequisites: ['Two’s complement integers & bitwise shifts', 'gRPC framing (Section 10.1.1)'],
      terms: [
        'TLV Encoding',
        'Protobuf Field Tag',
        'Base-128 Varint',
        'ZigZag Encoding',
        'FlatBuffers',
        'Cap’n Proto',
        'SBE (Simple Binary Encoding)',
        'Zero-Copy Deserialization',
      ],
      slides: [
        {
          id: 'protobuf-tag-varint',
          title: 'Protobuf Wire Internals: Field Tags & Base-128 Varints',
          subtitle: 'How Tag-Length-Value encoding drops field names and shrinks integers down to 1–2 bytes',
          tag: 'Bit-Level Walk',
          fragments: 1,
          takeaway:
            'Protobuf replaces text field names with 1-byte numeric tags ((field_num << 3) | wire_type) and packs small integers into 7-bit Base-128 Varint chunks, enabling forward/backward schema evolution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0} focusMode="keep">
                <StateTrace
                  title="Worked Byte-by-Byte Trace: Encoding OrderEvent { uint32 id = 150 (field #1) }"
                  columns={['Wire Register / Buffer', 'Binary / Hex Value', 'Transition']}
                  steps={[
                    {
                      label: '1. Compute Field Tag',
                      summary:
                        'Tag = (field_number << 3) | wire_type. For field #1 with wire_type 0 (VARINT): (1 << 3) | 0 = 0b0000_1000 = 0x08. Wire types: 0=VARINT, 1=I64 (8 B), 2=LEN (bytes/string/submsg), 5=I32 (4 B).',
                      state: {
                        'Field #1 Tag': '00001_000₂ = 0x08  ((1 << 3) | 0)',
                        'Remaining Value': '150 = 0b1001_0110 (needs >7 bits)',
                        'Low 7-bit Group': 'pending',
                        'High 7-bit Group': 'pending',
                        'Emitted Wire Bytes': '[08]  (1 byte)',
                      },
                    },
                    {
                      label: '2. Split into 7-bit LE Groups',
                      summary:
                        'Base-128 Varint splits an unsigned integer into 7-bit chunks, least-significant group FIRST. 150 = 1×128 + 22 → low group = 001_0110 (22), high group = 000_0001 (1).',
                      state: {
                        'Field #1 Tag': '00001_000₂ = 0x08  ((1 << 3) | 0)',
                        'Remaining Value': '22 + (1 × 128) = 150',
                        'Low 7-bit Group': '001_0110₂ (22) → more follow (MSB=1)',
                        'High 7-bit Group': '000_0001₂ (1) → final byte (MSB=0)',
                        'Emitted Wire Bytes': '[08]  (1 byte)',
                      },
                    },
                    {
                      label: '3. Add MSB Continuation Bits',
                      summary:
                        'Prepend MSB=1 to the first byte (1_0010110 = 0x96) and MSB=0 to the final byte (0_0000001 = 0x01). Total for id=150: just 3 bytes [08 96 01] vs. 10 bytes in JSON ("id":150,)!',
                      status: 'ok',
                      state: {
                        'Field #1 Tag': '00001_000₂ = 0x08  ((1 << 3) | 0)',
                        'Remaining Value': '0 (encoding complete)',
                        'Low 7-bit Group': '1_0010110₂ = 0x96 (MSB=1 continue)',
                        'High 7-bit Group': '0_0000001₂ = 0x01 (MSB=0 stop!)',
                        'Emitted Wire Bytes': '[08 96 01]  (3 bytes total!)',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-banner" style={{ fontSize: '0.79rem' }}>
                  <span>
                    <strong>TLV (Tag-Length-Value) &amp; Schema Evolution:</strong> Wire type <span className="mono">2 (LEN)</span> carries an explicit length byte, while wire type <span className="mono">0 (VARINT)</span> omits it because bit 7—the <strong>MSB (Most Significant Bit)</strong>—acts as an inline stop flag (<span className="mono">1</span>=more bytes, <span className="mono">0</span>=last byte). Unknown fields are skipped cleanly so long as you <strong>never reuse deleted field numbers</strong>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Protobuf is a <strong>Tag-Length-Value (TLV)</strong> binary format (for fixed/varint fields, the wire type itself implies how to locate the end of the value). Field numbers 1 through 15 fit inside a single tag byte (<span className="mono">15 &lt;&lt; 3 = 120 &lt; 128</span>), which is why production schemas reserve field numbers 1–15 for the hottest, most frequent fields and put rarely populated fields at 16+.
              </p>
              <Callout kind="invariant" title="Three Golden Rules of Protobuf Compatibility">
                <p>
                  1. <strong>Never change or reuse a field number</strong> (mark deleted numbers <span className="mono">reserved</span> in <span className="mono">.proto</span>).<br />
                  2. <strong>Never change a field’s wire type</strong> (e.g., <span className="mono">int32</span> → <span className="mono">string</span> corrupts decoding).<br />
                  3. <strong>Field names are not on the wire</strong>—renaming <span className="mono">price</span> to <span className="mono">price_cents</span> in <span className="mono">.proto</span> is binary-safe, though it breaks JSON transcoding.
                </p>
              </Callout>
            </>
          ),
          terms: ['TLV Encoding', 'Protobuf Field Tag', 'Base-128 Varint'],
        },
        {
          id: 'zigzag-signed-trap',
          title: 'Why Signed -1 Costs 10 Bytes — And How ZigZag Fixes It',
          subtitle: 'Two’s complement sign extension versus branchless ZigZag bit interleaving',
          tag: 'Bit Math',
          fragments: 2,
          takeaway:
            'Negative Protobuf int32 values are sign-extended to 64-bit two’s complement (10 bytes!); ZigZag (sint32/sint64) maps small negatives to small unsigned integers in 1 branchless instruction pair.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="ZigZag 32-Bit Bijection: Interleaving Negative & Positive Integers"
                revealAllByDefault
                steps={[
                  {
                    label: 'The Naive int32 Trap (Two’s Complement Sign Extension)',
                    tex: '-1_{\\text{int32}} \\xrightarrow{\\text{sign-extend 64b}} \\texttt{0xFFFF\\_FFFF\\_FFFF\\_FFFF} \\xrightarrow{\\text{Varint}} \\underbrace{\\texttt{FF FF FF FF FF FF FF FF FF 01}}_{\\mathbf{10\\text{ bytes!}}}',
                    note: 'In binary two’s complement, negative integers fill all leading bits with 1s (so -1 is sixty-four 1-bits). Protobuf sign-extends int32 to 64 bits on the wire—burning 10 varint bytes!',
                  },
                  {
                    label: 'ZigZag Encoding Formula (sint32) — Branchless Bit Math',
                    tex: '\\text{ZigZag}_{32}(n) = (n \\ll 1) \\oplus (n \\gg_{\\text{arith}} 31)',
                    note: 'Arithmetic right shift (>>_arith) fills with the sign bit (0x00000000 if n ≥ 0, 0xFFFFFFFF if n < 0), whereas logical right shift (>>>) always fills with 0s.',
                  },
                  {
                    label: 'Worked Example: price_delta = -25 & Branchless Decode',
                    tex: '(-25 \\ll 1) \\oplus (-1) = (-50) \\oplus \\texttt{0xFFFFFFFF} = \\mathbf{49} = \\texttt{0x31}\\quad (\\mathbf{1\\text{ byte!}})',
                    note: 'Decode: (z >>> 1) ^ -(z & 1). Why -(z & 1)? If z is odd (original negative), z & 1 = 1 → -1 = 0xFFFFFFFF (all-ones mask flipping bits back); if even, -0 = 0x00000000 (no flip).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      ZigZag Mapping Table (sint32)
                    </div>
                    <div className="mono" style={{ fontSize: '0.78rem', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', minWidth: 0, gap: '0.3rem', color: 'var(--text-secondary)' }}>
                      <span style={{ minWidth: 0 }}>0 → <strong>0</strong> (0x00)</span>
                      <span style={{ minWidth: 0 }}>-1 → <strong>1</strong> (0x01)</span>
                      <span style={{ minWidth: 0 }}>+1 → <strong>2</strong> (0x02)</span>
                      <span style={{ minWidth: 0 }}>-2 → <strong>3</strong> (0x03)</span>
                      <span style={{ minWidth: 0 }}>-25 → <strong>49</strong> (0x31)</span>
                      <span style={{ minWidth: 0 }}>+25 → <strong>50</strong> (0x32)</span>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Rule of Thumb for Protobuf Types
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Use <span className="mono">uint32/uint64</span> for IDs &amp; counters, <span className="mono">sint32/sint64</span> for signed deltas/coordinates that go negative, and <span className="mono">fixed64</span> for random hashes/timestamps (where varint overhead wastes a 9th–10th byte!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Protobuf’s designers sign-extend negative <span className="mono">int32</span> values to 64 bits? So that upgrading a schema field from <span className="mono">int32</span> to <span className="mono">int64</span> remains wire-compatible! The side effect is notorious: if you store signed price ticks, temperature deltas, or latitude/longitude offsets in a plain <span className="mono">int32</span> instead of <span className="mono">sint32</span>, every single negative number consumes <strong>10 bytes</strong> on the wire.
              </p>
              <p>
                Also watch out for the opposite trap: <strong>random 64-bit UUIDs or SHA hashes</strong>. Because a uniform 64-bit random number almost always has bits set above bit 56, encoding it as a <span className="mono">uint64</span> varint takes <strong>9–10 bytes</strong> (worse than raw 8 bytes!) plus 9 branchy decode iterations. Always declare high-entropy 64-bit values as <span className="mono">fixed64</span> (wire type 1, fixed 8 bytes little-endian).
              </p>
            </>
          ),
          terms: ['ZigZag Encoding', 'sint32', 'fixed64'],
        },
        {
          id: 'zero-copy-flatbuffers-capnp',
          title: 'FlatBuffers & Cap’n Proto: Zero-Copy With Schema Evolution',
          subtitle: 'Reading fields directly from received byte buffers via vtable offsets—with zero unpacking or malloc()',
          tag: 'Zero-Copy Formats',
          fragments: 2,
          takeaway:
            'FlatBuffers embeds a tiny uint16 field-offset vtable inside the wire buffer so readers jump straight to any field in ~18 ns with zero heap allocations while preserving schema evolution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FlatBuffersVtableSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      FlatBuffers vs. Cap’n Proto Trade-Offs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>FlatBuffers</strong> uses a negative relative offset to a compact <strong>vtable</strong> (field-offset table, <em>not</em> a C++ virtual-method table)—ideal for games, telemetry, and <span className="mono">mmap</span> (memory-mapped file IPC). <strong>Cap’n Proto</strong> aligns every field on 64-bit word boundaries so the wire buffer <em>is</em> the in-memory struct (plus optional zero-run packing).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Security Rule: Always Verify Untrusted Buffers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because zero-copy formats follow raw byte offsets embedded inside the packet, a malicious offset pointing past buffer end triggers an <strong>out-of-bounds memory read (CWE-125)</strong>. Always run the built-in <strong>FlatBuffers / Cap’n Proto verifier pass</strong> on untrusted Internet input before dereferencing!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Google published fleet profiling showing that Protobuf serialization/deserialization alone consumes a double-digit percentage of CPU across hyperscale datacenter fleets (the <em>“datacenter tax”</em>). Even though Protobuf is 5–10× faster than JSON, it still forces the receiver to walk every byte sequentially, decode varints, and allocate/populate a separate heap object.
              </p>
              <p>
                Zero-copy formats like <strong>FlatBuffers</strong> (Google) and <strong>Cap’n Proto</strong> (Kenton Varda, original Protobuf v2 author) flip the trade-off: spend a few extra alignment bytes on the wire so the receiver can read <span className="mono">order.price_delta()</span> straight out of a network buffer or <span className="mono">mmap</span>’d (OS memory-mapped) file with <strong>0 heap allocations</strong>—while keeping full forward/backward schema evolution via vtable/struct versioning.
              </p>
            </>
          ),
          terms: ['FlatBuffers', 'Cap’n Proto', 'Zero-Copy Deserialization', 'CWE-125'],
        },
        {
          id: 'zero-copy-hft-sbe',
          title: 'HFT SBE: Fixed-Offset DMA Overlay & Latency Hierarchy',
          subtitle: 'Eliminating even vtables for deterministic ~5 ns exchange market-data reads straight from NIC DMA RAM',
          tag: 'Ultra-Low Latency',
          fragments: 2,
          takeaway:
            'In high-frequency trading, FIX SBE lays out fixed Little-Endian offsets matching x86-64/ARM64 registers so a single CPU load reads directly from the NIC DMA ring buffer in ~5 ns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <CodeWalkthrough
                    title="HFT SBE Zero-Copy Market-Data Decode (C)"
                    filename="sbe_order_overlay.c"
                    language="c"
                    code={`typedef struct __attribute__((packed)) {
  uint16_t block_len, tmpl_id, schema_id, ver;
  uint32_t id;          // buf +8  (Little-Endian)
  int32_t  price_delta; // buf +12 (Little-Endian)
  char     symbol[8];   // buf +16 (NUL-padded)
} SbeOrderEvent;

int32_t read_delta(const uint8_t *rx_ring_buf) {
  const SbeOrderEvent *ev = (const SbeOrderEvent *)rx_ring_buf;
  return ev->price_delta; // x86-64: mov eax, [rdi + 12]
}`}
                    steps={[
                      {
                        title: 'Fixed-Offset Binary Layout',
                        lines: [1, 2, 3, 4, 5, 6],
                        tag: 'SBE Schema',
                        explanation:
                          'Every field sits at a compile-time constant Little-Endian offset matching x86-64/ARM64 native memory—zero varints, zero tags, zero vtables.',
                      },
                      {
                        title: 'Direct NIC DMA Pointer Overlay',
                        lines: [8, 9, 10],
                        tag: '1 CPU Load',
                        explanation:
                          'The NIC writes frames straight into a pre-allocated DMA Ring Buffer in RAM. On x86-64, rdi holds the 1st pointer arg (rx_ring_buf) and eax returns the 32-bit int via one instruction: mov eax, [rdi + 12] (~5 ns)!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <MetricChart
                    title="Single-Field Decode Latency (OrderEvent, x86-64)"
                    defaultScale="log"
                    items={[
                      { label: 'JSON (UTF-8 DOM tree parse)', sublabel: 'Document Object Model · 4+ allocs', value: 1400, displayValue: '~1,400 ns', tone: 'danger' },
                      { label: 'Protobuf (Unpack message)', sublabel: 'Varint branches + 1–2 allocs', value: 180, displayValue: '~180 ns', tone: 'accent' },
                      { label: 'FlatBuffers / Cap’n Proto', sublabel: '0 allocs · vtable/word offset', value: 18, displayValue: '~18 ns', tone: 'purple' },
                      { label: 'HFT SBE (Direct overlay)', sublabel: '0 allocs · 1 CPU load instr', value: 5, displayValue: '~5 ns', tone: 'ok' },
                    ]}
                    footnote="Illustrative hot-cache decode times; exact numbers vary by schema width and compiler."
                  />
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.79rem' }}>
                <span>
                  <strong>On-Canvas Glossary &amp; Endianness:</strong> <strong>HFT</strong> = High-Frequency Trading;{' '}
                  <strong>FIX</strong> = Financial Information eXchange (legacy ASCII trading protocol);{' '}
                  <strong>SBE</strong> = Simple Binary Encoding (zero-copy fixed-offset FIX codec);{' '}
                  <strong>DMA</strong> = Direct Memory Access (NIC writing frames straight to RAM);{' '}
                  <strong>DOM</strong> = Document Object Model (parsed node tree). Network headers use{' '}
                  <strong>Big-Endian (BE)</strong> (<span className="mono">150 = 00 00 00 96</span>), while SBE/FlatBuffers
                  use <strong>Little-Endian (LE)</strong> (<span className="mono">96 00 00 00</span>) matching x86-64/ARM64
                  with zero <span className="mono">bswap</span>!
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>SBE (Simple Binary Encoding)</strong> from the FIX Trading Community powers CME Group, NASDAQ, and ultra-low-latency HFT engines over kernel-bypass Solarflare/DPDK feeds. A <strong>NIC DMA (Direct Memory Access) Ring Buffer</strong> lets the network card write incoming Ethernet frames straight into pinned user-space RAM without waking the Linux kernel or copying bytes—so casting <span className="mono">rx_ring_buf</span> to <span className="mono">SbeOrderEvent *</span> compiles down to a single x86-64 memory load (<span className="mono">mov eax, [rdi + 12]</span>).
              </p>
              <Callout kind="pitfall" title="Trusted Exchange Feeds vs. Untrusted Inputs">
                <p>
                  Even on SBE, production market-data handlers always validate packet length and <span className="mono">block_len / template_id / version</span> from the 8-byte header before reading offsets—preventing truncated UDP datagrams from causing out-of-bounds reads (CWE-125).
                </p>
              </Callout>
            </>
          ),
          terms: ['SBE (Simple Binary Encoding)', 'NIC DMA Ring Buffer', 'Little-Endian vs. Big-Endian'],
        },
        {
          id: 'wire-encoding-rpc-lab',
          title: 'Interactive Lab: Wire Encoding & gRPC Load Balancing',
          subtitle: 'Toggle sint32 vs. naive int32 to watch the 10-byte negative trap, then compare L4, GOAWAY rotation & L7 scaling',
          tag: 'Hands-On Lab',
          takeaway:
            'Watch ZigZag save 9 bytes over naive int32, SBE stay fixed at 24 bytes with 0 allocations, and MAX_CONNECTION_AGE or L7/client-side LB wake up a starved autoscaled pod.',
          visual: <WireEncodingRpcLab />,
          notes: (
            <>
              <p>
                <strong>Experiment 1 (Tab 1 — Wire Encoding Inspector):</strong> Switch <span className="mono">price_delta</span> between <span className="mono">-1</span>, <span className="mono">-25</span>, and <span className="mono">+100000</span>, and toggle the Protobuf field type between <span className="mono">sint32</span> and <span className="mono">int32</span>. Watch <span className="mono">-1</span> explode from 1 byte (<span className="mono">01</span>) to 10 red bytes (<span className="mono">FF FF FF FF FF FF FF FF FF 01</span>) under naive <span className="mono">int32</span>, while SBE stays fixed at 24 Little-Endian bytes so <span className="mono">buf +12</span> never moves.
              </p>
              <p>
                <strong>Experiment 2 (Tab 2 — gRPC L4 vs. L7 LB):</strong> Click <em>Send +12 RPCs</em> under <strong>L4 LB</strong> and watch Pod 3 stay dead at <span className="mono">0% CPU</span>. Switch to <strong>L4 + MAX_CONNECTION_AGE (GOAWAY)</strong> to observe gradual convergence as servers drain sockets, then switch to <strong>L7 Proxy / Client-Side LB</strong> for immediate <span className="mono">33% / 33% / 33%</span> per-RPC balancing.
              </p>
            </>
          ),
        },
        {
          id: 'wire-internals-check',
          title: 'Diagnostic Check: Serialization Bottlenecks & Wire Choices',
          subtitle: 'Predict wire bloat and latency trade-offs across Protobuf and SBE',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An exchange market-data feed broadcasts 2,000,000 price-tick updates per second. Each tick contains a signed price_delta that is usually between -5 and +5 ticks. Team A encodes it in Protobuf using 'int32 price_delta = 2;'. Team B uses HFT SBE over UDP multicast."
              prompt="Which two effects will you observe in production when profiling Team A’s Protobuf stream versus Team B’s SBE stream?"
              options={[
                {
                  id: 'a',
                  label: 'Team A int32 auto-applies ZigZag for 1-byte negatives and beats SBE in decode latency',
                  detail: 'Protobuf only applies ZigZag to sint32/sint64, never plain int32.',
                },
                {
                  id: 'b',
                  label: 'Team B SBE is smaller than Protobuf on sparse payloads because SBE omits unset fields',
                  detail: 'Fixed-offset SBE always writes its full fixed block size, trading wire compactness for zero-copy O(1) reads.',
                },
                {
                  id: 'c',
                  label: 'Team A int32 burns 10 B per negative + allocs; Team B SBE reads offset +12 in ~5 ns',
                  detail: 'Negative Protobuf int32 values sign-extend to 64-bit two’s complement varints; SBE uses fixed-offset little-endian struct overlay.',
                },
                {
                  id: 'd',
                  label: 'Team A breaks schema evolution because Protobuf uses fixed offsets instead of tags',
                  detail: 'Protobuf’s TLV tags make schema evolution its primary strength, not a weakness.',
                },
              ]}
              correctId="c"
              explanation="Plain Protobuf int32 encodes negative numbers as 10-byte 64-bit two’s complement varints (switching to sint32 applies ZigZag and cuts -1..-64 down to 1 byte!). Even with sint32, Protobuf requires sequential varint parsing and unpacking into structs, whereas HFT SBE maps a fixed-offset aligned binary struct directly over the NIC receive buffer for deterministic ~5 ns zero-allocation reads."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer: C.</strong> In Team A’s schema, plain Protobuf <span className="mono">int32</span> never uses ZigZag—every negative tick (<span className="mono">-5..-1</span>) is sign-extended to a 64-bit two’s complement integer, exploding from 1 byte to <strong>10 wire bytes</strong> per tick! At 2,000,000 ticks/sec, just that single field wastes ~20 MB/s of bandwidth and still forces sequential varint decoding plus heap allocations into unpacked structs. By contrast, Team B’s <strong>HFT SBE</strong> places <span className="mono">price_delta</span> at fixed Little-Endian offset <span className="mono">+12</span> inside the NIC DMA ring buffer, reading it with one CPU load (<span className="mono">~5 ns</span>, 0 allocations).
              </p>
              <p>
                <strong>Why the other options fail:</strong> Option A confuses <span className="mono">int32</span> with <span className="mono">sint32</span> (only <span className="mono">sint32/sint64</span> apply ZigZag). Option B is backwards: fixed-offset SBE always writes its full fixed block even for unset fields, trading wire compactness for O(1) zero-copy access. Option D is also backwards: Protobuf’s TLV numeric field tags make schema evolution its core strength, whereas SBE relies on strict <span className="mono">block_len/version</span> headers.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
