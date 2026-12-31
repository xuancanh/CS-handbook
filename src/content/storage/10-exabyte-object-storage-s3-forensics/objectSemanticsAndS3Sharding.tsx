import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram } from '@/primitives';

function ObjectVsPosixAndS3IndexSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of POSIX hierarchical rename lock bottlenecks versus flat S3 bucket/key semantics with dynamic auto-splitting metadata shard trees and immutable EC blobs"
    >
      {/* Left: POSIX vs Flat Object */}
      <rect x="12" y="10" width="386" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="205" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Flat Object Semantics vs. POSIX Hierarchy
      </text>

      <rect x="28" y="45" width="354" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="205" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Why POSIX Fails at Exabyte / Billion-Client Scale
      </text>
      <text x="205" y="80" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        • Atomic rename(/a/x, /b/y) requires distributed 2PC locks across two parent dirs
      </text>
      <text x="205" y="96" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        • Arbitrary partial byte-range overwrites force distributed lock managers (LDLM)
      </text>
      <text x="205" y="110" textAnchor="middle" fontSize="7.4" fill="var(--danger)">
        • Every path component traverses dentry/inode permission checks!
      </text>

      <rect x="28" y="128" width="354" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="205" y="146" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Object Storage: Flat Key + Immutable Payloads
      </text>
      <text x="205" y="163" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        • Key &quot;a/b/file.parquet&quot; is just a flat string in a lexicographic B-tree!
      </text>
      <text x="205" y="179" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        • Whole-object immutable PUT / Multipart + HTTP Range GET (zero locks!)
      </text>
      <text x="205" y="194" textAnchor="middle" fontSize="7.4" fontWeight="650" fill="var(--ok)">
        • Overwrite = write brand-new immutable EC blob + flip key pointer atomically
      </text>

      {/* Right: S3 Shard Splitting + Witness Quorum */}
      <rect x="420" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. Dynamic Auto-Splitting Shard Tree + Witness Quorum
      </text>

      <rect x="514" y="44" width="200" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="614" y="60" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        KeyMap Router (Cache + Witness)
      </text>
      <text x="614" y="73" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Splits hot &quot;logs/2026/&quot; range!
      </text>

      <line x1="564" y1="80" x2="496" y2="104" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="664" y1="80" x2="730" y2="104" stroke="var(--purple)" strokeWidth="1.5" />

      <rect x="434" y="106" width="164" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="516" y="124" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
        Shard A [logs/2026/00..7f]
      </text>
      <text x="516" y="140" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3,500 PUT/s · 5,500 GET/s
      </text>

      <rect x="626" y="106" width="166" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="709" y="124" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
        Shard B [logs/2026/80..ff]
      </text>
      <text x="709" y="140" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3,500 PUT/s · 5,500 GET/s
      </text>

      <rect x="434" y="162" width="358" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="613" y="179" textAnchor="middle" fontSize="7.7" fontWeight="650" fill="var(--text)">
        Strong Consistency (Dec 2020+): 2-Step Separation
      </text>
      <text x="613" y="195" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        1. Write immutable EC data shards → 2. Atomic Quorum commit key→extent_id!
      </text>
    </svg>
  );
}

