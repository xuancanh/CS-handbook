import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function L4VsL7ArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Layer 4 Transport Load Balancer packet multiplexing versus Layer 7 Application Load Balancer full TCP and TLS termination"
    >
      <defs>
        <marker id="l47-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="l47-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Top Panel: L4 Transport Mux */}
      <rect x="10" y="8" width="820" height="108" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="29" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Layer 4 (L4) Network Load Balancer (NLB) — Packet-Level 5-Tuple Multiplexer
      </text>

      <rect x="26" y="42" width="142" height="60" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="97" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Client Socket
      </text>
      <text x="97" y="80" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        198.51.100.4:51234
      </text>
      <text x="97" y="94" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TCP + TLS 1.3 End-to-End
      </text>

      <line x1="168" y1="72" x2="236" y2="72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#l47-arr-accent)" />
      <text x="202" y="63" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        VIP:443
      </text>

      <rect x="240" y="42" width="218" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="349" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        L4 Packet Forwarder (NAT / Encap)
      </text>
      <text x="349" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        h(srcIP, srcPort, dstIP, dstPort, proto)
      </text>
      <text x="349" y="94" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Blind to HTTP headers; 1 TCP conn end-to-end
      </text>

      <line x1="458" y1="72" x2="532" y2="72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#l47-arr-accent)" />
      <text x="495" y="63" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        Flow Pinned
      </text>

      <rect x="536" y="42" width="278" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="675" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Backend Pod (Terminates TCP &amp; TLS)
      </text>
      <text x="675" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Sees client IP via DSR or Proxy Protocol v2
      </text>
      <text x="675" y="94" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Sub-100 us forwarding · Millions of PPS/core
      </text>

      {/* Bottom Panel: L7 Reverse Proxy */}
      <rect x="10" y="130" width="820" height="110" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="26" y="151" fontSize="11.4" fontWeight="700" fill="var(--teal)">
        B. Layer 7 (L7) Application Load Balancer (ALB / Envoy) — Dual-Connection Reverse Proxy
      </text>

      <rect x="26" y="164" width="142" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="97" y="185" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Client Browser
      </text>
      <text x="97" y="201" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HTTP/2 or HTTP/3
      </text>
      <text x="97" y="216" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Conn #1 (Client↔ALB)
      </text>

      <line x1="168" y1="195" x2="236" y2="195" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#l47-arr-teal)" />
      <text x="202" y="186" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        TLS Term
      </text>

      <rect x="240" y="164" width="234" height="62" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="357" y="184" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        L7 Proxy (TLS + HTTP Parser)
      </text>
      <text x="357" y="200" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--teal)">
        Routes on Host, /path, gRPC, JWT
      </text>
      <text x="357" y="216" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Buffers + retries · Warm backend TCP pool
      </text>

      <line x1="474" y1="195" x2="546" y2="195" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#l47-arr-teal)" />
      <text x="510" y="186" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        Conn #2 Pool
      </text>

      <rect x="550" y="164" width="264" height="62" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="682" y="184" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Backend Microservices (/api vs /auth)
      </text>
      <text x="682" y="200" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Reads X-Forwarded-For / traceparent
      </text>
      <text x="682" y="216" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Per-request routing (breaks HTTP/2 pinning)
      </text>
    </svg>
  );
}

function AnycastVsGeoDnsSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of BGP Anycast announcing one global IP prefix across multiple POPs versus GeoDNS returning region-specific VIPs subject to DNS TTL caching"
    >
      {/* Left: BGP Anycast */}
      <rect x="12" y="10" width="398" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Border Gateway Protocol (BGP) Anycast
      </text>
      <text x="28" y="48" fontSize="9.5" fill="var(--text-muted)">
        One global VIP prefix (203.0.113.0/24) announced from 300+ POPs
      </text>

      <rect x="28" y="64" width="118" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="87" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        User in Tokyo
      </text>
      <text x="87" y="98" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        dst = 203.0.113.10
      </text>

      <line x1="146" y1="86" x2="220" y2="86" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="183" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Shortest AS
      </text>

      <rect x="224" y="62" width="170" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="309" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        NRT Edge POP (Active)
      </text>
      <text x="309" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        203.0.113.0/24 (1 hop)
      </text>

      <rect x="224" y="122" width="170" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="309" y="140" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-muted)">
        FRA / SJC POPs
      </text>
      <text x="309" y="154" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Same /24, longer BGP path
      </text>

      <rect x="28" y="172" width="366" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="211" y="192" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Failover in seconds on BGP withdraw; stateless L3/L4 route risk
      </text>

      {/* Right: GeoDNS */}
      <rect x="430" y="10" width="398" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="446" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. GeoDNS / Latency-Based DNS Routing
      </text>
      <text x="446" y="48" fontSize="9.5" fill="var(--text-muted)">
        Authoritative DNS returns different regional VIPs per client subnet
      </text>

      <rect x="446" y="64" width="142" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="517" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        ISP Resolver Cache
      </text>
      <text x="517" y="98" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Caches A record for TTL
      </text>

      <line x1="588" y1="86" x2="646" y2="86" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="617" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        EDNS0
      </text>

      <rect x="650" y="62" width="162" height="48" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="731" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        ap-northeast-1 VIP
      </text>
      <text x="731" y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        198.51.100.77 (TTL 60s)
      </text>

      <rect x="446" y="122" width="366" height="40" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="629" y="140" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Stale Cache Hazard: ISP resolvers may ignore TTL &lt; 60 s
      </text>
      <text x="629" y="154" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Fine-grained active-active traffic shifting (10%/90%) works easily
      </text>

      <rect x="446" y="172" width="366" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="629" y="192" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Slower failover (TTL bound), but clean weighted regional steering
      </text>
    </svg>
  );
}

const MAGLEV_PYTHON_CODE = `def populate_maglev_table(backends, M=7):
    # M must be a prime larger than backend count (prod uses M = 65537)
    table = [-1] * M
    # Precomputed offset & skip per backend from two independent hashes
    perms = {
        "B0": (1, 2),  # offset=1, skip=2 -> 1, 3, 5, 0, 2, 4, 6
        "B1": (0, 3),  # offset=0, skip=3 -> 0, 3, 6, 2, 5, 1, 4
        "B2": (4, 1),  # offset=4, skip=1 -> 4, 5, 6, 0, 1, 2, 3
    }
    next_idx = {b: 0 for b in backends}
    filled = 0
    while filled < M:
        for b in backends:
            offset, skip = perms[b]
            c = (offset + next_idx[b] * skip) % M
            while table[c] != -1:
                next_idx[b] += 1
                c = (offset + next_idx[b] * skip) % M
            table[c] = b
            next_idx[b] += 1
            filled += 1
            if filled == M:
                break
    return table  # O(1) lookup: table[hash(5_tuple) % M]`;

