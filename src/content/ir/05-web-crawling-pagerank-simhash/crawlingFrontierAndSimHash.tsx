import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function CrawlLoopSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Web crawler closed-loop architecture showing URL Frontier, DNS Resolver, HTTP Fetcher, HTML Parser, SimHash Deduplicator, and URL-Seen filter"
    >
      <defs>
        <marker id="ir5-cl-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir5-cl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Web Crawler Architecture: Fetch-Parse-Deduplicate Loop at Billion-Page Scale
      </text>

      {/* Node 1: URL Frontier */}
      <rect x="28" y="64" width="144" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="100" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. URL Frontier
      </text>
      <text x="100" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Seed Queue +
      </text>
      <text x="100" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Host Politeness
      </text>

      <line x1="174" y1="103" x2="210" y2="103" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir5-cl-accent)" />

      {/* Node 2: Async DNS + HTTP Fetcher */}
      <rect x="216" y="64" width="164" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="298" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        2. DNS + HTTP Fetch
      </text>
      <text x="298" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Async DNS Cache
      </text>
      <text x="298" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        robots.txt + TLS
      </text>

      <line x1="382" y1="103" x2="418" y2="103" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir5-cl-accent)" />

      {/* Node 3: Parse & SimHash */}
      <rect x="424" y="64" width="180" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="514" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        3. HTML Parse &amp; Dedup
      </text>
      <text x="514" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        SimHash (64-bit)
      </text>
      <text x="514" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Extract Out-Links
      </text>

      <line x1="606" y1="103" x2="642" y2="103" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir5-cl-ok)" />

      {/* Node 4: Canonicalize & URL-Seen */}
      <rect x="648" y="64" width="164" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="730" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        4. URL-Seen Filter
      </text>
      <text x="730" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Canonicalize URL
      </text>
      <text x="730" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Bloom / Disk Seen
      </text>

      {/* Feedback arrow from URL-Seen back to Frontier */}
      <path
        d="M 730 144 L 730 182 L 100 182 L 100 146"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.7"
        strokeDasharray="4 3"
        markerEnd="url(#ir5-cl-accent)"
      />
      <rect x="302" y="170" width="236" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="420" y="185" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Unseen Normalized URLs -&gt; Re-enqueue
      </text>
    </svg>
  );
}

function MercatorFrontierSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Mercator URL Frontier architecture with Front Priority Queues feeding a Host Router into Per-Host Back Queues ordered by a Min-Heap politeness timer"
    >
      <defs>
        <marker id="ir5-mf-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir5-mf-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Mercator Architecture (Heydon &amp; Najork, 1999): Decoupling Priority from Host Politeness
      </text>

      {/* Front Queues */}
      <rect x="28" y="54" width="196" height="164" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="126" y="75" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        Front Queues (F₁..F_k)
      </text>
      <text x="126" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Biased selection by PageRank &amp; freshness
      </text>
      <rect x="44" y="104" width="164" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="126" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        F1 (High): news, hubs
      </text>
      <rect x="44" y="140" width="164" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="126" y="158" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        F2 (Med): docs, wikis
      </text>
      <rect x="44" y="176" width="164" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="126" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        F3 (Low): deep archive
      </text>

      {/* Router arrow */}
      <line x1="226" y1="136" x2="294" y2="136" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir5-mf-accent)" />
      <rect x="230" y="104" width="60" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="260" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Router
      </text>

      {/* Back Queues */}
      <rect x="300" y="54" width="236" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="418" y="75" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Back Queues (B₁..B_m)
      </text>
      <text x="418" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Invariant: 1 host per FIFO queue
      </text>
      <rect x="316" y="104" width="204" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="418" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        B1 [news.example]: t_next = 5.4s
      </text>
      <rect x="316" y="140" width="204" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="418" y="158" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        B2 [docs.org]: t_next = NOW
      </text>
      <rect x="316" y="176" width="204" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="418" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        B3 [ietf.org]: t_next = 0.8s
      </text>

      {/* Min-Heap arrow */}
      <line x1="538" y1="136" x2="606" y2="136" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir5-mf-ok)" />
      <rect x="540" y="104" width="64" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="572" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Min-Heap
      </text>

      {/* Worker Pool */}
      <rect x="612" y="54" width="200" height="164" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="712" y="75" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Crawler Worker Threads
      </text>
      <text x="712" y="96" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        pop_min(t_next) -&gt; B2
      </text>
      <text x="712" y="120" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1. Fetch B2 head URL
      </text>
      <text x="712" y="138" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        2. t_next = now + delay
      </text>
      <text x="712" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        3. Push B2 back to heap
      </text>
      <text x="712" y="188" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Zero cross-host blocking!
      </text>
    </svg>
  );
}

function Sha256VsShinglingSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing cryptographic SHA-256 failing on a 1-word edit via avalanche effect versus w-shingle Jaccard overlap staying high"
    >
      <rect x="12" y="10" width="816" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Why Cryptographic Hashes Fail Near-Duplicate Detection: Avalanche vs. Set Resemblance
      </text>

      {/* Left: SHA-256 */}
      <rect x="28" y="50" width="380" height="142" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="44" y="72" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Cryptographic SHA-256 (Exact Equality Only)
      </text>
      <text x="44" y="94" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Doc A: &quot;updated 2025 search engine architecture&quot;
      </text>
      <text x="44" y="112" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Doc B: &quot;updated 2026 search engine architecture&quot;
      </text>
      <text x="44" y="138" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        SHA-256(A) = 8f3a91c0...4b12
      </text>
      <text x="44" y="156" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        SHA-256(B) = c912e47f...98a0  (~50% bits flip!)
      </text>
      <text x="44" y="178" fontSize="9.2" fill="var(--text-secondary)">
        1-token banner edit erases 100% of hash similarity.
      </text>

      {/* Right: w-shingles */}
      <rect x="432" y="50" width="380" height="142" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="72" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. 2-Shingle (Bigram) Set + Jaccard J(A, B)
      </text>
      <text x="448" y="94" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        S(A) = &#123;updated 2025, 2025 search, search engine, engine arch&#125;
      </text>
      <text x="448" y="112" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        S(B) = &#123;updated 2026, 2026 search, search engine, engine arch&#125;
      </text>
      <text x="448" y="138" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        |S(A) ∩ S(B)| = 2   |S(A) ∪ S(B)| = 6
      </text>
      <text x="448" y="156" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        J(A, B) = 2 / 6 = 0.33 (on long pages -&gt; 0.98!)
      </text>
      <text x="448" y="178" fontSize="9.2" fill="var(--text-secondary)">
        MinHash &amp; Locality-Sensitive Hashing (LSH) preserve J(A, B).
      </text>
    </svg>
  );
}

