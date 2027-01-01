import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function ObjectVsPosixSvg() {
  return (
    <svg
      viewBox="0 0 820 216"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of POSIX hierarchical filesystem locks versus flat bucket and key immutable object storage"
    >
      {/* Left: POSIX Hierarchy */}
      <rect x="12" y="10" width="388" height="196" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="206" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        1. POSIX Filesystem (Why Exabyte Scale Stalls)
      </text>

      <rect x="28" y="44" width="356" height="66" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="206" y="61" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Mutable Tree + Distributed Lock Bottlenecks
      </text>
      <text x="206" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        rename(/dirA/x, /dirB/y) needs 2-phase locks on two dirs
      </text>
      <text x="206" y="93" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Partial byte writes (offset 4096..8192) require range locks
      </text>

      <rect x="28" y="122" width="356" height="70" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="206" y="140" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        Metadata Traversal Overhead
      </text>
      <text x="206" y="157" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Every open("/a/b/c/f") walks dentry + inode permissions
      </text>
      <text x="206" y="174" textAnchor="middle" fontSize="7.5" fill="var(--danger)">
        Shared metadata server clusters hit lock contention at ~100K ops/s
      </text>

      {/* Right: Flat Object Storage */}
      <rect x="420" y="10" width="388" height="196" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. Cloud Object Storage (S3 Flat Namespace)
      </text>

      <rect x="436" y="44" width="356" height="66" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="614" y="61" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Flat Bucket + String Key + Immutable Payload
      </text>
      <text x="614" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Key &quot;logs/2026/a.parquet&quot; is ONE flat string (no real folders!)
      </text>
      <text x="614" y="93" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Whole-object PUT / DELETE + HTTP Range GET (zero byte locks)
      </text>

      <rect x="436" y="122" width="356" height="70" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="614" y="140" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Copy-on-Write Replacement + Multipart Scale
      </text>
      <text x="614" y="157" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Overwrite = write brand-new EC blob, then flip key pointer
      </text>
      <text x="614" y="174" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        Scales horizontally to exabytes &amp; millions of requests/sec
      </text>
    </svg>
  );
}

function ShardSplitTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lexicographic key index hotspotting under monotonic timestamp prefixes versus dynamic auto-splitting metadata shard trees"
    >
      {/* Left: Hotspotting Trap */}
      <rect x="12" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="206" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        1. Lexicographic Hotspot Trap (Un-split Prefix)
      </text>

      <rect x="28" y="44" width="356" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="206" y="61" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        Sorted Index Needed for ListObjectsV2(prefix=...)
      </text>
      <text x="206" y="75" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Cannot pure-hash keys, or LIST would scatter-gather 10,000 nodes
      </text>

      <rect x="28" y="96" width="168" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="112" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--text-muted)">
        Shard 0 [2025/..2026-11/]
      </text>
      <text x="112" y="132" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 PUT/s (Cold / Idle)
      </text>

      <rect x="212" y="96" width="172" height="48" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="298" y="116" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Shard 1 [2026-12/..] HOT!
      </text>
      <text x="298" y="132" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        12,000 PUT/s &gt; 3,500 cap
      </text>

      <rect x="28" y="156" width="356" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="206" y="175" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        Result: HTTP 503 SlowDown on Rightmost Tail Partition
      </text>
      <text x="206" y="191" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Sequential timestamps hammer 1 server; reactive splits lag cold spikes
      </text>

      {/* Right: Auto-Splitting Tree */}
      <rect x="420" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        2. Dynamic Auto-Splitting Shard Tree (2018+)
      </text>

      <rect x="486" y="44" width="256" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="614" y="61" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        KeyMap Router (Prefix Range Cache)
      </text>
      <text x="614" y="75" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Splits hot &quot;logs/2026/&quot; into sub-ranges
      </text>

      <line x1="560" y1="84" x2="516" y2="106" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="668" y1="84" x2="710" y2="106" stroke="var(--purple)" strokeWidth="1.6" />

      <rect x="434" y="106" width="166" height="46" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="517" y="125" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Shard A [logs/2026/00..7f]
      </text>
      <text x="517" y="141" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text)">
        3,500 PUT/s · 5,500 GET/s
      </text>

      <rect x="622" y="106" width="170" height="46" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="707" y="125" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Shard B [logs/2026/80..ff]
      </text>
      <text x="707" y="141" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text)">
        3,500 PUT/s · 5,500 GET/s
      </text>

      <rect x="434" y="162" width="358" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="613" y="179" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--accent)">
        Each Partitioned Prefix Scales Independently
      </text>
      <text x="613" y="193" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        K splits yield K × 3,500 PUT/s &amp; K × 5,500 GET/s in parallel!
      </text>
    </svg>
  );
}

function EventualConsistencyTrapSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pre-2020 S3 eventual consistency race where an overwrite or delete propagates asynchronously and causes stale reads or missing LIST entries"
    >
      <defs>
        <marker id="ecTrapArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Step 1 */}
      <rect x="12" y="14" width="248" height="174" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="136" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        1. Overwrite PUT (t = 0 ms)
      </text>
      <rect x="26" y="50" width="220" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="136" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--accent)">
        Spark Job Writes v2
      </text>
      <text x="136" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        PUT /lake/part-00.parquet
      </text>
      <text x="136" y="100" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        S3 ACKs HTTP 200 OK
      </text>
      <rect x="26" y="120" width="220" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="136" y="140" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text)">
        Pre-2020 Metadata Index
      </text>
      <text x="136" y="157" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Replica A updated to v2; Replica B
      </text>
      <text x="136" y="170" textAnchor="middle" fontSize="7.2" fill="var(--warn)">
        replicates asynchronously (~50–500 ms)
      </text>

      <line x1="260" y1="101" x2="284" y2="101" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ecTrapArr)" />

      {/* Step 2 */}
      <rect x="286" y="14" width="248" height="174" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        2. Immediate Read (t = 15 ms)
      </text>
      <rect x="300" y="50" width="220" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        Downstream Trino / Spark Job
      </text>
      <text x="410" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        GET or LIST /lake/
      </text>
      <text x="410" y="100" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Load balancer picks Replica B
      </text>
      <rect x="300" y="120" width="220" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="140" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--warn)">
        Stale Cache / Async Follower
      </text>
      <text x="410" y="157" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Replica B still points to old v1
      </text>
      <text x="410" y="170" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        (or omits newly created key in LIST!)
      </text>

      <line x1="534" y1="101" x2="558" y2="101" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ecTrapArr)" />

      {/* Step 3 */}
      <rect x="560" y="14" width="248" height="174" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="684" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        3. Silent Pipeline Corruption
      </text>
      <rect x="574" y="50" width="220" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="684" y="70" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Broken Data-Lake Assumptions
      </text>
      <text x="684" y="86" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Reader sees stale v1 bytes or 404
      </text>
      <text x="684" y="100" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        DELETEd file still appears in LIST!
      </text>
      <rect x="574" y="120" width="220" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="684" y="140" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--ok)">
        Old Workaround (2014–2020)
      </text>
      <text x="684" y="157" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Bolt on DynamoDB shadow index
      </text>
      <text x="684" y="170" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        (Netflix S3mper / EMR S3Guard)
      </text>
    </svg>
  );
}