export const loadBalancersAndGlobalTrafficTopic: Topic = {
  id: 'load-balancers-and-global-traffic',
  number: '4.1',
  title: 'L4/L7 Load Balancers, Maglev DSR & Global Edge Traffic',
  summary:
    'First principles of Virtual IPs, Layer 4 (L4) packet multiplexing vs. Layer 7 (L7) reverse proxying, ECMP instability, Google Maglev consistent hashing, Direct Server Return (DSR), BGP Anycast vs. GeoDNS TTLs, and CDN Edge POP cache-key & Origin Shield math.',
  status: 'ready',
  sections: [
    {
      id: 'l4-vs-l7-load-balancing-foundations',
      number: '4.1.1',
      title: 'L4 Transport Multiplexing vs. L7 Application Proxying',
      depth: 'concept',
      summary:
        'Virtual IPs (VIPs), the fundamental split between Layer 4 packet forwarding (NLB) and Layer 7 dual-connection reverse proxying (ALB/Envoy), TLS termination economics, and the HTTP/2 / gRPC connection-pinning trap.',
      prerequisites: ['cloud-04-foundations', 'cloud-01-nitro-vpc'],
      terms: [
        'Virtual IP (VIP)',
        'Layer 4 (L4) Load Balancer',
        'Layer 7 (L7) Load Balancer',
        'HTTP/2 Connection Pinning',
      ],
      slides: [
        {
          id: 'vip-and-l4-vs-l7-boundary',
          title: 'Virtual IPs (VIPs) & The Layer 4 vs. Layer 7 Boundary',
          subtitle:
            'One stable public Virtual IP (VIP) fronting ephemeral backend pools—deciding whether the load balancer forwards packets or terminates TCP & TLS',
          tag: 'Concept · Load Balancing Foundations',
          fragments: 2,
          takeaway:
            'L4 load balancers (NLB) forward packets by 5-tuple without terminating TCP/TLS; L7 load balancers (ALB/Envoy) terminate TCP+TLS to route individual HTTP/gRPC requests across pooled backend connections.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <L4VsL7ArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Layer 4 (L4) Network Load Balancer (NLB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Inspects only the Transmission Control Protocol (<strong>TCP</strong>) or User Datagram Protocol (
                      <strong>UDP</strong>) 5-tuple <code>(srcIP, srcPort, dstIP, dstPort, proto)</code>. One end-to-end
                      TCP socket exists between Client and Backend; TLS 1.3 keys never leave the backend.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Layer 7 (L7) Application Load Balancer (ALB / Envoy)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Terminates client TCP and Transport Layer Security (<strong>TLS</strong>), parses Hypertext
                      Transfer Protocol (<strong>HTTP</strong>) or gRPC Remote Procedure Call (<strong>gRPC</strong>)
                      headers, and forwards requests over persistent warm backend connection pools.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A single application host cannot handle millions of concurrent sockets or survive a rack power failure.
                Publishing backend IP addresses directly in DNS breaks whenever instances scale in or crash. Load
                balancers solve this by exposing a stable <strong>Virtual IP (VIP)</strong> and decoupling client
                addressing from dynamic backend pools via active health probes.
              </p>
              <p>
                Notice the latency math: a client 60 ms away doing a fresh TCP + TLS 1.3 handshake to an origin backend
                pays <code>2 × 60 ms = 120 ms</code> before sending its first HTTP byte. When an L7 ALB or edge proxy
                terminates TLS 5 ms from the client and maintains warm persistent connections to backends, handshake
                latency drops from <code>120 ms</code> to <code>~10 ms</code>.
              </p>
            </>
          ),
          terms: ['Virtual IP (VIP)', 'Layer 4 (L4) Load Balancer', 'Layer 7 (L7) Load Balancer'],
          references: [
            {
              label: 'Elastic Load Balancing: Network Load Balancer vs. Application Load Balancer Architecture',
              authors: 'Amazon Web Services',
              venue: 'AWS Architecture Docs',
              year: 2024,
            },
          ],
        },
        {
          id: 'http2-grpc-pinning-and-tls-cost',
          title: 'HTTP/2 Multiplexing, gRPC Pinning & Proxy State Cost',
          subtitle:
            'Why a Layer 4 Network Load Balancer breaks load distribution for long-lived HTTP/2 and gRPC streams—and when L7 CPU/memory parsing becomes the bottleneck',
          tag: 'Concept · Protocol Coupling',
          fragments: 2,
          takeaway:
            'L4 load balancers pin an entire multiplexed HTTP/2 or gRPC TCP connection to one backend; scaling pods does nothing until clients open new TCP connections unless an L7 proxy demultiplexes streams.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      L4 Trap: HTTP/2 &amp; gRPC Connection Pinning
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      HTTP/2 (RFC 9113) and gRPC multiplex thousands of concurrent RPC streams over <strong>one</strong>{' '}
                      long-lived TCP connection. Because an L4 NLB hashes only the TCP 5-tuple, all 10,000 RPC/s hit{' '}
                      <strong>Backend Pod 0</strong> even after autoscaling adds 19 fresh pods!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      L7 Solution &amp; Cost Tradeoff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An L7 ALB/Envoy terminates the single client HTTP/2 connection, decodes each <code>HEADERS</code>{' '}
                      frame, and dispatches streams round-robin or least-request across all 20 pods—at the cost of TLS
                      cryptography, header parsing CPU, and user-space socket buffers (~100–500 µs added hop).
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Silent L4 Hot-Pod Collapse Under Autoscaling">
                In Kubernetes, ClusterIP <code>kube-proxy</code> (iptables/IPVS) and AWS NLB both operate at Layer 4.
                Teams deploying gRPC microservices behind a raw ClusterIP Service routinely see Pod 0 at 100% CPU while
                newly scaled Pods sit at 2% CPU—resolved only by switching to an L7 proxy (Envoy/ALB) or client-side
                gRPC load balancing (<code>xDS</code> / headless Service DNS).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>Worked Example:</strong> Suppose 10 upstream API servers each hold 1 persistent gRPC TCP
              connection to a <code>payments</code> service scaled initially to 10 pods. When traffic spikes 3× and HPA
              adds 20 new pods (total 30 pods), an L4 NLB keeps all 10 existing 5-tuples pinned to the original 10 pods
              because TCP connection reuse never re-triggers <code>SYN</code> hashing.
            </p>
          ),
          terms: ['HTTP/2 Connection Pinning'],
          references: [
            {
              label: 'RFC 9113: HTTP/2 (Connection Multiplexing and Stream Semantics)',
              authors: 'Thomson & Benfield, IETF',
              venue: 'IETF Standards Track',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-l4-vs-l7-grpc',
          title: 'Diagnostic Check: Choosing L4 NLB vs. L7 ALB',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Use L4 NLB for ultra-low-latency raw TCP/UDP or TLS passthrough; use L7 ALB/Envoy whenever HTTP/2/gRPC streams must be rebalanced per request or routed by HTTP path/header.',
          visual: (
            <CheckQuestion
              scenario="An internal ML inference service receives 60,000 gRPC requests/sec from 12 long-lived upstream client pods. Each upstream pod holds one persistent HTTP/2 TCP connection through a Layer 4 Network Load Balancer (NLB). When traffic doubles and Kubernetes scales the inference Deployment from 12 to 24 pods, the 12 new pods receive 0 requests while the original 12 pods OOM."
              prompt="Why did autoscaling fail to relieve the original 12 inference pods, and what is the clean fix?"
              options={[
                {
                  id: 'a',
                  label: 'NLB buffers the entire gRPC payload in user space until the 24th pod passes health checks.',
                  detail: 'L4 load balancers terminate HTTP/2 and queue RPCs globally.',
                },
                {
                  id: 'b',
                  label: 'NLB hashes only the TCP 5-tuple, pinning each persistent HTTP/2 connection to one pod; fix via an L7 proxy (ALB/Envoy) or client-side gRPC balancing.',
                  detail: 'L7 demultiplexes individual gRPC streams across all 24 healthy endpoints.',
                },
                {
                  id: 'c',
                  label: 'HTTP/2 requires UDP encapsulation inside NLB, which disables Kubernetes readiness probes.',
                  detail: 'Switching gRPC to raw UDP packets resolves the pod imbalance.',
                },
                {
                  id: 'd',
                  label: 'TLS 1.3 forbids opening more than 12 backend connections per VPC Availability Zone.',
                  detail: 'Increasing the TLS session ticket TTL spreads existing connections.',
                },
              ]}
              correctId="b"
              explanation="An L4 NLB routes purely by TCP 5-tuple and never inspects HTTP/2 frames inside an established TLS stream, so existing long-lived gRPC connections stay pinned to the original 12 pods forever. Terminating HTTP/2 at an L7 ALB/Envoy proxy (or using client-side gRPC xDS / headless Service balancing with MAX_CONNECTION_AGE) distributes individual RPCs across all 24 pods."
            />
          ),
          notes: (
            <p>
              Note the secondary mitigation if you must keep L4 NLB: configure server-side{' '}
              <code>GRPC_ARG_MAX_CONNECTION_AGE_MS</code> (e.g., 60 s with jitter) so backends gracefully emit{' '}
              <code>GOAWAY</code> frames and force clients to reconnect across the expanded pool.
            </p>
          ),
        },
      ],
    },
    {
      id: 'maglev-dsr-anycast-and-cdn-caching',
      number: '4.1.2',
      title: 'Maglev Consistent Hashing, Direct Server Return & Global Edge CDNs',
      depth: 'mechanism',
      summary:
        'Why naive ECMP modulo hashing breaks TCP flows on topology churn, Google Maglev O(1) consistent hashing, Direct Server Return (DSR) asymmetric encapsulation, BGP Anycast vs. GeoDNS TTLs, and CDN Edge POP cache-key normalization & Origin Shielding.',
      prerequisites: ['4.1.1'],
      terms: [
        'Equal-Cost Multi-Path (ECMP)',
        'Maglev Consistent Hashing',
        'Direct Server Return (DSR)',
        'BGP Anycast',
        'Origin Shield',
      ],
      slides: [
        {
          id: 'ecmp-and-maglev-consistent-hashing',
          title: 'ECMP Instability & Google Maglev Consistent Hashing',
          subtitle:
            'Why modulo hash(5-tuple) % N resets ~75% of active TCP connections during backend churn—and how Maglev builds an O(1) prime lookup table',
          tag: 'Mechanism · L4 Load Balancing',
          fragments: 0,
          takeaway:
            'Equal-Cost Multi-Path (ECMP) + naive modulo hashing breaks most active TCP flows whenever a backend or mux joins/leaves; Maglev’s prime-length lookup table preserves > 99% of flow mappings in O(1) time.',
          visual: (
            <CodeWalkthrough
              title="Google Maglev Lookup Table Construction (Toy Prime M = 7)"
              filename="maglev_table.py"
              language="python"
              code={MAGLEV_PYTHON_CODE}
              steps={[
                {
                  title: 'Why Naive ECMP Modulo Fails (hash % N)',
                  lines: [1, 2, 3],
                  tag: 'Failure Mode',
                  explanation:
                    'Border routers spread packets across L4 muxes via Equal-Cost Multi-Path (ECMP) hashing. If a mux assigns backends via hash(5-tuple) % N and N changes from 3 to 4, roughly 75% of keys change buckets—sending established TCP packets to backends that have no socket state (RST!).',
                },
                {
                  title: 'Dual-Hash Permutation Streams per Backend',
                  lines: [4, 5, 6, 7, 8, 9],
                  tag: 'Permutation',
                  explanation:
                    'Each backend generates a full permutation of [0 .. M-1] using c = (offset + j * skip) mod M where M is prime (65537 in production). Because M is prime and 1 <= skip < M, gcd(skip, M) = 1 guarantees every slot is visited exactly once.',
                },
                {
                  title: 'Round-Robin Slot Claiming Guarantees Balance',
                  lines: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
                  tag: 'Minimal Disruption',
                  explanation:
                    'Backends take turns claiming their highest-ranked unclaimed slot until all M slots are filled. Every backend gets M/N ± 1 slots (near-perfect uniformity), and removing one backend reassigns only ~1/N of slots while leaving other flows untouched!',
                },
                {
                  title: 'O(1) Dataplane Packet Lookup',
                  lines: [23],
                  tag: 'Line Rate',
                  explanation:
                    'On every packet, the dataplane computes idx = hash(5-tuple) % M and reads table[idx] in a single L1/L2 cache array read—no binary search over virtual ring nodes, supporting 10M+ PPS per core (Eisenbud et al., NSDI 2016).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Classic consistent hashing rings require <code>O(log(N · V))</code> binary search across{' '}
                <code>V = 100–200</code> virtual nodes per backend, causing pointer-chasing cache misses at 10+ Mpps.
                Google’s Maglev trades a few milliseconds of control-plane table generation for a flat{' '}
                <code>65,537</code>-entry array lookup in the fast path, paired with a small local connection-tracking
                table so even the <code>~1/N</code> disrupted flows stay sticky until closed.
              </p>
            </>
          ),
          terms: ['Equal-Cost Multi-Path (ECMP)', 'Maglev Consistent Hashing'],
          references: [
            {
              label: 'Maglev: A Fast and Reliable Software Network Load Balancer',
              authors: 'Eisenbud et al., Google',
              venue: 'USENIX NSDI',
              year: 2016,
            },
          ],
        },
        {
          id: 'direct-server-return-dsr-mechanics',
          title: 'Direct Server Return (DSR): Asymmetric Encapsulation at Line Rate',
          subtitle:
            'Offloading 10:1 to 50:1 response bandwidth from the load balancer fleet via GRE / Geneve encapsulation and loopback VIP aliasing',
          tag: 'Mechanism · Packet Path',
          fragments: 0,
          takeaway:
            'Direct Server Return (DSR) encapsulates small ingress requests (Client → VIP) to the chosen backend, which decapsulates, binds VIP on loopback, and transmits heavy egress directly via the default gateway.',
          visual: (
            <SequenceDiagram
              title="Direct Server Return (DSR) Packet Lifecycle (Asymmetric Path)"
              actors={[
                { id: 'cli', label: 'Client', sublabel: '198.51.100.4' },
                { id: 'mux', label: 'L4 Mux (Maglev)', sublabel: 'ECMP VIP: 203.0.113.10' },
                { id: 'be', label: 'Backend Host', sublabel: 'lo: 203.0.113.10 (ARP off)' },
                { id: 'gw', label: 'VPC / ToR Gateway', sublabel: 'Direct Return Path' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'mux',
                  label: '1. TCP SYN / HTTP GET (400 B)',
                  detail: 'Inner packet: src=198.51.100.4, dst=VIP (203.0.113.10:443).',
                  kind: 'normal',
                },
                {
                  from: 'mux',
                  to: 'be',
                  label: '2. GRE / Geneve Encap (+24 B)',
                  detail: 'Maglev hashes 5-tuple → Backend 2; wraps outer IP (mux → Backend_IP) around untouched inner packet.',
                  cost: '+24 B header',
                  kind: 'normal',
                },
                {
                  from: 'be',
                  to: 'be',
                  label: '3. Decap & Loopback VIP Match',
                  detail: 'Kernel strips outer GRE header, matches dst=VIP on lo (with arp_ignore=1), and sees real client IP!',
                  kind: 'normal',
                },
                {
                  from: 'be',
                  to: 'gw',
                  label: '4. Direct Egress (50 MB Video)',
                  detail: 'Backend sends TCP payload directly to gateway: src=VIP, dst=198.51.100.4 (bypasses L4 Mux!).',
                  cost: '0 B at LB',
                  kind: 'return',
                },
                {
                  from: 'gw',
                  to: 'cli',
                  label: '5. Asymmetric Return Delivered',
                  detail: 'Client receives packets from VIP:443 seamlessly; L4 Mux handles 0% of egress bytes.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why not L2 MAC-rewrite DSR?</strong> Older on-premise DSR rewrote destination MAC addresses on the
                same L2 broadcast domain. Cloud VPCs and modern leaf-spine datacenters are L3-routed overlays, so
                modern DSR (Meta Katran, Google Maglev, Cloudflare Unimog) uses L3{' '}
                <strong>Generic Routing Encapsulation (GRE)</strong> or <strong>IP-in-IP / Geneve</strong> tunneling
                across racks and subnets.
              </p>
              <p>
                <strong>Critical Operational Detail:</strong> GRE adds 24 bytes of outer IP + GRE header. Set backend
                application Maximum Segment Size (MSS) clamping or Maximum Transmission Unit (MTU) accounting (e.g.,{' '}
                <code>1500 - 24 = 1476 B</code> or jumbo <code>9000 B</code> underlay) to prevent silent fragmentation or
                PMTUD blackholes!
              </p>
            </>
          ),
          terms: ['Direct Server Return (DSR)'],
          references: [
            {
              label: 'Katran: A High Performance Layer 4 Load Balancer (XDP + IP-in-IP DSR)',
              authors: 'Facebook / Meta Engineering',
              venue: 'Open-Source Production Design',
              year: 2018,
            },
          ],
        },
        {
          id: 'global-traffic-anycast-vs-geodns',
          title: 'Global Traffic Management: BGP Anycast vs. GeoDNS TTLs',
          subtitle:
            'Steering users to the nearest healthy Edge Point of Presence (POP) using internet routing tables versus authoritative DNS records',
          tag: 'Mechanism · Global Routing',
          fragments: 2,
          takeaway:
            'BGP Anycast routes packets to the topologically closest POP in seconds with zero DNS TTL lag, whereas GeoDNS controls per-region traffic percentages cleanly at the mercy of recursive resolver TTL caching.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AnycastVsGeoDnsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Anycast BGP: Fast Convergence + Stateless Risk
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Withdrawing a Border Gateway Protocol (<strong>BGP</strong>) announcement from an impaired Edge
                      POP reroutes packets across Autonomous Systems (<strong>AS</strong>) in seconds. However, if a
                      mid-flow BGP path flips from POP A to POP B, stateful TCP connections reset unless POPs share flow
                      state or terminate TCP only behind a stable unicast VIP.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      GeoDNS: Weighted Control + Resolver Lag
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      GeoDNS (using EDNS Client Subnet, <code>ECS</code>) lets operators shift 10% → 100% of a region’s
                      traffic to a healthy Region without touching BGP. The tradeoff: Domain Name System (
                      <strong>DNS</strong>) Time-to-Live (<strong>TTL</strong>, typically 30–60 s) delays failover, and
                      stubborn Internet Service Provider (<strong>ISP</strong>) resolvers sometimes cache records beyond
                      TTL.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Real-World Hybrid Pattern:</strong> Major clouds and CDNs combine both! Cloudflare and AWS
              CloudFront run <strong>BGP Anycast</strong> at the outer Edge POP tier (absorbing DDoS and terminating TLS
              within ~15–25 ms Round-Trip Time of the user), and then route over private backbone tunnels or{' '}
              <strong>GeoDNS/weighted regional endpoints</strong> to reach regional origin ALBs.
            </p>
          ),
          terms: ['BGP Anycast'],
          references: [
            {
              label: 'Unimog: Cloudflare’s Edge Load Balancer (Anycast + L4/L7 Architecture)',
              authors: 'Cloudflare Systems Engineering',
              venue: 'Cloudflare Blog / Architecture',
              year: 2020,
            },
          ],
        },
        {
          id: 'cdn-cache-key-and-origin-shielding',
          title: 'CDN Edge POPs: Cache-Key Normalization & Origin Shield Amplification',
          subtitle:
            'Deriving why unnormalized query strings and unshielded POP misses multiply origin load by P×—and how Request Collapsing + Origin Shielding flatten it to 1×',
          tag: 'Mechanism · Edge Caching Math',
          fragments: 0,
          takeaway:
            'Strip non-semantic tracking query parameters from CDN cache keys and pair Edge Request Collapsing (singleflight) with a regional Origin Shield to bound origin misses to O(1) per object TTL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Origin Request Amplification Under P Global Edge POPs (Without vs. With Origin Shield)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Naive Edge Key Fragmentation (Query-Param Cache Bust)',
                    tex: 'K_{\\text{bad}} = \\text{hash}(\\text{Host} + \\text{Path} + \\text{Query}_{\\text{raw}}) \\implies U_{\\text{keys}} \\approx N_{\\text{clicks}}',
                    note: 'Including ?utm_source=... or ?fbclid=... makes every viral user hit a unique key, collapsing hit ratio toward 0%.',
                  },
                  {
                    label: 'Normalized Cache Key + Concurrent Misses Across P POPs',
                    tex: 'K_{\\text{norm}} = \\text{hash}(\\text{Host} + \\text{Path} + \\text{Allowlist}(\\text{Query})), \\quad Q_{\\text{origin, raw}} = P \\cdot C_{\\text{pop}}',
                    note: 'With P = 300 Edge POPs and C_pop = 20 concurrent misses per POP during cold expiry, 6,000 duplicate fetches hit the origin!',
                  },
                  {
                    label: 'Edge Request Collapsing (Singleflight per POP)',
                    tex: 'Q_{\\text{collapsed}} = P \\cdot 1 = 300 \\text{ fetches}',
                    note: 'Each Edge POP coalesces C_pop concurrent misses for the same normalized key into 1 upstream request, cutting origin QPS by 20×.',
                  },
                  {
                    label: 'Origin Shield Tier + Stale-While-Revalidate (SWR)',
                    tex: 'Q_{\\text{shielded}} = 1 \\text{ fetch per TTL} \\quad (300\\times \\text{ reduction vs. unshielded POPs})',
                    note: 'All 300 Edge POPs route misses through 1 designated Origin Shield POP near the origin, turning 300 misses into 1 origin fetch.',
                  },
                ]}
              />
              <Callout kind="production" title="Watch the Vary: * and Cookie Cache-Bust Traps">
                Even with query normalization, sending <code>Vary: User-Agent</code> (thousands of browser strings) or
                setting <code>Cache-Control: private</code> / unstripped <code>Set-Cookie</code> headers forces CDNs to
                bypass caching or shard cache slots by every client header variant.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>Worked Sizing Example:</strong> A 5 MiB product catalog JSON expires every 60 s under 15,000
              Queries Per Second (QPS) spread across <code>P = 200</code> Edge POPs. Without coalescing or Shield, a
              500 ms origin fetch window leaks <code>15,000 × 0.5 = 7,500</code> requests (<code>37.5 GiB/s</code> egress
              spike!) into the origin. With Edge Request Collapsing + Origin Shield, exactly <strong>1</strong> fetch (
              <code>5 MiB</code>) hits the origin—while <code>stale-while-revalidate=30</code> hides even that single 500
              ms fetch behind stale cache hits!
            </p>
          ),
          terms: ['Origin Shield'],
          references: [
            {
              label: 'RFC 5861: HTTP Cache-Control Extensions for Stale Content (stale-while-revalidate)',
              authors: 'Nottingham, IETF',
              venue: 'IETF Informational RFC',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-maglev-dsr-cdn',
          title: 'Diagnostic Check: Maglev, Direct Server Return & CDN Shielding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Maglev stabilizes L4 backend selection, DSR bypasses the LB on heavy egress, and Origin Shielding + cache-key normalization collapse global POP misses into a single origin fetch.',
          visual: (
            <CheckQuestion
              scenario="A media platform streams 80 Gbps of 4K video segments through an Edge CDN (250 global POPs) backed by a regional L4 Maglev/Katran load balancer using GRE Direct Server Return (DSR). During a live sports final, an editorial tool appends a unique ?preview_token=UUID to public segment URLs, and Origin Shield is disabled."
              prompt="Which failure occurs FIRST, and what is the primary mechanism that stops the origin collapse?"
              options={[
                {
                  id: 'a',
                  label: 'Maglev’s O(1) table overflows 65,537 entries; fix by switching from DSR to L7 TLS termination on the L4 mux.',
                  detail: 'DSR fails when egress exceeds 10 Gbps per backend.',
                },
                {
                  id: 'b',
                  label: 'GRE encapsulation breaks BGP Anycast convergence; fix by raising GeoDNS TTL to 3,600 seconds.',
                  detail: 'BGP Anycast cannot announce a VIP prefix across more than 50 Edge POPs.',
                },
                {
                  id: 'c',
                  label: 'Unique query tokens bust CDN Edge cache keys across all 250 POPs simultaneously; fix by stripping non-semantic query parameters from the cache key and enabling Request Collapsing + Origin Shield.',
                  detail: 'Even with DSR protecting the LB egress path, origin storage/API servers drown under 250-POP cache misses.',
                },
                {
                  id: 'd',
                  label: 'Backend loopback VIPs cause ARP storms across the public internet; fix by disabling TCP keepalives.',
                  detail: 'Loopback interfaces broadcast ARP replies through GRE tunnels.',
                },
              ]}
              correctId="c"
              explanation="While Maglev + GRE DSR efficiently scales the regional L4 tier (keeping 80 Gbps egress off the LB muxes), appending unique ?preview_token=UUID parameters fragments the CDN cache key so nearly every request misses at all 250 Edge POPs. Stripping tracking/irrelevant query parameters from the cache key restores hit ratio, while Request Collapsing + Origin Shield ensures cold misses coalesce into O(1) origin fetches."
            />
          ),
          notes: (
            <p>
              With L4/L7 load balancing and global edge caching clear, Topic 4.2 examines how private VPCs interconnect
              securely and how modern Kubernetes Service Meshes trade off sidecar TCP overhead against eBPF and Ambient
              architectures.
            </p>
          ),
        },
      ],
    },
  ],
};
