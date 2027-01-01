import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function ConsistentHashRingSvg() {
  const ringNodes = [
    { angle: -82, label: 'N1·v0', color: 'var(--accent)' },
    { angle: -38, label: 'N2·v0', color: 'var(--teal)' },
    { angle: 8, label: 'N3·v0', color: 'var(--ok)' },
    { angle: 56, label: 'N1·v1', color: 'var(--accent)' },
    { angle: 108, label: 'N2·v1', color: 'var(--teal)' },
    { angle: 158, label: 'N3·v1', color: 'var(--ok)' },
    { angle: -135, label: 'N2·v2', color: 'var(--teal)' },
  ];

  const cx = 195;
  const cy = 148;
  const r = 98;

  const polar = (deg: number, radius: number) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  };

  const keyPos = polar(-58, r);

  return (
    <svg
      viewBox="0 0 840 296"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Consistent hashing ring with virtual nodes and clockwise N=3 physical replica preference list"
    >
      {/* Left Panel: Hash Ring */}
      <rect x="12" y="12" width="388" height="272" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="206" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Hash Ring [0 .. 2³²−1] with Virtual Nodes (vnodes)
      </text>

      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-strong)" strokeWidth="2.5" strokeDasharray="5 4" />
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Clockwise Walk
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        N = 3 distinct hosts
      </text>

      {/* Key marker */}
      <circle cx={keyPos.x} cy={keyPos.y} r="7" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x={keyPos.x + 12} y={keyPos.y - 8} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        hash(K)
      </text>

      {/* Vnodes */}
      {ringNodes.map((n) => {
        const pt = polar(n.angle, r);
        const lbl = polar(n.angle, r + 24);
        return (
          <g key={n.label}>
            <circle cx={pt.x} cy={pt.y} r="7.5" fill={n.color} stroke="var(--bg-elevated)" strokeWidth="2" />
            <text
              x={lbl.x}
              y={lbl.y + 3}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={n.color}
            >
              {n.label}
            </text>
          </g>
        );
      })}

      {/* Right Panel: Preference List & Vnode Math */}
      <rect x="416" y="12" width="412" height="272" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <rect x="416" y="12" width="412" height="32" rx="10" fill="var(--accent-soft)" />
      <text x="622" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Coordinator Preference List &amp; Why Vnodes Matter
      </text>

      <rect x="432" y="58" width="380" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="622" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PreferenceList(K) = [ N2 (primary), N3, N1 ]
      </text>
      <text x="622" y="99" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Skip duplicate vnodes belonging to the same physical host!
      </text>

      <rect x="432" y="128" width="380" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="622" y="148" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1. Load Variance: V = 256 vnodes/host → &lt; 5% skew
      </text>
      <text x="622" y="166" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        1 token/host causes ~40% hot-spot imbalance; 256 tokens smooths arc lengths.
      </text>
      <text x="622" y="182" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Heterogeneous hosts scale vnodes by NVMe SSD capacity &amp; RAM.
      </text>

      <rect x="432" y="206" width="380" height="64" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="622" y="226" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Parallel Recovery &amp; Minimal Data Movement
      </text>
      <text x="622" y="244" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Adding 1 host steals only ~1/M keys evenly across all M existing hosts.
      </text>
      <text x="622" y="260" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Failure of N1 streams 256 small ranges from surviving peers in parallel.
      </text>
    </svg>
  );
}

function MerkleAntiEntropySvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Merkle tree anti-entropy comparison between Replica N1 and Replica N2 isolating one divergent leaf bucket"
    >
      {/* Left: Replica N1 */}
      <rect x="12" y="12" width="396" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="12" y="12" width="396" height="30" rx="10" fill="var(--accent-soft)" />
      <text x="210" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Replica N1 · Range [0x4000, 0x7FFF)
      </text>

      {/* Root N1 */}
      <rect x="148" y="56" width="124" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="210" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Root: 0xA91F ≠
      </text>

      {/* Level 1 N1 */}
      <rect x="52" y="114" width="126" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="115" y="134" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L: 0x3C02 ✓
      </text>
      <rect x="242" y="114" width="126" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="305" y="134" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        R: 0x7E44 ≠
      </text>

      <line x1="186" y1="88" x2="115" y2="114" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="234" y1="88" x2="305" y2="114" stroke="var(--danger)" strokeWidth="1.8" />

      {/* Leaves N1 */}
      {[
        { x: 26, lbl: 'B0: 0x11', ok: true },
        { x: 118, lbl: 'B1: 0x29', ok: true },
        { x: 214, lbl: 'B2: 0x8F', ok: true },
        { x: 306, lbl: 'B3: 0x4D ≠', ok: false },
      ].map((b, idx) => (
        <g key={b.lbl}>
          <rect
            x={b.x}
            y="174"
            width="84"
            height="32"
            rx="6"
            fill={b.ok ? 'var(--bg-subtle)' : 'var(--danger-soft)'}
            stroke={b.ok ? 'var(--ok)' : 'var(--danger)'}
            strokeWidth="1.3"
          />
          <text
            x={b.x + 42}
            y="194"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={b.ok ? 'var(--text)' : 'var(--danger)'}
          >
            {b.lbl}
          </text>
          <line
            x1={idx < 2 ? 115 : 305}
            y1="146"
            x2={b.x + 42}
            y2="174"
            stroke={b.ok ? 'var(--border-strong)' : 'var(--danger)'}
            strokeWidth={b.ok ? 1.3 : 1.8}
          />
        </g>
      ))}

      <text x="210" y="236" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Left subtree skipped (0 bytes sent)
      </text>
      <text x="210" y="252" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Only leaf bucket B3 differs → stream B3 keys!
      </text>

      {/* Right: Replica N2 */}
      <rect x="432" y="12" width="396" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="432" y="12" width="396" height="30" rx="10" fill="var(--teal-soft)" />
      <text x="630" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Replica N2 · Range [0x4000, 0x7FFF)
      </text>

      <rect x="568" y="56" width="124" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="630" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Root: 0xB108 ≠
      </text>

      <rect x="472" y="114" width="126" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="535" y="134" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L: 0x3C02 ✓
      </text>
      <rect x="662" y="114" width="126" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="725" y="134" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        R: 0x51C0 ≠
      </text>

      <line x1="606" y1="88" x2="535" y2="114" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="654" y1="88" x2="725" y2="114" stroke="var(--danger)" strokeWidth="1.8" />

      {[
        { x: 446, lbl: 'B0: 0x11', ok: true },
        { x: 538, lbl: 'B1: 0x29', ok: true },
        { x: 634, lbl: 'B2: 0x8F', ok: true },
        { x: 726, lbl: 'B3: 0x02 ≠', ok: false },
      ].map((b, idx) => (
        <g key={b.lbl}>
          <rect
            x={b.x}
            y="174"
            width="84"
            height="32"
            rx="6"
            fill={b.ok ? 'var(--bg-subtle)' : 'var(--danger-soft)'}
            stroke={b.ok ? 'var(--ok)' : 'var(--danger)'}
            strokeWidth="1.3"
          />
          <text
            x={b.x + 42}
            y="194"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={b.ok ? 'var(--text)' : 'var(--danger)'}
          >
            {b.lbl}
          </text>
          <line
            x1={idx < 2 ? 535 : 725}
            y1="146"
            x2={b.x + 42}
            y2="174"
            stroke={b.ok ? 'var(--border-strong)' : 'var(--danger)'}
            strokeWidth={b.ok ? 1.3 : 1.8}
          />
        </g>
      ))}

      <text x="630" y="236" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        O(log₂ M) hash exchange locates exact key-range diff
      </text>
      <text x="630" y="252" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Caveat: vnode re-sharding rebuilds range Merkle trees!
      </text>
    </svg>
  );
}