export const objectSemanticsAndS3ShardingTopic: Topic = {
  id: 'object-semantics-and-s3-strong-consistency',
  number: '10.1',
  title: 'Object Storage Semantics, Prefix Sharding & S3 Strong Consistency',
  summary:
    'Contrast flat bucket/key immutable object semantics against POSIX directory-rename locks, dissect lexicographic prefix hotspotting vs. dynamic auto-splitting shard trees, and trace Amazon S3’s 2020+ Strong Read-After-Write Consistency + 2024 conditional writes.',
  status: 'ready',
  sections: [
    {
      id: 'flat-object-vs-posix-and-sharding',
      number: '10.1.1',
      title: 'Flat Object Semantics, Lexicographic Hotspots & Auto-Splitting Shard Trees',
      depth: 'mechanism',
      summary:
        'Define object storage from first principles, see why dropping POSIX rename and byte-range locks unlocks exabyte scale, dissect lexicographic B-tree hotspotting vs. auto-splitting, and size prefix fan-out by hand.',
      terms: [
        'object storage',
        'Multipart Upload',
        'HTTP Range GET',
        'prefix hotspotting',
        'auto-splitting shard tree',
        '503 SlowDown',
      ],
      slides: [
        {
          id: 'object-semantics-primer',
          title: 'First Principles: Flat Bucket/Key Object Storage vs. POSIX Filesystems',
          subtitle: 'Why dropping directory trees, in-place byte overwrites, and atomic renames unlocks exabyte horizontal scale.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'Object storage replaces hierarchical POSIX directories and byte-range locks with a flat bucket/key namespace and immutable whole-object REST operations, letting storage and metadata scale horizontally without distributed lock managers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ObjectVsPosixSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      What Object Storage Is (Plain English)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Flat <span className="mono">bucket + key</span> namespace:</strong> There are no real
                        directories or inodes—<span className="mono">logs/2026/a.parquet</span> is a single flat string
                        key inside a bucket, and slashes are only a UI/delimiter convention.
                      </li>
                      <li>
                        <strong>HTTP REST API:</strong> Clients talk stateless HTTP (<span className="mono">PUT</span>,{' '}
                        <span className="mono">GET</span>, <span className="mono">HEAD</span>,{' '}
                        <span className="mono">DELETE</span>, <span className="mono">LIST</span>)—no kernel mount or
                        POSIX <span className="mono">flock()</span> needed.
                      </li>
                      <li>
                        <strong>Immutable payloads:</strong> Objects cannot be edited in place at byte offset 4,096; you
                        upload a new version (or use <strong>Multipart Upload</strong> for multi-GiB/TiB blobs) and read
                        slices via <span className="mono">Range: bytes=start-end</span>.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Dropping POSIX Unlocks Exabyte Scale
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Zero cross-directory rename locks:</strong> POSIX{' '}
                        <span className="mono">rename(/a/x, /b/y)</span> demands distributed 2-phase locks across two
                        parent directories. Object stores have no atomic <span className="mono">MV</span>—only{' '}
                        <span className="mono">COPY + DELETE</span>.
                      </li>
                      <li>
                        <strong>Zero byte-range coherence (LDLM):</strong> Distributed POSIX filesystems (Lustre/GPFS)
                        run complex Distributed Lock Managers to coordinate concurrent writers on overlapping offsets.
                      </li>
                      <li>
                        <strong>Copy-on-write freedom:</strong> Because every <span className="mono">PUT</span> writes a
                        fresh immutable blob, S3 spreads erasure-coded fragments across thousands of racks independently.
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
                Walk through the two halves of the diagram from left to right. A traditional shared filesystem (NFS,
                Lustre, CephFS) must preserve <strong>POSIX semantics</strong>: hierarchical folders, permission walks on
                every path component, atomic cross-directory <code>rename()</code>, and partial byte-range writes
                (<code>pwrite</code> at arbitrary offsets). Enforcing those rules across thousands of storage servers
                forces distributed lock managers and tightly coupled metadata servers that hit a scalability wall around
                tens or hundreds of thousands of metadata ops/sec.
              </p>
              <p>
                <strong>Cloud Object Storage (Amazon S3, GCS, Azure Blob)</strong> makes one radical trade-off: drop
                POSIX directories and in-place mutation completely. Every object is addressed by a flat{' '}
                <code>(bucket, key)</code> pair and is <strong>immutable</strong> once committed. Overwriting a key
                simply writes a brand-new immutable erasure-coded blob and swaps a metadata pointer. Meanwhile, analytics
                engines (Parquet, Apache Iceberg) still read just the 8 MiB column chunk they want using{' '}
                <code>HTTP Range GET</code>—getting random-slice reads without ever needing POSIX locks!
              </p>
            </>
          ),
        },
        {
          id: 'object-semantics-and-shard-splits',
          title: 'Lexicographic Key Index Hotspotting & Dynamic Auto-Splitting Shard Trees',
          subtitle: 'Why ordered LIST queries forbid pure consistent hashing—and how S3 splits hot prefix ranges at 3,500 PUT/s and 5,500 GET/s.',
          tag: 'Mechanism & Internals',
          fragments: 2,
          takeaway:
            'To serve sorted ListObjectsV2(prefix) queries without scatter-gather, S3 range-partitions keys lexicographically; dynamic auto-splitting divides hot prefixes into 3,500 PUT/s and 5,500 GET/s shards, though instant cold spikes still lag.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ShardSplitTreeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Pre-2018 Monotonic Timestamp Trap
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why not pure consistent hashing?</strong> Hashing{' '}
                        <span className="mono">hash(bucket+key)</span> balances writes perfectly, but{' '}
                        <span className="mono">ListObjectsV2(prefix=&quot;logs/2026/&quot;)</span> would have to query
                        every metadata server in the entire region!
                      </li>
                      <li>
                        <strong>Range-partitioned B-tree index:</strong> S3 stores keys in alphabetical order. Naming keys{' '}
                        <span className="mono">logs/2026-12-31/00001..</span> routed 100% of writes onto the single
                        rightmost partition, blowing past its cap into <span className="mono">HTTP 503 SlowDown</span>.
                      </li>
                      <li>
                        <strong>Legacy manual fix:</strong> Teams prepended 4–6 hex hash characters (
                        <span className="mono">a9f2/logs/...</span>) to spread writes across static partitions.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2018+ Auto-Splitting &amp; Remaining Lag Trap
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>3,500 PUT/s &amp; 5,500 GET/s per prefix shard:</strong> Since 2018, S3 monitors per-range
                        QPS and splits hot prefixes automatically across independent index servers.
                      </li>
                      <li>
                        <strong>No hard per-bucket QPS cap:</strong> Every time a prefix splits into two shards, total
                        capacity doubles—scaling up to millions of requests/sec.
                      </li>
                      <li>
                        <strong>Reactive split lag trap:</strong> Auto-splitting takes{' '}
                        <em>tens of seconds to minutes</em> to detect load, split B-tree ranges, and refresh{' '}
                        <strong>KeyMap</strong> router caches. Jumping cold from 0 to 50,000 PUT/s on one brand-new
                        prefix still triggers <span className="mono">503 SlowDown</span>!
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
                Notice the fundamental systems tension illustrated in the diagram: if S3 hashed every key uniformly across
                all metadata servers, prefix listing (<code>LIST /logs/2026-12/</code>) would become an{' '}
                <em>O(N_servers)</em> scatter-gather storm across an exabyte fleet. Keeping the metadata index{' '}
                <strong>lexicographically range-partitioned</strong> keeps <code>LIST</code> fast and localized—at the
                cost of hotspotting whenever sequential keys share one trailing range.
              </p>
              <p>
                In 2018, Amazon S3 introduced <strong>Dynamic Auto-Splitting</strong>: once a single partitioned prefix
                approaches <strong>3,500 PUT/COPY/POST/DELETE req/s</strong> or <strong>5,500 GET/HEAD req/s</strong>,
                S3 splits that key range (for example, <code>logs/2026/00..7f</code> and <code>logs/2026/80..ff</code>)
                onto separate index partitions. However, because splitting is <em>reactive</em>, an instantaneous spike
                into a brand-new cold prefix (such as a new timestamped job run) still hits one unsplit partition until
                auto-splitting finishes!
              </p>
            </>
          ),
        },
        {
          id: 'prefix-scaling-and-503-mitigation',
          title: 'Worked Prefix-Scaling Math & Eliminating 503 SlowDown in Production',
          subtitle: 'Calculate required partitioned prefixes by hand, apply S3 Express One Zone, and prevent retry storms with jitter.',
          tag: 'Worked Math & Mitigation',
          fragments: 2,
          takeaway:
            'Size partitioned prefixes using max(PUT_rate / 3,500, GET_rate / 5,500) with skew headroom, and pair hash-prefix entropy with full-jitter exponential backoff so 503 SlowDown never cascades into a retry storm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Prefix Shard Sizing Formula (Per Partitioned Prefix Limits)</div>
                <MathFormula
                  tex="N_{\text{prefixes}} \ge \max\!\left(\left\lceil \frac{R_{\text{PUT}}}{3,500} \right\rceil,\; \left\lceil \frac{R_{\text{GET}}}{5,500} \right\rceil\right) \times \text{Headroom}"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                  <strong>Variables:</strong> <span className="mono">R_PUT</span> = peak write/delete/copy requests per
                  second; <span className="mono">R_GET</span> = peak GET/HEAD requests per second;{' '}
                  <span className="mono">Headroom</span> = 2×–3× safety factor for hash skew and cold-split lag.
                </div>
              </div>

              <Derivation
                title="Worked Example: Cold-Start Burst of 84,000 PUT/s + 110,000 GET/s"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Minimum partitions required for PUT/DELETE ingress',
                    tex: 'N_{\\text{PUT}} = \\left\\lceil \\frac{84,000\\text{ PUT/s}}{3,500\\text{ PUT/s}} \\right\\rceil = 24\\text{ partitioned prefixes}',
                    note: 'Each partitioned prefix handles 3,500 PUT/COPY/POST/DELETE req/s.',
                  },
                  {
                    label: '2. Minimum partitions required for GET/HEAD reads',
                    tex: 'N_{\\text{GET}} = \\left\\lceil \\frac{110,000\\text{ GET/s}}{5,500\\text{ GET/s}} \\right\\rceil = 20\\text{ partitioned prefixes}',
                    note: 'Each partitioned prefix handles 5,500 GET/HEAD req/s independently of PUT capacity.',
                  },
                  {
                    label: '3. Choose shard fan-out with 2×–3× skew headroom',
                    tex: 'N_{\\text{prefixes}} = \\max(24, 20) \\times 2.5 = 60 \\implies \\text{Use } 64\\text{ or }256\\text{ 2-hex hash prefixes } (\\texttt{00/}..\\texttt{ff/})',
                    note: 'Prepending 2 hex characters (00..ff) gives 256 independent prefixes from millisecond zero—each sees only ~328 PUT/s and ~430 GET/s (<10% of shard limits).',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Three Ways to Eliminate 503 SlowDown
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>1. Deterministic hash prefixing:</strong> Put a 2-hex hash <em>before</em> timestamps (
                        <span className="mono">a3/2026-12-31/...</span>) when you need instant cold-start scale.
                      </li>
                      <li>
                        <strong>2. Gradual traffic ramp:</strong> If using natural keys, ramp QPS smoothly over 5–15
                        minutes so auto-splitting splits partitions ahead of the wave.
                      </li>
                      <li>
                        <strong>3. S3 Express One Zone:</strong> Directory buckets run on dedicated NVMe clusters with
                        dramatically higher single-directory throughput and sub-10 ms TTFB.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Full-Jitter Exponential Backoff (No Retry Storms)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      When <span className="mono">503 SlowDown</span> occurs, naive fixed-interval retries synchronize
                      thousands of workers into a thundering herd. Always enable AWS SDK{' '}
                      <strong>adaptive retry mode</strong> with full jitter:{' '}
                      <span className="mono">sleep = rand(0, min(cap, base × 2^attempt))</span>—and pre-allocate larger
                      Multipart chunks (64–128 MiB) to shrink total PUT count.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Work through the three derivation steps with a calculator. Notice that S3 quotes{' '}
                <strong>3,500 PUT/s</strong> and <strong>5,500 GET/s</strong> <em>per partitioned prefix</em>—and
                writes and reads scale independently once a prefix is partitioned. Here 84,000 PUT/s requires at least{' '}
                <code>24</code> partitions while 110,000 GET/s requires <code>20</code>, so writes set the floor at{' '}
                <code>24</code>. Multiplying by a <code>2×–3×</code> safety factor protects against uneven key hashing
                and hot tail partitions, landing cleanly on <strong>64 or 256 hex prefixes</strong>.
              </p>
              <Callout kind="production" title="Avoid Retry Amplification During Partition Splits">
                While S3 is actively splitting a hot partition in the background, client retries that fire immediately
                without backoff double or triple arrival QPS onto the overloaded shard—delaying split completion!
                Adaptive token-bucket client throttling (as in AWS SDK <code>retries=&quot;adaptive&quot;</code>) plus
                full-jitter exponential backoff lets the metadata index finish splitting cleanly.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 's3-strong-consistency-architecture',
      number: '10.1.2',
      title: 'Amazon S3 Strong Read-After-Write Consistency (2020+) & Witness Quorums',
      depth: 'internals',
      summary:
        'Understand the 2006–2020 eventual consistency trap and DynamoDB S3Guard workarounds, trace S3’s 2020+ Witness-Quorum commit architecture plus 2024 conditional writes (If-Match / If-None-Match), and test your mental model.',
      prerequisites: ['Section 10.1.1 (Prefix Sharding)'],
      terms: [
        'Strong Read-After-Write Consistency',
        'Witness Quorum',
        'key-versioned extent',
        'immutable EC blob',
        'LIST consistency',
        'If-Match',
        'If-None-Match',
      ],
      slides: [
        {
          id: 's3-eventual-consistency-era',
          title: 'The 2006–2020 Eventual Consistency Trap & Why S3Guard Existed',
          subtitle: 'How asynchronous metadata propagation broke overwrite and LIST visibility—forcing data lakes to bolt on DynamoDB.',
          tag: 'Historical Motivation',
          fragments: 2,
          takeaway:
            'Before December 2020, S3 overwrites, deletes, and LISTs could return stale versions or omit newly written keys across async metadata replicas, forcing Spark and Hadoop teams to maintain external DynamoDB lock tables like S3Guard.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EventualConsistencyTrapSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      What Was Broken Before December 2020
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Overwrites &amp; Deletes were eventually consistent:</strong> After{' '}
                        <span className="mono">PUT</span> to an existing key or <span className="mono">DELETE</span>,
                        immediate <span className="mono">GET</span>/<span className="mono">LIST</span> could hit an
                        async metadata follower and return the old object or ghost filename.
                      </li>
                      <li>
                        <strong>Even NEW PUTs had a trap:</strong> If a client checked{' '}
                        <span className="mono">HEAD /key</span> first and got <span className="mono">404</span>, S3’s
                        negative cache could keep returning <span className="mono">404</span> after a subsequent{' '}
                        <span className="mono">PUT</span>!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Teams Bolted On S3mper &amp; S3Guard
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Spark/Presto ETL failure mode:</strong> Stage 1 writes 1,000 Parquet files; Stage 2 runs{' '}
                        <span className="mono">LIST</span> and silently misses 12 files because the index replica lagged!
                      </li>
                      <li>
                        <strong>External shadow indexes:</strong> Netflix built <strong>s3mper</strong> and AWS/Hadoop
                        built <strong>S3Guard</strong>—duplicating every S3 key write into DynamoDB so{' '}
                        <span className="mono">LIST</span> read from strongly consistent DynamoDB instead of S3.
                      </li>
                      <li>
                        <strong>Pain point:</strong> Double metadata cost, DynamoDB throttling, and drift between S3 and
                        the shadow table.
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
                From S3’s launch in 2006 until December 2020, Amazon S3 prioritized multi-AZ availability over strict
                linearizability on metadata updates. When a Spark job overwrote <code>part-00.parquet</code> or deleted
                temporary staging files and immediately ran <code>LIST</code>, downstream stages could read stale
                versions or miss newly committed partitions—corrupting analytics tables silently without throwing an
                error!
              </p>
              <p>
                To survive this, every serious data-lake stack (Hadoop <code>S3A</code> + <code>S3Guard</code>, Netflix{' '}
                <code>s3mper</code>) had to mirror S3 directory listings inside an external strongly consistent database
                like Amazon DynamoDB. Eliminating that complexity required redesigning S3’s internal metadata commit
                protocol without adding latency or hurting 99.99% multi-AZ availability.
              </p>
            </>
          ),
        },
        {
          id: 's3-strong-consistency-commit',
          title: 'S3 Strong Read-After-Write Consistency (2020+) & 2024 Conditional Writes',
          subtitle: 'Separating immutable EC payloads from Witness-Quorum Paxos index commits—plus native ETag optimistic locking.',
          tag: 'Consensus & Index',
          fragments: 1,
          takeaway:
            'S3 writes immutable erasure-coded data chunks across AZs first, commits key → extent_uuid through a 3-AZ Witness Quorum, and since 2024 enforces native If-None-Match / If-Match CAS without external lock tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="S3 Strong Read-After-Write PUT → GET Commit Path (2020+ & 2024 Conditional CAS)"
                actors={[
                  { id: 'cli', label: 'Client / Spark', sublabel: 'PUT + Optional ETag' },
                  { id: 'fe', label: 'S3 Front-End', sublabel: 'Auth & Router' },
                  { id: 'idx', label: 'Index Shard + Witness', sublabel: 'Paxos/Quorum Log' },
                  { id: 'stor', label: 'EC Storage Nodes', sublabel: '≥3 AZs Immutable' },
                ]}
                steps={[
                  {
                    from: 'cli',
                    to: 'fe',
                    label: '1. PUT /bucket/k1 (optional If-Match / If-None-Match: *)',
                    detail: 'Request lands at stateless S3 front-end web server over TLS.',
                    cost: 'Ingress',
                  },
                  {
                    from: 'fe',
                    to: 'stor',
                    label: '2. Stream Immutable EC Stripes (extent_uuid_new)',
                    detail: 'Front-end erasure-codes payload into Reed-Solomon shards under a unique immutable extent_uuid across ≥3 AZs (invisible to readers until step 3!).',
                    cost: 'Parallel EC',
                  },
                  {
                    from: 'fe',
                    to: 'idx',
                    label: '3. Conditional CAS + Quorum Commit key k1 → extent_uuid_new',
                    detail: 'Metadata partition checks any If-Match/If-None-Match precondition and appends (k1, version_ts, extent_uuid_new, etag) via multi-AZ Paxos/Witness Quorum.',
                    cost: 'Quorum RTT',
                  },
                  {
                    from: 'idx',
                    to: 'fe',
                    label: '4. Quorum ACK → HTTP 200 OK (or 412 Precondition Failed)',
                    detail: 'Only after majority quorum durability does S3 return 200 OK + ETag; failed conditional CAS returns 412 and orphans the unreferenced EC blob.',
                    cost: 'Linearizable',
                    kind: 'return',
                  },
                  {
                    from: 'cli',
                    to: 'idx',
                    label: '5. Immediate GET / HEAD / LIST k1',
                    detail: 'Strong read routes through leader lease / Witness quorum, immediately returning extent_uuid_new with zero stale reads.',
                    cost: 'Strong RAW',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Witness Quorums Make 3-AZ Consensus Cheap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Storing 3 full copies of an exabyte metadata B-tree across 3 AZs wastes 50% more NVMe/RAM; storing
                      only 2 copies cannot reach majority if 1 AZ goes dark. Placing a lightweight{' '}
                      <strong>Witness node</strong> in the 3rd AZ (storing only small recent Paxos vote logs, not the
                      full index!) yields a 3-way quorum at <strong>2× full-index cost</strong>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2024 SOTA: Native Conditional Writes (CAS)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong><span className="mono">If-None-Match: *</span> (Aug 2024):</strong> Succeeds only if key
                        does not exist—atomic create-once lock / Iceberg manifest commit without DynamoDB!
                      </li>
                      <li>
                        <strong><span className="mono">If-Match: &lt;ETag&gt;</span> (Nov 2024):</strong> Optimistic
                        compare-and-swap overwrite—returns <span className="mono">412 Precondition Failed</span> if a
                        concurrent writer modified the object first.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the sequence diagram step by step. Notice the critical architectural split: heavy bulk payload
                bytes (Step 2) never go through Paxos! They stream directly in parallel to erasure-coded storage nodes
                under a fresh UUID. Only the tiny <strong>hundred-byte metadata pointer</strong> (
                <code>key → extent_uuid, ETag, version</code>) passes through the multi-AZ consensus quorum in Step 3.
              </p>
              <Callout kind="invariant" title="Zero Torn Reads & Zero External Lock Tables">
                Because new payload extents are unreferenced until the atomic Witness-quorum index commit in Step 3, a
                client crashing mid-upload leaves existing readers seeing 100% of the intact prior version. And with
                2024’s native <code>If-None-Match: *</code> and <code>If-Match: &lt;ETag&gt;</code> enforced directly at
                the same index quorum, Apache Iceberg, Delta Lake, and distributed leader-election workflows no longer
                need DynamoDB coordinators at all.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-s3-sharding-consistency',
          title: 'Retrieval Check: Prefix Shard Splitting vs. Strong Consistency & Conditional PUTs',
          subtitle: 'Separate horizontal QPS partitioning from linearizable single-key visibility and optimistic CAS locking.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Two distributed Spark drivers finish writing 500 MiB Parquet partitions under s3://lake/2026-12/ and race to update the shared pointer file s3://lake/2026-12/_latest.json. Meanwhile, 400 workers burst 20,000 PUT/s of new data files into the cold prefix s3://lake/2026-12/data/."
              prompt="Which combination of S3 guarantees and client headers accurately prevents BOTH lost updates on _latest.json AND 503 SlowDown throttling on data/?"
              options={[
                {
                  id: 'a',
                  label: 'Dynamic prefix shard splitting automatically serializes the two Spark drivers on _latest.json, while Strong Consistency eliminates the 3,500 PUT/s prefix limit.',
                  detail: 'Shard splitting acts as a distributed mutex across keys, and Strong Consistency lifts per-partition QPS caps.',
                },
                {
                  id: 'b',
                  label: 'S3 Strong Read-After-Write Consistency guarantees readers see the committed _latest.json immediately, If-Match: <ETag> (or If-None-Match: *) prevents the two drivers from silently overwriting each other, and fanning keys across ≥16 hash prefixes prevents cold-shard 503 SlowDown.',
                  detail: 'Consistency + Conditional CAS handle correctness on _latest.json; hash-prefix fan-out handles horizontal metadata QPS.',
                },
                {
                  id: 'c',
                  label: 'Strong Consistency prevents concurrent PUTs from overwriting _latest.json even without If-Match headers, and consistent hashing on keys removes the need for range partitioning.',
                  detail: 'Last-writer-wins is disabled by Strong Consistency.',
                },
                {
                  id: 'd',
                  label: 'Turning off Multipart Upload forces S3 to lock the bucket directory via POSIX rename semantics.',
                  detail: 'Single-part PUT acquires an atomic directory mutex.',
                },
              ]}
              correctId="b"
              explanation="Strong Read-After-Write Consistency guarantees linearizable visibility (GET/LIST immediately reflect the latest committed 200 OK), NOT mutual exclusion—without If-Match: <ETag> or If-None-Match: *, the second Spark driver would silently clobber the first driver's update (last-writer-wins). Independently, bursting 20,000 PUT/s into a single cold prefix exceeds 3,500 PUT/s before reactive auto-splitting finishes, requiring hash-prefix fan-out across ≥6–16 prefixes."
            />
          ),
          notes: (
            <p>
              Keep these three mechanisms crisp and separate in system design interviews: (1){' '}
              <strong>Lexicographic Shard Splitting / Hash Prefixes</strong> scale horizontal metadata QPS past{' '}
              <code>3,500 PUT/s</code> and <code>5,500 GET/s</code>; (2) <strong>Witness-Quorum Strong Consistency</strong>{' '}
              eliminates stale reads and incomplete <code>LIST</code> results; and (3){' '}
              <strong>Conditional Writes (<code>If-Match</code> / <code>If-None-Match</code>)</strong> prevent lost
              updates when multiple writers race on the same key.
            </p>
          ),
        },
      ],
    },
  ],
};