export const objectSemanticsAndS3ShardingTopic: Topic = {
  id: 'object-semantics-and-s3-strong-consistency',
  number: '10.1',
  title: 'Object Storage Semantics, Prefix Sharding & S3 Strong Consistency',
  summary:
    'Contrast flat bucket/key immutable object semantics against POSIX directory-rename locks, dissect how lexicographic prefix hotspotting broke early metadata trees and how dynamic auto-splitting + Witness Quorums fixed it, and trace Amazon S3’s 2020+ Strong Read-After-Write Consistency commit path.',
  status: 'ready',
  sections: [
    {
      id: 'flat-object-vs-posix-and-sharding',
      number: '10.1.1',
      title: 'Flat Object Semantics, Lexicographic Hotspots & Auto-Splitting Shard Trees',
      depth: 'mechanism',
      summary:
        'Why dropping POSIX rename() and in-place partial updates unlocks exabyte scalability, and how S3 shards lexicographic keyspaces dynamically without manual hex-hash prefixes.',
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
          id: 'object-semantics-and-shard-splits',
          title: 'Why Exabyte Storage Abandoned POSIX — and How S3 Shards Keys',
          subtitle: 'Replacing directory-tree locks and mutable extents with flat strings, immutable blobs, and dynamic range splits.',
          tag: 'First Principles',
          fragments: 1,
          takeaway:
            'By making objects immutable and dropping POSIX directory renames, object stores scale storage nodes linearly — leaving lexicographic metadata indexing as the primary hotspot bottleneck solved by auto-splitting shard trees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ObjectVsPosixAndS3IndexSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Pre-2018 Prefix Hotspotting Broke S3
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Range-partitioned index for <code>LIST</code>:</strong> To support sorted lexicographic <code>ListObjectsV2(prefix=...)</code>, the S3 metadata index partitions keys by alphabetical range (unlike pure consistent hashing!).
                      </li>
                      <li>
                        <strong>Monotonic timestamp trap:</strong> Naming keys <code>logs/2026-12-31/00001..</code> funneled 100% of writes onto the single rightmost B-tree index partition — triggering <code>HTTP 503 SlowDown</code>!
                      </li>
                      <li>
                        <strong>Old workaround:</strong> Prepending 4–6 hex hash chars (<code>a9f2/logs/...</code>) manually spread load across static partitions.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Dynamic Auto-Splitting &amp; Remaining Edge Cases
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>3,500 PUT/s &amp; 5,500 GET/s per prefix shard:</strong> Since 2018, S3 monitors per-partition QPS and splits hot ranges dynamically across independent index servers.
                      </li>
                      <li>
                        <strong>Instant spike trap:</strong> Auto-splitting is <em>reactive</em> (takes tens of seconds to minutes to split and warm routing caches!). Jumping cold from 0 to 100,000 PUT/s under a single prefix still returns <code>503 SlowDown</code> unless you ramp smoothly or fan out across ≥30 prefixes!
                      </li>
                      <li>
                        <strong>HTTP Range + Multipart:</strong> Clients read 8 MiB Parquet row-groups via <code>Range: bytes=...</code> and upload 5 TiB objects in parallel 64 MiB Multipart chunks.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the fundamental tension in object metadata design: if you use pure hash partitioning (<code>hash(bucket+key)</code>),
              prefix listing (<code>LIST /logs/2026-12/</code>) would require scatter-gather queries across every metadata
              node in an exabyte cluster! Therefore S3 uses <strong>ordered lexicographic range partitioning</strong> so
              <code>LIST</code> stays localized — which makes dynamic online range splitting essential whenever a sequential
              key prefix runs hot.
            </p>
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
        'How Amazon S3 eliminated eventual consistency for overwrites, deletes, and LIST without sacrificing multi-AZ availability or sub-100ms tail latency.',
      prerequisites: ['Section 10.1.1 (Prefix Sharding)'],
      terms: [
        'Strong Read-After-Write Consistency',
        'Witness Quorum',
        'key-versioned extent',
        'immutable EC blob',
        'LIST consistency',
      ],
      slides: [
        {
          id: 's3-strong-consistency-commit',
          title: 'How Amazon S3 Guarantees Strong Read-After-Write Consistency',
          subtitle: 'Separating immutable erasure-coded payload placement from strongly consistent key → versioned-extent commits.',
          tag: 'Consensus & Index',
          takeaway:
            'S3 writes immutable erasure-coded payload chunks first across AZs, then commits the key → extent_id mapping through a Witness-backed consensus quorum so subsequent GETs and LISTs never observe stale versions.',
          visual: (
            <SequenceDiagram
              title="S3 Strong Read-After-Write PUT → GET Commit Path (2020+ Architecture)"
              actors={[
                { id: 'cli', label: 'Client / Spark', sublabel: 'PUT key=k1' },
                { id: 'fe', label: 'S3 Front-End', sublabel: 'Auth & Router' },
                { id: 'idx', label: 'Index Shard + Witness', sublabel: 'Paxos/Quorum Log' },
                { id: 'stor', label: 'EC Storage Nodes', sublabel: '3+ AZs Immutable' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'fe',
                  label: '1. PUT /bucket/k1 (payload)',
                  detail: 'Request lands at stateless S3 front-end web server over TLS.',
                  cost: 'Ingress',
                },
                {
                  from: 'fe',
                  to: 'stor',
                  label: '2. Stream Immutable EC Stripes (v_new)',
                  detail: 'Front-end erasure-codes payload into Reed-Solomon fragments under a unique immutable extent_uuid and persists across ≥3 AZs (strictly invisible to readers!).',
                  cost: 'Parallel EC',
                },
                {
                  from: 'fe',
                  to: 'idx',
                  label: '3. Commit key k1 → extent_uuid (Quorum)',
                  detail: 'Metadata index partition appends (k1, version_ts, extent_uuid) across its multi-AZ Witness/Quorum replicas; Witness nodes guarantee quorum even if a full AZ drops.',
                  cost: 'Quorum RTT',
                },
                {
                  from: 'idx',
                  to: 'fe',
                  label: '4. Index Commit ACK → 200 OK',
                  detail: 'Only after quorum commit does S3 return 200 OK + ETag to the client.',
                  cost: 'Linearizable',
                  kind: 'return',
                },
                {
                  from: 'cli',
                  to: 'idx',
                  label: '5. Immediate GET / LIST k1',
                  detail: 'Strong read routes through leader/quorum lease (using Witness fast-path on read), immediately returning extent_uuid for v_new — zero stale reads!',
                  cost: 'Strong RAW',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Before December 2020, Amazon S3 only guaranteed <em>read-after-write consistency for NEW PUTs</em>, while
                overwrites (<code>PUT</code> to an existing key) and <code>DELETE</code>s were <em>eventually consistent</em>{' '}
                because asynchronous index replicas and caches could serve the old extent pointer for milliseconds to seconds!
                Data lakes (Spark/Presto/Iceberg) had to layer DynamoDB lock tables (`S3Guard`) on top just to make
                <code>LIST</code> reliable.
              </p>
              <Callout kind="invariant" title="Why Witness Quorums Keep Multi-AZ S3 Both Consistent and Affordable">
                Storing 3 full copies of a huge metadata B-tree across 3 AZs wastes storage; storing only 2 copies breaks
                availability if 1 AZ goes dark (1/2 cannot form majority!). Adding a lightweight <strong>Witness node</strong>{' '}
                in a 3rd AZ (holding only small recent log tails/vote epochs rather than the full terabyte index) gives a
                3-way Paxos/Raft quorum with only 2× full metadata storage — enabling S3’s 99.99% availability alongside
                strict linearizable <code>PUT</code>/<code>GET</code>/<code>DELETE</code>/<code>LIST</code> consistency.
              </Callout>
              <CheckQuestion
                prompt="You overwrite a 500 MiB Parquet object in S3, and your client crashes halfway through uploading bytes before receiving HTTP 200 OK. What does a concurrent reader calling GET on that key observe?"
                options={[
                  { id: 'a', label: 'A torn 250 MiB file mixing half old bytes and half new bytes.' },
                  { id: 'b', label: 'HTTP 404 Not Found until the upload retries.' },
                  { id: 'c', label: 'The complete, intact previous 500 MiB version — because the new EC extents are orphaned until the final atomic metadata index commit.' },
                  { id: 'd', label: 'Automatic fallback to Glacier Deep Archive.' },
                ]}
                correctId="c"
                explanation="Because object payloads are written to brand-new immutable extent UUIDs and the metadata key→extent mapping only updates atomically at step 3 after full upload + checksum verification, readers always see either the complete old object or the complete new object."
              />
            </>
          ),
        },
      ],
    },
  ],
};