const SIMHASH_CODE = `def simhash64(weighted_tokens: list[tuple[str, float]]) -> int:
    vec = [0.0] * 64
    for token, weight in weighted_tokens:
        h = stable_hash64(token)  # 64-bit SipHash / MurmurHash
        for bit in range(64):
            vec[bit] += weight if ((h >> bit) & 1) else -weight
    fp = 0
    for bit in range(64):
        if vec[bit] > 0.0:
            fp |= (1 << bit)
    return fp

class PigeonholeSimHashIndex:
    def __init__(self) -> None:
        self.tables: list[dict[int, list[int]]] = [{}, {}, {}, {}]

    def _blocks(self, fp: int) -> tuple[int, int, int, int]:
        return ((fp >> 48) & 0xFFFF, (fp >> 32) & 0xFFFF,
                (fp >> 16) & 0xFFFF, fp & 0xFFFF)

    def insert(self, fp: int) -> None:
        for t_idx, key in enumerate(self._blocks(fp)):
            self.tables[t_idx].setdefault(key, []).append(fp)

    def has_near_dup(self, fp: int, max_hamming: int = 3) -> bool:
        for t_idx, key in enumerate(self._blocks(fp)):
            for cand in self.tables[t_idx].get(key, ()):
                if (fp ^ cand).bit_count() <= max_hamming:
                    return True
        return False`;