export const urlShortenerAndDynamoKvTopic: Topic = {
  id: 'url-shortener-and-dynamo-kv',
  number: '8.1',
  title: 'URL Shortener (Snowflake IDs) & Distributed Key-Value Store (Dynamo)',
  summary:
    'Two foundational internet-scale data designs with quantitative capacity math, SQL/storage internals, 64-bit Snowflake bit packing vs. UUIDv7, consistent hashing vnodes, sloppy quorums, and Merkle anti-entropy.',
  status: 'ready',
  sections: [
    {
      id: 'url-shortener-scale-and-ids',
      number: '8.1.1',
      title: 'URL Shortener: Capacity Math, HTTP Redirects & Schema',
      depth: 'concept',
      prerequisites: [
        'Chapter 1 (7-Step Design Loop & PostgreSQL Storage Selection)',
        'Chapter 2 (Back-of-the-Envelope QPS/RAM Sizing)',
        'Section 4.1.2 (Singleflight & Negative Caching)',
      ],
      summary:
        'Quantitative sizing for 100M monthly writes and 40k peak RPS reads, 301 vs. 302 HTTP redirect trade-offs, Base62 address-space bounds, and negative caching against 404 floods.',
      terms: ['Uniform Resource Locator (URL)', 'Base62', 'HTTP 301 vs 302', 'Negative Caching', 'Singleflight'],
      slides: [
        {
          id: 'url-shortener-primer-base62',
          title: 'Motivating Problem: Collision-Free Short Codes & Base62 Encoding',
          subtitle:
            'Why hash truncation triggers retry loops, a small-number Base62 trace (125 to "21"), and plain-English URL shortener vocabulary',
          tag: 'Case Study 1 · Primer & Trace',
          fragments: 1,
          takeaway:
            'Assign a unique integer ID first and convert it deterministically to Base62 (62^7 ≈ 3.52 trillion codes) so every write succeeds in one step without collision checks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Naive Hash-and-Truncate Fails
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Hashing a long URL (e.g., <code>MD5(long_url)</code>) and slicing the first 7 characters causes{' '}
                    <strong>birthday collisions</strong>: two different URLs can map to the same 7-char string, forcing
                    every write into a read-check-retry database loop. Meanwhile, a single central SQL{' '}
                    <code>AUTO_INCREMENT</code> counter locks on one machine.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number Base62 Trace (ID 125 → &quot;21&quot;)
                  </div>
                  <div className="mono" style={{ fontSize: '0.79rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    <div>
                      Alphabet (62 chars): <code>0–9</code> (0..9), <code>a–z</code> (10..35), <code>A–Z</code> (36..61)
                    </div>
                    <div>
                      1) <code>125 ÷ 62 = 2</code> rem <code>1</code> → <code>alphabet[1] = &quot;1&quot;</code>
                    </div>
                    <div>
                      2) <code>2 ÷ 62 = 0</code> rem <code>2</code> → <code>alphabet[2] = &quot;2&quot;</code>
                    </div>
                    <div>
                      Read bottom-up: <strong style={{ color: 'var(--ok)' }}>Base62(125) = &quot;21&quot;</strong> (2×62 +
                      1 = 125). At 7 chars: <code>62^7 ≈ 3.52 trillion</code> unique codes!
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">On-Canvas Vocabulary Primer (Zero External Lookup)</div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem 0.9rem', fontSize: '0.81rem', lineHeight: 1.5 }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>Short Code:</strong> Compact 7-character URL suffix (e.g., <code>21</code>) mapped 1-to-1
                      to a long destination URL.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Base62:</strong> Base-62 numeral encoding using <code>0-9, a-z, A-Z</code> (omits{' '}
                      <code>+</code>, <code>/</code>, <code>=</code> from Base64 so codes stay URL-safe).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>HTTP 301 vs 302:</strong> <code>301</code> caches redirects forever in browsers/CDNs
                      (blind to clicks); <code>302</code> (or <code>307</code>) hits your origin each click for analytics
                      and link revocation.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>201 Created:</strong> HTTP status code returned by <code>POST /v1/urls</code> confirming
                      creation of a new short link.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Snowflake ID / Key Generation:</strong> Distributed 64-bit time-ordered integer ID scheme
                      allowing many pods to mint unique IDs independently.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Negative Caching &amp; Bloom Filter:</strong> Storing short-lived 404 markers (
                      <code>EX 60</code>) in Redis or checking an in-RAM bitset filter so non-existent codes never reach
                      PostgreSQL.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start every URL Shortener design by resolving the core <strong>write-path invariant</strong>: how do we
                mint billions of short codes without collisions and without a single central sequence bottleneck?
                Truncating cryptographic hashes like <code>MD5</code> introduces birthday collisions, forcing slow
                check-and-retry loops against the database.
              </p>
              <p>
                Instead, allocate a unique integer ID first and convert it deterministically into{' '}
                <strong>Base62</strong>. Tracing <code>125</code> by repeated division by <code>62</code> gives
                remainders <code>1</code> and <code>2</code>, yielding <code>&quot;21&quot;</code> (<code>2×62 + 1</code>).
                Extending to 7 Base62 characters covers <code>62^7 ≈ 3.52 trillion</code> codes, while pairing{' '}
                <strong>201 Created</strong> writes, <strong>301 vs 302</strong> redirect semantics,{' '}
                <strong>Snowflake ID</strong> generation, and <strong>Negative Caching / Bloom Filters</strong> prepares
                us for the capacity math and schema next.
              </p>
            </>
          ),
        },
        {
          id: 'url-shortener-requirements-math',
          title: 'Case Study 1: URL Shortener Capacity Sizing & Base62 Bounds',
          subtitle:
            'Uniform Resource Locator (URL) Shortener sizing for 100M new links/month, 100:1 read-to-write ratio, and 7-character Base62 space',
          tag: 'Case Study 1 · Basics & Sizing',
          fragments: 1,
          takeaway:
            '100M writes/month is only ~40 writes/s avg (40k peak read RPS); 7-char Base62 gives 3.52 trillion unique codes, and the 20% daily hot set fits in ~35 GB of Redis RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Back-of-the-Envelope (BOE) Sizing & Base62 Keyspace"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Write & Read Queries Per Second (QPS) / Requests Per Second (RPS)',
                    tex: String.raw`\text{Write}_{\text{avg}} = \frac{10^8}{2.592 \times 10^6\text{ s}} \approx 38.6\text{ /s} \;\xrightarrow{10\times\text{ burst}}\; 400\text{ W/s}, \quad \text{Read}_{\text{peak}} = 100 \times 400 = 40{,}000\text{ RPS}`,
                    note: 'Where Write_avg = average monthly link creation rate (10^8 links / 2.592×10^6 s in 30 days = 38.6/s, bursting 10× to 400 W/s) and Read_peak = peak redirect rate at 100:1 read/write ratio (40,000 RPS). API: POST /v1/urls (201 Created) and GET /{short_code}.',
                  },
                  {
                    label: '5-Year Replicated Storage & Hot Random Access Memory (RAM) Working Set',
                    tex: String.raw`S_{5\text{yr}} = 6\times 10^9 \times 500\text{ B} = 3\text{ TB raw (9 TB at }3\times\text{)}, \quad \text{RAM}_{\text{cache}} = 0.20 \times (4{,}000 \times 86{,}400) \times 500\text{ B} \approx 34.6\text{ GB}`,
                    note: 'Where S_5yr = 5-year storage (60 mo × 10^8 = 6B rows × 500 B/row = 3 TB raw, 9 TB at 3× replication), and RAM_cache = Redis working set assuming 0.20 (hot 20% daily Pareto set) of 4,000 avg read RPS × 86,400 s/day × 500 B ≈ 34.6 GB—fitting inside one 64 GB Redis primary + replicas.',
                  },
                  {
                    label: 'Base62 Alphabet [0-9, a-z, A-Z] Keyspace Bound',
                    tex: String.raw`62^7 = 3{,}521{,}614{,}606{,}208 \approx 3.52 \times 10^{12}\text{ codes} \quad (\text{vs. } 62^6 \approx 56.8\text{B})`,
                    note: 'At 1.2B links/year, 7 Base62 characters last >2,900 years—while fitting comfortably inside an unsigned 42-bit integer (2^42 ≈ 4.4T) or masked 64-bit Snowflake ID.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Hypertext Transfer Protocol (HTTP) 301 vs. 302 Redirect Trade-Off">
                  <strong>301 Moved Permanently</strong> instructs browsers and Content Delivery Networks (CDNs) to cache
                  the redirect forever—slashing origin RPS but making you blind to click analytics and unable to revoke
                  phishing links. <strong>302 Found</strong> (or <strong>307</strong>) routes each click through your
                  edge/origin so clickstreams stream to Kafka while Redis absorbs the database read.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three <strong>Derivation</strong> steps in order: first, dividing <code>10^8</code>{' '}
                monthly writes by <code>2.592×10^6 s</code> (30 days) yields <code>Write_avg ≈ 38.6/s</code> (bursting
                10× to <code>400 W/s</code>), while a <code>100:1</code> read ratio produces <code>Read_peak = 40,000 RPS</code>.
                Second, <code>S_5yr</code> grows to <code>3 TB</code> raw (<code>9 TB</code> at 3× replication) across 6
                billion rows, whereas <code>RAM_cache</code> for the hot <code>0.20</code> (20%) daily working set is only{' '}
                <code>34.6 GB</code>—easily served from Redis RAM in under 2 ms.
              </p>
              <p>
                Third, <code>62^7 ≈ 3.52 trillion</code> Base62 codes comfortably covers millennia of growth without
                birthday-collision retry loops. Finally, examine the <strong>HTTP 301 vs. 302 Callout</strong>: choosing
                <code>301</code> offloads traffic to browser/CDN caches at the cost of losing click analytics and link
                revocation, whereas <code>302</code>/<code>307</code> preserves telemetry and revocation while Redis
                handles the 40k RPS read load cheaply.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9110: HTTP Semantics (Section 15.4 Redirection 3xx)',
              authors: 'Roy T. Fielding, Mark Nottingham, & Julian Reschke',
              venue: 'IETF',
              year: 2022,
              note: 'Defines cacheability semantics distinguishing 301 Moved Permanently from 302 Found and 307 Temporary Redirect.',
            },
          ],
        },
        {
          id: 'url-shortener-schema-and-penetration',
          title: 'Relational Schema, Base62 Encoding & 404 Cache Penetration',
          subtitle:
            'PostgreSQL Structured Query Language (SQL) schema, collision-free integer-to-Base62 mapping, and defending against malicious non-existent link floods',
          tag: 'Case Study 1 · Schema & Cache Defense',
          fragments: 1,
          takeaway:
            'Assign a unique 64-bit ID first, encode to Base62 without random collision retries, and cache negative 404 lookups (short TTL) + Singleflight to stop database penetration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="PostgreSQL Sharded Table & Collision-Free Base62 Mapping"
                filename="url_shortener.sql"
                language="sql"
                code={`CREATE TABLE short_urls (
  id          BIGINT       PRIMARY KEY,  -- 64-bit Snowflake ID
  short_code  VARCHAR(12)  NOT NULL,     -- Base62(id) or custom alias
  long_url    TEXT         NOT NULL,
  user_id     BIGINT       NOT NULL,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
  expires_at  TIMESTAMPTZ
);

CREATE UNIQUE INDEX ux_short_urls_code ON short_urls (short_code);
CREATE INDEX ix_short_urls_expires ON short_urls (expires_at)
  WHERE expires_at IS NOT NULL;`}
                steps={[
                  {
                    title: '64-Bit Primary Key (Zero Coordination)',
                    lines: [1, 2],
                    tag: 'PK',
                    explanation:
                      'Using an ordered 64-bit Snowflake ID as PRIMARY KEY avoids random UUID (128-bit Universally Unique Identifier) B-Tree page splits and enables sharding by hash(short_code) across 16 PostgreSQL shards without a central sequence bottleneck.',
                  },
                  {
                    title: 'Unique Index on short_code & TIMESTAMPTZ UTC Columns',
                    lines: [3, 6, 10],
                    tag: 'LOOKUP',
                    explanation:
                      'GET /{short_code} resolves via O(log N) B-Tree lookup on ux_short_urls_code on cache miss; storing short_code explicitly also supports vanity aliases, while TIMESTAMPTZ stores UTC-normalized timestamps with time zone.',
                  },
                  {
                    title: 'Partial Index for Garbage Collection (GC) / TTL Sweeps',
                    lines: [7, 11, 12],
                    tag: 'GC',
                    explanation:
                      'GC (Garbage Collection, i.e., background expiration cleanup) queries only rows with expires_at IS NOT NULL—keeping this partial index tiny when 95% of links never expire.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Failure Mode: 404 Cache Penetration & Viral-Link Stampede">
                  An attacker spraying 40,000 RPS of random non-existent codes (<code>/zzzz999</code>) misses Redis
                  every time and hammers PostgreSQL! Fix with <strong>Negative Caching</strong> (storing a tombstone
                  entry via <code>SET short:404:&lt;code&gt; &quot;&quot; EX 60</code> where <code>EX 60</code> sets a
                  60-second Time-To-Live) or an in-memory <strong>Bloom Filter</strong> (a probabilistic bitset requiring
                  ~7.2 GB for 6B keys at 1% false-positive rate that rejects unknown codes before hitting DB), and wrap
                  viral hot-key misses in <strong>Singleflight</strong> coalescing so 10k concurrent clicks trigger 1 DB
                  query.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>SQL Data Definition Language (DDL)</strong> in <code>url_shortener.sql</code>:
                making the 64-bit Snowflake <code>id</code> the <code>PRIMARY KEY</code> keeps B-Tree inserts sequential
                (unlike random 128-bit <code>UUID</code> v4 values that scatter page splits), while{' '}
                <code>ux_short_urls_code</code> gives O(log N) lookup for both generated Base62 codes and vanity aliases.
                Both <code>created_at</code> and <code>expires_at</code> use <code>TIMESTAMPTZ</code> (UTC timestamps
                with time zone), and the partial index <code>ix_short_urls_expires</code> keeps background{' '}
                <strong>Garbage Collection (GC)</strong> expiration sweeps tiny.
              </p>
              <p>
                Then trace the <strong>404 Cache Penetration defense</strong>: if a botnet sprays 40,000 RPS of bogus
                codes, a positive-only cache passes every miss straight to PostgreSQL. Adding{' '}
                <strong>Negative Caching</strong> (<code>EX 60</code> = 60-second TTL tombstone in Redis) or an in-RAM{' '}
                <strong>Bloom Filter</strong> (~7.2 GB for 6B keys) blocks invalid lookups at the cache/memory tier,
                while <strong>Singleflight</strong> coalesces concurrent misses on viral links into a single DB query.
                To hide link volume from competitors, scramble the low bits with a Feistel permutation before Base62
                encoding.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'snowflake-id-internals-and-uuidv7',
      number: '8.1.2',
      title: 'Snowflake 64-Bit ID Internals, NTP Skew & SOTA UUIDv7',
      depth: 'internals',
      prerequisites: ['Section 8.1.1 (URL Shortener Scale & Schema)', 'Section 1.2.1 (B-Tree Append Locality)'],
      summary:
        'Bit-level dissection of Twitter Snowflake 64-bit IDs, worked encoding trace, Network Time Protocol (NTP) backward clock-step failure modes, and 2024–2026 RFC 9562 UUIDv7 comparison.',
      terms: ['Snowflake ID', 'Network Time Protocol (NTP)', 'UUIDv7 (RFC 9562)', 'B-Tree Locality'],
      slides: [
        {
          id: 'snowflake-bitfield-layout',
          title: '64-Bit Snowflake Anatomy: 41 + 5 + 5 + 12 Bits',
          subtitle:
            'Inspect every bit slice of a signed 64-bit integer ID yielding 4,096 IDs/ms per worker with zero cross-datacenter locks',
          tag: 'Case Study 1 · Bit-Level Internals',
          fragments: 1,
          takeaway:
            'Packing 41-bit ms timestamp + 10-bit topology + 12-bit per-ms sequence into 64 bits yields time-sortable IDs at 4.096M IDs/sec per worker without coordination.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="Twitter Snowflake 64-Bit ID Layout"
                wordWidthLabel="64-bit signed BIGINT"
                defaultSelectedId="ts"
                segments={[
                  {
                    id: 'sign',
                    bits: '63',
                    name: 'Sign',
                    value: '0',
                    widthWeight: 0.7,
                    tone: 'default',
                    description:
                      'Always 0 so the ID stays non-negative in signed 64-bit SQL BIGINT, Java long, and Protobuf (Protocol Buffers, Google binary wire format) int64.',
                  },
                  {
                    id: 'ts',
                    bits: '62:22',
                    name: 'Timestamp (41b)',
                    value: 'Δt ms',
                    widthWeight: 3.4,
                    tone: 'accent',
                    description:
                      'Milliseconds since custom epoch (e.g. 2025-01-01T00:00:00Z). 2^41 ms = 2,199,023,255,552 ms ≈ 69.7 years before wrap.',
                    hardwareEffect: 'Monotonic high bits keep B-Tree primary key inserts append-only (~10x fewer page splits than random UUIDv4).',
                  },
                  {
                    id: 'dc',
                    bits: '21:17',
                    name: 'Datacenter (5b)',
                    value: '0..31',
                    widthWeight: 1.2,
                    tone: 'teal',
                    description: '5-bit Datacenter / Availability Zone ID supporting up to 32 independent clusters.',
                  },
                  {
                    id: 'wk',
                    bits: '16:12',
                    name: 'Worker (5b)',
                    value: '0..31',
                    widthWeight: 1.2,
                    tone: 'purple',
                    description:
                      '5-bit Worker ID assigned at boot via ZooKeeper/etcd (distributed consensus registries) or a Kubernetes StatefulSet ordinal (stable pod index 0..31; 32×32 = 1,024 generators).',
                  },
                  {
                    id: 'seq',
                    bits: '11:0',
                    name: 'Sequence (12b)',
                    value: '0..4095',
                    widthWeight: 1.7,
                    tone: 'ok',
                    description:
                      'Per-millisecond counter incremented inside one worker. Exceeding 4,095 in the same ms spins until next_ms.',
                    hardwareEffect:
                      '4,096 IDs/ms = 4,096,000 IDs/sec per thread via an atomic (lock-free CPU increment) or mutex (mutual-exclusion lock).',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Worked Numerical Bit-Packing Example &amp; Bitwise Operators</div>
                  <div className="mono" style={{ fontSize: '0.79rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                    <div>
                      Operators: <code>&lt;&lt; k</code> (left-shift by <code>k</code> bits into target lane),{' '}
                      <code>|</code> (bitwise OR merges non-overlapping bit lanes into one 64-bit integer).
                    </div>
                    <div>
                      Given: <strong>Δt = 31,536,000,000 ms</strong> (1 yr), <strong>dc = 3</strong>,{' '}
                      <strong>worker = 11</strong>, <strong>seq = 42</strong>
                    </div>
                    <div>
                      id = (31,536,000,000 &lt;&lt; 22) | (3 &lt;&lt; 17) | (11 &lt;&lt; 12) | 42 ={' '}
                      <strong style={{ color: 'var(--accent)' }}>132,271,570,944,438,314</strong> → Base62:{' '}
                      <strong style={{ color: 'var(--ok)' }}>&quot;9rW4p8K2Q4&quot;</strong> (10 chars, or 7 chars if masked/epoch-compressed)
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk all <strong>5 bit slices</strong> of a 64-bit Snowflake ID from most-significant to
                least-significant bit: (1) <strong>Sign (bit 63)</strong> is fixed to <code>0</code> so signed types in
                SQL <code>BIGINT</code>, Java <code>long</code>, and Protobuf <code>int64</code> stay positive; (2){' '}
                <strong>Timestamp (bits 62:22, 41 bits)</strong> holds milliseconds since a custom epoch (~69.7 years)
                so inserts append monotonically at the B-Tree tail; (3) <strong>Datacenter (bits 21:17, 5 bits)</strong>{' '}
                identifies up to 32 regions/AZs; (4) <strong>Worker (bits 16:12, 5 bits)</strong> comes from ZooKeeper,
                etcd, or a Kubernetes StatefulSet ordinal (1,024 total workers); and (5){' '}
                <strong>Sequence (bits 11:0, 12 bits)</strong> counts <code>0..4095</code> IDs per ms via an atomic
                increment or mutex (4.096M IDs/s per thread).
              </p>
              <p>
                In the bit-packing trace, shifting <code>Δt = 31,536,000,000</code> left by <code>22</code> bits,{' '}
                <code>dc = 3</code> by <code>17</code>, and <code>worker = 11</code> by <code>12</code>, then bitwise-ORing
                with <code>seq = 42</code> produces <code>132,271,570,944,438,314</code> (Base62{' '}
                <code>&quot;9rW4p8K2Q4&quot;</code>). If a URL shortener requires strictly 7-char codes (
                <code>&le; 3.52T</code>), pair a 64-bit Snowflake PK with a 42-bit permuted counter for{' '}
                <code>short_code</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Announcing Snowflake: Network-Scale ID Generation',
              authors: 'Ryan King et al. (Twitter Engineering)',
              venue: 'Twitter Engineering Blog',
              year: 2010,
              note: 'Original 41+5+5+12 bit layout generating time-ordered 64-bit IDs at 10k+ IDs/s per node.',
            },
          ],
        },
        {
          id: 'url-shortener-sequence-and-clock-skew',
          title: 'Write/Read Sequence, NTP Clock Rollback & SOTA UUIDv7',
          subtitle:
            'End-to-end request flow, Network Time Protocol (NTP) backward clock-step hazards, and 2024–2026 RFC 9562 Universally Unique Identifier Version 7 (UUIDv7)',
          tag: 'Case Study 1 · SOTA & Failure Modes',
          fragments: 1,
          takeaway:
            'Snowflake breaks if NTP steps wall clock backward (duplicate IDs!); guard with monotonic clock anchoring or adopt RFC 9562 UUIDv7 when 128-bit IDs are acceptable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Write & Redirect Path + NTP Clock Rollback Fault"
                actors={[
                  { id: 'client', label: 'Client', sublabel: 'Browser / API' },
                  { id: 'api', label: 'URL Pod', sublabel: 'Snowflake + App' },
                  { id: 'redis', label: 'Redis Cluster', sublabel: 'Look-Aside' },
                  { id: 'pg', label: 'PostgreSQL', sublabel: 'Sharded Primary' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'api',
                    label: 'POST /v1/urls {long_url}',
                    detail: 'Client submits long URL; API validates scheme (https://) and checks rate limit.',
                    cost: '1 ms',
                  },
                  {
                    from: 'api',
                    to: 'api',
                    label: 'Allocate Snowflake ID + Base62',
                    detail: 'Reads monotonic-anchored clock Δt, increments 12-bit sequence under worker lock.',
                    cost: '< 0.01 ms',
                  },
                  {
                    from: 'api',
                    to: 'pg',
                    label: 'INSERT INTO short_urls ...',
                    detail: 'Writes canonical row to PostgreSQL shard; returns 201 Created to client.',
                    cost: '3 ms',
                  },
                  {
                    from: 'client',
                    to: 'api',
                    label: 'GET /{short_code} (Read Hit/Miss)',
                    detail: 'Checks Redis GET short:{code}; on miss uses Singleflight to read PostgreSQL once and SET EX 86400.',
                    cost: '1.5 ms hit',
                    kind: 'return',
                  },
                  {
                    from: 'api',
                    to: 'api',
                    label: 'FAULT: Network Time Protocol (NTP) jumps wall clock -50 ms!',
                    detail: 'If worker reads raw gettimeofday() (OS wall-clock syscall), now_ts < last_ts re-issues already-used timestamps and collides on PRIMARY KEY!',
                    cost: 'DUPLICATE ID ✗',
                    kind: 'fault',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="Clock-Rollback Mitigation & 2024–2026 SOTA: RFC 9562 UUIDv7">
                  <strong>Snowflake Defense:</strong> Anchor wall time once at boot and advance via{' '}
                  <code>CLOCK_MONOTONIC</code> (OS monotonic tick counter since boot that never steps backward—never raw{' '}
                  <code>CLOCK_REALTIME</code> or <code>gettimeofday()</code>, which Network Time Protocol (NTP) can step
                  backward); refuse IDs or rotate <code>worker_id</code> if drift exceeds 5 ms.{' '}
                  <strong>SOTA Alternative (UUIDv7 — Universally Unique Identifier Version 7, RFC 9562, 2024):</strong>{' '}
                  128-bit IDs with a 48-bit Unix millisecond prefix + 12-bit sub-ms monotonic counter + 62 random bits.
                  Zero worker-ID coordination, B-Tree friendly append locality, and native PostgreSQL 18{' '}
                  <code>uuidv7()</code> support—at the cost of 16 bytes vs. 8 bytes!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace all <strong>5 steps</strong> of the <code>SequenceDiagram</code>: (1) the client submits{' '}
                <code>POST /v1/urls</code> (validated and rate-limited in ~1 ms); (2) the URL Pod reads its
                monotonic-anchored clock and increments its 12-bit sequence in <code>&lt;0.01 ms</code>; (3) it inserts
                the canonical row into PostgreSQL (~3 ms) and returns <code>201 Created</code>; (4) on{' '}
                <code>GET /&#123;short_code&#125;</code>, Redis answers hits in ~1.5 ms while misses coalesce through{' '}
                <strong>Singleflight</strong> and populate Redis with <code>EX 86400</code>; and (5) if an{' '}
                <strong>NTP</strong> daemon steps wall time backward by <code>-50 ms</code>, any pod reading raw{' '}
                <code>gettimeofday()</code> / <code>CLOCK_REALTIME</code> re-emits past timestamps and collides on{' '}
                <code>PRIMARY KEY</code>!
              </p>
              <p>
                Defend Snowflake by anchoring wall time at boot and advancing via <code>CLOCK_MONOTONIC</code> (failing
                closed if backward drift exceeds 5 ms), or adopt <strong>RFC 9562 UUIDv7</strong> (16 bytes, zero
                worker-ID coordination, native in PostgreSQL 18) when compact 8-byte URL length is not required.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9562: Universally Unique IDentifiers (UUIDs) — UUIDv7',
              authors: 'Kyzer R. Davis, Brad G. Peabody, & Paul J. Leach',
              venue: 'IETF',
              year: 2024,
              note: 'Standardizes 48-bit Unix-epoch millisecond time-ordered UUIDv7 for B-Tree database locality.',
            },
          ],
        },
        {
          id: 'url-snowflake-check',
          title: 'Retrieval Check: URL Shortener & Snowflake ID Failure Modes',
          subtitle: 'Diagnose why naive implementations fail under 404 attacks and NTP clock jumps',
          tag: 'Check · Case Study 1',
          fragments: 0,
          takeaway:
            'Negative caching + Singleflight stops DB penetration on 404 floods, while monotonic clock anchoring prevents duplicate Snowflake IDs during NTP steps.',
          visual: (
            <CheckQuestion
              scenario="Your URL Shortener issues 64-bit Snowflake IDs using wall-clock gettimeofday() and caches valid short_code -> long_url mappings in Redis with a 24-hour TTL. At 02:00 UTC, an NTP daemon steps the host clock backward by 120 ms while a botnet sprays 30,000 RPS of random non-existent short codes."
              prompt="Which pair of failure modes occurs immediately without extra defenses?"
              correctId="b"
              options={[
                {
                  id: 'a',
                  label: 'Base62 arithmetic overflows 7 characters and Redis evicts all hot keys via LRU',
                  detail: 'Base62 encoding wraps at 3.52T while Redis deletes valid links during 404 queries.',
                },
                {
                  id: 'b',
                  label: 'Snowflake emits duplicate IDs on clock step and 404s bypass Redis to hammer PostgreSQL',
                  detail: 'Wall-clock rollback reuses past timestamps (PK collision) while cache misses punch straight to DB.',
                },
                {
                  id: 'c',
                  label: 'HTTP 302 redirects are permanently cached by browsers and drop all PostgreSQL connections',
                  detail: '302 responses lock browsers onto stale URLs and saturate TCP ephemeral ports.',
                },
                {
                  id: 'd',
                  label: 'UUIDv7 loses B-Tree locality and Singleflight amplifies 404 queries by 100x',
                  detail: 'Singleflight multiplies uncached requests rather than coalescing identical concurrent keys.',
                },
              ]}
              explanation="Reading raw wall-clock time across an NTP backward step lets Snowflake regenerate already-issued timestamps (colliding on the primary key). Simultaneously, random non-existent short codes always miss a positive-only Redis cache, hitting PostgreSQL at 30,000 RPS unless blocked by Negative Caching or a Bloom Filter."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate all four options carefully: <strong>(b) is correct</strong> because reading raw wall-clock{' '}
                <code>gettimeofday()</code> across a 120 ms NTP backward step lets Snowflake regenerate previously
                issued timestamps (PK collision), while random non-existent short codes always miss a positive-only
                Redis cache and hit PostgreSQL at 30,000 RPS unless blocked by Negative Caching or a Bloom Filter.
              </p>
              <p>
                <strong>(a) is wrong</strong> because <code>62^7 ≈ 3.52T</code> does not overflow from one clock jump and
                404 lookups do not touch existing hot keys; <strong>(c) is wrong</strong> because HTTP 302 is temporary
                (not permanently cached by browsers); and <strong>(d) is wrong</strong> because UUIDv7 preserves B-Tree
                locality via its 48-bit timestamp prefix and Singleflight coalesces—never amplifies—concurrent misses.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dynamo-kv-partitioning-and-quorums',
      number: '8.1.3',
      title: 'Dynamo Key-Value Store: Vnodes, Quorum Math & Sloppy Quorums',
      depth: 'mechanism',
      prerequisites: [
        'Section 1.2.2 (Key-Value & Wide-Column Storage)',
        'Section 4.2.1 (Consistent Hashing & Virtual Nodes)',
        'Section 4.2.3 (Multi-Region Replication & Quorums)',
      ],
      summary:
        'Consistent hashing with virtual nodes (vnodes), tunable quorum replication (W + R > N), sloppy quorum with hinted handoff, and why availability trades off strict consistency.',
      terms: ['Consistent Hashing', 'Virtual Nodes (vnodes)', 'Quorum (W + R > N)', 'Sloppy Quorum', 'Hinted Handoff'],
      slides: [
        {
          id: 'dynamo-kv-primer-ring-quorum',
          title: 'Motivating Problem: Why Modulo Hashing Breaks & Quorum Replication Basics',
          subtitle:
            'Why hash(key) % N triggers mass migration on node changes, a 3-node ring + N=3, W=2, R=2 trace, and plain-English KV vocabulary',
          tag: 'Case Study 2 · Primer & Trace',
          fragments: 1,
          takeaway:
            'Consistent hashing remaps only ~1/M keys when adding a host, while N=3 replicas with W=2 writes and R=2 reads guarantees at least one overlapping up-to-date replica.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Naive Modulo Hashing &amp; 1-Node Storage Fail
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Routing keys with <code>hash(key) % N</code> breaks whenever a storage node joins or crashes: scaling
                    from <code>N = 3</code> to <code>N = 4</code> changes the modulo base and moves{' '}
                    <strong>~75% of all keys</strong> across the network at once! Meanwhile, storing each key on only 1
                    server loses data or availability the moment one SSD or power supply fails.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number Trace: 3-Node Ring &amp; Quorum (N=3, W=2, R=2)
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    <div>
                      Ring <code>[0..99]</code>: <code>N1@10</code>, <code>N2@45</code>, <code>N3@80</code>. Key{' '}
                      <code>&quot;cart:42&quot;</code> hashes to <code>32</code>.
                    </div>
                    <div>
                      Clockwise walk from <code>32</code> → Preference List: <strong>[N2, N3, N1]</strong>.
                    </div>
                    <div>
                      Write (<code>W=2</code>): <code>PUT(v2)</code> ACKs on <code>&#123;N2, N3&#125;</code> (N1 lags at{' '}
                      <code>v1</code>).
                    </div>
                    <div>
                      Read (<code>R=2</code>): queries <code>&#123;N1, N3&#125;</code> → overlaps on{' '}
                      <strong style={{ color: 'var(--ok)' }}>N3 (v2)</strong>! (<code>2 + 2 &gt; 3</code>).
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">On-Canvas Vocabulary Primer (Zero External Lookup)</div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem 0.9rem', fontSize: '0.81rem', lineHeight: 1.5 }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>Hash Ring:</strong> A circular integer space (<code>0..2^32-1</code> wrapping back to 0)
                      where both hashed keys and server tokens sit.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Virtual Nodes (vnodes):</strong> Many logical token positions per physical server on the
                      ring so key counts stay balanced and recovery streams in parallel.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Coordinator &amp; Preference List:</strong> The request-handling node (Coordinator) walks
                      clockwise to find the <code>N</code> distinct physical hosts (Preference List) owning a key.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Quorum N / W / R:</strong> <code>N</code> = total replicas per key; <code>W</code> = write
                      ACKs required; <code>R</code> = replicas queried on read.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Sloppy Quorum &amp; Hinted Handoff:</strong> Writing to a standby host outside the home
                      list during a partition with a <em>hint</em> tag to replay once the home host recovers.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>IOPS:</strong> Input/Output Operations Per Second—random disk reads/writes an NVMe SSD
                      sustains without queuing stalls.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Begin Case Study 2 by showing why naive <code>hash(key) % N</code> partitioning collapses at petabyte
                scale: adding a single node from <code>N=3</code> to <code>N=4</code> reshuffles roughly 75% of keys,
                whereas a circular <strong>Hash Ring</strong> with <strong>Virtual Nodes (vnodes)</strong> moves only{' '}
                <code>~1/M</code> keys across <code>M</code> existing hosts.
              </p>
              <p>
                Walk the concrete 3-node trace on <code>[0..99]</code>: key <code>cart:42</code> hashing to{' '}
                <code>32</code> maps clockwise to preference list <code>[N2, N3, N1]</code>. Under{' '}
                <code>N=3, W=2, R=2</code>, any write quorum of 2 nodes and read quorum of 2 nodes must share at least 1
                replica (<code>N3</code>), returning the latest version <code>v2</code>. This primer sets up vnodes,
                quorum profiles, and hinted handoff on the next two slides.
              </p>
            </>
          ),
        },
        {
          id: 'dynamo-consistent-hash-vnodes',
          title: 'Case Study 2: Distributed Key-Value (KV) Store & Consistent Hashing Vnodes',
          subtitle:
            'Partitioning petabyte Key-Value (KV) data with Replication Factor N = 3 and V = 256 Virtual Nodes (vnodes) per physical server',
          tag: 'Case Study 2 · Partitioning',
          fragments: 1,
          takeaway:
            'Assigning V = 256 virtual nodes per physical server cuts key-distribution skew below 5% and parallelizes node recovery across the entire cluster.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConsistentHashRingSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Sizing a 100-TB Dynamo Cluster (QPS & RAM Budget)">
                  Target: <strong>100 TB</strong> logical KV data (<code>300 TB</code> at <code>N = 3</code>),{' '}
                  <strong>200k Writes/s</strong>, <strong>500k Reads/s</strong>, P99 &lt; 15 ms. With{' '}
                  <strong>50 hosts</strong> (each 8 TB Non-Volatile Memory Express (NVMe) SSD + 128 GB RAM + 12,800 vnodes
                  total), each host stores <strong>6 TB</strong> (75% disk fill) and handles{' '}
                  <code>(200k × 3) / 50 = 12k</code> replica writes/s + <code>30k</code> replica reads/s—comfortably
                  under NVMe Input/Output Operations Per Second (IOPS) limits!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk the <strong>ConsistentHashRingSvg</strong> diagram from left to right: key <code>K</code> hashes onto
                the <code>[0..2^32-1]</code> ring just before <code>N2·v0</code>, so the coordinator walks clockwise to
                assemble <code>PreferenceList(K) = [N2, N3, N1]</code>—crucially skipping duplicate vnodes belonging to
                the same physical server so all <code>N = 3</code> replicas land on distinct failure domains (racks/AZs).
              </p>
              <p>
                Assigning <code>V = 256</code> virtual nodes per host fixes two classic consistent-hashing problems: it
                drops storage-load variance from ~40% (1 token/host) to under 5%, and when a host joins or fails, data
                streams in 256 small parallel ranges across all 50 peers. In the <strong>100-TB sizing Callout</strong>,{' '}
                <code>300 TB</code> total replicated data splits into <code>6 TB</code> per host (75% of an 8 TB NVMe),
                while <code>12k</code> replica writes/s + <code>30k</code> replica reads/s fit well within NVMe IOPS.
              </p>
            </>
          ),
          references: [
            {
              label: 'Consistent Hashing and Random Trees: Distributed Caching Protocols for Relieving Hot Spots',
              authors: 'David Karger, Eric Lehman, Tom Leighton, Rina Panigrahy, Matthew Levine, & Daniel Lewin',
              venue: 'ACM STOC',
              year: 1997,
              note: 'Introduces consistent hashing bounding key remapping to O(K/N) when nodes join or leave.',
            },
            {
              label: 'Dynamo: Amazon’s Highly Available Key-value Store',
              authors: 'Giuseppe DeCandia, Deniz Hastorun, Madan Jampani, Gunavardhan Kakulapati, et al.',
              venue: 'ACM SOSP',
              year: 2007,
              note: 'Defines virtual nodes, preference lists, sloppy quorums, hinted handoff, vector clocks, and Merkle anti-entropy.',
            },
          ],
        },
        {
          id: 'dynamo-quorum-math-and-sloppy',
          title: 'Strict Quorum Intersection (W + R > N) vs. Sloppy Quorum Hinted Handoff',
          subtitle:
            'Pigeonhole proof for Write Quorum (W) + Read Quorum (R) > Replication Factor (N), and how Hinted Handoff preserves writes during partitions',
          tag: 'Case Study 2 · Quorum & Handoff',
          fragments: 1,
          takeaway:
            'W + R > N guarantees read/write overlap only on fixed preference replicas; Sloppy Quorum writes hints to standby nodes for availability, temporarily forfeiting strict overlap.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Quorum Overlap Invariant & Tunable Profiles (N = 3)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Pigeonhole Quorum Intersection Condition',
                    tex: String.raw`W + R > N \quad \Longrightarrow \quad |S_W \cap S_R| \ge W + R - N \ge 1`,
                    note: 'Where N = total replicas on the preference list, W = write quorum ACKs required, R = read quorum nodes queried, S_W = the W replicas that ACKed the write, and S_R = the R replicas queried on read. Their intersection contains at least 1 up-to-date replica.',
                  },
                  {
                    label: 'Latency vs. Durability Profiles (N = 3)',
                    tex: String.raw`(W=2,\,R=2):\text{ balanced},\quad (W=3,\,R=1):\text{ fast read},\quad (W=1,\,R=3):\text{ fast write}`,
                    note: 'Warning: W = 1, R = 3 risks data loss if the sole acknowledged writer crashes before async replication; W = 2, R = 2 tolerates 1 node failure on both write and read paths.',
                  },
                  {
                    label: 'Sloppy Quorum Availability Trade-Off',
                    tex: String.raw`S_W^{\text{sloppy}} \subset \text{HealthyReplicas} \not\subseteq \text{HomeList}_N \;\Longrightarrow\; |S_W^{\text{sloppy}} \cap S_R| \text{ may be } 0`,
                    note: 'Where HomeList_N = the N canonical preference-list replicas {N1, N2, N3}. When a home node is unreachable, the coordinator writes to standby N4 with a Hinted Handoff tag—preserving availability while risking stale reads until N4 drains back to N2.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Hinted Handoff Lifecycle Under Temporary Partition (N=3, W=2)"
                  columns={['Component / Replica', 'State for key=cart:42', 'Transition']}
                  steps={[
                    {
                      label: 'Healthy Cluster',
                      summary: 'Home preference list for key=cart:42 is [N1, N2, N3]. Version v1 exists on all three.',
                      state: {
                        'Coordinator (N1)': 'Home primary · v1',
                        'Home Replica N2': 'Healthy · v1',
                        'Home Replica N3': 'Healthy · v1',
                        'Standby Node N4': 'Idle (no data for cart:42)',
                      },
                    },
                    {
                      label: 'N2 Partitioned -> Hint Written',
                      summary: 'Client sends PUT(cart:42, v2). N1 & N3 fail to reach N2, so N1 writes v2 to standby N4 with hint {target: N2}. W=2 satisfied!',
                      status: 'fault',
                      state: {
                        'Coordinator (N1)': 'Committed v2 locally',
                        'Home Replica N2': 'UNREACHABLE (stale v1!)',
                        'Home Replica N3': 'Committed v2',
                        'Standby Node N4': 'Hinted store: v2 {for: N2}',
                      },
                    },
                    {
                      label: 'N2 Recovers -> Hint Drained',
                      summary: 'N4 detects N2 heartbeat recovery, streams hinted v2 to N2, and deletes local hint. Strict W+R>N invariant restored.',
                      status: 'ok',
                      state: {
                        'Coordinator (N1)': 'Healthy · v2',
                        'Home Replica N2': 'Repaired · v2',
                        'Home Replica N3': 'Healthy · v2',
                        'Standby Node N4': 'Hint purged (clean)',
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
                Walk all <strong>3 Derivation steps</strong>: Step 1 proves by the pigeonhole principle that when{' '}
                <code>W + R &gt; N</code>, the write set <code>S_W</code> and read set <code>S_R</code> overlap on at
                least <code>W + R - N &ge; 1</code> replica; Step 2 contrasts balanced <code>(W=2, R=2)</code> against
                read-optimized <code>(W=3, R=1)</code> and fragile write-optimized <code>(W=1, R=3)</code>; Step 3 shows
                that under <strong>Sloppy Quorum</strong>, landing <code>S_W^sloppy</code> outside{' '}
                <code>HomeList_N</code> lets intersection drop to zero.
              </p>
              <p>
                Next trace the <strong>3 StateTrace steps</strong>: in Step 1, <code>[N1, N2, N3]</code> hold{' '}
                <code>v1</code>; in Step 2, <code>N2</code> partitions so coordinator <code>N1</code> writes{' '}
                <code>v2</code> onto standby <code>N4</code> with hint <code>&#123;for: N2&#125;</code>; in Step 3,{' '}
                <code>N2</code> recovers, <code>N4</code> streams the hint and purges it. Remember the Staff interview
                trap: even strict <code>W + R &gt; N</code> is not linearizable without read-repair-before-return or
                Paxos/Raft consensus.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dynamo-merkle-lsm-and-sota',
      number: '8.1.4',
      title: 'Merkle Anti-Entropy, Vector Clocks, LSM Storage & SOTA Consensus',
      depth: 'internals',
      prerequisites: [
        'Section 8.1.3 (Dynamo Vnodes & Quorums)',
        'Section 1.2.1 (LSM-Tree Compaction & Write Amplification)',
        'Section 4.2.3 (Conflict Resolution: LWW vs. CRDTs)',
      ],
      summary:
        'Merkle tree background synchronization, Log-Structured Merge-Tree (LSM) SSTables, Vector Clock sibling resolution vs. Last-Write-Wins (LWW), and the modern DynamoDB/ScyllaDB shift to Raft/Paxos.',
      terms: ['Merkle Tree', 'Anti-Entropy', 'Vector Clock', 'Last-Write-Wins (LWW)', 'Log-Structured Merge-Tree (LSM)'],
      slides: [
        {
          id: 'dynamo-merkle-anti-entropy',
          title: 'Merkle Tree Anti-Entropy & Vector Clock Causal Reconciliation',
          subtitle:
            'Locating divergent replicas in O(log M) hash comparisons and preserving causal history across concurrent writes',
          tag: 'Case Study 2 · Anti-Entropy',
          fragments: 1,
          takeaway:
            'Merkle trees pinpoint missing keys across replicas without scanning terabytes, while Vector Clocks detect concurrent siblings that Last-Write-Wins (LWW) would silently drop.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MerkleAntiEntropySvg />

              <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.9rem', fontSize: '0.8rem', lineHeight: 1.5 }}>
                <div className="panel-box-title">On-Canvas Terms: Anti-Entropy, Merkle Trees &amp; Read Repair</div>
                <div className="lab-grid-2" style={{ gap: '0.4rem 0.9rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Merkle Tree &amp; O(log₂ M):</strong> Binary hash tree over <code>M</code> key-range
                    buckets; comparing roots and descending only mismatched subtrees pinpoints diffs in{' '}
                    <code>O(log₂ M)</code> hash exchanges.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Anti-Entropy:</strong> Background replica-sync daemon exchanging Merkle trees to heal
                    silently missed writes or bit-rot across partitions.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Read Repair &amp; RPC:</strong> On a <code>GET</code> Remote Procedure Call (RPC), if one
                    replica returns stale data, the coordinator pushes the winning version back synchronously or
                    asynchronously.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Vector Clock [N1:2]:</strong> Per-key map of <code>node:counter</code> pairs (e.g.,{' '}
                    <code>[N1:2]</code> = 2 writes coordinated by N1) used to detect causal order vs. concurrent
                    conflicts.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <SequenceDiagram
                  title="GET(k) Read Repair & Vector Clock Conflict Detection"
                  actors={[
                    { id: 'cli', label: 'Client', sublabel: 'Cart Service' },
                    { id: 'coord', label: 'Coordinator N1', sublabel: 'R=2 Quorum' },
                    { id: 'n2', label: 'Replica N2', sublabel: 'v=[N1:2]' },
                    { id: 'n3', label: 'Replica N3', sublabel: 'v=[N1:1, N3:1]' },
                  ]}
                  steps={[
                    {
                      from: 'cli',
                      to: 'coord',
                      label: 'GET(cart:42)',
                      detail: 'Client queries coordinator for key cart:42 with Read Quorum R = 2.',
                      cost: '1 ms',
                    },
                    {
                      from: 'coord',
                      to: 'n2',
                      label: 'ReadLocal / ReadRPC (N2)',
                      detail: 'N2 returns value A with vector clock [N1:2].',
                      cost: '1 ms',
                    },
                    {
                      from: 'coord',
                      to: 'n3',
                      label: 'ReadRPC (N3)',
                      detail: 'N3 returns value B with vector clock [N1:1, N3:1] — neither dominates the other!',
                      cost: '2 ms',
                      kind: 'fault',
                    },
                    {
                      from: 'coord',
                      to: 'cli',
                      label: 'Return Siblings [A, B] + Context',
                      detail: 'Coordinator returns both concurrent versions; client merges (e.g., union of shopping cart items) and writes back reconciled [N1:2, N3:1] (Read Repair).',
                      cost: 'Causal safe',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk <strong>MerkleAntiEntropySvg</strong> top to bottom: Replicas <code>N1</code> and <code>N2</code>{' '}
                own token range <code>[0x4000, 0x7FFF)</code> partitioned into <code>M</code> leaf buckets{' '}
                <code>B0..B3</code>. Their roots disagree (<code>0xA91F ≠ 0xB108</code>), so they compare level-1 hashes:
                left child <code>L: 0x3C02</code> matches and is skipped with zero data transfer, while right child{' '}
                <code>R</code> differs (<code>0x7E44 ≠ 0x51C0</code>), isolating leaf <code>B3</code> in{' '}
                <code>O(log₂ M)</code> steps. Note the vnode caveat: re-sharding forces rebuilding range Merkle trees on
                disk.
              </p>
              <p>
                Then trace the <strong>4 SequenceDiagram steps</strong>: (1) client sends <code>GET(cart:42)</code> with{' '}
                <code>R = 2</code>; (2) <code>N2</code> replies over local/RPC with value <code>A</code> and vector
                clock <code>[N1:2]</code>; (3) <code>N3</code> replies over <code>ReadRPC</code> with value{' '}
                <code>B</code> and <code>[N1:1, N3:1]</code>; (4) because neither clock dominates, coordinator returns
                both siblings so the client merges them and writes back <code>[N1:2, N3:1]</code> via Read Repair.
              </p>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (Chapter 5: Replication)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
              note: 'Analyzes Dynamo-style leaderless quorums, read repair, sloppy quorums, and vector clock sibling merges.',
            },
          ],
        },
        {
          id: 'dynamo-lsm-and-sota-evolution',
          title: 'Vector Clock Dominance vs. LWW & 2024–2026 SOTA Raft/Paxos Shift',
          subtitle:
            'Causal comparison in Python, Log-Structured Merge-Tree (LSM) Sorted String Table (SSTable) compaction, and why modern DynamoDB/ScyllaDB replaced sloppy quorums',
          tag: 'Case Study 2 · Internals & SOTA',
          fragments: 1,
          takeaway:
            'Leaderless sloppy quorums + vector clocks caused zombie cart deletions and sibling bloat; 2024–2026 SOTA KV stores (DynamoDB, ScyllaDB) run Paxos/Raft per partition.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Vector Clock Partial-Order Comparison (Descends vs. Concurrent Sibling)"
                filename="vector_clock.py"
                language="python"
                code={`def compare_clocks(a: dict[str, int], b: dict[str, int]) -> str:
    keys = set(a) | set(b)
    a_le_b = all(a.get(k, 0) <= b.get(k, 0) for k in keys)
    b_le_a = all(b.get(k, 0) <= a.get(k, 0) for k in keys)
    if a_le_b and b_le_a:
        return "EQUAL"
    if a_le_b:
        return "A_BEFORE_B"   # b strictly dominates a (safe to drop a)
    if b_le_a:
        return "B_BEFORE_A"   # a strictly dominates b (safe to drop b)
    return "CONCURRENT"       # neither dominates -> emit siblings!`}
                steps={[
                  {
                    title: 'Compare Every Actor Counter',
                    lines: [1, 2, 3, 4],
                    tag: 'PARTIAL ORDER',
                    explanation:
                      'Vector clock A precedes B iff every node counter in A is <= B and at least one is strictly smaller. Missing entries default to 0.',
                  },
                  {
                    title: 'Causal Dominance Discards Stale State',
                    lines: [7, 8, 9, 10],
                    tag: 'PRUNE',
                    explanation:
                      'When one version causally descends from another, the storage engine discards the ancestor automatically without client intervention.',
                  },
                  {
                    title: 'Incomparable Clocks Produce Siblings',
                    lines: [11],
                    tag: 'CONFLICT',
                    explanation:
                      'If A has [N1:2] and B has [N1:1, N3:1], both flags are False -> CONCURRENT! Under Last-Write-Wins (LWW), wall-clock skew silently drops one write; under vector clocks, the app merges.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 SOTA: From Sloppy Quorums to Per-Partition Paxos/Raft">
                  Amazon’s 2007 Dynamo paper famously used sloppy quorums + client-side vector-clock shopping cart merges
                  (which resurrected deleted items!). Modern <strong>Amazon DynamoDB (USENIX ATC 2022)</strong> and{' '}
                  <strong>ScyllaDB / Apache Cassandra 5.0 (CEP-21: Transactional Cluster Metadata)</strong> instead pair
                  a local <strong>LSM-tree</strong> (Log-Structured Merge-Tree: sequential Write-Ahead Log + RAM MemTable
                  flushed to immutable sorted <strong>SSTables</strong> — Sorted String Tables with per-file Bloom
                  Filters) with <strong>per-partition Paxos or Raft</strong> (leader-based consensus protocols ordering
                  every write across a quorum before ACK) across 3 Availability Zones—delivering single-digit ms P99,
                  tunable strong reads (<code>ConsistentRead=true</code>), and zero sibling anomalies.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk all <strong>3 steps</strong> of <code>compare_clocks</code> in <code>vector_clock.py</code>:
                first, align both dictionaries over the union of keys (missing actors default to <code>0</code>) and
                evaluate <code>a_le_b</code> and <code>b_le_a</code>; second, if one vector dominates every counter,
                return <code>A_BEFORE_B</code> or <code>B_BEFORE_A</code> so the engine safely prunes the older ancestor;
                third, if neither dominates (such as <code>[N1:2]</code> vs. <code>[N1:1, N3:1]</code>), return{' '}
                <code>CONCURRENT</code> and emit siblings rather than silently dropping a write via wall-clock
                Last-Write-Wins (LWW).
              </p>
              <p>
                Then contrast with the <strong>Paxos/Raft &amp; LSM-tree Callout</strong>: because client-side cart
                merges resurrected deleted items and grew sibling vectors, modern DynamoDB, ScyllaDB, and Cassandra 5.0
                (<code>CEP-21</code>) run per-partition <strong>Paxos</strong> or <strong>Raft</strong> consensus over
                local <strong>LSM-tree SSTables</strong>, achieving strong ordering without sibling bloat.
              </p>
            </>
          ),
          references: [
            {
              label: 'Amazon DynamoDB: A Scalable, Predictably Performant, and Fully Managed NoSQL Database Service',
              authors: 'Mostafa Elhemali, Niall Gallagher, Nicholas Gordon, Joseph Idziorek, et al.',
              venue: 'USENIX ATC',
              year: 2022,
              note: 'Explains why production DynamoDB replaced sloppy-quorum vector clocks with Paxos replication groups and log-structured storage.',
            },
          ],
        },
        {
          id: 'dynamo-kv-check',
          title: 'Retrieval Check: Sloppy Quorums, Hinted Handoff & Consistency',
          subtitle: 'Verify how sloppy quorums behave during an availability-zone partition',
          tag: 'Check · Case Study 2',
          fragments: 0,
          takeaway:
            'Sloppy quorums preserve write availability by routing writes to non-home standby nodes, violating W + R > N overlap until hinted handoff drains.',
          visual: (
            <CheckQuestion
              scenario="A Dynamo-style cluster has Replication Factor N = 3, Write Quorum W = 2, and Read Quorum R = 2 with Sloppy Quorum + Hinted Handoff enabled. A network partition isolates two home replicas (N2 and N3) for key user:77, leaving only N1 reachable alongside healthy non-home standby nodes N4 and N5."
              prompt="A client writes user:77 = 'pro' (succeeding via N1 + hint on N4), and 200 ms later another client on the other side of the partition reads user:77 from N2 + N3. What happens?"
              correctId="d"
              options={[
                {
                  id: 'a',
                  label: 'The write fails with 503 Unavailable because W = 2 cannot reach two home replicas',
                  detail: 'Sloppy quorum rejects writes whenever fewer than W home nodes respond.',
                },
                {
                  id: 'b',
                  label: 'The read sees "pro" immediately because W + R = 4 > 3 guarantees intersection',
                  detail: 'The pigeonhole principle holds even when writes land on standby nodes outside the home list.',
                },
                {
                  id: 'c',
                  label: 'Merkle tree anti-entropy blocks the read RPC until N4 finishes transferring the hint to N2',
                  detail: 'Background anti-entropy runs synchronously on every GET request path.',
                },
                {
                  id: 'd',
                  label: 'The write succeeds for availability, but the read on N2 + N3 returns the stale value',
                  detail: 'Sloppy quorum places the write on N4 outside {N2, N3}, breaking strict W + R > N overlap until partition recovery.',
                },
              ]}
              explanation="With Sloppy Quorum enabled, N1 accepts the write by storing a Hinted Handoff on standby N4 so W = 2 is met on healthy nodes. However, N4 is not in the home preference list {N1, N2, N3}, so a concurrent read hitting {N2, N3} sees zero overlap with {N1, N4} and returns stale data until hinted handoff drains."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate every option in this scenario: <strong>(d) is correct</strong> because Sloppy Quorum allows{' '}
                <code>N1</code> to satisfy <code>W = 2</code> by storing a Hinted Handoff on standby <code>N4</code>{' '}
                outside the home list <code>&#123;N1, N2, N3&#125;</code>; a concurrent read hitting{' '}
                <code>&#123;N2, N3&#125;</code> has zero overlap with <code>&#123;N1, N4&#125;</code> and returns stale
                data until hinted handoff drains.
              </p>
              <p>
                <strong>(a) is wrong</strong> because rejecting writes with 503 describes <em>strict</em> quorum, not
                Sloppy Quorum; <strong>(b) is wrong</strong> because the pigeonhole bound <code>W + R &gt; N</code> only
                holds when both quorums draw from the same <code>N</code> home replicas; and <strong>(c) is wrong</strong>{' '}
                because Merkle tree anti-entropy runs asynchronously in the background and never blocks live{' '}
                <code>GET</code> RPCs.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
