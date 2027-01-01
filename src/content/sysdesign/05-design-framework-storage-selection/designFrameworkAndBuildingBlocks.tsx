import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function SevenStepLoopSvg() {
  const steps = [
    { num: '1', label: 'Clarify FR & NFR', sub: 'Scope & Targets', x: 18, y: 26, tone: 'accent' },
    { num: '2', label: 'Scale BOE', sub: 'Req/s, GB, Net', x: 134, y: 26, tone: 'accent' },
    { num: '3', label: 'Core APIs', sub: 'Contracts, Errors', x: 250, y: 26, tone: 'teal' },
    { num: '4', label: 'Data & Access', sub: 'Schema, Indexes', x: 366, y: 26, tone: 'teal' },
    { num: '5', label: 'Architecture', sub: 'Boxes & Data Flow', x: 482, y: 26, tone: 'ok' },
    { num: '6', label: 'Deep Dives', sub: 'Hot Keys, Tail', x: 598, y: 26, tone: 'purple' },
    { num: '7', label: 'Failure Modes', sub: 'Failover & Alerts', x: 714, y: 26, tone: 'warn' },
  ];

  const toneFill: Record<string, string> = {
    accent: 'var(--accent-soft)',
    teal: 'var(--teal-soft)',
    ok: 'var(--ok-soft)',
    purple: 'var(--purple-soft)',
    warn: 'var(--warn-soft)',
  };
  const toneStroke: Record<string, string> = {
    accent: 'var(--accent)',
    teal: 'var(--teal)',
    ok: 'var(--ok)',
    purple: 'var(--purple)',
    warn: 'var(--warn)',
  };

  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Seven-step Staff System Design loop from Requirements and Back-of-the-Envelope sizing through APIs, Data Model, Architecture, Deep Dives, and Failure Modes with iterative feedback"
    >
      <defs>
        <marker id="sysd05-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
        <marker id="sysd05-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {steps.map((s, idx) => (
        <g key={s.num}>
          <rect
            x={s.x}
            y={s.y}
            width="106"
            height="86"
            rx="9"
            fill={toneFill[s.tone]}
            stroke={toneStroke[s.tone]}
            strokeWidth="1.6"
          />
          <circle cx={s.x + 18} cy={s.y + 20} r="11" fill={toneStroke[s.tone]} />
          <text
            x={s.x + 18}
            y={s.y + 24}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="#ffffff"
          >
            {s.num}
          </text>
          <text x={s.x + 53} y={s.y + 50} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {s.label}
          </text>
          <text x={s.x + 53} y={s.y + 68} textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
            {s.sub}
          </text>

          {idx < steps.length - 1 && (
            <line
              x1={s.x + 106}
              y1={s.y + 43}
              x2={s.x + 116}
              y2={s.y + 43}
              stroke="var(--border-strong)"
              strokeWidth="1.8"
              markerEnd="url(#sysd05-arr)"
            />
          )}
        </g>
      ))}

      {/* Iterative Feedback Loop from Step 6/7 back to Step 4 */}
      <path
        d="M 651 112 L 651 152 L 419 152 L 419 117"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
        markerEnd="url(#sysd05-arr-p)"
      />
      <rect x="430" y="138" width="210" height="24" rx="12" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="535" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Bottleneck revises schema / topology
      </text>

      {/* Time budget strip */}
      <text x="18" y="182" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        45-min Review Budget: Steps 1–2 (6 min) · Steps 3–4 (9 min) · Step 5 (10 min) · Steps 6–7 (20 min)
      </text>
    </svg>
  );
}

function SingleServerCeilingSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Progression from a single server handling 100 requests per second to hitting four physical bottlenecks at 50,000 requests per second: CPU/connection saturation, disk and memory limits, network egress bandwidth, and Single Point of Failure"
    >
      <defs>
        <marker id="sysd05-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Single Server Happy Path */}
      <rect x="16" y="14" width="290" height="178" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="161" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Day 1: One Machine Handles Everything
      </text>
      <text x="161" y="53" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        100 Requests/sec · 50 GB data · 10 ms P50
      </text>
      <rect x="34" y="68" width="254" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="161" y="89" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text)">
        Web App Process (16 cores, 64 GB RAM)
      </text>
      <rect x="34" y="110" width="254" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="161" y="131" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text)">
        Local Database on 1 NVMe SSD
      </text>
      <text x="161" y="172" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">
        Simple, zero network hops, cheap!
      </text>

      {/* Arrow */}
      <line x1="306" y1="103" x2="352" y2="103" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#sysd05-s1-arr)" />
      <text x="329" y="92" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        500× growth
      </text>

      {/* Right: Four Physical Ceilings at 50,000 RPS */}
      <rect x="358" y="14" width="466" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="591" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Day 365: Four Physical Walls at 50,000 RPS &amp; 10 TB
      </text>
      <text x="591" y="53" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        One box cannot scale compute, storage, bandwidth, and availability forever
      </text>

      <rect x="374" y="66" width="212" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="480" y="85" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        1. CPU &amp; Socket Limit
      </text>
      <text x="480" y="102" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        16 cores + TLS saturate at ~5k RPS
      </text>

      <rect x="596" y="66" width="212" height="52" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="702" y="85" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        2. RAM &amp; Disk I/O Wall
      </text>
      <text x="702" y="102" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        10 TB data spills out of 64 GB RAM
      </text>

      <rect x="374" y="126" width="212" height="52" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="480" y="145" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        3. Network Card Ceiling
      </text>
      <text x="480" y="162" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        50k × 20 KB × 8 = 8 Gbps egress
      </text>

      <rect x="596" y="126" width="212" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="702" y="145" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        4. Single Point of Failure
      </text>
      <text x="702" y="162" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        1 power/disk fault = 100% outage
      </text>
    </svg>
  );
}

function EdgeDnsAnycastCdnSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Client request flow through Recursive Domain Name System Resolver, Authoritative GeoDNS, Border Gateway Protocol Anycast Virtual IP, Content Delivery Network Edge Point of Presence, and Origin Shield"
    >
      <defs>
        <marker id="sysd05-edge-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sysd05-edge-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Control Plane (Top): DNS Resolution */}
      <rect x="16" y="14" width="808" height="78" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="30" y="34" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        A. Resolution Plane — Domain Name System (DNS) Lookup (Cached for Time-To-Live TTL)
      </text>

      <rect x="30" y="44" width="142" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="101" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Browser / Client Stub
      </text>

      <line x1="172" y1="62" x2="216" y2="62" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-edge-arr)" />

      <rect x="222" y="44" width="176" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="310" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Recursive DNS Resolver
      </text>

      <line x1="398" y1="62" x2="442" y2="62" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-edge-arr)" />

      <rect x="448" y="44" width="186" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="541" y="66" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        GeoDNS / Authoritative Server
      </text>

      <line x1="634" y1="62" x2="674" y2="62" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-edge-arr)" />

      <rect x="680" y="44" width="130" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="745" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Anycast Virtual IP
      </text>
      <text x="745" y="73" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        TTL = 30–300 s
      </text>

      {/* Data Plane (Bottom): BGP Anycast -> CDN PoP -> Origin Shield -> Origin */}
      <rect x="16" y="106" width="808" height="98" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="30" y="126" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. Data Plane — Border Gateway Protocol (BGP) Anycast → Content Delivery Network (CDN)
      </text>

      <rect x="30" y="138" width="174" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="117" y="159" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Point of Presence (PoP)
      </text>
      <text x="117" y="176" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        TLS edge cache (5–15 ms)
      </text>

      <line x1="204" y1="164" x2="254" y2="164" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#sysd05-edge-ok)" />
      <text x="229" y="156" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Miss
      </text>

      <rect x="260" y="138" width="196" height="52" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="358" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Origin Shield (Regional L2)
      </text>
      <text x="358" y="176" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Collapses PoP misses 100:1
      </text>

      <line x1="456" y1="164" x2="506" y2="164" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-edge-arr)" />
      <text x="481" y="156" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1-Hit
      </text>

      <rect x="512" y="138" width="298" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="661" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Origin Load Balancer &amp; Compute Cluster
      </text>
      <text x="661" y="176" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Only (1 − CacheHitRatio) × Requests/sec hits origin
      </text>
    </svg>
  );
}

