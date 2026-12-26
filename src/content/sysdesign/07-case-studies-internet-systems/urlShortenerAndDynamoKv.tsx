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
      <text x="622" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1. Load Variance: V = 256 vnodes/host → &lt; 5% skew
      </text>
      <text x="622" y="166" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        1 token/host causes ~40% hot-spot imbalance; 256 tokens smooths arc lengths.
      </text>
      <text x="622" y="182" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Heterogeneous hosts scale vnodes by Non-Volatile Memory Express (NVMe) &amp; RAM.
      </text>

      <rect x="432" y="206" width="380" height="64" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="622" y="226" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Parallel Recovery &amp; Minimal Data Movement
      </text>
      <text x="622" y="244" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Adding 1 host steals only ~1/M keys evenly across all M existing hosts.
      </text>
      <text x="622" y="260" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Failure of N1 streams 256 small ranges from all surviving peers in parallel.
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
  number: '7.1',
  title: 'URL Shortener (Snowflake IDs) & Distributed Key-Value Store (Dynamo)',
  summary:
    'Two foundational internet-scale data designs with quantitative capacity math, SQL/storage internals, 64-bit Snowflake bit packing vs. UUIDv7, consistent hashing vnodes, sloppy quorums, and Merkle anti-entropy.',
  status: 'ready',
  sections: [
    {
      id: 'url-shortener-scale-and-ids',
      number: '7.1.1',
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
                    label: '1. Write & Read Queries Per Second (QPS) / Requests Per Second (RPS)',
                    tex: String.raw`\text{Write}_{\text{avg}} = \frac{10^8}{2.592 \times 10^6\text{ s}} \approx 38.6\text{ /s} \;\xrightarrow{10\times\text{ burst}}\; 400\text{ W/s}, \quad \text{Read}_{\text{peak}} = 100 \times 400 = 40{,}000\text{ RPS}`,
                    note: 'Application Programming Interface (API): POST /v1/urls (returns 201 + short_code) and GET /{short_code} (redirect). Reads dominate writes 100:1.',
                  },
                  {
                    label: '2. 5-Year Replicated Storage & Hot Random Access Memory (RAM) Working Set',
                    tex: String.raw`S_{5\text{yr}} = 6\times 10^9 \times 500\text{ B} = 3\text{ TB raw (9 TB at }3\times\text{)}, \quad \text{RAM}_{\text{cache}} = 0.20 \times (4{,}000 \times 86{,}400) \times 500\text{ B} \approx 34.6\text{ GB}`,
                    note: 'Daily hot working set (~35 GB) fits easily in a single 64 GB Redis primary + read replicas, serving >99% of redirects from RAM in <2 ms.',
                  },
                  {
                    label: '3. Base62 Alphabet [0-9, a-z, A-Z] Keyspace Bound',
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
                Staff interviews look for crisp separation between <strong>write volume</strong> (tiny: ~40 writes/s) and
                <strong>read volume</strong> (40,000 RPS peak), plus an immediate check on whether Base62 length <code>7</code>
                suffices without collisions.
              </p>
              <p>
                Also note why hashing <code>MD5(long_url)</code> and truncating to 7 Base62 characters introduces birthday
                collisions (~50% at <code>√(3.52T) ≈ 1.87M</code> links if truncated poorly, or requiring DB uniqueness
                retry loops), whereas allocating a unique 64-bit integer ID eliminates collisions altogether.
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
                      'Using a 64-bit Snowflake ID as PRIMARY KEY avoids random UUIDv4 B-Tree page splits and enables sharding by hash(short_code) across 16 PostgreSQL shards without a central sequence bottleneck.',
                  },
                  {
                    title: 'Unique Index on short_code (Supports Custom Aliases)',
                    lines: [3, 11],
                    tag: 'LOOKUP',
                    explanation:
                      'GET /{short_code} resolves via O(log N) B-Tree lookup on ux_short_urls_code on cache miss; storing short_code explicitly also supports user-chosen vanity aliases.',
                  },
                  {
                    title: 'Partial Index for Time-To-Live (TTL) Sweeps',
                    lines: [7, 12, 13],
                    tag: 'GC',
                    explanation:
                      'Indexing only rows where expires_at IS NOT NULL keeps the expiration-cleanup index tiny when 95% of links never expire.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Failure Mode: 404 Cache Penetration & Viral-Link Stampede">
                  An attacker spraying 40,000 RPS of random non-existent codes (<code>/zzzz999</code>) misses Redis
                  every time and hammers PostgreSQL! Fix with <strong>Negative Caching</strong> (
                  <code>SET short:404:&lt;code&gt; &quot;&quot; EX 60</code>) or an in-memory <strong>Bloom Filter</strong>{' '}
                  (~7.2 GB for 6B keys at 1% false-positive rate), and wrap viral hot-key misses in{' '}
                  <strong>Singleflight</strong> coalescing so 10k concurrent clicks trigger 1 Database query.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why avoid a single PostgreSQL <code>BIGSERIAL</code> auto-increment column across shards? At 400 writes/s
                today it survives, but a single sequence server becomes a single point of failure and leaks total link
                volume (<code>/1</code>, <code>/2</code>, <code>/3</code>) to competitors.
              </p>
              <p>
                If you want Base62 codes to look non-sequential while staying collision-free, apply a{' '}
                <strong>Feistel cipher / modular permutation</strong> over the 42-bit counter or XOR-scramble the low bits
                of the Snowflake ID before Base62 encoding—preserving bijective uniqueness!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'snowflake-id-internals-and-uuidv7',
      number: '7.1.2',
      title: 'Snowflake 64-Bit ID Internals, NTP Skew & SOTA UUIDv7',
      depth: 'internals',
      prerequisites: ['Section 7.1.1 (URL Shortener Scale & Schema)', 'Section 1.2.1 (B-Tree Append Locality)'],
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
                      'Always 0 so the ID stays non-negative in signed 64-bit SQL BIGINT, Java long, and Protobuf int64.',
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
                    description: '5-bit Worker / Pod ID assigned at startup via ZooKeeper, etcd, or StatefulSet ordinal (1,024 total generators).',
                  },
                  {
                    id: 'seq',
                    bits: '11:0',
                    name: 'Sequence (12b)',
                    value: '0..4095',
                    widthWeight: 1.7,
                    tone: 'ok',
                    description:
                      'Per-millisecond counter incremented atomically inside one worker. Exceeding 4,095 in the same ms spins until next_ms.',
                    hardwareEffect: '4,096 IDs/ms = 4,096,000 IDs/sec per single worker thread using one local atomic/mutex.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Worked Numerical Bit-Packing Example</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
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
                Notice why <code>64-bit</code> Snowflake IDs encode in Base62 up to 11 characters (<code>62^11 &gt; 2^63</code>),
                whereas if a URL shortener strictly requires <strong>7-character</strong> codes (<code>&le; 3.52 × 10^12</code>),
                you either use a shorter custom bit layout (e.g. 30-bit seconds + 12-bit shard/seq = 42 bits, up to 4.4T) or
                store a dual mapping where the 64-bit Snowflake ID is the internal Primary Key and a 42-bit permuted counter
                yields the 7-character <code>short_code</code>!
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
                    label: 'FAULT: NTP jumps wall clock -50 ms!',
                    detail: 'If worker reads raw gettimeofday(), now_ts < last_ts re-issues already-used timestamps and collides on PRIMARY KEY!',
                    cost: 'DUPLICATE ID ✗',
                    kind: 'fault',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="Clock-Rollback Mitigation & 2024–2026 SOTA: RFC 9562 UUIDv7">
                  <strong>Snowflake Defense:</strong> Anchor wall time once at boot and advance via{' '}
                  <code>CLOCK_MONOTONIC</code> (never raw <code>CLOCK_REALTIME</code>); refuse IDs or rotate{' '}
                  <code>worker_id</code> if drift exceeds 5 ms. <strong>SOTA Alternative (UUIDv7, RFC 9562, 2024):</strong>{' '}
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
                Contrast Snowflake (8 bytes, requires ZooKeeper/etcd worker-ID assignment, 1024-worker limit unless
                reconfigured) vs. <strong>UUIDv7</strong> (16 bytes, zero coordination, native in PostgreSQL 18 and modern
                runtimes). For a URL shortener, 8-byte Snowflake (or 42-bit permuted integer) keeps short links compact;
                for internal distributed order/event IDs, UUIDv7 is the 2024–2026 default.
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
                Notice how each of the two defenses maps cleanly to a concrete bug: monotonic-clock anchoring (or wait/fail-closed
                on backward clock delta) fixes Snowflake collisions, and negative caching (<code>short:404:&lt;code&gt;</code>)
                or a Bloom Filter protects PostgreSQL from 404 penetration.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dynamo-kv-partitioning-and-quorums',
      number: '7.1.3',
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
                  Target: <strong>100 TB</strong> logical KV data (`300 TB` at <code>N = 3</code>),{' '}
                  <strong>200k Writes/s</strong>, <strong>500k Reads/s</strong>, P99 &lt; 15 ms. With{' '}
                  <strong>50 hosts</strong> (each 8 TB Non-Volatile Memory Express (NVMe) SSD + 128 GB RAM + 12,800 vnodes
                  total), each host stores <strong>6 TB</strong> (75% disk fill) and handles{' '}
                  <code>(200k × 3) / 50 = 12k</code> replica writes/s + <code>30k</code> replica reads/s—comfortably
                  under NVMe IOPS limits!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Consistent hashing (Karger et al. 1997) alone with 1 token per host still suffers severe non-uniform
                arc lengths unless <code>V &ge; 100–256</code> virtual nodes are used per physical machine.
              </p>
              <p>
                In Dynamo, the <strong>preference list</strong> for key <code>K</code> walks clockwise past{' '}
                <code>N</code> <em>distinct physical hosts</em> (skipping consecutive vnodes hosted on the same server,
                and ideally spanning distinct racks / Availability Zones!).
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
            'Pigeonhole proof for Write Quorum (W) + Read Quorum (R) &gt; Replication Factor (N), and how Hinted Handoff preserves writes during partitions',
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
                    label: '1. Pigeonhole Quorum Intersection Condition',
                    tex: String.raw`W + R > N \quad \Longrightarrow \quad |S_W \cap S_R| \ge W + R - N \ge 1`,
                    note: 'Any read quorum S_R of size R must intersect the latest write quorum S_W of size W in at least 1 replica holding the newest version.',
                  },
                  {
                    label: '2. Latency vs. Durability Profiles (N = 3)',
                    tex: String.raw`(W=2,\,R=2):\text{ balanced},\quad (W=3,\,R=1):\text{ fast read},\quad (W=1,\,R=3):\text{ fast write}`,
                    note: 'Warning: W = 1, R = 3 breaks durability if the sole writer crashes before async replication; W = 2, R = 2 tolerates 1 node failure on both paths.',
                  },
                  {
                    label: '3. Sloppy Quorum Availability Trade-Off',
                    tex: String.raw`S_W^{\text{sloppy}} \subset \text{HealthyReplicas} \not\subseteq \text{HomeList}_N \;\Longrightarrow\; |S_W^{\text{sloppy}} \cap S_R| \text{ may be } 0`,
                    note: 'When a home replica is unreachable, the coordinator writes to standby N4 with a Hinted Handoff tag—preserving "always writable" availability at the cost of stale reads until N4 drains back to N2.',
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
                A classic Staff interview trap: &ldquo;Does <code>W + R &gt; N</code> guarantee Linearizability?&rdquo;
                <strong>No!</strong> Even without sloppy quorums, two concurrent clients can see stale values during a partial
                write (client A sees v2 on N1 before N2 receives it; client B reads N2+N3 and sees v1!) unless reads trigger
                read-repair before returning <em>or</em> a single leader / Paxos/Raft round serializes writes.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dynamo-merkle-lsm-and-sota',
      number: '7.1.4',
      title: 'Merkle Anti-Entropy, Vector Clocks, LSM Storage & SOTA Consensus',
      depth: 'internals',
      prerequisites: [
        'Section 7.1.3 (Dynamo Vnodes & Quorums)',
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
                      detail: 'Coordinator returns both concurrent versions; client merges (e.g., union of shopping cart items) and writes back reconciled [N1:2, N3:1].',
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
                Notice why <strong>Merkle Trees</strong> have one major operational annoyance in vnode clusters: whenever
                a host joins or leaves and a vnode token boundary shifts, the replica must recompute Merkle hashes over
                the new key range on disk (reading SSTables!). Cassandra/ScyllaDB mitigate this via incremental compaction-time
                repair and Raft metadata.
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
                  <strong>ScyllaDB / Cassandra 5.0 (CEP-21)</strong> instead pair local{' '}
                  <strong>Log-Structured Merge-Tree (LSM) Sorted String Table (SSTable)</strong> engines with{' '}
                  <strong>per-partition Paxos or Raft leaders</strong> across 3 Availability Zones—delivering single-digit
                  millisecond P99 writes, tunable strong reads (<code>ConsistentRead=true</code>), and zero sibling
                  anomalies.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Under the hood, each storage node writes mutations sequentially to a disk Write-Ahead Log (WAL) + in-memory
                MemTable, flushing immutable <strong>SSTables</strong> with per-file Bloom Filters so reads avoid missing
                SSTables—an ideal fit for write-heavy KV workloads.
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
                This exact trade-off (AP under CAP vs. CP with strict Paxos/Raft quorums) is why modern distributed KV stores
                let you choose between eventual/sloppy writes and strongly consistent Raft/Paxos quorums.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