export const crawlingFrontierAndSimHashTopic: Topic = {
  id: 'crawling-frontier-and-simhash',
  number: '6.1',
  title: 'Web-Scale Crawling, Mercator Frontier & Near-Duplicate Detection',
  summary:
    'Architect polite, trap-resistant billion-page web crawlers using Mercator Front/Back Queues, asynchronous DNS caches, MinHash Jaccard estimators, and 64-bit SimHash with 4-table Pigeonhole Hamming <= 3 lookup.',
  status: 'ready',
  sections: [
    {
      id: 'web-crawling-basics-and-traps',
      number: '6.1.1',
      title: 'Crawler Loop, Politeness Contracts & Spider Traps',
      depth: 'concept',
      summary:
        'Master the closed fetch-parse-seen loop, canonical URL normalization, RFC 9309 robots.txt politeness, conditional HTTP 304 fetches, and structural spider-trap containment.',
      prerequisites: ['ir-01-indexes', 'ir-07-index-construction'],
      terms: [
        'URL Frontier',
        'Canonical URL Normalization',
        'Robots Exclusion Protocol (RFC 9309)',
        'Spider Trap',
        'Crawl Budget',
      ],
      slides: [
        {
          id: 'web-crawler-loop-and-normalization',
          title: 'Web Crawler Basics: The Fetch-Parse Loop & URL Normalization',
          subtitle:
            'Turning an unbounded hyperlink graph into a deduplicated crawl queue via Uniform Resource Locator (URL) normalization, Domain Name System (DNS) resolution, Hypertext Transfer Protocol (HTTP) + Transport Layer Security (TLS) fetches, and Hypertext Markup Language (HTML) parsing across Random Access Memory (RAM) and Solid-State Drive (SSD) tiers',
          tag: 'Concept · Crawl Architecture',
          fragments: 2,
          takeaway:
            'A crawler is a bounded graph traversal over an infinite virtual link space: without canonical URL normalization and URL-Seen checks, alias explosions waste 10x+ crawl budget.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CrawlLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Canonical URL Normalization</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Raw <strong>HTML</strong> links encode identical pages in dozens of spellings. Before touching the{' '}
                      <strong>URL-Seen</strong> filter, normalize scheme/host case, strip default ports (
                      <code>:80</code>, <code>:443</code>), resolve dot-segments (<code>/a/../b</code>), drop{' '}
                      <code>#fragment</code> anchors, and strip tracking query keys (<code>utm_*</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Memory Cliff: RAM vs. SSD State
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At 10 billion URLs (~80 bytes each), an in-memory <strong>RAM</strong> hash set demands{' '}
                      <code>800 GB</code> just for strings. Production crawlers combine a RAM Bloom filter with{' '}
                      <strong>SSD</strong> prefix-compressed B-trees or Log-Structured Merge-tree (LSM) stores.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the closed loop in the diagram above left-to-right to see how a web crawler turns an unbounded
                graph of hyperlinks into a finite, deduplicated feed for indexing:
              </p>
              <ul>
                <li>
                  <strong>Stage 1–2 (Frontier → Async DNS &amp; HTTP):</strong> The <strong>URL Frontier</strong> holds
                  candidate URLs sorted by priority and per-host politeness timers. Workers resolve hostnames via a
                  non-blocking DNS cache, respect <code>/robots.txt</code>, and download HTML over TLS.
                </li>
                <li>
                  <strong>Stage 3–4 (Parse, Dedup &amp; Canonicalize):</strong> After extracting body text and out-links,{' '}
                  <code>SimHash</code> filters out near-duplicate mirror pages, while the <strong>URL-Seen</strong>{' '}
                  filter checks a RAM Bloom filter + SSD store so already-visited pages never re-enter the queue. Always
                  canonicalize URLs (lowercase host, strip <code>:80</code>, <code>#frag</code>, and{' '}
                  <code>utm_*</code>) <em>before</em> checking URL-Seen—otherwise{' '}
                  <code>http://SITE.com/</code>, <code>http://site.com:80/index.html</code>, and{' '}
                  <code>http://site.com/#top</code> waste 3× HTTP fetches and 3× index entries!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Mercator: A Scalable, Extensible Web Crawler',
              authors: 'Heydon, A., & Najork, M.',
              venue: 'World Wide Web, 2(4), pp. 219–229',
              year: 1999,
            },
          ],
        },
        {
          id: 'robots-exclusion-and-spider-traps',
          title: 'Politeness Contracts (RFC 9309), Conditional GET & Spider Traps',
          subtitle:
            'Honoring Robots Exclusion Protocol (robots.txt) rules, saving bandwidth with ETag / If-Modified-Since, and quarantining infinite URL spider traps',
          tag: 'Concept · Politeness & Traps',
          fragments: 2,
          takeaway:
            'Politeness caps requests per host, conditional HTTP 304 saves bytes on unchanged pages, and structural URL bounds stop spider traps from draining crawl budget.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Robots Exclusion Protocol (RFC 9309) &amp; Crawl Budget Controls
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Before fetching any path on <code>host</code>, fetch and cache <code>/robots.txt</code> (24-hour
                  Time-To-Live (TTL) cap in RFC 9309). Longest-prefix match selects <code>Allow</code> vs.{' '}
                  <code>Disallow</code>, while <code>Crawl-delay</code> sets inter-request spacing. For recrawls, send{' '}
                  <code>If-Modified-Since</code> / <code>If-None-Match</code> Entity Tag (<code>ETag</code>) headers so
                  unchanged pages return <code>304 Not Modified</code> with zero body bytes.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Spider Traps: Infinite Virtual URLs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Dynamically generated links create unbounded subtrees: infinite calendars (
                      <code>/cal?year=2099&amp;month=12</code>), per-request session IDs (<code>?jsessionid=...</code>),
                      and combinatorial faceted filters (<code>?sort=asc&amp;color=red&amp;size=m...</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Trap Defenses in Production
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Enforce per-host max path depth (e.g., <code>&lt;= 8</code> segments), max query-parameter
                      cardinality, repeated path-segment cycle detection (<code>/a/b/a/b</code>), and per-domain{' '}
                      <strong>Crawl Budget</strong> quotas scaled by PageRank authority.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the top card and the two side-by-side panels above as your crawler&apos;s survival rules on the live
                open web:
              </p>
              <ul>
                <li>
                  <strong>Politeness &amp; Bandwidth Savings (Top Card):</strong> Under <code>RFC 9309</code>, fetch{' '}
                  <code>/robots.txt</code> once per host (caching for up to 24 hours) and obey longest-prefix{' '}
                  <code>Allow</code>/<code>Disallow</code> rules plus <code>Crawl-delay</code>. For recrawls, send{' '}
                  <code>If-Modified-Since</code> / <code>If-None-Match</code> (<code>ETag</code>) headers so unchanged
                  pages return lightweight <code>304 Not Modified</code> responses with zero body transfer.
                </li>
                <li>
                  <strong>Stopping Infinite Traps (Bottom Panels):</strong> Dynamic calendars, session tokens, and
                  faceted product filters generate billions of virtual URLs. Enforce per-host path depth caps (
                  <code>&lt;= 8</code> segments), max query-parameter cardinality, and cycle detection (<code>/a/b/a/b</code>).
                </li>
              </ul>
              <Callout kind="pitfall" title="Soft-404s & Unbounded Facets">
                Many e-commerce sites return <code>HTTP 200 OK</code> with a custom &quot;No items match&quot; template on
                arbitrary filter combinations instead of <code>404/410</code>. Always pair URL-depth caps with{' '}
                <code>SimHash</code> template detection to quarantine soft-404 traps automatically.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 9309: Robots Exclusion Protocol',
              authors: 'Koster, M., Illyes, G., Zeller, H., & Sassman, L.',
              venue: 'Internet Engineering Task Force (IETF)',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-crawler-basics-and-traps',
          title: 'Diagnostic Check: Crawler Normalization, RFC 9309 & Spider Traps',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Effective crawl-budget protection combines URL canonicalization, structural trap quotas, and conditional HTTP 304 checks.',
          visual: (
            <CheckQuestion
              scenario="Your crawler discovers 4 million unique URLs on shop.example.com in 10 minutes—all matching /catalog?color=...&size=...&sort=...&page=... and returning HTTP 200 with nearly identical HTML."
              prompt="Which combination of signals diagnoses this issue and prevents it from exhausting crawl budget?"
              options={[
                {
                  id: 'a',
                  label: 'Disable robots.txt caching so every request re-fetches /robots.txt first',
                  detail: 'Re-fetching /robots.txt on every URL doubles HTTP traffic without bounding combinatorial query links.',
                },
                {
                  id: 'b',
                  label: 'Increase worker concurrency to 500 sockets per host to drain all combinations faster',
                  detail: 'Opening 500 sockets to one host violates politeness and triggers immediate IP bans or DDoS mitigation.',
                },
                {
                  id: 'c',
                  label: 'Combinatorial spider trap + soft-200 bloat; enforce per-host query-param limits, depth caps, and near-duplicate template pruning',
                  detail: 'Bounding query keys/depth stops URL generation while SimHash detects identical empty-facet templates.',
                },
                {
                  id: 'd',
                  label: 'Strip all query parameters globally across the entire web before crawling',
                  detail: 'Dropping all query strings breaks legitimate content sites like /watch?v=abc or /search?id=42.',
                },
              ]}
              correctId="c"
              explanation="Combinatorial query parameters generate an exponential spider trap. Enforcing per-host query-parameter cardinality bounds, path-depth caps, and template near-duplicate detection quarantines the trap without breaking legitimate parameterized URLs elsewhere."
            />
          ),
          notes: (
            <p>
              Notice why option <strong>D</strong> is dangerous: stripping <code>?v=</code> or <code>?id=</code> globally
              collapses distinct videos or forum threads into one URL. Parameter stripping must be pattern-specific
              (e.g., known tracking keys like <code>utm_*</code>, <code>fbclid</code>, or per-host learned session IDs).
            </p>
          ),
        },
      ],
    },
    {
      id: 'mercator-frontier-and-minhash',
      number: '6.1.2',
      title: 'Mercator Frontier Architecture, Async DNS & MinHash Theory',
      depth: 'mechanism',
      summary:
        'Separate crawl priority from host politeness via Mercator Front/Back Queues and a Min-Heap timer, eliminate DNS thread stalls, and derive MinHash as an unbiased Jaccard estimator.',
      prerequisites: ['6.1.1'],
      terms: [
        'Mercator Front Queues',
        'Mercator Back Queues',
        'Min-Heap Politeness Scheduler',
        'Shingling (w-grams)',
        'Jaccard Similarity',
        'MinHash',
      ],
      slides: [
        {
          id: 'mercator-front-back-queues',
          title: 'Mercator URL Frontier: Front Queues, Back Queues & Async DNS',
          subtitle:
            'Keeping hundreds of crawler threads saturated without ever sending two concurrent requests to the same host via First-In First-Out (FIFO) Back Queues and a Min-Heap',
          tag: 'Mechanism · Frontier Queues',
          fragments: 2,
          takeaway:
            'Mercator separates WHAT to crawl next (priority Front Queues) from WHEN it is polite to hit a host (per-host FIFO Back Queues ordered by a Min-Heap).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MercatorFrontierSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why One Priority Queue Fails</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If 1,000 high-priority links all belong to <code>news.example</code>, a single priority queue lets
                      every worker grab <code>news.example</code> simultaneously (Denial-of-Service (DoS) risk) or stall
                      idle for 5 seconds waiting on one host&apos;s timer. Mercator&apos;s <strong>Min-Heap</strong> pops
                      whichever host queue has the smallest <code>t_next &lt;= now</code>, maintaining near-100%
                      throughput across distinct hosts.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Async Non-Blocking DNS &amp; Batch Seen-Check
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Standard Operating System (OS) <code>getaddrinfo()</code> is synchronous and can block a thread
                      for 50–500 ms. Production crawlers use an event-driven <strong>asynchronous DNS resolver</strong>{' '}
                      backed by a local TTL cache, and batch-check newly extracted URLs against the disk-backed URL-Seen
                      index to amortize random SSD Input/Output (I/O).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the Mercator URL Frontier diagram left-to-right to understand why a two-stage queue design solves
                both crawl priority and host politeness simultaneously:
              </p>
              <ul>
                <li>
                  <strong>Front Queues (<code>F₁..F_k</code> — Priority):</strong> Newly discovered URLs are scored by
                  PageRank authority or freshness and placed into priority lanes (<code>F1</code> news/hubs down to{' '}
                  <code>F3</code> deep archive).
                </li>
                <li>
                  <strong>Router → Back Queues (<code>B₁..B_m</code> — Politeness) → Min-Heap:</strong> Heydon &amp;
                  Najork (1999) sized Back Queues at roughly <code>3 × num_worker_threads</code>, enforcing a strict
                  invariant: <em>each Back Queue holds URLs for exactly one host</em>. A Min-Heap orders Back Queues by{' '}
                  <code>t_next</code> (earliest polite fetch time). When a worker pops <code>B2 [docs.org]</code> with{' '}
                  <code>t_next = NOW</code>, slow hosts like <code>B1 [news.example]</code> (<code>5.4s</code>) sit
                  peacefully in the heap without blocking any worker thread!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Mercator: A Scalable, Extensible Web Crawler',
              authors: 'Heydon, A., & Najork, M.',
              venue: 'World Wide Web, 2(4), pp. 219–229',
              year: 1999,
            },
          ],
        },
        {
          id: 'why-sha256-fails-shingling-minhash',
          title: 'Near-Duplicate Theory: Shingling, Jaccard & MinHash Derivation',
          subtitle:
            'Why cryptographic Secure Hash Algorithm 256-bit (SHA-256) collapses on 1-word edits, and how Locality-Sensitive Hashing (LSH) via MinHash estimates Jaccard Similarity in O(k) integers',
          tag: 'Theory · MinHash & Jaccard',
          fragments: 2,
          takeaway:
            'SHA-256 is built for avalanche unpredictability; MinHash replaces exact equality with an unbiased k-integer sketch whose collision probability equals Jaccard similarity J(A, B).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Sha256VsShinglingSvg />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Theorem: MinHash Unbiased Jaccard Estimator (Broder, 1997)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Represent document as w-shingle set',
                      tex: 'S_w(D) = \\{\\text{contiguous } w\\text{-token windows in } D\\}, \\quad J(A, B) = \\frac{|S(A) \\cap S(B)|}{|S(A) \\cup S(B)|}',
                      note: 'Where w = shingle window length (typically 5..9 words), S_w(D) = shingle set of doc D, and J(A,B) = Jaccard overlap.',
                    },
                    {
                      label: 'Define MinHash under random permutation',
                      tex: 'h_{\\pi}(S) = \\arg\\min_{x \\in S} \\pi(x), \\quad \\pi: U \\xrightarrow{\\text{uniform}} \\{1,\\dots,|U|\\}',
                      note: 'Where pi is a random bijection over universe U; in practice, replace permutations with k independent universal hash functions h_1..h_k.',
                    },
                    {
                      label: 'Compute exact collision probability',
                      tex: '\\Pr\\!\\left[h_{\\pi}(A) = h_{\\pi}(B)\\right] = \\Pr\\!\\left[\\arg\\min_{x \\in A \\cup B} \\pi(x) \\in A \\cap B\\right] = \\frac{|A \\cap B|}{|A \\cup B|} = J(A, B)',
                      note: 'Every element in union A U B is equally likely to be the minimum under uniform pi, so collision prob equals exact Jaccard J(A,B)!',
                    },
                    {
                      label: 'k-signature variance bound',
                      tex: '\\hat{J}_k(A, B) = \\frac{1}{k}\\sum_{i=1}^k \\mathbf{1}[h_i(A) = h_i(B)], \\quad \\mathrm{Var}(\\hat{J}_k) = \\frac{J(1 - J)}{k}',
                      note: 'Where k = signature size. With k = 128 hashes (512 B at 32 bits/hash), standard error is <= 1/(2 sqrt(128)) ≈ 0.044.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why MinHash Alone Is Still Heavy for Inline Crawling
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A 128-integer MinHash signature takes <code>512 bytes</code> per page (<code>4 TB</code> for 8B
                    pages) and requires <strong>LSH banding</strong> (<code>b</code> bands of <code>r</code> rows) to
                    retrieve candidates. While MinHashLSH shines in offline corpus pipelines (see Topic 6.2), live web
                    crawlers often prefer a single <strong>64-bit (8-byte) SimHash</strong> fingerprint!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels in the SVG and trace the 4-step proof below it to see why near-duplicate detection
                uses completely different math than cryptographic hashing:
              </p>
              <ul>
                <li>
                  <strong>Cryptographic <code>SHA-256</code> vs. Locality-Sensitive Hashing (<code>LSH</code>):</strong>{' '}
                  <code>SHA-256</code> is engineered for <em>avalanche diffusion</em>—changing <code>2025</code> to{' '}
                  <code>2026</code> flips ~50% of bits, erasing similarity. By contrast, <strong>MinHash</strong>{' '}
                  hashes contiguous <MathFormula tex="w" />-word shingles and takes the minimum hash value per permutation.
                </li>
                <li>
                  <strong>Why Broder&apos;s Theorem Holds:</strong> Look at Step 3: whichever element in{' '}
                  <MathFormula tex="A \cup B" /> happens to land smallest under random permutation <MathFormula tex="\pi" />{' '}
                  determines whether <MathFormula tex="h_\pi(A) = h_\pi(B)" />. That happens if and only if the smallest
                  element belongs to <MathFormula tex="A \cap B" />, which occurs with exact probability{' '}
                  <MathFormula tex="|A \cap B| / |A \cup B| = J(A, B)" />!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'On the Resemblance and Containment of Documents',
              authors: 'Broder, A. Z.',
              venue: 'Proceedings of Compression and Complexity of SEQUENCES, pp. 21–29',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-mercator-and-minhash',
          title: 'Diagnostic Check: Mercator Scheduling & MinHash Unbiasedness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Mercator keeps workers busy across hosts via Min-Heap Back Queues, and MinHash directly estimates Jaccard similarity without comparing full shingle sets.',
          visual: (
            <CheckQuestion
              scenario="You run a 64-thread crawler with Mercator Front/Back Queues and compute k=100 MinHash signatures over 5-shingles. Suddenly, one high-priority host enforces Crawl-delay: 15 seconds while 5,000 other hosts have Crawl-delay: 0.5 seconds."
              prompt="What happens to your 64 crawler threads, and what does a 60/100 MinHash signature match between two pages estimate?"
              options={[
                {
                  id: 'a',
                  label: 'The slow host sits in 1 Back Queue on a 15 s heap timer while all 64 threads keep crawling the 5,000 other hosts; 60/100 MinHash estimates Jaccard J(A, B) ≈ 0.60',
                  detail: 'Back-Queue isolation prevents head-of-line blocking, and Pr[h_i(A) = h_i(B)] = J(A, B).',
                },
                {
                  id: 'b',
                  label: 'All 64 threads block for 15 seconds whenever the slow host is at the head of Front Queue F1; 60/100 estimates Cosine similarity = 0.60',
                  detail: 'Front Queues never directly stall workers, and MinHash estimates Jaccard, not Cosine.',
                },
                {
                  id: 'c',
                  label: 'The slow host is split across 64 Back Queues for parallel fetching; 60/100 estimates Edit Distance = 40',
                  detail: 'Splitting 1 host across multiple Back Queues violates the politeness invariant.',
                },
                {
                  id: 'd',
                  label: 'Workers drop the 5,000 other hosts to drain the slow host first; 60/100 means 60% of SHA-256 bits match',
                  detail: 'Min-Heap orders by earliest nextFetchTime, and SHA-256 matches ~50% of bits on unrelated docs.',
                },
              ]}
              correctId="a"
              explanation="Because Mercator maps each host to at most one Back Queue ordered by nextFetchTime in a Min-Heap, a single 15-second host only defers its own Back Queue while all 64 threads stay saturated on the remaining 5,000 hosts. Meanwhile, by Broder's theorem, the fraction of matching MinHash components directly estimates Jaccard similarity J(A, B) ≈ 0.60."
            />
          ),
          notes: (
            <p>
              Keep the two LSH families straight: <strong>MinHash</strong> estimates <em>Jaccard similarity</em> on sets
              of shingles, while <strong>SimHash</strong> (next section) estimates <em>Cosine similarity</em> on weighted
              token vectors!
            </p>
          ),
        },
      ],
    },
    {
      id: 'simhash-pigeonhole-and-crawl-sizing',
      number: '6.1.3',
      title: "Charikar's 64-Bit SimHash, Pigeonhole Lookup & Crawl Sizing",
      depth: 'internals',
      summary:
        "Inspect Charikar's 64-bit random-hyperplane SimHash, trace Manku et al.'s 4-block Pigeonhole Hamming <= 3 lookup in Python, and size billion-page RAM/bandwidth budgets.",
      prerequisites: ['6.1.2'],
      terms: [
        'SimHash (Charikar 2002)',
        'Hamming Distance',
        'Pigeonhole Multi-Table Lookup',
        'POPCNT',
      ],
      slides: [
        {
          id: 'simhash-algorithm-and-bitfield',
          title: "Internals: Charikar's 64-Bit SimHash & 4-Block Pigeonhole Partitioning",
          subtitle:
            'Compressing a document into 8 bytes via signed weighted bit accumulation, then querying Hamming distance <= 3 across 10B pages in O(1) bucket probes using Exclusive OR (XOR) and hardware Population Count (POPCNT) on the Central Processing Unit (CPU)',
          tag: 'Internals · 64-Bit Fingerprints',
          fragments: 2,
          takeaway:
            '64-bit SimHash shrinks corpus dedup memory 64x vs. 128-int MinHash (80 GB vs. 5.1 TB at 10B docs), and Pigeonhole partitioning catches <= 3-bit edits with zero full-corpus scans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="64-Bit SimHash Fingerprint Partitioned into 4 x 16-Bit Pigeonhole Blocks"
                wordWidthLabel="64-bit unsigned integer (8 bytes / doc)"
                defaultSelectedId="b2"
                segments={[
                  {
                    id: 'b3',
                    bits: '63:48',
                    name: 'Block B3 (16b)',
                    value: '0xA3F1',
                    widthWeight: 1,
                    tone: 'accent',
                    description:
                      'High 16 bits indexed in Table T3. If 1 bit flips here (0xA3F1 -> 0xA3F9), T3 misses—so T2, T1, or T0 must rescue the lookup.',
                    hardwareEffect: 'Single 16-bit right-shift + mask ((fp >> 48) & 0xFFFF) in 1 CPU cycle.',
                  },
                  {
                    id: 'b2',
                    bits: '47:32',
                    name: 'Block B2 (16b)',
                    value: '0x7C28',
                    widthWeight: 1,
                    tone: 'ok',
                    description:
                      'Second 16-bit slice indexed in Table T2. Under k <= 3 total bit flips across 4 blocks, Pigeonhole guarantees at least one block has 0 flips!',
                    hardwareEffect: 'Exact hash/sorted prefix hit returns tiny bucket for XOR + POPCNT.',
                  },
                  {
                    id: 'b1',
                    bits: '31:16',
                    name: 'Block B1 (16b)',
                    value: '0x904E',
                    widthWeight: 1,
                    tone: 'warn',
                    description:
                      'Third 16-bit slice indexed in Table T1. Even if 2 bits flip here (0x904E -> 0x906A), remaining untouched blocks stay exact.',
                    hardwareEffect: 'Candidate verification uses hardware POPCNT instruction (1-3 cycles).',
                  },
                  {
                    id: 'b0',
                    bits: '15:0',
                    name: 'Block B0 (16b)',
                    value: '0x1B52',
                    widthWeight: 1,
                    tone: 'teal',
                    description:
                      'Low 16 bits indexed in Table T0. By storing 4 permuted/rotated 64-bit sorted arrays (Manku et al., 2007), cache-friendly binary search finds exact prefix matches.',
                    hardwareEffect: '8 bytes/fingerprint fits 8B pages in 64 GB RAM per permutation table.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Random Hyperplane Rounding</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For each weighted token <code>(t, w_t)</code> (e.g., IDF weight <MathFormula tex="w_t" />), compute
                      a 64-bit hash <code>h(t)</code>. Add <code>+w_t</code> to accumulator <code>V[i]</code> if bit{' '}
                      <code>i</code> is 1, else <code>-w_t</code>. Final bit <code>i</code> is{' '}
                      <code>1[V[i] &gt; 0]</code>. Charikar proved{' '}
                      <MathFormula tex="\Pr[\text{bit}_i(A) = \text{bit}_i(B)] = 1 - \theta(A,B)/\pi" /> (where{' '}
                      <MathFormula tex="\theta(A,B)" /> is the angle between vectors <MathFormula tex="A, B" />)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Manku et al. (2007) Use d = 4..6 Tables
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <strong>4 × 16-bit blocks</strong> and threshold <code>k &lt;= 3</code>, at least 1 block
                      matches identically (100% recall!). At <code>N = 8B</code> pages, a 16-bit bucket still holds ~122K
                      candidates; in production, Manku et al. split 64 bits into <strong>6 blocks</strong> and index
                      all <MathFormula tex="\binom{6}{3} = 20" /> 32-bit block-pair prefixes—shrinking average bucket size
                      from 122,070 to <code>~1.8</code> candidates!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Examine the 64-bit <code>BitField</code> diagram above and notice how two clever ideas combine to make
                web-scale deduplication fit in RAM:
              </p>
              <ul>
                <li>
                  <strong>1. Signed Hyperplane Rounding (8 Bytes/Doc):</strong> Unlike MinHash (512 bytes/doc), Charikar
                  SimHash turns a document&apos;s weighted tokens into just <strong>64 bits (8 bytes)</strong>. Two
                  near-identical documents sharing ~95% of weighted tokens differ in at most <code>k ≤ 3</code> bit
                  positions (Hamming distance <MathFormula tex="\le 3" />).
                </li>
                <li>
                  <strong>2. Pigeonhole Block Lookup:</strong> Partitioning 64 bits into 4 × 16-bit slices (<code>B3, B2,
                  B1, B0</code>) guarantees that if at most 3 bits flip anywhere in the 64-bit fingerprint, at least one
                  16-bit block has <em>zero flips</em> and matches identically in its table! At Google scale (8B+ docs),
                  Manku, Jain &amp; Das Sarma (2007) generalize this to <code>b</code> blocks matching{' '}
                  <code>b - k</code> blocks simultaneously so lookup prefixes are 32+ bits wide (~1.8 candidates/probe).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Similarity Estimation Techniques from Rounding Algorithms',
              authors: 'Charikar, M. S.',
              venue: 'Proceedings of the 34th ACM STOC, pp. 380–388',
              year: 2002,
            },
            {
              label: 'Detecting Near-Duplicates for Web Crawling',
              authors: 'Manku, G. S., Jain, A., & Das Sarma, A.',
              venue: 'Proceedings of the 16th International Conference on World Wide Web (WWW), pp. 141–150',
              year: 2007,
            },
          ],
        },
        {
          id: 'simhash-code-walkthrough',
          title: 'Code Walkthrough: 64-Bit SimHash & 4-Block Pigeonhole Lookup',
          subtitle: 'Step through signed feature accumulation and O(1) Hamming <= 3 near-duplicate verification',
          tag: 'Internals · Implementation',
          fragments: 0,
          takeaway:
            'SimHash runs in O(|tokens| * 64) time with zero pairwise corpus matrix, and hardware bit_count() (POPCNT) verifies Hamming <= 3 in nanoseconds.',
          visual: (
            <CodeWalkthrough
              title="64-Bit SimHash & Pigeonhole Hamming <= 3 Index"
              filename="simhash_dedup.py"
              language="python"
              code={SIMHASH_CODE}
              steps={[
                {
                  title: 'Initialize 64-element float vector',
                  lines: [1, 2],
                  tag: 'Accumulator',
                  explanation:
                    'Allocate 64 signed accumulators V[0..63] initialized to 0.0. Each slot represents one random hyperplane direction in feature space.',
                },
                {
                  title: 'Weighted random-hyperplane vote',
                  lines: [3, 4, 5, 6],
                  tag: 'Projection',
                  explanation:
                    'For every weighted token (e.g., TF-IDF or bigram weight), compute a deterministic 64-bit hash and add +weight for bit=1 or -weight for bit=0.',
                },
                {
                  title: 'Sign-quantize into 64-bit fingerprint',
                  lines: [7, 8, 9, 10],
                  tag: 'Quantize',
                  explanation:
                    'Collapse each positive accumulator V[bit] > 0 into a single bit 1, packing the entire document into one 8-byte integer.',
                },
                {
                  title: 'Partition into 4 x 16-bit Pigeonhole keys',
                  lines: [12, 13, 15, 16, 17, 19, 20, 21],
                  tag: 'Multi-Table',
                  explanation:
                    'Split the 64-bit fingerprint into four 16-bit blocks and insert the fingerprint into all 4 lookup tables.',
                },
                {
                  title: 'Probe 4 tables & verify Hamming <= 3',
                  lines: [23, 24, 25, 26, 27, 28],
                  tag: 'POPCNT',
                  explanation:
                    'If Hamming(fp, cand) <= 3, at least one 16-bit block MUST match identically. Probe those 4 buckets and verify exact (fp ^ cand).bit_count() <= 3.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 5 highlighted steps of <code>simhash_dedup.py</code> above:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–3 (<code>simhash64</code>):</strong> Accumulate each token&apos;s weight{' '}
                  <code>+weight</code> or <code>-weight</code> across 64 dimensions depending on its 64-bit hash bits,
                  then round positive sums to <code>1</code> and negative sums to <code>0</code>.
                </li>
                <li>
                  <strong>Steps 4–5 (<code>PigeonholeSimHashIndex</code>):</strong> Split the 64-bit fingerprint into four
                  16-bit keys (shifts 48, 32, 16, 0), probe all 4 hash buckets, and verify{' '}
                  <code>(fp ^ cand).bit_count() &lt;= 3</code> in 1–3 CPU cycles using hardware <code>POPCNT</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="Always Verify Short Documents">
                SimHash loses precision on ultra-short snippets (&lt; 25 tokens) where a single weighted token dominates all
                64 accumulators. Production pipelines skip SimHash (or fall back to exact/MinHash matching) below a minimum
                token-count floor.
              </Callout>
            </>
          ),
        },
        {
          id: 'crawl-production-sizing-and-failures',
          title: 'Staff Sizing Math & Production Crawler Failure Modes',
          subtitle:
            'Memory/bandwidth envelopes at 10B pages (Zstandard (Zstd), False Positive (FP) rate, Round-Trip Time (RTT)) and diagnosing Content Delivery Network (CDN) tarpits, Transmission Control Protocol (TCP) stalls, and DNS Time-to-Live (TTL) traps',
          tag: 'Staff App · Sizing & Ops',
          fragments: 2,
          takeaway:
            'At 10 billion pages, raw HTML is 500 TB and naive URL strings are 800 GB, whereas 64-bit SimHash fits in 80 GB and sustained 3,858 pages/s requires async sockets and aggressive tarpit timeouts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Storage Footprint at 10 Billion (10^10) Web Pages"
                defaultScale="log"
                items={[
                  {
                    label: 'Raw Uncompressed HTML',
                    sublabel: '50 KB avg page x 10B',
                    value: 500000,
                    displayValue: '500 TB',
                    tone: 'danger',
                  },
                  {
                    label: 'Extracted Plaintext (Zstd)',
                    sublabel: '~4 KB Zstandard compressed / page',
                    value: 40000,
                    displayValue: '40 TB',
                    tone: 'warn',
                  },
                  {
                    label: 'Naive RAM URL-Seen Set',
                    sublabel: '80 B/URL (no compression)',
                    value: 800,
                    displayValue: '800 GB',
                    tone: 'purple',
                  },
                  {
                    label: '64-Bit SimHash Store',
                    sublabel: '8 B fingerprint x 10B docs',
                    value: 80,
                    displayValue: '80 GB',
                    tone: 'accent',
                  },
                  {
                    label: 'RAM URL Bloom Filter',
                    sublabel: '~10 bits/URL (1% FP rate)',
                    value: 12.5,
                    displayValue: '12.5 GB',
                    tone: 'ok',
                  },
                ]}
                footnote="Log₁₀ scale reveals a 40,000x span between raw HTML archives and an in-memory Bloom/SimHash dedup tier."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Throughput &amp; Bandwidth Envelope</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Crawling <code>10B</code> pages in a 30-day cycle requires{' '}
                      <code>10^10 / 2,592,000 s ≈ 3,858 pages/s</code> sustained (~<code>193 MB/s</code> raw or{' '}
                      <code>~50 MB/s</code> gzipped HTTP wire). With average <code>300 ms</code> RTT, you need{' '}
                      <code>3,858 × 0.30 ≈ 1,157</code> concurrent in-flight <strong>TCP</strong> sockets just to stay
                      on schedule!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Production Failure Modes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Watch for: (a) <strong>Slow-Loris / Tarpit Hosts</strong> trickling 1 byte/10 s to tie up crawler
                      file descriptors (fix: hard total-request timeout + max bytes cap), (b) <strong>CDN</strong>{' '}
                      rate-limit loops returning <code>429/503</code> challenge pages, and (c) stale{' '}
                      <strong>Application Programming Interface (API)</strong> or DNS <strong>TTL</strong> pinning
                      dead Internet Protocol (IP) shards.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Study the logarithmic bar chart and the two capacity cards above—this is exact back-of-the-envelope
                Staff sizing for a 10-billion-page crawler:
              </p>
              <ul>
                <li>
                  <strong>Memory &amp; Storage Span (Log₁₀ Chart):</strong> Raw HTML (<code>500 TB</code>) shrinks 12.5×
                  with Zstandard plaintext extraction (<code>40 TB</code>). Meanwhile, storing 10B URLs as raw strings
                  takes <code>800 GB</code> vs. just <code>12.5 GB</code> for a 10-bit/URL Bloom filter, and 64-bit
                  SimHash deduplication fits in <code>80 GB</code>!
                </li>
                <li>
                  <strong>Concurrency Math (Little&apos;s Law):</strong> Sustaining 3,858 pages/s with 300 ms average
                  Round-Trip Time (RTT) requires <MathFormula tex="3{,}858 \times 0.30 \approx 1{,}157" /> simultaneous
                  in-flight TCP sockets—using asynchronous event loops so blocked hosts never stall healthy workers.
                </li>
              </ul>
              <Callout kind="production" title="Staff Diagnostics: Bounded Everything">
                Every crawler network call must enforce four separate caps: connect timeout (e.g. 3 s), TLS handshake
                timeout (5 s), first-byte timeout (10 s), total body read timeout (30 s), and max payload size (e.g.
                5–10 MB) so a single 2 GB binary archive or malicious tarpit never wedges a worker pool.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-simhash-pigeonhole',
          title: 'Diagnostic Check: SimHash Bit Blocks & Pigeonhole Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.3',
          fragments: 0,
          takeaway:
            'Pigeonhole 100%-recall guarantees depend strictly on (#blocks > max_hamming_flips); exceeding k forces either more blocks or multi-probe permutations.',
          visual: (
            <CheckQuestion
              scenario="Your deduplication service partitions 64-bit SimHash fingerprints into 4 x 16-bit blocks (T3, T2, T1, T0) and probes each table for exact block matches."
              prompt="For what maximum Hamming distance k does this 4-block lookup mathematically guarantee 100% recall (zero false negatives), and why does k = 4 break the guarantee?"
              options={[
                {
                  id: 'a',
                  label: 'Guaranteed up to k = 16; k = 4 only fails when two documents are exact duplicates',
                  detail: '16 is the block width in bits, not the number of blocks.',
                },
                {
                  id: 'b',
                  label: 'Guaranteed up to k = 4; k = 5 breaks it because a 16-bit block holds 65,536 keys',
                  detail: 'With 4 blocks and 4 bit flips, an adversary can put 1 flip in each of the 4 blocks!',
                },
                {
                  id: 'c',
                  label: 'Guaranteed up to k = 2 only; k = 3 already has 50% miss probability across 4 blocks',
                  detail: 'With 3 flips across 4 blocks, at least 4 - 3 = 1 block must remain unflipped.',
                },
                {
                  id: 'd',
                  label: 'Guaranteed up to k = 3; at k = 4, 1 bit flip can land in each of the 4 blocks, missing all 4 tables',
                  detail: 'By the Pigeonhole Principle, 3 balls in 4 boxes leaves >= 1 empty box; 4 balls can fill all 4 boxes.',
                },
              ]}
              correctId="d"
              explanation="With b = 4 blocks, at most k = b - 1 = 3 bit flips can occur without touching all 4 blocks: at least 4 - 3 = 1 block has zero flips and matches identically in its table. At k = 4, flipping 1 bit in B3, B2, B1, and B0 simultaneously misses all four tables."
            />
          ),
          notes: (
            <p>
              To support <code>k = 4</code> with zero false negatives, either partition 64 bits into <code>b &gt;= 5</code>{' '}
              blocks (e.g. 5 blocks of 12–13 bits) or probe single-bit variations on one block.
            </p>
          ),
        },
      ],
    },
  ],
};