function L4VsL7LoadBalancerSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Layer 4 Transport Load Balancer with Direct Server Return versus Layer 7 Application Reverse Proxy terminating TLS and inspecting HTTP"
    >
      <defs>
        <marker id="sysd05-lb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sysd05-lb-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: L4 Transport LB + DSR */}
      <rect x="14" y="12" width="398" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="28" y="34" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. Layer 4 (L4) Transport LB + Direct Server Return
      </text>
      <text x="28" y="51" fontSize="9" fill="var(--text-muted)">
        Forwards TCP/UDP 5-tuple packets; no TLS termination or HTTP parsing
      </text>

      <rect x="28" y="72" width="76" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="66" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Client
      </text>

      <line x1="104" y1="86" x2="152" y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-lb-arr)" />
      <rect x="158" y="66" width="108" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="212" y="88" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        L4 Hash LB
      </text>
      <text x="212" y="105" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Maglev / IPVS
      </text>

      <line x1="266" y1="86" x2="310" y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-lb-arr)" />
      <rect x="316" y="66" width="82" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="357" y="89" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Backend
      </text>
      <text x="357" y="105" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Owns TLS
      </text>

      {/* Direct Server Return arrow back to Client */}
      <path
        d="M 357 120 L 357 148 L 66 148 L 66 122"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
        markerEnd="url(#sysd05-lb-ok)"
      />
      <rect x="102" y="136" width="222" height="22" rx="11" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="213" y="151" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Direct Server Return (bypasses L4 LB)
      </text>

      <text x="30" y="186" fontSize="9.2" fill="var(--text-secondary)">
        10M+ packets/s/node · Ideal front door for L7 Proxies &amp; video egress
      </text>

      {/* Right: L7 Application Reverse Proxy / LB */}
      <rect x="428" y="12" width="398" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="444" y="34" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Layer 7 (L7) Application Reverse Proxy / LB
      </text>
      <text x="444" y="51" fontSize="9.2" fill="var(--text-muted)">
        Terminates TLS &amp; HTTP; routes by URI, header, token &amp; retries
      </text>

      <rect x="442" y="76" width="66" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="475" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Client
      </text>

      <line x1="508" y1="98" x2="544" y2="98" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-lb-arr)" />
      <rect x="550" y="68" width="122" height="60" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="611" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        L7 Proxy (Envoy)
      </text>
      <text x="611" y="105" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        TLS + Auth + Pool
      </text>
      <text x="611" y="119" textAnchor="middle" fontSize="8.4" fill="var(--purple)">
        2 TCP conns (in/out)
      </text>

      <line x1="672" y1="84" x2="714" y2="74" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sysd05-lb-arr)" />
      <line x1="672" y1="112" x2="714" y2="124" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sysd05-lb-arr)" />

      <rect x="720" y="58" width="92" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="766" y="78" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        /api/orders
      </text>

      <rect x="720" y="108" width="92" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="766" y="128" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        /v1/search
      </text>

      <text x="442" y="168" fontSize="8.7" fill="var(--text-secondary)">
        Buffers slow mobile clients · Enforces rate limits, breakers &amp; firewall
      </text>
      <text x="444" y="186" fontSize="9.4" fill="var(--text-muted)">
        Production pattern: L4 Anycast/Maglev → L7 Envoy fleet → Stateless App
      </text>
    </svg>
  );
}

function StatelessTierAndCacheSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Stateless application servers scaling horizontally by storing session state in Redis cache and connection-pooled Primary plus Read Replicas"
    >
      <defs>
        <marker id="sysd05-tier-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sysd05-tier-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Tier 1: L7 LB */}
      <rect x="18" y="64" width="112" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="74" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Layer 7 (L7) LB
      </text>
      <text x="74" y="114" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Any node works
      </text>

      {/* Tier 2: Stateless App Nodes */}
      <rect x="172" y="16" width="212" height="174" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="278" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Stateless Application Tier
      </text>
      <rect x="190" y="48" width="176" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="278" y="70" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        App Pod 1 (ephemeral memory)
      </text>
      <rect x="190" y="92" width="176" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="278" y="114" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        App Pod 2 (ephemeral memory)
      </text>
      <rect x="190" y="136" width="176" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="278" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        App Pod N (autoscales 0→K)
      </text>

      <line x1="130" y1="100" x2="170" y2="100" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-tier-arr)" />

      {/* Tier 3: Cache & Pooler */}
      <rect x="428" y="18" width="168" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="512" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Distributed Cache (Redis)
      </text>
      <text x="512" y="60" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Sessions, hot keys (&lt; 1 ms)
      </text>
      <text x="512" y="76" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Look-aside on cache miss
      </text>

      <rect x="428" y="112" width="168" height="72" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="512" y="136" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Conn Pooler (PgBouncer)
      </text>
      <text x="512" y="154" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        10,000 app conns → 200 DB
      </text>
      <text x="512" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Splits R/W SQL statements
      </text>

      <line x1="384" y1="74" x2="424" y2="56" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-tier-arr)" />
      <line x1="384" y1="128" x2="424" y2="146" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-tier-arr)" />

      {/* Tier 4: Primary & Read Replicas */}
      <rect x="642" y="18" width="180" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="732" y="42" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Primary DB (Read + Write)
      </text>
      <text x="732" y="60" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Write-Ahead Log (WAL) + ACID
      </text>
      <text x="732" y="76" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Critical reads + all writes
      </text>

      <rect x="642" y="112" width="180" height="72" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="732" y="136" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Read Replicas (Read-Only)
      </text>
      <text x="732" y="154" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Async WAL lag ~10–100 ms
      </text>
      <text x="732" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Offloads heavy analytical/feed reads
      </text>

      <line x1="596" y1="132" x2="638" y2="66" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sysd05-tier-arr)" />
      <line x1="596" y1="154" x2="638" y2="154" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sysd05-tier-arr)" />
      <line x1="732" y1="90" x2="732" y2="108" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#sysd05-tier-warn)" />
      <text x="742" y="104" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        WAL
      </text>
    </svg>
  );
}

