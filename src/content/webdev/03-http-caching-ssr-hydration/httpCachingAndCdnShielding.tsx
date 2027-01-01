import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function WorkedTwoRequestSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-request worked HTTP caching trace: Request 1 from Tokyo misses the local Point of Presence and crosses the ocean to Virginia Origin in 220 ms, saving a copy for 60 seconds; Request 2 hits the Tokyo Point of Presence in 14 ms with zero origin load"
    >
      <defs>
        <marker id="ch3-w2-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ch3-w2-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Worked 2-Request Example: Fetching /pricing From Tokyo (Origin in Virginia, max-age=60)
      </text>

      {/* Row 1: Request 1 Cold Miss */}
      <rect x="24" y="44" width="134" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="91" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Req #1 (t = 0 s)
      </text>
      <text x="91" y="79" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Tokyo User (Cold)
      </text>

      <line x1="162" y1="67" x2="210" y2="67" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#ch3-w2-warn)" />

      <rect x="216" y="44" width="174" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="303" y="63" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Tokyo POP: MISS
      </text>
      <text x="303" y="79" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        No copy saved yet
      </text>

      <line x1="394" y1="67" x2="466" y2="67" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#ch3-w2-warn)" />
      <text x="430" y="59" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Pacific RTT
      </text>

      <rect x="472" y="44" width="188" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="566" y="63" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Virginia Origin + DB
      </text>
      <text x="566" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cache-Control: max-age=60
      </text>

      <rect x="674" y="48" width="120" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="734" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        220 ms TTFB
      </text>
      <text x="734" y="79" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Saved at Tokyo POP
      </text>

      {/* Row 2: Request 2 Warm Hit */}
      <rect x="24" y="106" width="134" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="91" y="125" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Req #2 (t = 18 s)
      </text>
      <text x="91" y="141" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Tokyo User (Warm)
      </text>

      <line x1="162" y1="129" x2="210" y2="129" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ch3-w2-ok)" />

      <rect x="216" y="106" width="236" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="334" y="125" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tokyo POP: FRESH HIT (age 18s &lt;= 60s)
      </text>
      <text x="334" y="141" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Served locally — 0 Pacific crossings!
      </text>

      <rect x="472" y="106" width="188" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="566" y="125" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Virginia Origin: IDLE
      </text>
      <text x="566" y="141" textAnchor="middle" fontSize="8.8" fill="var(--text-faint)">
        0 DB queries used
      </text>

      <rect x="674" y="110" width="120" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="734" y="127" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        14 ms TTFB
      </text>
      <text x="734" y="141" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        15x faster!
      </text>
    </svg>
  );
}

function CacheTopologySvg() {
  const tiers = [
    {
      name: '1. Browser Cache',
      sub: 'Private · Memory / Disk',
      rtt: '~0–1 ms RTT',
      rule: 'Respects max-age, immutable',
      tone: 'ok' as const,
      x: 22,
    },
    {
      name: '2. Edge CDN POP',
      sub: 'Shared · Regional Edge',
      rtt: '~10–25 ms RTT',
      rule: 'Respects s-maxage, Vary',
      tone: 'accent' as const,
      x: 222,
    },
    {
      name: '3. Origin Shield',
      sub: 'Shared · Central Tier',
      rtt: '~35–60 ms RTT',
      rule: 'Collapses POP misses',
      tone: 'purple' as const,
      x: 422,
    },
    {
      name: '4. Origin Server',
      sub: 'App + SQL / Object Store',
      rtt: '~120–450 ms TTFB',
      rule: 'Authoritative source',
      tone: 'warn' as const,
      x: 622,
    },
  ];

  const palette = {
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  };

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four-tier HTTP caching hierarchy: Private Browser Cache (0-1ms RTT), Shared Content Delivery Network Point of Presence (10-25ms RTT), Origin Shield (35-60ms RTT), and Origin Server (120-450ms TTFB)"
    >
      <defs>
        <marker id="ch3-topo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Hypertext Transfer Protocol (HTTP) Multi-Tier Cache Hierarchy — Round-Trip Time (RTT) &amp; Scope
      </text>

      {tiers.map((t, idx) => {
        const p = palette[t.tone];
        return (
          <g key={t.name}>
            <rect x={t.x} y="48" width="176" height="106" rx="8" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
            <text x={t.x + 88} y="70" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={p.text}>
              {t.name}
            </text>
            <text x={t.x + 88} y="88" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
              {t.sub}
            </text>
            <rect x={t.x + 14} y="98" width="148" height="22" rx="4" fill="var(--bg-elevated)" stroke={p.stroke} />
            <text x={t.x + 88} y="113" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.rtt}
            </text>
            <text x={t.x + 88} y="139" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.rule}
            </text>

            {idx < tiers.length - 1 && (
              <>
                <line
                  x1={t.x + 178}
                  y1="101"
                  x2={t.x + 196}
                  y2="101"
                  stroke="var(--text-muted)"
                  strokeWidth="1.8"
                  markerEnd="url(#ch3-topo-arr)"
                />
                <text x={t.x + 187} y="88" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-faint)">
                  MISS
                </text>
              </>
            )}
          </g>
        );
      })}

      <text x="410" y="176" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Private cache = single user only · Shared cache (CDN POP / Shield) = reused across millions of users unless marked private
      </text>
    </svg>
  );
}

function SwrTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cache-Control max-age=60, stale-while-revalidate=300 timeline showing Fresh Hit from 0 to 60s, Stale Hit plus async background revalidation from 60 to 360s, and synchronous miss after 360s"
    >
      <rect x="10" y="8" width="800" height="140" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.3" fontWeight="700" fill="var(--text)">
        RFC 5861 Timeline: Cache-Control: max-age=60, stale-while-revalidate=300, stale-if-error=86400
      </text>

      {/* Window 1: Fresh */}
      <rect x="26" y="46" width="210" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="131" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0s ≤ age ≤ 60s (FRESH)
      </text>
      <text x="131" y="83" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Served from cache (~12 ms)
      </text>
      <text x="131" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Zero origin traffic
      </text>

      {/* Window 2: SWR */}
      <rect x="248" y="46" width="336" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="416" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        60s &lt; age ≤ 360s (STALE-WHILE-REVALIDATE)
      </text>
      <text x="416" y="83" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Client STILL gets instant cached copy (~12 ms)
      </text>
      <text x="416" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Cache fires 1 async background fetch to refresh entry
      </text>

      {/* Window 3: Expired */}
      <rect x="596" y="46" width="198" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="695" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        age &gt; 360s (EXPIRED)
      </text>
      <text x="695" y="83" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Synchronous blocking fetch
      </text>
      <text x="695" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (Unless origin 5xx → stale-if-error)
      </text>

      <text x="410" y="130" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Note: SWR hides origin latency for the triggering client; the NEXT client receives the refreshed age=0 response
      </text>
    </svg>
  );
}

function VaryAndShieldSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Vary: User-Agent cache key fragmentation causing near-zero hit ratio versus CDN Origin Shield request collapsing turning N concurrent POP misses into 1 origin fetch"
    >
      <defs>
        <marker id="ch3-vs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ch3-vs-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Vary Key Explosion */}
      <rect x="12" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Vary: User-Agent, Cookie — Key Explosion
      </text>
      <text x="28" y="49" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cache Key = (Method, URL, Accept-Encoding, User-Agent)
      </text>

      <rect x="26" y="64" width="160" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="106" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Chrome/131.0.1 → Miss
      </text>

      <rect x="26" y="100" width="160" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="106" y="118" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Safari/18.1.2 → Miss
      </text>

      <rect x="26" y="136" width="160" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="106" y="154" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Bot / WebView → Miss
      </text>

      <line x1="190" y1="78" x2="236" y2="108" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#ch3-vs-bad)" />
      <line x1="190" y1="114" x2="236" y2="114" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#ch3-vs-bad)" />
      <line x1="190" y1="150" x2="236" y2="120" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#ch3-vs-bad)" />

      <rect x="242" y="76" width="142" height="76" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="313" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        LRU Churn +
      </text>
      <text x="313" y="115" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        ~0% Hit Ratio
      </text>
      <text x="313" y="135" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1,000s of keys/URL
      </text>

      <text x="206" y="187" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fix: Vary: Accept-Encoding only (or normalize at Edge)
      </text>

      {/* Right: Origin Shielding */}
      <rect x="420" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. CDN Origin Shield + Request Collapsing
      </text>
      <text x="436" y="49" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        200 Edge POPs funnel misses through 1 Shield POP
      </text>

      <rect x="434" y="64" width="112" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="490" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Tokyo POP
      </text>

      <rect x="434" y="100" width="112" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="490" y="118" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Frankfurt POP
      </text>

      <rect x="434" y="136" width="112" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="490" y="154" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Dallas POP
      </text>

      <line x1="550" y1="78" x2="580" y2="106" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ch3-vs-arr)" />
      <line x1="550" y1="114" x2="580" y2="114" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ch3-vs-arr)" />
      <line x1="550" y1="150" x2="580" y2="122" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ch3-vs-arr)" />

      <rect x="584" y="72" width="102" height="84" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="635" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Origin Shield
      </text>
      <text x="635" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        In-flight lock
      </text>
      <text x="635" y="128" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        200 → 1 req
      </text>
      <text x="635" y="143" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Singleflight
      </text>

      <line x1="688" y1="114" x2="712" y2="114" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch3-vs-arr)" />

      <rect x="716" y="84" width="78" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="755" y="109" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Origin
      </text>
      <text x="755" y="125" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1 DB hit
      </text>

      <text x="614" y="187" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Collapsed forwarding prevents cache-stampede outages
      </text>
    </svg>
  );
}