export const designFrameworkAndBuildingBlocksTopic: Topic = {
  id: 'design-framework-building-blocks',
  number: '1.1',
  title: 'The 7-Step Staff Design Loop & Core Infrastructure Building Blocks',
  summary:
    'Master the structured 7-step Staff/Principal System Design loop (Requirements, Back-of-the-Envelope scale math, APIs, Data Model, Architecture, Bottlenecks, Failure Modes) and trace packets end-to-end across DNS, CDN, Reverse Proxies, L4/L7 Load Balancers, Stateless Tiers, Caches, and Read Replicas.',
  status: 'ready',
  sections: [
    {
      id: 'seven-step-staff-design-loop',
      number: '1.1.1',
      title: 'The 7-Step Staff/Principal System Design Loop',
      depth: 'concept',
      prerequisites: [],
      summary:
        'Replace ad-hoc box-drawing with a disciplined 7-step engineering loop that derives APIs, data models, topology, bottleneck fixes, and failure recovery directly from quantified requirements.',
      terms: [
        'Functional Requirements (FR)',
        'Non-Functional Requirements (NFR)',
        'Back-of-the-Envelope (BOE)',
        'Application Programming Interface (API)',
        'Single Point of Failure (SPOF)',
        'Recovery Time Objective (RTO)',
        'Recovery Point Objective (RPO)',
      ],
      slides: [
        {
          id: 'single-server-bottleneck-and-vocabulary',
          title: 'Why One Server Breaks: Physical Limits & Vocabulary Primer',
          subtitle:
            'Building system design from zero assumptions—starting from a single machine’s CPU, RAM, disk, and network ceilings',
          tag: 'Concept · First Principles On-Ramp',
          fragments: 3,
          takeaway:
            'Every distributed architecture exists to overcome a physical limit on one box—compute speed, memory/disk capacity, network bandwidth, or Single Point of Failure risk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SingleServerCeilingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Traffic &amp; Tail Latency Terms</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>DAU</strong> (Daily Active Users) drives <strong>RPS</strong> (Requests Per Second) or{' '}
                      <strong>QPS</strong> (Queries Per Second): e.g., <code>1M requests/day ≈ 12 RPS</code>.{' '}
                      <strong>P50</strong> is the median latency (50% faster); <strong>P99</strong> is the 99th
                      percentile (99 of 100 calls beat it, 1 in 100 is slower).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Availability &amp; Recovery Targets</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <strong>Single Point of Failure (SPOF)</strong> is any component whose crash stops the whole
                      app. <strong>RPO</strong> (Recovery Point Objective) is max tolerable data loss (e.g.,{' '}
                      <code>0 s</code>); <strong>RTO</strong> (Recovery Time Objective) is max downtime to restore
                      service (e.g., <code>30 s</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Safe Retries &amp; Overload Control
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An operation is <strong>Idempotent</strong> if repeating the exact same request causes only one
                      side effect (e.g., charging a card once on retry). <strong>Backpressure</strong> is signaling
                      or rejecting excess callers early when queues fill up so latency stays bounded.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read this diagram:</strong> Look at the left green box first. On Day 1, a startup runs
                both its web application and its database on <em>one machine</em> (say, 16 CPU cores, 64 GB of RAM, and
                one fast NVMe Solid-State Drive). At <code>100 RPS</code>, every request finishes in <code>10 ms</code>{' '}
                with zero network hops between app and database.
              </p>
              <p>
                Now follow the orange <code>500× growth</code> arrow to the right red panel (<code>50,000 RPS</code> and{' '}
                <code>10 TB</code> of stored rows). Four independent physical walls break that single machine:
              </p>
              <ul>
                <li>
                  <strong>1. CPU &amp; Socket Limit:</strong> TLS encryption and JSON parsing saturate 16 CPU cores
                  around a few thousand RPS, leaving queued requests waiting.
                </li>
                <li>
                  <strong>2. RAM &amp; Disk I/O Wall:</strong> Once active data outgrows 64 GB of RAM, reads spill onto
                  disk, turning microsecond memory lookups into slower storage I/O.
                </li>
                <li>
                  <strong>3. Network Card Ceiling:</strong> Sending <code>50,000 × 20 KB</code> per second equals{' '}
                  <code>1 GB/s = 8 Gigabits/sec (Gbps)</code>—saturating a standard 10 Gbps network card.
                </li>
                <li>
                  <strong>4. Single Point of Failure (SPOF):</strong> Even if traffic were low, one failed power supply
                  or bad disk takes down 100% of users until repaired.
                </li>
              </ul>
              <Callout kind="invariant" title="Start Simple, Split Only When Numbers Force You">
                Never add distributed databases, caches, or message queues out of habit. Keep the plain-English
                vocabulary in the three cards below at hand—every box we add in this course exists strictly to break one
                of these four physical ceilings.
              </Callout>
            </>
          ),
        },
        {
          id: 'seven-step-loop-overview',
          title: 'The 7-Step Staff/Principal System Design Loop',
          subtitle:
            'Every architecture decision traces back to explicit Functional Requirements (FR), Non-Functional Requirements (NFR), and Back-of-the-Envelope (BOE) bounds',
          tag: 'Concept · Design Framework',
          fragments: 3,
          takeaway:
            'Never draw a database or cache until Steps 1–4 lock in the exact workload constraints, data invariants, and access patterns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SevenStepLoopSvg />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Steps 1–2: Constraints &amp; BOE</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Pin down core actors, read/write ratio, peak Requests Per Second (RPS), 5-year storage bytes,
                      and Service Level Objectives (SLOs) like <code>P99 &lt; 50 ms</code> before naming any technology.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Steps 3–5: Contracts &amp; Topology</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Define idempotent Application Programming Interfaces (APIs), list concrete query access patterns,
                      choose storage engines from those queries, and wire the happy-path data flow.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Steps 6–7: Deep Dives &amp; Failures
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Spend ~45% of your design review on hot partitions, tail latency, Single Points of Failure (SPOFs),
                      Recovery Point/Time Objectives (RPO/RTO), and backpressure.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the diagram above:</strong> Read the seven boxes from left to right as a
                strict dependency chain—never draw Step 5 (Architecture boxes) until Steps 1–4 lock in the math:
              </p>
              <ul>
                <li>
                  <strong>Boxes 1–2 (Clarify FR &amp; NFR → Scale BOE):</strong> Separate <em>Functional Requirements</em>{' '}
                  (3–4 core user actions) from <em>Non-Functional Requirements</em> (latency P99, consistency, RPO/RTO).
                  Then run Back-of-the-Envelope (BOE) arithmetic to turn DAU into average/peak RPS, network Gbps, RAM,
                  and 5-year disk bytes.
                </li>
                <li>
                  <strong>Boxes 3–4 (Core APIs → Data &amp; Access):</strong> Write exact HTTP/RPC endpoints and list
                  every query pattern your database must answer <em>before</em> picking a database family.
                </li>
                <li>
                  <strong>Box 5 (Architecture):</strong> Wire the minimal happy-path boxes (Edge LB → Stateless App →
                  Cache/Database) that satisfy Steps 1–4.
                </li>
                <li>
                  <strong>Boxes 6–7 &amp; the Purple Feedback Loop:</strong> Spend ~45% of your review (the bottom time
                  strip) probing hot keys, tail latency, SPOFs, and failovers. Notice the dashed purple arrow from{' '}
                  <strong>Step 6 back to Step 4</strong>: if your deep dive uncovers a 200K write/s hot key, loop back
                  and fix your partition key or topology rather than patching around a broken design.
                </li>
              </ul>
              <Callout kind="invariant" title="Constraint-Satisfaction First">
                Staff and Principal engineers treat system design as a quantitative proof: every cache, replica, or
                queue in Box 5 must point back to a specific number in Box 2 or a query in Box 4.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (Ch. 1: Reliable, Scalable, and Maintainable Applications)',
              authors: 'Kleppmann, M.',
              venue: "O'Reilly Media",
              year: 2017,
            },
            {
              label: 'Site Reliability Engineering: How Google Runs Production Systems',
              authors: 'Beyer, B., Jones, C., Petoff, J. & Murphy, N. R.',
              venue: "O'Reilly Media",
              year: 2016,
            },
          ],
        },
        {
          id: 'worked-7-step-link-shortener',
          title: 'Worked 7-Step Trace: Multi-Tenant Link Shortener at 100M DAU',
          subtitle:
            'Walking every step from raw Daily Active Users (DAU) to partition keys, cache hit ratios, and zero-downtime failover',
          tag: 'Mechanism · End-to-End Walkthrough',
          fragments: 0,
          takeaway:
            'Concrete numbers at Steps 1–2 immediately dictate a 7-char Base62 keyspace (3.52T codes), a Redis edge cache for 11.5K–35K read RPS, and 1.8 TB of primary storage.',
          visual: (
            <StateTrace
              title="7-Step Design Trace: Enterprise Link Shortener (100M DAU)"
              columns={['Step & Artifact', 'Concrete Specification / Calculation', 'Architectural Implication']}
              steps={[
                {
                  label: '1. FR & NFR',
                  summary:
                    'Lock down 2 core Functional Requirements (FR) and strict Non-Functional Requirements (NFR) before sizing.',
                  state: {
                    'FR-1 Create': 'POST /v1/links (long_url, custom_alias?, ttl) → 201 short_url',
                    'FR-2 Redirect': 'GET /{code} → Hypertext Transfer Protocol (HTTP) 302 Location',
                    'NFR Latency': 'Redirect 99th-percentile (P99) ≤ 25 ms global; Create ≤ 150 ms',
                    'NFR Consistency': 'Create is Read-Your-Own-Writes; Redirect tolerates &lt; 1 s lag',
                  },
                },
                {
                  label: '2. Scale BOE',
                  summary:
                    'Assume 100M new links/month (~38/s avg) and 1B redirects/day (10:1–30:1 skew).',
                  state: {
                    'Write RPS': '100M / 2.6×10⁶ s ≈ 38 RPS avg · 1,150 RPS peak (burst campaigns)',
                    'Read RPS': '1B / 86,400 s ≈ 11,574 RPS avg · 34,700 RPS peak (3× diurnal)',
                    '5-Yr Storage': '100M × 60 mo × 300 B/row = 1.8 TB raw (×3 replicas = 5.4 TB)',
                    'Namespace': '7 Base62 chars = 62⁷ ≈ 3.52 × 10¹² codes (586× headroom for 6B rows)',
                  },
                },
                {
                  label: '3. Core APIs',
                  summary:
                    'Specify idempotency, status codes, and payload caps on the boundary.',
                  state: {
                    'Create API': 'POST /v1/links + Idempotency-Key header → 201 { short_url, id }',
                    'Redirect API': 'GET /{code} → 302 Found + Cache-Control: private, max-age=60',
                    'Abuse Guard': 'Validate URL scheme (https only), max 2,048 B, token-bucket limit',
                    'Analytics': 'Async fire-and-forget click event to append-only stream (off critical path)',
                  },
                },
                {
                  label: '4. Data & Access',
                  summary:
                    'Select storage directly from the two access patterns.',
                  state: {
                    'Primary Access': 'Exact point lookup: code → long_url, expires_at, tenant_id',
                    'Secondary Access': 'Tenant dashboard: WHERE tenant_id = ? ORDER BY created_at DESC',
                    'Engine Choice': 'PostgreSQL (relational SQL DB) OR DynamoDB (partitioned key-value DB + secondary index)',
                    'Hot Read Layer': 'Redis (in-memory cache) holding top 20% hot links (~40 GB fits easily in RAM)',
                  },
                },
                {
                  label: '5. Architecture',
                  summary:
                    'Assemble the minimal happy path without premature microservices.',
                  state: {
                    'Edge Path': 'GeoDNS → Anycast L4 LB → L7 Envoy proxy → Stateless Go/Rust Redirector',
                    'Read Hit Path': 'Redirector → Redis Cache (0.6 ms) → HTTP 302 (no DB hit)',
                    'Write Path': 'Redirector → 64-bit time-ordered ID (Snowflake) → Primary DB → Async Analytics Log',
                    'Cache Strategy': '95% Redis hit rate cuts DB read load from 34.7K → 1.7K RPS',
                  },
                },
                {
                  label: '6. Bottlenecks',
                  summary:
                    'Probe the two classic failure points: viral hot links and ID collisions.',
                  state: {
                    'Viral Celebrity Link': '1 link gets 50K RPS → Singleflight (coalescing identical misses) + L1 local cache',
                    '404 Cache Penetration': 'Scanner bots hit missing codes → Negative cache (TTL 60 s) + Bloom filter (compact bitset)',
                    'Code Generation': '64-bit Snowflake/Key-Gen range leases in RAM avoid DB collision retries',
                    'Analytics Backpressure': 'Drop/sample click telemetry before degrading 302 redirect SLO',
                  },
                },
                {
                  label: '7. Failure Modes',
                  summary:
                    'Verify zero Single Points of Failure and clear recovery bounds.',
                  state: {
                    'Redis Shard Loss': 'Fail-open to DB with circuit-breaker + Singleflight cap (no stampede)',
                    'Primary AZ Loss': 'Multi-AZ synchronous standby (copy in second datacenter zone) promotes in < 30 s (RPO = 0)',
                    'Bad Config / Poison': 'Canary 1% fleet + automated rollback on 5xx burn-rate spike',
                    'Observability': 'RED metrics (Rate, Errors, Duration P50/P99) per region + tenant',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking the 7-step trace above:</strong> Click through Steps 1–7 in the trace and notice how the
                small arithmetic in <strong>Step 2</strong> drives every later choice. Because 5-year storage is only{' '}
                <strong>1.8 TB</strong> and average writes are only <strong>~38 RPS</strong> (1,150 RPS peak), a single
                PostgreSQL primary with a synchronous standby in another Availability Zone (for <code>RPO = 0</code>)
                plus a Redis in-memory cache handles the entire workload—no complex cross-shard distributed transactions
                needed!
              </p>
              <p>
                In <strong>Step 6</strong>, we preview two protections you will build in depth later: <em>Singleflight</em>{' '}
                (collapsing 50,000 identical cache misses into 1 DB query, Ch 4) and <em>Bloom filters</em> (a tiny RAM
                bitset that rejects missing random codes without hitting disk). In <strong>Step 7</strong>, RED telemetry
                tracks Rate, Errors, and Duration histograms per region.
              </p>
              <Callout kind="production" title="HTTP 301 vs. 302 for Link Shorteners">
                HTTP <code>301 Moved Permanently</code> tells browsers and proxies to cache the redirect permanently and
                never hit your servers again—which reduces server load but blinds your click-analytics and makes broken
                links uneditable. HTTP <code>302 Found</code> (or <code>307</code>) routes clicks back through your
                redirector so you can log analytics and update targets.
              </Callout>
            </>
          ),
        },
        {
          id: 'nfr-pruning-derivation',
          title: 'Deterministic Design Pruning: How Constraints Eliminate Architectures',
          subtitle:
            'Use Step 1–2 quantitative thresholds to prove why naive architectures fail before drawing boxes',
          tag: 'Theory · Constraint Derivation',
          fragments: 0,
          takeaway:
            'Every Non-Functional Requirement acts as a mathematical filter: latency bounds force geography/caching, write throughput picks LSM vs. B+Tree, and RPO = 0 rules out async-only replication.',
          visual: (
            <Derivation
              title="From Quantitative NFRs to Architectural Invariants"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Latency Budget vs. Speed of Light',
                  tex: 'RTT_{\\text{US-East} \\leftrightarrow \\text{EU-West}} \\approx 75\\text{ ms} > P_{99\\text{ target}} = 30\\text{ ms}',
                  note: 'A single cross-Atlantic Round-Trip Time (RTT) already exceeds 30 ms. Global 99th-percentile (P99) < 30 ms mathematically forces Edge Points of Presence (PoPs) / regional read replicas near users.',
                },
                {
                  label: 'Durability RPO = 0 vs. Asynchronous Replication',
                  tex: 'RPO = 0 \\implies \\text{Ack}(W) \\text{ only after } \\ge 2 \\text{ failure domains fsync WAL}',
                  note: 'Async-only replication loses committed writes when a primary zone fails. Zero Recovery Point Objective (RPO = 0) requires synchronous multi-zone Write-Ahead Log (WAL) commit.',
                },
                {
                  label: 'Working Set vs. Single-Node RAM',
                  tex: 'W_{\\text{hot}} = 0.20 \\times 1.8\\text{ TB} = 360\\text{ GB} \\implies \\text{Partitioned Cache Cluster}',
                  note: 'If the active 20% working set exceeds one host’s RAM (e.g., 64–128 GB), you need a sharded Redis cluster (e.g., 6 × 64 GB shards) rather than a single cache box.',
                },
                {
                  label: 'Write IOPS vs. Disk Head / SSD Endurance',
                  tex: '\\lambda_W = 500\\text{K ops/s} \\gg \\text{Random B+Tree } \\approx 20\\text{K–}50\\text{K IOPS/node}',
                  note: 'Sustained 500K random updates/sec saturates a single B+Tree primary and triggers WAL/checkpoint storms—forcing horizontal sharding or append-oriented LSM/TSDB engines.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking the four constraint derivations:</strong> Step through each of the four formulas above to
                see how raw numbers eliminate bad architectures mathematically:
              </p>
              <ul>
                <li>
                  <strong>1. Speed of Light vs. Latency Target:</strong> Cross-Atlantic fiber Round-Trip Time (
                  <MathFormula tex="\text{RTT} \approx 75\text{ ms}" />) already exceeds a{' '}
                  <MathFormula tex="30\text{ ms}" /> P99 budget—proving no amount of faster backend code can satisfy
                  European users from a US-East server alone; you <em>must</em> place Edge Points of Presence or regional
                  read replicas near users.
                </li>
                <li>
                  <strong>2. Durability (<MathFormula tex="\text{RPO} = 0" />):</strong> If a primary zone loses power
                  before asynchronous logs finish copying, committed writes vanish. Zero data loss requires waiting for
                  at least two failure domains to flush their Write-Ahead Log (WAL) via <code>fsync</code> before
                  acknowledging the client.
                </li>
                <li>
                  <strong>3. Working Set vs. RAM:</strong> Taking 20% of <code>1.8 TB</code> gives{' '}
                  <code>360 GB</code> of hot links—too big for one 64 GB cache node, forcing a 6-shard cluster.
                </li>
                <li>
                  <strong>4. Write IOPS Ceiling:</strong> A single B+Tree database handles ~20K–50K random disk{' '}
                  <em>Input/Output Operations Per Second (IOPS)</em>, so 500K updates/sec forces horizontal sharding or
                  an append-oriented engine.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'edge-dns-cdn-load-balancers',
      number: '1.1.2',
      title: 'Edge & Traffic Plane: DNS, CDN, Reverse Proxy & L4/L7 Load Balancers',
      depth: 'mechanism',
      prerequisites: ['1.1.1'],
      summary:
        'Trace how a user packet resolves via Domain Name System (DNS), routes via Border Gateway Protocol (BGP) Anycast into a Content Delivery Network (CDN), and passes through Layer 4 (L4) and Layer 7 (L7) Load Balancers.',
      terms: [
        'Domain Name System (DNS)',
        'Time-To-Live (TTL)',
        'Border Gateway Protocol (BGP) Anycast',
        'Content Delivery Network (CDN)',
        'Point of Presence (PoP)',
        'Layer 4 (L4) Load Balancer',
        'Layer 7 (L7) Reverse Proxy',
        'Direct Server Return (DSR)',
      ],
      slides: [
        {
          id: 'dns-anycast-cdn-flow',
          title: 'DNS, BGP Anycast & Content Delivery Networks (CDNs)',
          subtitle:
            'Resolving Domain Name System (DNS) names to Border Gateway Protocol (BGP) Anycast Virtual IPs and shedding 80–99% of read traffic at Edge Points of Presence (PoPs)',
          tag: 'Mechanism · Edge Routing',
          fragments: 2,
          takeaway:
            'DNS steers coarse traffic via cached Time-To-Live (TTL) records, BGP Anycast routes packets to the closest healthy PoP in milliseconds, and Origin Shields prevent thundering-herd cache misses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EdgeDnsAnycastCdnSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">DNS Time-To-Live (TTL) Failover Trap</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Setting DNS TTL to <code>3600 s</code> cuts resolver lookups, but leaves clients hitting a dead
                      regional VIP for up to 1 hour (and buggy stub resolvers ignore TTL &lt; 60 s). Production systems
                      pair <strong>30–60 s DNS TTLs</strong> with <strong>BGP Anycast</strong>, which withdraws dead
                      PoP routes across Internet routers in seconds without waiting for DNS caches to expire.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">CDN Origin Shield &amp; Offload Math</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      With 200 global Edge PoPs, a single cache-miss wave sends 200 identical fetches to your origin.
                      Placing a regional <strong>Origin Shield</strong> (L2 cache) collapses those 200 misses into 1
                      origin fetch. At a <code>96%</code> hit ratio, <code>1,000,000 RPS</code> at the edge becomes just{' '}
                      <code>40,000 RPS</code> at origin.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the diagram above:</strong> Notice the two horizontal planes stacked top to
                bottom:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Resolution Plane — Control Path):</strong> Before sending a single HTTP request, the
                  client asks its <em>Recursive DNS Resolver</em> for your hostname, which queries your{' '}
                  <em>GeoDNS / Authoritative Server</em> and caches the returned <strong>Anycast Virtual IP</strong>{' '}
                  for <code>TTL = 30–300 s</code>.
                </li>
                <li>
                  <strong>Panel B (Data Plane — Traffic Path):</strong> Because dozens of global edge datacenters announce
                  that same Anycast IP over <strong>BGP (Border Gateway Protocol)</strong>, Internet routers send your
                  packet to the physically nearest healthy <em>Point of Presence (PoP)</em> in 5–15 ms. On a cache
                  miss, the PoP asks a regional <em>Origin Shield</em> (which collapses 200 simultaneous PoP misses into 1
                  origin fetch) before reaching your Origin Load Balancer.
                </li>
              </ul>
              <p>
                <strong>Pull vs. Push CDNs:</strong> Most web/API CDNs (Cloudflare, CloudFront, Fastly) operate as{' '}
                <em>pull caches</em>—on a miss, the PoP fetches from Origin Shield/Origin and caches according to{' '}
                <code>Cache-Control: public, max-age=..., stale-while-revalidate=...</code>. Push CDNs are reserved for
                massive rarely accessed files (OS images, game patches) where pre-warming avoids cold-miss latency.
              </p>
              <Callout kind="pitfall" title="Cache-Control & Cookie Busting">
                Never forward <code>Set-Cookie</code> or user-specific <code>Authorization</code> headers on shared CDN
                assets, and avoid caching responses keyed by unnormalized query parameters (like <code>?utm_source=...</code>),
                which fragment hit ratios from 95% down to &lt; 10%.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Making the Cloud Work: BGP Anycast & Edge Architecture',
              authors: 'Cloudflare Engineering',
              venue: 'Cloudflare Learning & Architecture Docs',
              year: 2024,
            },
          ],
        },
        {
          id: 'reverse-proxy-l4-vs-l7',
          title: 'Reverse Proxy vs. Layer 4 (L4) vs. Layer 7 (L7) Load Balancers',
          subtitle:
            'Terminating Transport Layer Security (TLS) and Hypertext Transfer Protocol (HTTP) at L7 proxies behind packet-forwarding L4 switches',
          tag: 'Mechanism · Traffic Plane',
          fragments: 3,
          takeaway:
            'L4 load balancers forward 5-tuple packets at tens of millions of packets/sec with Direct Server Return; L7 reverse proxies terminate TLS/HTTP to route, retry, and protect slow backends.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <L4VsL7LoadBalancerSvg />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">L4 Transport Forwarding</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hashes <code>(src_ip, src_port, dst_ip, dst_port, proto)</code> via Equal-Cost Multi-Path
                      (ECMP) + consistent hashing (Google <strong>Maglev</strong>). Never decrypts payloads; minimal
                      memory per flow.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">L7 Reverse Proxy Control</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Acts as a termination boundary (one TCP/TLS connection from client, pooled HTTP/2 or gRPC
                      connections to backends). Inspects paths, JWT claims, canary weights, and WebSocket upgrades.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2-Tier Standard Topology
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      L7 proxies are CPU-bound by TLS handshakes and HTTP parsing. Production systems place{' '}
                      <strong>L4 Maglev/NLB</strong> at the VIP to horizontally scale an{' '}
                      <strong>L7 Envoy/ALB</strong> fleet behind it!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of Panels A &amp; B above:</strong> Compare the packet paths side by side:
              </p>
              <ul>
                <li>
                  <strong>Panel A (L4 Transport LB + Direct Server Return):</strong> The client sends packets to the L4
                  Hash LB (e.g., Google Maglev or Linux IPVS), which hashes the 5-tuple and forwards raw packets to a
                  Backend without decrypting TLS. Notice the dashed green return arrow: the Backend replies{' '}
                  <em>directly</em> to the Client (DSR), bypassing the L4 LB completely so outbound video/file bytes
                  never bottleneck the load balancer!
                </li>
                <li>
                  <strong>Panel B (L7 Reverse Proxy / LB):</strong> Here, Envoy terminates the client’s TLS + HTTP
                  connection, inspects the URL path (routing <code>/api/orders</code> vs. <code>/v1/search</code>), and
                  forwards over a separate pooled internal connection. That extra hop buys slow-client buffering,
                  rate-limiting, and auth enforcement.
                </li>
              </ul>
              <p>
                <strong>Terminology clarity:</strong> A <em>Forward Proxy</em> sits beside the client (hiding the client
                from the internet, e.g., corporate egress), whereas a <em>Reverse Proxy</em> sits in front of origin
                servers (hiding backends, terminating TLS, compressing responses, and enforcing Web Application Firewall
                rules). Almost every L7 Load Balancer (<code>Envoy</code>, <code>NGINX</code>, <code>HAProxy</code>) is
                a specialized Reverse Proxy with health checking and pool management.
              </p>
              <Callout kind="invariant" title="Consistent Hashing in L4 Load Balancers">
                Naive <code>hash % N</code> breaks every active TCP connection whenever an L4 backend is added or
                removed. Systems like Google Maglev and Facebook Katran use consistent lookup tables so adding/draining a
                node only disturbs ~1/N flows while keeping stateless packet forwarding fast.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Maglev: A Fast and Reliable Software Network Load Balancer',
              authors: 'Eisenbud, D. E. et al.',
              venue: 'USENIX NSDI',
              year: 2016,
            },
          ],
        },
        {
          id: 'dsr-vs-l7-sequence',
          title: 'Packet & Connection Trace: L4 Direct Server Return vs. L7 Proxy',
          subtitle:
            'Tracing asymmetric egress bandwidth vs. full Transport Layer Security (TLS) termination and slow-client buffering',
          tag: 'Internals · Packet Mechanics',
          fragments: 0,
          takeaway:
            'Direct Server Return keeps heavy response payloads off the load balancer; L7 proxies double the TCP sockets so slow mobile networks never tie up expensive backend worker threads.',
          visual: (
            <SequenceDiagram
              title="L4 Direct Server Return (Left Flow) vs. L7 Reverse Proxy (Right Flow)"
              actors={[
                { id: 'client', label: 'Client', sublabel: 'Mobile / Browser' },
                { id: 'l4', label: 'L4 LB (DSR)', sublabel: 'VIP Owner' },
                { id: 'l7', label: 'L7 Proxy', sublabel: 'Envoy / NGINX' },
                { id: 'app', label: 'Backend App', sublabel: 'Worker Pool' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'l4',
                  label: '1. SYN / Packet → VIP (L4 DSR)',
                  detail:
                    'Client sends packet to Anycast Virtual Internet Protocol (VIP). L4 LB hashes 5-tuple without terminating TCP and encapsulates (IP-in-IP) to selected backend.',
                  cost: '0 TLS CPU at L4',
                },
                {
                  from: 'l4',
                  to: 'app',
                  label: '2. Forwarded Packet (DSR)',
                  detail:
                    'Backend decapsulates packet; its loopback interface holds the same VIP so it handles the TCP handshake and TLS directly.',
                  cost: '~10 μs hop',
                },
                {
                  from: 'app',
                  to: 'client',
                  label: '3. Direct Response (10 MB video)',
                  detail:
                    'Backend replies straight to Client via internet router, bypassing L4 LB completely! Crucial when response bytes are 100× larger than request bytes.',
                  cost: '0 LB egress',
                  kind: 'return',
                },
                {
                  from: 'client',
                  to: 'l7',
                  label: '4. TLS + HTTP/2 Request (L7 Mode)',
                  detail:
                    'In L7 mode, Client completes TLS handshake with Envoy. Envoy inspects URI, validates JSON Web Token (JWT), and buffers slow 3G upload chunks.',
                  cost: '1–2 Round-Trips',
                },
                {
                  from: 'l7',
                  to: 'app',
                  label: '5. Pooled Keep-Alive RPC',
                  detail:
                    'Envoy reuses a pre-warmed internal Remote Procedure Call (RPC) connection to App—isolating App threads from slow clients and retrying idempotent 503s.',
                  cost: '< 0.5 ms pooled',
                },
                {
                  from: 'app',
                  to: 'l7',
                  label: '6. Fast Backend Reply → L7 Buffer',
                  detail:
                    'App writes response in 2 ms and immediately frees its worker thread while Envoy streams bytes slowly back to the mobile client.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking the 6-step sequence diagram:</strong> Steps 1–3 trace the <em>L4 Direct Server Return</em>{' '}
                path: the client packet hits L4 LB (Step 1), bounces inside an IP-in-IP tunnel to the Backend in ~10 μs
                (Step 2), and the 10 MB response streams directly back from Backend to Client with zero L4 LB egress
                (Step 3). Steps 4–6 trace the <em>L7 Reverse Proxy</em> path: Envoy terminates TLS and buffers slow
                mobile uploads (Step 4), reuses a pre-warmed internal connection to App (Step 5), and lets the App
                worker finish in 2 ms while Envoy trickles bytes out to the slow client (Step 6).
              </p>
              <p>
                Notice why both modes exist in real systems: you use <strong>L4 DSR</strong> for raw packet throughput
                and massive media egress (e.g., CDN edges and video streaming servers), and you use{' '}
                <strong>L7 Reverse Proxies</strong> for API gateways where buffering slow clients, terminating TLS,
                retrying idempotent requests, and routing by URL path matter.
              </p>
            </>
          ),
        },
        {
          id: 'check-edge-l4-l7',
          title: 'Diagnostic Check: Edge Failover & Load Balancer Layering',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'BGP Anycast withdraws dead PoPs in seconds without waiting for DNS caches, and L7 Reverse Proxies isolate backend worker threads from slow mobile clients.',
          visual: (
            <CheckQuestion
              scenario="A video-and-API platform terminates mobile clients globally. During a sudden datacenter power outage in Region East, engineers update the DNS A-record (which had TTL = 3600 s) to point to Region West. Meanwhile, backend API servers are running out of worker threads because slow 3G mobile clients take 12 seconds to download 500 KB JSON responses."
              prompt="Which pair of fixes addresses BOTH the 1-hour failover lag and the backend worker-thread exhaustion?"
              options={[
                {
                  id: 'a',
                  label: 'Raise DNS TTL to 86,400 s and put an L4 Direct Server Return (DSR) LB in front of API threads',
                  detail: 'Longer TTL stabilizes resolvers, and DSR streams responses directly from API worker threads.',
                },
                {
                  id: 'b',
                  label: 'Use BGP Anycast (with 30–60 s DNS TTL) for fast failover, and terminate/buffer responses at an L7 Reverse Proxy',
                  detail: 'BGP withdraws the dead PoP route within seconds; Envoy/NGINX buffers slow clients off backend workers.',
                },
                {
                  id: 'c',
                  label: 'Disable CDN Origin Shield so all 200 PoPs retry Region East independently',
                  detail: 'Independent PoP retries saturate origin links faster to trigger health checks.',
                },
                {
                  id: 'd',
                  label: 'Switch all mobile API calls to HTTP 301 permanent redirects pointing directly to backend Pod IPs',
                  detail: 'Browsers cache direct Pod IPs permanently to eliminate load balancer hops.',
                },
              ]}
              correctId="b"
              explanation="Updating a DNS record with a 3600-second TTL leaves clients hitting the dead Region East VIP for up to an hour; BGP Anycast routes around an unhealthy PoP in seconds at the IP routing layer (paired with short 30–60 s DNS TTLs for regional endpoints). For slow-client thread exhaustion, L4 DSR actually makes the problem worse because the backend holds the slow client TCP socket; terminating HTTP/TLS at an L7 Reverse Proxy lets backends write to fast proxy memory in milliseconds and move on."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Slowloris &amp; Slow-Read Protection:</strong> Buffering requests and responses at an L7 Reverse
                Proxy (like NGINX or Envoy) is one of the highest-leverage protections for application servers written in
                thread-per-request runtimes (Python/Gunicorn, Ruby/Puma, Tomcat).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'stateless-tier-caches-replicas',
      number: '1.1.3',
      title: 'Compute & Data Plane: Stateless Tier, Caches, Read Replicas & SOTA Edge',
      depth: 'internals',
      prerequisites: ['1.1.1', '1.1.2'],
      summary:
        'Scale compute horizontally with stateless application pods and connection poolers, analyze asynchronous Write-Ahead Log (WAL) replication lag anomalies, and apply 2024–2026 eBPF/XDP and HTTP/3 QUIC edge designs.',
      terms: [
        'Stateless Application Tier',
        'JSON Web Token (JWT)',
        'Write-Ahead Log (WAL)',
        'Read Replica',
        'Log Sequence Number (LSN)',
        'Read-Your-Own-Writes Consistency',
        'Extended Berkeley Packet Filter (eBPF)',
        'Quick UDP Internet Connections (QUIC)',
      ],
      slides: [
        {
          id: 'stateless-tier-and-pooling',
          title: 'Stateless Application Tier, Externalized State & Connection Pooling',
          subtitle:
            'Moving session state out of local process RAM so any server can handle any request—while protecting the database from connection storms',
          tag: 'Internals · Compute & Data Plane',
          fragments: 2,
          takeaway:
            'Keep the Application Tier strictly stateless (sessions in Redis or signed JWTs), and place a connection pooler (PgBouncer/RDS Proxy) between autoscaling pods and PostgreSQL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StatelessTierAndCacheSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Sticky Sessions Break Autoscaling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If shopping carts or auth sessions live in local pod RAM, losing 1 pod drops user sessions and
                      load-balancer drains stall. Externalizing state to <strong>Redis</strong> (mutable sessions,
                      revocable) or stateless signed <strong>JSON Web Tokens (JWT)</strong> lets autoscalers replace any
                      pod at any second.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Connection Poolers Save Relational DBs</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      PostgreSQL forks a ~10 MB OS process per client connection; 2,000 autoscaled pods × 20 pool
                      connections = <code>40,000</code> DB backends, causing context-switch collapse! Transaction-mode
                      poolers (<code>PgBouncer</code>) multiplex 40,000 app sockets onto ~200 active DB workers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the 4-tier architecture diagram:</strong> Trace a request from left to
                right: (1) the <strong>L7 LB</strong> sends traffic to any available pod in the{' '}
                <strong>Stateless Application Tier</strong> (Pods 1..N hold only ephemeral request memory, so autoscalers
                can kill or add pods freely). (2) To read user sessions or hot keys in under 1 ms, pods hit the{' '}
                <strong>Distributed Cache (Redis)</strong> at top right. (3) For durable SQL reads and writes, pods
                connect through a <strong>Connection Pooler (PgBouncer)</strong> at bottom center—multiplexing 10,000
                app sockets down to ~200 database workers. (4) Finally, PgBouncer routes writes and critical reads to
                the <strong>Primary DB</strong> and heavy feed reads to <strong>Read Replicas</strong> fed by the
                dashed orange Write-Ahead Log (WAL) replication stream.
              </p>
              <p>
                Notice the subtle architectural boundary: <em>“Stateless”</em> does not mean your system has no state—it
                means state is consolidated into dedicated stateful tiers (Cache, Database, Object Store) where
                replication, backup, and consistency protocols live, leaving compute nodes disposable.
              </p>
            </>
          ),
        },
        {
          id: 'read-replicas-lag-trace',
          title: 'Read Replicas, Asynchronous WAL Lag & Read-Your-Own-Writes',
          subtitle:
            'How a 45 ms replication lag makes a user’s newly posted comment vanish—and 3 production fixes',
          tag: 'Internals · Consistency Anomaly',
          fragments: 0,
          takeaway:
            'Offloading reads to asynchronous Read Replicas introduces replication lag; preserve Read-Your-Own-Writes via primary-pinning windows, LSN watermarks, or cache write-through.',
          visual: (
            <StateTrace
              title="Read-Your-Own-Writes Violation on Async Read Replicas (t = 0 to 50 ms)"
              columns={['Actor / Store', 'State at Current Time', 'Consistency Impact']}
              steps={[
                {
                  label: 't = 0 ms: Write Primary',
                  summary:
                    'User A posts comment C1. Primary commits C1 at WAL Log Sequence Number (LSN) 1042 and returns HTTP 201.',
                  status: 'ok',
                  state: {
                    'Primary DB': 'Comments: [C1] (WAL LSN = 1042 committed)',
                    'Read Replica 1': 'Comments: [] (WAL LSN = 1038; 45 ms behind)',
                    'User A Client': 'Receives HTTP 201 Created; triggers page refresh',
                    'Mitigation': 'None applied yet (naive R/W split)',
                  },
                },
                {
                  label: 't = 12 ms: Stale Refresh',
                  summary:
                    'Browser immediately sends GET /post/99, which Load Balancer / Pooler routes to Read Replica 1.',
                  status: 'fault',
                  state: {
                    'Primary DB': 'Comments: [C1] (LSN = 1042)',
                    'Read Replica 1': 'Comments: [] (LSN = 1039 — WAL frame 1042 still in flight!)',
                    'User A Client': 'Sees empty comment list! Thinks post failed & double-submits',
                    'Failure Class': 'Read-Your-Own-Writes (Session Consistency) violation',
                  },
                },
                {
                  label: 't = 45 ms: WAL Catches Up',
                  summary:
                    'Replica applies WAL LSN 1042 too late—User A already saw stale data or retried.',
                  state: {
                    'Primary DB': 'Comments: [C1] (LSN = 1042)',
                    'Read Replica 1': 'Comments: [C1] (LSN = 1042 caught up)',
                    'User A Client': 'Sees duplicate comment if they retried at t = 15 ms',
                    'Root Cause': 'Async WAL shipping decouples read view from writer session',
                  },
                },
                {
                  label: 'Staff Fixes (3 Patterns)',
                  summary:
                    'Guarantee Read-Your-Own-Writes without sending all global reads to the Primary.',
                  status: 'ok',
                  state: {
                    '1. Primary Pin Window': 'Route User A reads to Primary for Δt = 2–5 s after any write cookie/token',
                    '2. LSN Watermark': 'Return LSN=1042 in write cookie; replica waits or proxies to Primary if local LSN < 1042',
                    '3. Critical Reads': 'Always route auth, balances, and edit-views to Primary; send public feeds to Replicas',
                    'Result': '95% read offload preserved AND 0 user-visible disappearing-write bugs',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking the timeline step-by-step:</strong> At <strong>t = 0 ms</strong>, User A’s comment{' '}
                <code>C1</code> commits on Primary at Write-Ahead Log Sequence Number (<code>LSN = 1042</code>), while
                Read Replica 1 is 45 ms behind at <code>LSN = 1038</code>. At <strong>t = 12 ms</strong>, User A
                refreshes the page and lands on Replica 1 (<code>LSN = 1039</code>)—<code>C1</code> is missing, so
                User A thinks the post failed and hits Submit again! At <strong>t = 45 ms</strong>, the replica catches
                up, too late to stop the duplicate. The bottom row shows the 3 production fixes (primary-pin cookie,
                LSN watermark check, or routing critical views to Primary).
              </p>
              <p>
                Read Replicas scale <strong>read throughput</strong> linearly (e.g., 1 Primary + 5 Replicas = 5× read
                capacity), <em>not</em> write throughput—because every replica still replays 100% of the Primary’s
                Write-Ahead Log (WAL) mutations! Once writes exceed one machine’s CPU/IOPS, read replicas no longer help;
                you must horizontally shard.
              </p>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (Ch. 5: Replication Lag & Read-After-Write)',
              authors: 'Kleppmann, M.',
              venue: "O'Reilly Media",
              year: 2017,
            },
          ],
        },
        {
          id: 'infra-latency-sota-and-pitfalls',
          title: 'Infrastructure Latency Orders & 2024–2026 Edge/Compute SOTA',
          subtitle:
            'Quantifying network/storage hops and modernizing proxies with Extended Berkeley Packet Filter (eBPF/XDP) and HTTP/3 over Quick UDP Internet Connections (QUIC)',
          tag: 'State of the Art · Sizing & Edge Evolution',
          fragments: 3,
          takeaway:
            'Every network and disk hop spans orders of magnitude (0.5 ms Redis vs. 75 ms cross-region); modern fleets pair eBPF/XDP L4 load balancers with HTTP/3 QUIC 0-RTT edges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Production Infrastructure Hop Latencies (Log₁₀ Scale, Microseconds)"
                defaultScale="log"
                items={[
                  {
                    label: 'Local L1 Process Cache',
                    sublabel: 'In-memory map lookup',
                    value: 1,
                    displayValue: '~0.1–1 μs',
                    tone: 'ok',
                  },
                  {
                    label: 'Redis / Memcached (Intra-AZ)',
                    sublabel: 'Same Availability Zone (AZ) TCP',
                    value: 500,
                    displayValue: '~0.5 ms',
                    tone: 'teal',
                  },
                  {
                    label: 'PostgreSQL Indexed Point Read',
                    sublabel: 'Buffer pool hit / NVMe Solid-State Drive (SSD)',
                    value: 2000,
                    displayValue: '~1–3 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'CDN Edge PoP Round-Trip',
                    sublabel: 'User → Nearest Anycast Point of Presence (PoP)',
                    value: 12000,
                    displayValue: '~12 ms',
                    tone: 'purple',
                  },
                  {
                    label: 'Object Store (Amazon S3 TTFB)',
                    sublabel: 'Simple Storage Service Time-To-First-Byte (TTFB)',
                    value: 65000,
                    displayValue: '~50–100 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'Cross-Region Sync Quorum',
                    sublabel: 'Wide-Area Network (WAN) Round-Trip Time (RTT)',
                    value: 80000,
                    displayValue: '~75–120 ms',
                    tone: 'danger',
                  },
                ]}
              />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">eBPF / XDP Kernel-Bypass L4</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Modern L4 balancers (Meta <strong>Katran</strong>, Cilium) attach Extended Berkeley Packet Filter
                      (<strong>eBPF</strong>) programs at the NIC driver’s eXpress Data Path (<strong>XDP</strong>),
                      forwarding packets before Linux allocates socket buffers (<code>sk_buff</code>)—10× higher PPS/core.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">HTTP/3 over QUIC (0-RTT Edge)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Quick UDP Internet Connections (<strong>QUIC</strong>) merges TCP + TLS 1.3 handshakes into 1-RTT
                      (0-RTT on resume), eliminates TCP head-of-line blocking across multiplexed streams, and survives
                      mobile Wi-Fi → 5G IP handoffs via Connection IDs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Disaggregated Read Replicas
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      2024–2026 cloud DBs (AWS Aurora, Neon) share a distributed page/WAL store across compute nodes so
                      spinning up a new Read Replica takes seconds with zero full-disk snapshot copying.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Reading the Log₁₀ latency chart &amp; SOTA cards:</strong> Every horizontal bar jumps roughly{' '}
                <strong>10×–100×</strong> over the previous tier: in-process memory takes <code>~0.1–1 μs</code>,
                same-AZ Redis takes <code>~500 μs</code> (0.5 ms), an indexed NVMe database lookup takes{' '}
                <code>~1–3 ms</code>, an edge CDN PoP takes <code>~12 ms</code>, Object Storage takes{' '}
                <code>~50–100 ms</code>, and a cross-region WAN round trip takes <code>~75–120 ms</code>. Toggle the
                chart between Log₁₀ and Linear to feel why one unnecessary cross-region call dwarfs 100 Redis lookups.
                The three cards below show how 2024–2026 stacks shave each layer: <strong>eBPF/XDP</strong> bypasses
                kernel socket overhead at L4, <strong>HTTP/3 over QUIC</strong> saves TLS/TCP round-trips at the edge,
                and <strong>disaggregated storage</strong> (Aurora/Neon) lets replicas spin up in seconds without
                copying disks.
              </p>
              <Callout kind="pitfall" title="Health-Check Storms & Cascade Failures">
                Never configure load balancer health checks (<code>GET /healthz</code>) to run deep{' '}
                <code>SELECT 1</code> + downstream Redis/S3 probes every second from 50 L7 proxies! When the DB slows
                down, 50 proxies mark all app nodes unhealthy simultaneously, triggering an autoscaling death spiral or
                dropping 100% of traffic. Keep <code>/livez</code> shallow (process alive) and use passive outlier
                detection (circuit breaking on real 5xx responses).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Katran: A High Performance Layer 4 Load Balancer (eBPF/XDP)',
              authors: 'Facebook / Meta Open Source',
              venue: 'Meta Engineering Blog',
              year: 2018,
            },
            {
              label: 'RFC 9000: QUIC — A UDP-Based Multiplexed and Secure Transport',
              authors: 'Iyengar, J. & Thomson, M.',
              venue: 'IETF Standards Track',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-stateless-read-replicas',
          title: 'Diagnostic Check: Scaling Reads, Connection Pools & Replication Lag',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.3',
          fragments: 0,
          takeaway:
            'Transaction-mode connection poolers protect primary DBs from autoscaling socket explosions, while LSN watermarks or primary-pinning preserve Read-Your-Own-Writes across async replicas.',
          visual: (
            <CheckQuestion
              scenario="An e-commerce checkout team autoscales their stateless Node.js API fleet from 40 to 400 pods during a flash sale. Immediately, PostgreSQL CPU spikes to 100% on connection forks, and users who update their shipping address see the old address when redirected to /checkout/confirm 20 ms later."
              prompt="What is the root cause of BOTH symptoms, and what combination resolves them?"
              options={[
                {
                  id: 'a',
                  label: 'Sticky sessions are missing; pin users to a single Node.js pod and add 10 more async Read Replicas',
                  detail: 'Pod pinning stabilizes TCP sockets, and 10 replicas eliminate shipping-address staleness.',
                },
                {
                  id: 'b',
                  label: 'PostgreSQL lacks an Inverted Index; switch checkout orders to Elasticsearch with 1 s refresh',
                  detail: 'Elasticsearch handles 400 concurrent pods without connection pooling.',
                },
                {
                  id: 'c',
                  label: 'Direct pod connections exhaust DB processes & async WAL lags; add PgBouncer pooling + primary-pin/LSN reads after writes',
                  detail: 'Pooler multiplexes thousands of app sockets onto ~100 DB connections; primary-pinning guarantees Read-Your-Own-Writes.',
                },
                {
                  id: 'd',
                  label: 'Disable WAL on the Primary so commits bypass disk fsync and reach replicas immediately',
                  detail: 'Skipping WAL cuts primary latency and brings replication lag to 0 ms.',
                },
              ]}
              correctId="c"
              explanation="400 autoscaled pods opening per-pod connection pools flood PostgreSQL with thousands of backend processes (context-switch and memory collapse); inserting PgBouncer/RDS Proxy in transaction pooling mode keeps active DB processes bounded (~100–200). Meanwhile, reading an updated shipping address from an async Read Replica 20 ms after commit violates Read-Your-Own-Writes because the WAL record hasn't replayed yet—fixed by pinning the user's reads to Primary for a short window or checking the write LSN watermark."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer breakdown:</strong> Option C pairs both root causes with their exact fixes—a
                transaction-mode pooler (<code>PgBouncer</code>) bounds PostgreSQL backend processes despite 400
                autoscaled pods, and primary-pinning / LSN watermarks eliminate the 20 ms stale-replica window.
                Option A makes autoscaling brittle (sticky pods) and adds more async replicas without fixing lag;
                Option B picks a fuzzy text search engine instead of an ACID checkout store; and Option D is a classic
                production disaster because disabling WAL violates Durability (<code>D</code> in ACID), guaranteeing
                silent database corruption on power loss.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