export const httpCachingAndCdnShieldingTopic: Topic = {
  id: 'http-caching-and-cdn-shielding',
  number: '6.1',
  title: 'HTTP Caching Semantics, Validators & CDN Origin Shielding',
  summary:
    'Master RFC 9111 Hypertext Transfer Protocol (HTTP) cache hierarchies, Cache-Control directives (max-age, s-maxage, immutable, no-cache vs. no-store), Entity Tag (ETag) conditional validation, stale-while-revalidate (SWR), Vary key fragmentation traps, and Content Delivery Network (CDN) Origin Shielding.',
  status: 'ready',
  sections: [
    {
      id: 'http-cache-freshness-directives',
      number: '6.1.1',
      title: 'HTTP Cache Hierarchy & Cache-Control Freshness',
      depth: 'concept',
      summary:
        'Distinguish private browser caches from shared CDN caches, configure max-age vs. s-maxage, use immutable on fingerprinted bundles, and avoid the no-cache vs. no-store misconception.',
      prerequisites: ['Chapter 2 (Browser Rendering Pipeline)', 'Chapter 4 (Core Web Vitals: TTFB & LCP)'],
      terms: [
        'Cache-Control',
        'Time To Live (TTL)',
        's-maxage',
        'immutable',
        'Content Delivery Network (CDN)',
      ],
      slides: [
        {
          id: 'why-http-caching-exists',
          title: 'Why HTTP Caching Exists: Eliminating Cross-Ocean Round Trips',
          subtitle:
            'A zero-jargon worked 2-request trace and core vocabulary primer before diving into cache tiers and directives',
          tag: 'On-Ramp · Worked Example',
          fragments: 2,
          takeaway:
            'Every uncached request pays physical speed-of-light travel time plus Origin server work; saving safe copies near users turns 220 ms ocean crossings into 14 ms local hits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <WorkedTwoRequestSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Network &amp; Performance Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li>
                        <strong>Content Delivery Network (CDN) &amp; Point of Presence (POP):</strong> A global fleet
                        of edge proxy servers; each regional data center (Tokyo, Frankfurt, Dallas) is a <strong>POP</strong>{' '}
                        physically close to users.
                      </li>
                      <li>
                        <strong>Round-Trip Time (RTT) &amp; Time to First Byte (TTFB):</strong> <strong>RTT</strong> is
                        one packet trip to a server and back; <strong>TTFB</strong> is total wait from request start until
                        the first response byte arrives.
                      </li>
                      <li>
                        <strong>Largest Contentful Paint (LCP):</strong> When the page’s main hero image or headline
                        finishes painting (slow TTFB directly delays LCP).
                      </li>
                      <li>
                        <strong>Queries Per Second (QPS):</strong> How many requests arrive per second at your CDN or
                        Origin database.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Freshness, Validation &amp; Safety Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li>
                        <strong>Time to Live (TTL):</strong> Countdown timer (in seconds, e.g., <code>max-age=60</code>)
                        saying how long a cached response stays fresh.
                      </li>
                      <li>
                        <strong>Entity Tag (ETag):</strong> A short version fingerprint (like <code>&quot;v42-9a1b0c&quot;</code>)
                        used to ask the server “did this file change?” without re-downloading unchanged bytes.
                      </li>
                      <li>
                        <strong>stale-while-revalidate (SWR):</strong> Serves an expired copy immediately while quietly
                        fetching a fresh copy in the background.
                      </li>
                      <li>
                        <strong>Personally Identifiable Information (PII) &amp; Back/Forward Cache (bfcache):</strong>{' '}
                        <strong>PII</strong> is private user data (emails, tokens) that must never be shared on a CDN;{' '}
                        <strong>bfcache</strong> is the browser’s instant in-memory snapshot for Back/Forward navigation.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the physical problem in the diagram above. Suppose your application server and database run
                in Virginia (<code>us-east</code>), and a user in Tokyo requests <code>/pricing</code>:
              </p>
              <ol>
                <li>
                  <strong>Request #1 (Cold Miss, t = 0 s):</strong> The Tokyo Edge <strong>Point of Presence (POP)</strong>{' '}
                  has no cached copy yet, so it forwards the request across the Pacific Ocean to Virginia. Including TCP,
                  TLS, ocean fiber latency, and database work, the user waits <strong>220 ms</strong> for{' '}
                  <strong>TTFB</strong>. Virginia attaches <code>Cache-Control: public, max-age=60</code>, telling the
                  Tokyo POP it may reuse this copy for 60 seconds.
                </li>
                <li>
                  <strong>Request #2 (Warm Hit, t = 18 s):</strong> Eighteen seconds later, a second Tokyo user asks for{' '}
                  <code>/pricing</code>. Because the stored copy’s age (18 s) is within its <strong>TTL</strong> (60 s),
                  the Tokyo POP answers directly in <strong>14 ms</strong>—15x faster, with zero ocean crossing and zero
                  Origin database load!
                </li>
              </ol>
              <p>
                Every caching mechanism in Topic 6.1 builds directly on this trade-off: keep safe public responses close
                to users (high hit ratio, low TTFB/LCP, low Origin QPS) while ensuring private PII stays isolated and
                stale data refreshes cleanly.
              </p>
            </>
          ),
          terms: [
            'Content Delivery Network (CDN)',
            'Point of Presence (POP)',
            'Time to First Byte (TTFB)',
            'Time to Live (TTL)',
            'Entity Tag (ETag)',
          ],
          references: [
            {
              label: 'RFC 9111: HTTP Caching Overview',
              authors: 'Fielding, R., Nottingham, M., & Reschke, J.',
              venue: 'IETF Standards Track',
              year: 2022,
            },
          ],
        },
        {
          id: 'http-cache-tier-topology',
          title: 'Multi-Tier HTTP Cache Topology: Browser, Edge CDN & Origin Shield',
          subtitle:
            'Where Hypertext Transfer Protocol (HTTP) responses live across private browser caches, shared Content Delivery Network (CDN) Points of Presence (POPs), and Origin Shielding',
          tag: 'Concept · Cache Hierarchy',
          fragments: 3,
          takeaway:
            'Every HTTP cache tier trades freshness staleness tolerance against Round-Trip Time (RTT) and Time to First Byte (TTFB) savings—with private caches isolated per user and shared CDN caches reused globally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CacheTopologySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Private Cache (Browser)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Lives inside the user’s browser (in-memory per-tab cache + persistent HTTP disk cache). Safe for
                      personalized responses marked <code>Cache-Control: private</code>, eliminating network RTT (~0 ms).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Shared Edge CDN POP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Regional <strong>Point of Presence (POP)</strong> proxies terminate Transport Layer Security (TLS)
                      close to users (~10–25 ms RTT). A single cached entry serves millions of users when{' '}
                      <code>public</code> or <code>s-maxage</code> is set—never store user secrets here!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Origin Shield &amp; TTL
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When <strong>Time To Live (TTL)</strong> expires across 200 global POPs simultaneously, an{' '}
                      <strong>Origin Shield</strong> tier sits in front of the Origin Server to funnel and coalesce
                      revalidation traffic into a single upstream request.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the four tiers in <code>CacheTopologySvg</code> to trace what happens on a
                cache miss cascade:
              </p>
              <ol>
                <li>
                  <strong>Tier 1 — Browser Cache (~0–1 ms RTT):</strong> Lives in per-tab memory and local disk. It is a{' '}
                  <em>private</em> cache isolated to one user, making it safe for personalized responses marked{' '}
                  <code>Cache-Control: private</code>.
                </li>
                <li>
                  <strong>Tier 2 — Edge CDN POP (~10–25 ms RTT):</strong> Regional proxy nodes (Tokyo, Frankfurt, Dallas)
                  terminate TLS close to users. Because one cached object here serves millions of visitors, only{' '}
                  <code>public</code> or <code>s-maxage</code> responses belong here—never user PII.
                </li>
                <li>
                  <strong>Tier 3 — Origin Shield (~35–60 ms RTT):</strong> When a <strong>TTL</strong> expires across
                  200 POPs simultaneously, the Shield acts as a single central funnel that collapses duplicate misses into
                  one upstream fetch.
                </li>
                <li>
                  <strong>Tier 4 — Origin Server (~120–450 ms TTFB):</strong> Your application server and SQL/object
                  store. Protecting this tier from repetitive reads is the core reason multi-tier caching exists.
                </li>
              </ol>
              <p>
                In field telemetry, <strong>TTFB</strong> often consumes roughly 40% of poor{' '}
                <strong>Largest Contentful Paint (LCP)</strong> budgets—serving HTML or critical API data from Tier 1 or
                Tier 2 eliminates cross-ocean handshakes and database bottlenecks.
              </p>
              <Callout kind="pitfall" title="Personalized Data on a Shared CDN">
                By RFC 9111, shared caches MUST NOT store responses containing an <code>Authorization</code> header unless
                explicitly overridden (e.g., <code>public</code> or <code>s-maxage</code>)—yet cookie-authenticated
                endpoints without <code>Cache-Control: private</code> or <code>no-store</code> have caused notorious
                cross-user data leaks when misconfigured CDN rules force-cache URLs by path!
              </Callout>
            </>
          ),
          terms: [
            'Hypertext Transfer Protocol (HTTP)',
            'Content Delivery Network (CDN)',
            'Point of Presence (POP)',
            'Time To Live (TTL)',
            'Time to First Byte (TTFB)',
          ],
          references: [
            {
              label: 'RFC 9111: HTTP Caching (Shared vs. Private Caches)',
              authors: 'Fielding, R., Nottingham, M., & Reschke, J.',
              venue: 'IETF Standards Track',
              year: 2022,
            },
            {
              label: 'HTTP Caching',
              authors: 'MDN Web Docs Contributors',
              venue: 'developer.mozilla.org',
              year: 2024,
            },
          ],
        },
        {
          id: 'cache-control-directives-matrix',
          title: 'Cache-Control Directives: max-age, s-maxage, immutable & no-cache vs. no-store',
          subtitle:
            'Separating private browser freshness (max-age) from shared CDN Time To Live (s-maxage) and preventing conditional reload storms',
          tag: 'Concept · Directives',
          fragments: 3,
          takeaway:
            'no-cache DOES store the response (requiring revalidation before reuse), whereas no-store forbids persistence; s-maxage overrides max-age exclusively for shared CDN caches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ margin: 0 }}>
                  <thead>
                    <tr>
                      <th>Directive</th>
                      <th>Scope</th>
                      <th>Stores Bytes?</th>
                      <th>Behavior on Subsequent Request</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">max-age=N</td>
                      <td>Browser + CDN</td>
                      <td>Yes</td>
                      <td>Fresh for <code>N</code> seconds from <code>Date</code> (minus <code>Age</code>).</td>
                    </tr>
                    <tr>
                      <td className="mono">s-maxage=M</td>
                      <td>Shared CDN only</td>
                      <td>Yes</td>
                      <td>Overrides <code>max-age</code> on CDNs/proxies; ignored by browsers.</td>
                    </tr>
                    <tr>
                      <td className="mono">immutable</td>
                      <td>Browser</td>
                      <td>Yes</td>
                      <td>Skips conditional <code>304</code> revalidation even when user hits Refresh!</td>
                    </tr>
                    <tr>
                      <td className="mono">no-cache</td>
                      <td>Browser + CDN</td>
                      <td><strong>Yes!</strong></td>
                      <td>Stores entry, but MUST revalidate with Origin (<code>ETag</code>) before serving.</td>
                    </tr>
                    <tr>
                      <td className="mono">no-store</td>
                      <td>All caches</td>
                      <td><strong>No</strong></td>
                      <td>Never persist to disk or shared memory (banking, tokens, PII).</td>
                    </tr>
                    <tr>
                      <td className="mono">must-revalidate</td>
                      <td>Browser + CDN</td>
                      <td>Yes</td>
                      <td>Once expired, forbids serving stale bytes even if Origin is unreachable.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Asymmetric Browser vs. CDN TTL
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Send <code>Cache-Control: public, max-age=0, s-maxage=3600</code> on HTML pages you can purge via
                      CDN Application Programming Interface (API): browsers always check the Edge (<code>max-age=0</code>),
                      while the CDN caches for 1 hour and serves instant hits until purged!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why immutable Exists
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On normal page reload (F5 / Cmd+R), browsers ignore <code>max-age</code> and send dozens of{' '}
                      <code>If-None-Match</code> checks for subresources. Adding <code>immutable</code> tells the browser
                      content-hashed Uniform Resource Locators (URLs) never change, saving 100% of reload RTTs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. The no-cache Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>no-cache</code> does <em>not</em> mean “do not cache”—it means “cache, but revalidate every
                      use.” Only <code>no-store</code> prevents writing sensitive responses to disk or proxy memory (and
                      can also restrict <code>bfcache</code> in older browsers if overused).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the 6 rows of the directive matrix as answers to two distinct questions: <em>“Can this tier store
                the bytes?”</em> and <em>“Must it check with Origin before reusing them?”</em>
              </p>
              <ul>
                <li>
                  <strong>Freshness countdown with <code>Age</code>:</strong> RFC 9111 compares{' '}
                  <code>max-age</code> (or <code>s-maxage</code> on shared caches) against the response’s{' '}
                  <code>Age</code> header. If a CDN POP cached a <code>max-age=300</code> asset 200 seconds ago, it
                  forwards <code>Age: 200</code> to the browser—so the browser treats the entry as fresh for only the
                  remaining <code>100</code> seconds.
                </li>
                <li>
                  <strong><code>s-maxage</code> vs. <code>max-age</code>:</strong> Setting{' '}
                  <code>public, max-age=0, s-maxage=3600</code> tells browsers to check the Edge POP on every visit
                  (<code>max-age=0</code>) while letting the CDN serve instant hits for 1 hour until you purge it via API.
                </li>
                <li>
                  <strong><code>immutable</code> stops F5 reload storms:</strong> Normal page reloads force browsers to
                  send <code>If-None-Match</code> checks even for fresh files. Adding <code>immutable</code> guarantees
                  a content-hashed URL will never change, skipping those <code>304</code> round-trips completely.
                </li>
                <li>
                  <strong><code>no-cache</code> vs. <code>no-store</code>:</strong> Despite its name,{' '}
                  <code>no-cache</code> <em>does</em> store bytes—it just requires conditional revalidation first. Only{' '}
                  <code>no-store</code> forbids disk/proxy persistence (use it for tokens/PII, and avoid overusing it on
                  public HTML because it can inhibit <code>bfcache</code> in older browsers).
                </li>
              </ul>
              <Callout kind="invariant" title="max-age=0, must-revalidate vs. no-cache">
                For an HTML entrypoint, <code>Cache-Control: no-cache</code> and{' '}
                <code>Cache-Control: max-age=0, must-revalidate</code> both force conditional revalidation before
                reuse. Avoid bare <code>no-store</code> on public marketing/app HTML because it prevents conditional{' '}
                <code>304 Not Modified</code> reuse and forces full HTML downloads on every visit.
              </Callout>
            </>
          ),
          terms: ['max-age', 's-maxage', 'immutable', 'no-cache', 'no-store', 'Uniform Resource Locator (URL)'],
          references: [
            {
              label: 'RFC 9111 Section 5.2: Cache-Control Directives',
              authors: 'Fielding, R., Nottingham, M., & Reschke, J.',
              venue: 'IETF Standards Track',
              year: 2022,
            },
            {
              label: 'Caching Best Practices & max-age Gotchas',
              authors: 'Archibald, J.',
              venue: 'jakearchibald.com',
              year: 2016,
            },
          ],
        },
        {
          id: 'fingerprinted-assets-curl-walkthrough',
          title: 'Production Pattern: Immutable Content-Hashed Bundles vs. Revalidated HTML',
          subtitle:
            'Inspecting real HTTP response headers via curl for Hypertext Markup Language (HTML) entrypoints and fingerprinted JavaScript (JS) chunks',
          tag: 'Concept · Production Pattern',
          fragments: 2,
          takeaway:
            'Pin fingerprinted build artifacts (/app.8f3c1a.js) with 1-year immutable caching and keep the HTML manifest (/index.html) at no-cache (or short s-maxage + SWR) so atomic deploys never skew versions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Inspecting Production Cache Headers with curl"
                filename="verify-cache-headers.sh"
                language="bash"
                code={`# 1. HTML entrypoint: store in browser, but ALWAYS revalidate on navigation
curl -sI https://app.example.com/index.html
# HTTP/2 200
# cache-control: public, max-age=0, s-maxage=60, stale-while-revalidate=300
# etag: "v42-9a1b0c"

# 2. Content-hashed JS bundle: safe to cache forever (1 year = 31536000 s)
curl -sI https://app.example.com/assets/app.8f3c1a.js
# HTTP/2 200
# cache-control: public, max-age=31536000, immutable

# 3. Authenticated /me API: NEVER share on CDN or persist to disk
curl -sI -H "Authorization: Bearer ..." https://api.example.com/me
# HTTP/2 200
# cache-control: private, no-store`}
                steps={[
                  {
                    title: 'HTML Entrypoint (Revalidate Every Nav)',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'HTML Manifest',
                    explanation:
                      'index.html references hashed subresources (app.8f3c1a.js). Setting max-age=0 ensures browsers check for new deploys immediately via ETag, while s-maxage=60 + SWR absorbs traffic spikes at the Edge.',
                  },
                  {
                    title: 'Fingerprinted Asset (1-Year Immutable)',
                    lines: [7, 8, 9, 10],
                    tag: 'Content-Addressed',
                    explanation:
                      'Vite/Webpack/Rspack embed a content hash in the filename. Any code edit yields a brand-new URL (app.9d20ff.js), so 31536000 s (RFC 9111 recommended 1-year cap) + immutable has zero staleness risk.',
                  },
                  {
                    title: 'Private User Endpoint (no-store)',
                    lines: [12, 13, 14, 15],
                    tag: 'Security Boundary',
                    explanation:
                      'Session-specific JSON containing tokens or PII uses private, no-store so neither corporate proxies, CDNs, nor shared browser profiles persist sensitive bytes.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Version Skew on Rolling Deploys
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If an old cached <code>index.html</code> points to <code>chunk-A.js</code> after your server
                      deleted <code>chunk-A.js</code> during deploy v43, lazy-loaded routes fail with{' '}
                      <code>ChunkLoadError</code>! Keep previous build assets live for ≥ 24 hours or serve from immutable
                      object storage.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Never Mark Unhashed URLs immutable
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Never ship <code>max-age=31536000</code> on <code>/app.js</code> or <code>/favicon.ico</code>{' '}
                      without a content hash—you lose the ability to push hotfixes to returning users until they manually
                      clear site storage.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three <code>curl -sI</code> examples in <code>CodeWalkthrough</code>—together they form
                the standard production caching split:
              </p>
              <ol>
                <li>
                  <strong>Mutable HTML manifest (<code>/index.html</code>):</strong> Uses{' '}
                  <code>max-age=0, s-maxage=60, stale-while-revalidate=300</code> plus an <code>ETag</code>. Every
                  browser navigation checks for a new deploy right away, while the CDN Edge absorbs traffic bursts.
                </li>
                <li>
                  <strong>Content-addressed JS/CSS (<code>/assets/app.8f3c1a.js</code>):</strong> Uses{' '}
                  <code>public, max-age=31536000, immutable</code>. Because any code edit changes the hash in the
                  filename, this URL can stay cached for a full year (31,536,000 s) with zero staleness risk.
                </li>
                <li>
                  <strong>Authenticated endpoint (<code>/me</code>):</strong> Uses <code>private, no-store</code> so
                  PII and tokens never touch CDN memory or local disk caches.
                </li>
              </ol>
              <p>
                Watch the two rolling-deploy failure modes below the code block: deleting old hashed chunks too early
                breaks returning tabs with <code>ChunkLoadError</code>, while putting <code>immutable</code> on unhashed
                URLs like <code>/app.js</code> traps users on buggy code until they wipe browser storage.
              </p>
            </>
          ),
          terms: ['Hypertext Markup Language (HTML)', 'JavaScript (JS)', 'ChunkLoadError'],
          references: [
            {
              label: 'Caching Best Practices & max-age Gotchas',
              authors: 'Archibald, J.',
              venue: 'jakearchibald.com',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-cache-control-semantics',
          title: 'Diagnostic Check: Cache-Control Directive Semantics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'no-cache allows storage with mandatory revalidation, s-maxage overrides max-age only on shared caches, and immutable prevents reload revalidation.',
          visual: (
            <CheckQuestion
              scenario='An origin returns Cache-Control: public, max-age=10, s-maxage=3600 with ETag: "v1" for /pricing. At t = 25 s, a returning user navigates to /pricing through a CDN POP that cached the response at t = 0 s.'
              prompt="How do the browser cache and the CDN POP treat this response at t = 25 s?"
              options={[
                {
                  id: 'a',
                  label: 'Both browser and CDN serve directly from cache without contacting each other',
                  detail: 's-maxage=3600 extends the browser disk cache lifetime to 1 hour too.',
                },
                {
                  id: 'b',
                  label: 'Browser cache is stale (> 10 s) and sends If-None-Match to the CDN, which serves a fresh cached hit without hitting Origin',
                  detail: 'max-age=10 governs the private browser; s-maxage=3600 keeps the shared CDN fresh for 1 hour.',
                },
                {
                  id: 'c',
                  label: 'Browser ignores max-age=10 because public forces no-cache revalidation with the Origin',
                  detail: 'public implies must-revalidate on all private caches.',
                },
                {
                  id: 'd',
                  label: 'CDN marks the entry stale after 10 s and forwards the request to Origin, bypassing s-maxage',
                  detail: 'max-age always takes precedence over s-maxage when smaller.',
                },
              ]}
              correctId="b"
              explanation='In RFC 9111, max-age applies to private (browser) caches unless overridden by s-maxage on shared caches (CDN POPs). At t = 25 s, the browser’s 10 s freshness expired, so it sends a conditional GET (with If-None-Match: "v1") to the CDN POP. Because the CDN’s s-maxage=3600 is still fresh, the CDN responds directly (304 Not Modified or 200) without touching the Origin Server.'
            />
          ),
          notes: (
            <>
              <p>
                In practice, setting <code>max-age=0, must-revalidate, s-maxage=3600</code> is a common Edge pattern for
                HTML pages: browsers always verify with the nearest Edge POP (~15 ms), while the Origin Server is shielded
                for a full hour (and can be invalidated instantly via CDN purge tags).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'conditional-validation-swr-vary-shielding',
      number: '6.1.2',
      title: 'Conditional Validation (ETag), SWR, Vary & CDN Origin Shielding',
      depth: 'mechanism',
      summary:
        'Eliminate redundant byte transfers with strong/weak ETags, hide revalidation latency with stale-while-revalidate (SWR), avoid Vary key explosions, and prevent cache stampedes via Origin Shielding.',
      prerequisites: ['Section 6.1.1 (Cache-Control Directives)'],
      terms: [
        'Entity Tag (ETag)',
        'stale-while-revalidate (SWR)',
        'Vary Header',
        'Origin Shield',
        'Request Collapsing',
      ],
      slides: [
        {
          id: 'etag-conditional-revalidation',
          title: 'Entity Tag (ETag) Validation: Strong vs. Weak Validators & 304 Not Modified',
          subtitle:
            'How If-None-Match skips redundant payload transfers after Time To Live (TTL) expiry—and why weak validators (W/"...") break byte-range requests',
          tag: 'Mechanism · Validators',
          fragments: 2,
          takeaway:
            'Strong ETags ("abc") guarantee byte-for-byte identity for HTTP Range requests; Weak ETags (W/"abc") signify semantic equivalence across encodings and trigger 304 Not Modified on GET.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Conditional Revalidation After max-age Expiry (RFC 9110)"
                actors={[
                  { id: 'browser', label: 'Browser Cache', sublabel: 'Holds stale body + ETag' },
                  { id: 'cdn', label: 'CDN / Origin', sublabel: 'Authoritative ETag' },
                ]}
                steps={[
                  {
                    from: 'browser',
                    to: 'browser',
                    label: 'Cache entry age (75s) &gt; max-age (60s) → Stale',
                    cost: '0 ms',
                    detail: 'The browser cannot serve the cached 420 KB bundle directly; it keeps the stale bytes and extracts ETag: "9f82a".',
                  },
                  {
                    from: 'browser',
                    to: 'cdn',
                    label: 'GET /bundle.js · If-None-Match: "9f82a"',
                    cost: '~18 ms RTT',
                    detail: 'Conditional GET asks the server: "Only send bytes if your current representation does NOT match ETag 9f82a."',
                  },
                  {
                    from: 'cdn',
                    to: 'browser',
                    label: '304 Not Modified (Headers Only, 0 Body Bytes!)',
                    kind: 'return',
                    cost: '~400 B',
                    detail: 'Server confirms ETag still matches, resets Cache-Control TTL (+60s), and omits the 420 KB payload—saving 99.9% bandwidth!',
                  },
                  {
                    from: 'browser',
                    to: 'cdn',
                    label: 'Alt: Asset changed ("b10c4") → 200 OK + New Body',
                    kind: 'fault',
                    cost: '420 KB',
                    detail: 'If the hash changed, the server returns 200 OK with the updated payload and new ETag: "b10c4".',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Strong ETag: <code>&quot;9f82a&quot;</code> (Byte-Exact)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every octet is identical. Required for <code>If-Range</code> / <code>206 Partial Content</code>{' '}
                      resumable downloads and strong <code>If-Match</code> optimistic concurrency locks on{' '}
                      <code>PUT</code>/<code>PATCH</code>. Note: gzip vs. brotli compressions of the same file MUST
                      have distinct strong ETags!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Weak ETag: <code>W/&quot;9f82a&quot;</code> (Semantic)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Prefixed with <code>W/</code>. Valid for <code>If-None-Match</code> (<code>GET</code>/<code>HEAD</code>
                      ), allowing a reverse proxy like Nginx or Cloudflare to compress an uncompressed origin body on the
                      fly without breaking <code>304 Not Modified</code>—forbids byte-range stitching.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the four steps of the <code>SequenceDiagram</code> to see how conditional validation saves
                bandwidth after a TTL expires:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Local Expiry Check):</strong> At 75 s, the cached 420 KB bundle is older than{' '}
                  <code>max-age=60</code>. The browser keeps the stale bytes and extracts its saved{' '}
                  <code>ETag: &quot;9f82a&quot;</code>.
                </li>
                <li>
                  <strong>Step 2 (Conditional GET):</strong> The browser sends <code>If-None-Match: &quot;9f82a&quot;</code>{' '}
                  (~18 ms RTT to Edge/Origin), asking “only resend the file if the version changed.”
                </li>
                <li>
                  <strong>Step 3 (304 Not Modified):</strong> When the ETag still matches, the server sends headers only
                  (~400 B, 0 body bytes), resets the TTL for another 60 s, and avoids re-transmitting 420 KB.
                </li>
                <li>
                  <strong>Step 4 (200 OK Fallback):</strong> Only if the asset changed (e.g., ETag <code>&quot;b10c4&quot;</code>)
                  does the server return a full <code>200 OK</code> with the new 420 KB body.
                </li>
              </ol>
              <p>
                <strong>Strong vs. Weak ETag gotcha:</strong> Strong ETags (<code>&quot;9f82a&quot;</code>) guarantee
                byte-for-byte identity (required for <code>206 Partial Content</code> byte-range resumes and{' '}
                <code>If-Match</code> optimistic write locks). Some CDNs automatically downgrade strong ETags to weak{' '}
                <code>W/&quot;...&quot;</code> when compressing responses on the fly—which still works for{' '}
                <code>GET</code> <code>304</code> checks, but fails RFC 9110 strong <code>If-Match</code> checks with{' '}
                <code>412 Precondition Failed</code>!
              </p>
            </>
          ),
          terms: ['Entity Tag (ETag)', 'If-None-Match', '304 Not Modified', 'Strong vs. Weak ETag'],
          references: [
            {
              label: 'RFC 9110 Section 8.8 & 13: HTTP Conditional Requests & Validators',
              authors: 'Fielding, R., Nottingham, M., & Reschke, J.',
              venue: 'IETF Standards Track',
              year: 2022,
            },
          ],
        },
        {
          id: 'swr-and-stale-if-error',
          title: 'Asynchronous Freshness: stale-while-revalidate (SWR) & stale-if-error',
          subtitle:
            'Decoupling tail latency from origin revalidation via RFC 5861 background refresh windows',
          tag: 'Mechanism · Latency Hiding',
          fragments: 2,
          takeaway:
            'stale-while-revalidate (SWR) turns cache-expiry stalls into constant ~12 ms cache hits while refreshing asynchronously; stale-if-error preserves availability across origin 5xx outages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SwrTimelineSvg />
              <Derivation
                title="Expected Request Latency E[L] and Origin Load Reduction Under SWR"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Synchronous Blocking Revalidation (max-age = T, no SWR)',
                    tex: 'E[L_{\\text{sync}}] = (1 - p_{\\text{exp}})\\, L_{\\text{hit}} + p_{\\text{exp}}\\, L_{\\text{origin}}',
                    note: 'Every request arriving after T seconds stalls on the full Origin latency L_origin (e.g., 350 ms) instead of L_hit (12 ms).',
                  },
                  {
                    label: 'With stale-while-revalidate = W (Async Window)',
                    tex: 'L_{\\text{SWR}}(t) = L_{\\text{hit}} \\quad \\forall\\, t \\in [0,\\, T + W]',
                    note: 'As long as inter-arrival time is shorter than W (e.g., 300 s), 100% of users observe L_hit = 12 ms while 1 async background refresh resets age = 0.',
                  },
                  {
                    label: 'Origin QPS Amplification Factor',
                    tex: '\\text{QPS}_{\\text{origin}} \\le \\frac{1}{T + \\bar{\\Delta}_{\\text{hit}}} \\quad \\ll \\quad \\text{QPS}_{\\text{client}}',
                    note: 'At 1,000 client QPS with T = 60 s and SWR = 300 s, Origin sees ~1/60 ≈ 0.017 QPS (99.998% offload) with zero p99 latency spikes!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Stale-on-First, Fresh-on-Next
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The first user after <code>max-age</code> receives the stale entry immediately and triggers the
                      background refresh. Therefore, never use <code>SWR</code> where <strong>strict linearizability</strong>{' '}
                      is required (where every read must see the very latest completed write immediately, such as a bank
                      balance after a transfer)—use it for feeds, catalogs, and Server-Side Rendered (SSR) HTML page shells!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Graceful Degradation: stale-if-error
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Pairing <code>stale-if-error=86400</code> instructs the CDN (or browser) to keep serving stale
                      cached pages for up to 24 hours whenever the Origin returns <code>500</code>/<code>502</code>/
                      <code>503</code>/<code>504</code>—turning total origin outages into invisible blips.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three timeline zones in <code>SwrTimelineSvg</code> and then check the{' '}
                <code>Derivation</code> math below it:
              </p>
              <ol>
                <li>
                  <strong>0s &le; age &le; 60s (FRESH):</strong> Requests return in ~12 ms directly from cache with zero
                  Origin traffic.
                </li>
                <li>
                  <strong>60s &lt; age &le; 360s (STALE-WHILE-REVALIDATE):</strong> Even though <code>max-age=60</code>{' '}
                  expired, the triggering client <em>still</em> receives the cached copy in ~12 ms while the cache fires
                  one asynchronous background fetch so the <em>next</em> client gets a refreshed <code>age=0</code> copy.
                </li>
                <li>
                  <strong>age &gt; 360s (EXPIRED):</strong> Only if no request arrived during the 300 s SWR window does
                  a client block on a synchronous Origin fetch—and if Origin returns a <code>5xx</code> error,{' '}
                  <code>stale-if-error=86400</code> keeps serving the stale copy for up to 24 hours.
                </li>
              </ol>
              <p>
                In the <code>Derivation</code>, notice why SWR transforms tail latency: without SWR, expired requests
                stall on full <code>L_origin</code> (e.g., 350 ms). With SWR active across <code>[0, T + W]</code>,
                100% of users observe <code>L_hit = 12 ms</code>, and at 1,000 client QPS (with <code>T = 60 s</code>),
                Origin sees at most ~<code>1/60 &approx; 0.017 QPS</code>—eliminating cold-miss <strong>TTFB</strong>{' '}
                spikes and keeping p75 <strong>LCP</strong> safely under 2.5 s.
              </p>
            </>
          ),
          terms: ['stale-while-revalidate (SWR)', 'stale-if-error', 'Queries Per Second (QPS)'],
          references: [
            {
              label: 'RFC 5861: HTTP Cache-Control Extensions for Stale Content',
              authors: 'Nottingham, M.',
              venue: 'IETF Informational',
              year: 2010,
            },
          ],
        },
        {
          id: 'vary-cache-fragmentation-trap',
          title: 'The Vary Cache-Key Explosion & CDN Origin Shield Request Collapsing',
          subtitle:
            'Why Vary: User-Agent destroys cache hit ratio with Least Recently Used (LRU) churn—and how Origin Shield collapsing stops thundering herds',
          tag: 'Mechanism · Cache Keys & Shielding',
          fragments: 3,
          takeaway:
            'Every header listed in Vary multiplies cache key cardinality; keep Vary minimal (Accept-Encoding) and funnel global POP misses through an Origin Shield with request collapsing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <VaryAndShieldSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. High-Cardinality Vary Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By RFC 9111, a cache can only reuse a stored entry if all headers named in <code>Vary</code> match
                      byte-for-byte. Putting <code>User-Agent</code>, <code>Cookie</code>, or <code>Accept-Language</code>{' '}
                      into <code>Vary</code> creates thousands of distinct keys per URL, thrashing{' '}
                      <strong>Least Recently Used (LRU)</strong> cache memory.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Edge Key Normalization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Need mobile vs. desktop HTML? Do NOT emit <code>Vary: User-Agent</code>. Instead, normalize at
                      the Edge Worker into a 2-value synthetic header (<code>X-Device: mobile | desktop</code>) or{' '}
                      <code>Vary: Accept-Encoding</code> (only <code>br</code>, <code>gzip</code>, identity).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Origin Shield + Collapsing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without a shield, 200 regional POPs expiring at once fire 200 simultaneous Origin queries. An{' '}
                      <strong>Origin Shield</strong> centralizes POP misses and uses <strong>Request Collapsing</strong>{' '}
                      via a <strong>singleflight mutex</strong> (a per-key in-flight lock that merges concurrent identical
                      cache-miss requests into one Origin fetch and shares the resulting response across all waiting
                      callers) so only <strong>1</strong> request hits Origin!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Side A and Side B of <code>VaryAndShieldSvg</code> side by side:
              </p>
              <ol>
                <li>
                  <strong>Side A — High-Cardinality <code>Vary</code> Fragmentation:</strong> A shared cache looks up
                  entries using <code>(Method, URL, ...Vary headers)</code>. Listing <code>User-Agent</code> or{' '}
                  <code>Cookie</code> creates thousands of distinct keys for one URL (Chrome 131, Safari 18, Bots all
                  miss independently), thrashing Least Recently Used (LRU) memory and driving hit rates near 0%. Fix it
                  by limiting <code>Vary</code> to <code>Accept-Encoding</code> (just <code>br</code>/<code>gzip</code>)
                  or normalizing device classes at the Edge.
                </li>
                <li>
                  <strong>Side B — Origin Shield + Request Collapsing:</strong> Even with a clean cache key, a global
                  TTL expiry across Tokyo, Frankfurt, and Dallas POPs would otherwise stampede your Origin database.
                  Routing POP misses through one <strong>Origin Shield</strong> lets an in-flight singleflight lock
                  coalesce 200 identical misses into <strong>1</strong> Origin DB hit.
                </li>
              </ol>
              <Callout kind="production" title="Be Careful Collapsing Non-Cacheable Responses">
                If Request #1 enters a collapsed-forwarding queue and the Origin returns{' '}
                <code>Cache-Control: private, no-store</code> or <code>Set-Cookie</code>, the Edge Shield must abort
                sharing and let the queued requests proceed independently to Origin—otherwise Request #2 could receive
                Request #1’s session cookie or personalized error!
              </Callout>
            </>
          ),
          terms: ['Vary Header', 'Least Recently Used (LRU)', 'Origin Shield', 'Request Collapsing'],
          references: [
            {
              label: 'RFC 9111 Section 4.1: Calculating Secondary Keys with the Vary Header Field',
              authors: 'Fielding, R., Nottingham, M., & Reschke, J.',
              venue: 'IETF Standards Track',
              year: 2022,
            },
            {
              label: 'Origin Shield & Request Collapsing Architecture',
              authors: 'Cloudflare & Fastly Engineering Docs',
              venue: 'developers.cloudflare.com / fastly.com',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-vary-origin-shield',
          title: 'Diagnostic Check: Vary Fragmentation & Origin Shielding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'High-cardinality Vary headers shatter cache hit ratio; normalizing keys at the Edge and enabling Origin Shield collapsing protects Origin databases from stampedes.',
          visual: (
            <CheckQuestion
              scenario="An engineering team deploys Cache-Control: public, s-maxage=3600 on their SSR product page, yet CDN hit ratio hovers at 3% and every traffic spike saturates the Origin PostgreSQL cluster."
              prompt="Which root cause and remediation pair best explains and fixes BOTH symptoms?"
              options={[
                {
                  id: 'a',
                  label: 'Root cause: immutable was omitted; Fix: add immutable to the SSR HTML header',
                  detail: 'immutable increases shared CDN s-maxage capacity across POPs.',
                },
                {
                  id: 'b',
                  label: 'Root cause: weak ETag W/"..." disables CDN caching; Fix: switch to Last-Modified',
                  detail: 'CDNs refuse to cache responses carrying weak ETags.',
                },
                {
                  id: 'c',
                  label: 'Root cause: no-cache was omitted; Fix: replace public with private, no-store',
                  detail: 'private, no-store allows Origin Shielding without Vary collisions.',
                },
                {
                  id: 'd',
                  label: 'Root cause: Vary: User-Agent (or Cookie) fragments cache keys; Fix: strip to Vary: Accept-Encoding + enable Origin Shield collapsing',
                  detail: 'Removing high-cardinality Vary headers restores key reuse, and Origin Shield coalesces POP misses.',
                },
              ]}
              correctId="d"
              explanation="Even with s-maxage=3600, emitting Vary: User-Agent or Vary: Cookie forces the CDN to store a separate cached copy for every unique browser build string or user cookie—causing ~3% hit rates and massive origin load. Restricting Vary to Accept-Encoding (normalizing any needed device/locale buckets into coarse Edge keys) restores >95% hit ratios, while Origin Shield request collapsing prevents thundering herds across POPs."
            />
          ),
          notes: (
            <>
              <p>
                Always inspect response headers with <code>curl -sI</code> and check CDN cache-key analytics after
                deploying any middleware (many frameworks implicitly inject <code>Vary: Accept-Encoding, User-Agent</code>{' '}
                or <code>Vary: RSC, Next-Router-State-Tree</code> where RSC stands for React Server Components—verify how
                your CDN handles each header!).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
