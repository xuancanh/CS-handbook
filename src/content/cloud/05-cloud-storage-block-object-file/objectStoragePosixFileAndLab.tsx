import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { CloudStorageTiersLab } from './labs/CloudStorageTiersLab';

function S3PrefixPartitioningSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="S3 flat key-space prefix partitioning routing objects across independent index shards at 3,500 PUT and 5,500 GET requests per second per prefix"
    >
      <defs>
        <marker id="obj-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="obj-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="obj-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Flat Key-Space Partitioning in Amazon Simple Storage Service (S3) &amp; Google Cloud Storage (GCS)
      </text>

      {/* Left: Client Requests */}
      <rect x="24" y="48" width="210" height="158" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="129" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Stateless HTTP / REST Clients
      </text>
      <text x="129" y="92" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        PUT /logs/a1f/2026-12.parquet
      </text>
      <text x="129" y="112" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        GET /logs/7c9/2026-12.parquet
      </text>
      <text x="129" y="132" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        PUT /logs/f04/2026-12.parquet
      </text>
      <text x="129" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        No directories or inodes exist:
      </text>
      <text x="129" y="176" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        &quot;/&quot; is just a string byte inside Key!
      </text>
      <text x="129" y="194" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Renaming folder = O(N) COPY+DEL
      </text>

      {/* Arrows to 3 Prefix Shards */}
      <line x1="234" y1="84" x2="298" y2="72" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#obj-arr-accent)" />
      <line x1="234" y1="127" x2="298" y2="127" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#obj-arr-ok)" />
      <line x1="234" y1="170" x2="298" y2="182" stroke="var(--purple)" strokeWidth="1.7" markerEnd="url(#obj-arr-purple)" />

      {/* Center: Auto-Split Metadata Index Partitions */}
      <rect x="302" y="46" width="256" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="430" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Partition 1: prefix /logs/a*
      </text>
      <text x="430" y="83" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        3,500 PUT/DEL · 5,500 GET/HEAD per sec
      </text>

      <rect x="302" y="103" width="256" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="430" y="123" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Partition 2: prefix /logs/7*
      </text>
      <text x="430" y="140" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        3,500 PUT/DEL · 5,500 GET/HEAD per sec
      </text>

      <rect x="302" y="160" width="256" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="430" y="180" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Partition 3: prefix /logs/f*
      </text>
      <text x="430" y="197" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Auto-splits on heat (~503 SlowDown if bursty)
      </text>

      <line x1="558" y1="70" x2="594" y2="96" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#obj-arr-accent)" />
      <line x1="558" y1="127" x2="594" y2="127" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#obj-arr-ok)" />
      <line x1="558" y1="184" x2="594" y2="158" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#obj-arr-purple)" />

      {/* Right: Multi-AZ Data Plane */}
      <rect x="598" y="48" width="218" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="707" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Multi-AZ Erasure Storage
      </text>
      <text x="707" y="92" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        AZ-a + AZ-b + AZ-c Shards
      </text>
      <text x="707" y="114" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        100 prefixes =&gt; 550,000 GET/s!
      </text>
      <text x="707" y="138" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        S3 Express One Zone (1 AZ):
      </text>
      <text x="707" y="155" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        NVMe tier &lt; 5 ms Time-to-First-Byte
      </text>
      <text x="707" y="180" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Standard S3: ~25 ms TTFB,
      </text>
      <text x="707" y="195" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        99.999999999% (11-9s) durable
      </text>
    </svg>
  );
}

function EfsVsLustreArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Amazon Elastic File System (EFS) multi-AZ synchronous POSIX metadata servers versus FSx for Lustre decoupling a single-AZ NVMe Metadata Target from striped Object Storage Targets backed by S3"
    >
      <defs>
        <marker id="fs-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="fs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Amazon EFS (Multi-AZ NFSv4) */}
      <rect
        x="10"
        y="10"
        width="398"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--warn)"
        strokeWidth="1.6"
      />
      <text x="26" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Amazon Elastic File System (EFS) — Multi-AZ NFSv4
      </text>
      <text x="26" y="48" fontSize="9.2" fill="var(--text-muted)">
        Strong POSIX coherence across 3 AZs; high metadata RTT per small file
      </text>

      <rect x="26" y="64" width="110" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="81" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        N Compute Pods
      </text>
      <text x="81" y="106" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        stat()/open()
      </text>

      <line x1="136" y1="94" x2="168" y2="94" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#fs-arr-warn)" />

      <rect x="172" y="64" width="218" height="60" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="281" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Distributed Multi-AZ MDS
      </text>
      <text x="281" y="101" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sync 3-AZ lock + inode commit
      </text>
      <text x="281" y="116" textAnchor="middle" fontSize="8.6" fill="var(--warn)">
        ~2-3 ms RTT per serialized open()
      </text>

      <rect x="26" y="140" width="364" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="208" y="160" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Best for: Shared CMS, home dirs, ReadWriteMany K8s configs
      </text>
      <text x="208" y="178" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Elastic capacity (no pre-sizing) · Max ~10-20 GiB/s aggregate
      </text>
      <text x="208" y="195" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Pitfall: pip install / git clone / untar stalls on metadata RTT
      </text>

      {/* Right: Amazon FSx for Lustre */}
      <rect
        x="424"
        y="10"
        width="406"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="440" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Amazon FSx for Lustre — Parallel HPC / ML POSIX
      </text>
      <text x="440" y="48" fontSize="9.2" fill="var(--text-muted)">
        Decoupled Metadata Target (MDT) + Striped Object Storage Targets (OSTs)
      </text>

      <rect x="440" y="64" width="104" height="68" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="492" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        GPU Fleet
      </text>
      <text x="492" y="105" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        Lustre Client
      </text>
      <text x="492" y="121" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Parallel I/O
      </text>

      <line x1="544" y1="80" x2="574" y2="75" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fs-arr-ok)" />
      <line x1="544" y1="114" x2="574" y2="119" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fs-arr-ok)" />

      <rect x="578" y="58" width="236" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="696" y="78" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        MDT: Single-AZ NVMe Metadata (~0.4 ms)
      </text>

      <rect x="578" y="98" width="236" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="696" y="114" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        OST₀..OSTₖ: Striped NVMe Targets
      </text>
      <text x="696" y="128" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        100s of GiB/s aggregate throughput
      </text>

      <rect x="440" y="146" width="374" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="627" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        S3 Data Repository Association (DRA): Lazy Hydrate &amp; Export
      </text>
      <text x="627" y="183" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        S3 datasets appear as POSIX files -&gt; streamed to OSTs on first read
      </text>
      <text x="627" y="198" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Checkpoints flush back asynchronously to S3 for durable multi-AZ archiving
      </text>
    </svg>
  );
}

export const objectStoragePosixFileAndLabTopic: Topic = {
  id: 'object-storage-posix-file-and-lab',
  number: '3.2',
  title: 'Object Storage, Distributed POSIX Filesystems & Tier Synthesis',
  summary:
    'Analyze Amazon S3 / Google Cloud Storage (GCS) flat key-prefix partitioning, derive 11-nines Reed-Solomon erasure coding across Availability Zones, trace strong read-after-write consistency and Multipart Uploads, examine Glacier lifecycle metadata traps and Lakehouse Parquet/Iceberg scans, contrast EFS vs. FSx for Lustre metadata scaling, and experiment in CloudStorageTiersLab.',
  status: 'ready',
  sections: [
    {
      id: 'object-storage-s3-durability-consistency-tiering',
      number: '3.2.1',
      title: 'Object Storage Internals: Prefix Partitioning, Erasure Coding & Strong Consistency',
      depth: 'internals',
      summary:
        'Examine horizontal prefix partitioning (3,500 PUT / 5,500 GET req/s), derive 11-nines Reed-Solomon erasure coding across AZs, trace strong read-after-write consistency and conditional writes, audit Multipart Upload and Glacier small-file traps, and optimize Lakehouse table scans.',
      prerequisites: ['Section 3.1.2 (Block Storage Snapshots & S3 Durability)'],
      terms: [
        'Prefix Partitioning',
        'Reed-Solomon Erasure Coding',
        'Strong Read-After-Write Consistency',
        'Multipart Upload (MPU)',
        'Glacier Metadata Amplification',
      ],
      slides: [
        {
          id: 'object-flat-namespace-and-prefix-partitioning',
          title: 'Flat Key-Value Namespace & Prefix Partitioning (3,500 PUT / 5,500 GET)',
          subtitle:
            'Why Amazon Simple Storage Service (S3) and Google Cloud Storage (GCS) treat slashes as plain string characters in Representational State Transfer (REST) Hypertext Transfer Protocol (HTTP) keys, partition key ranges horizontally, and scale to 550,000+ requests/sec',
          tag: 'Internals · Object Namespace',
          fragments: 2,
          takeaway:
            'Object stores eliminate POSIX directory locks by indexing flat (Bucket, Key) strings across auto-splitting prefix partitions—giving 3,500 PUT and 5,500 GET req/s per prefix.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <S3PrefixPartitioningSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why &quot;Rename Folder&quot; Is O(N)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      S3 has <strong>no inode table or parent-directory lock</strong>: the key{' '}
                      <code>/logs/2026/a.parquet</code> is stored as a flat byte string in a lexicographically sorted
                      metadata B-tree/LSM index. Moving a &quot;directory&quot; of 1 million objects requires issuing 1
                      million <code>COPY</code> + <code>DELETE</code> Hypertext Transfer Protocol (HTTP) calls—which is
                      why Apache Iceberg and Delta Lake never rename directories to commit tables!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Scaling Past 5,500 GET/s &amp; S3 Express One Zone
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Each partitioned prefix handles <strong>3,500 PUT/COPY/POST/DELETE</strong> and{' '}
                      <strong>5,500 GET/HEAD</strong> requests per second. Distributing keys across 100 prefixes
                      (e.g., hash-prefixed or date/shard prefixes) immediately yields 550,000 GET/s. For single-digit
                      millisecond Time-to-First-Byte (TTFB), <strong>S3 Express One Zone</strong> pins data to
                      single-AZ NVMe directory buckets (&lt; 5 ms latency, 10× higher request rate).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Historical note: Before July 2018, S3 recommended putting random hex hashes at the very front of keys
                (<code>a1f9-2026-12-01.parquet</code>) because early S3 partitioned strictly by static leading
                characters. Today S3 dynamically splits hot prefixes automatically—yet during sudden multi-terabit
                traffic spikes (<code>0 -&gt; 100k req/s</code> in seconds), clients can still hit transient{' '}
                <code>HTTP 503 Slow Down</code> responses while index partitions split in the background unless keys are
                spread across multiple prefixes or pre-warmed.
              </p>
            </>
          ),
          terms: ['Prefix Partitioning'],
          references: [
            {
              label: 'Finding a Needle in Haystack: Facebook’s Photo Storage',
              authors: 'Beaver, D., Kumar, S., Li, H. C., Sobel, J., & Vajgel, P.',
              venue: 'USENIX OSDI',
              year: 2010,
            },
          ],
        },
        {
          id: 'erasure-coding-11-nines-derivation',
          title: '11-Nines Durability via Reed–Solomon Erasure Coding Across AZs',
          subtitle:
            'Deriving why Reed–Solomon RS(k, m) slashes storage overhead from 3.0× to 1.4× while delivering 99.999999999% annual durability across independent Availability Zones (AZs)',
          tag: 'Internals · Erasure Coding Math',
          fragments: 0,
          takeaway:
            'Reed–Solomon RS(k, m) splits each object into k data + m parity shards spread across ≥ 3 AZs, tolerating any m simultaneous shard losses at (k+m)/k = 1.4× raw overhead instead of 3.0×.',
          visual: (
            <Derivation
              title="Erasure Coding Overhead, Fault Tolerance & 11-Nines Markov Durability Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Storage Amplification: 3-Way Mirror vs. RS(k, m)',
                  tex: 'A_{\\text{mirror}} = 3.0\\times \\;(200\\%\\text{ overhead}) \\quad \\text{vs.} \\quad A_{\\text{RS}(10,4)} = \\frac{k + m}{k} = \\frac{10 + 4}{10} = 1.4\\times \\;(40\\%\\text{ overhead})',
                  note: 'Using Reed–Solomon RS(10, 4) saves 53% of raw Solid-State Drive (SSD) / Hard-Disk Drive (HDD) capacity across exabytes compared to 3-way replication—while surviving 4 simultaneous shard losses instead of just 2!',
                },
                {
                  label: 'Multi-AZ Shard Placement Invariant',
                  tex: 'n = k + m = 14\\text{ shards spread across } \\ge 3\\text{ AZs} \\implies \\max\\text{ shards/AZ} = \\lceil 14/3 \\rceil = 5\\text{ (or } RS(8,4): \\le 4/\\text{AZ}\\text{)}',
                  note: 'In Standard multi-AZ S3, losing an entire AZ plus one disk in another AZ still leaves >= k shards intact so every object reconstructs cleanly.',
                },
                {
                  label: 'Repair Race: Failure Rate (λ) vs. Rebuild Rate (μ)',
                  tex: 'P_{\\text{loss/yr}} \\approx \\binom{n}{m+1} \\cdot p_{\\text{fail}}\\left(\\text{window } T_{\\text{rebuild}} = \\frac{S_{\\text{disk}}}{B_{\\text{net}}}\\right)^{m} \\le 10^{-11} \\implies 99.999999999\\%',
                  note: 'With Annual Failure Rate (AFR) ~2% per drive, fast parallel cluster rebuild (minutes/hours across thousands of nodes) pushes simultaneous (m+1) loss probability below 10^-11 per year (11 nines).',
                },
                {
                  label: 'Single-AZ vs. Multi-AZ Durability vs. Availability',
                  tex: '\\text{Durability (99.999999999\\%)} \\ne \\text{Availability (99.99\\% Standard / 99.5\\% One Zone-IA)}',
                  note: 'Even S3 One Zone-Infrequent Access (IA) has 11-nines durability against disk loss inside one AZ, yet drops to 0% availability if that single AZ goes offline—never confuse durability with availability!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why object stores run <strong>Reed–Solomon erasure coding</strong> on large chunks/objects whereas
                EBS uses synchronous replication on 4 KiB blocks: computing Galois-field parity across 14 network
                shards adds latency and write amplification for small random 4 KiB overwrites, whereas whole-object
                immutable PUTs (or buffered Multi-Part chunks) amortize parity encoding cleanly at wire speed.
              </p>
              <Callout kind="invariant" title="Durability vs. Availability (Exam & Architecture Essential)">
                <strong>Durability</strong> measures whether bytes survive hardware failure over a year (11 nines = lose
                at most 1 object per 100 billion per year). <strong>Availability</strong> measures whether an API call
                returns <code>200 OK</code> right now (4 nines = up to 52.6 minutes downtime/year).
              </Callout>
            </>
          ),
          terms: ['Reed-Solomon Erasure Coding'],
          references: [
            {
              label: 'A Tutorial on Reed-Solomon Coding for Fault-Tolerance in RAID-like Systems',
              authors: 'Plank, J. S.',
              venue: 'Software—Practice and Experience',
              year: 1997,
            },
            {
              label: 'Windows Azure Storage: A Highly Available Cloud Storage Service with Strong Consistency',
              authors: 'Calder, B., Wang, J., Ogus, A., Nilakantan, N., Skjolsvold, A., et al.',
              venue: 'ACM SOSP',
              year: 2011,
            },
          ],
        },
        {
          id: 's3-strong-consistency-and-multipart',
          title: 'Strong Read-After-Write Consistency, Conditional Writes & Multipart Upload (MPU)',
          subtitle:
            'Tracing synchronous quorum index commits, 2024 conditional Compare-and-Swap (CAS via If-Match / If-None-Match Entity Tag [ETag]) headers over Transport Layer Security (TLS), and parallel Multipart Upload (MPU) Software Development Kit (SDK) lifecycles',
          tag: 'Internals · Consistency & MPU',
          fragments: 0,
          takeaway:
            'S3 guarantees strong read-after-write consistency for PUT, DELETE, and LIST plus conditional If-Match/If-None-Match CAS—while Multipart Uploads parallelize 5 MiB–5 GiB chunks and require abort lifecycle rules.',
          visual: (
            <SequenceDiagram
              title="S3 Multipart Upload (MPU), Strong Index Commit & Conditional Read/CAS"
              actors={[
                { id: 'client', label: 'Client SDK', sublabel: 'Parallel Workers' },
                { id: 'fe', label: 'S3 Front-End', sublabel: 'TLS + Auth + CAS' },
                { id: 'idx', label: 'Metadata Index', sublabel: 'Strong Quorum' },
                { id: 'ec', label: 'AZ Shard Fleet', sublabel: 'RS(k, m) Storage' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'fe',
                  label: '1. CreateMultipartUpload(key)',
                  cost: 'UploadId',
                  detail:
                    'Initiates a Multipart Upload (MPU) session for objects > 100 MiB (mandatory > 5 GiB, up to 5 TiB across 10,000 parts of 5 MiB–5 GiB each). Returns a unique UploadId.',
                },
                {
                  from: 'client',
                  to: 'ec',
                  label: '2. Parallel UploadPart(1..P) + CRC64NVME',
                  cost: 'Parallel TCP',
                  detail:
                    'Workers stream parts in parallel across connections with hardware-accelerated CRC64NVME / SHA-256 checksums. Failed parts retry independently without restarting the whole 50 GiB upload.',
                },
                {
                  from: 'client',
                  to: 'fe',
                  label: '3. CompleteMultipartUpload + If-None-Match: *',
                  cost: 'Atomic CAS',
                  detail:
                    'Client submits ordered (PartNumber, ETag) list. Conditional headers (If-None-Match: * or If-Match: etag, GA in 2024) abort with HTTP 412 Precondition Failed if another writer raced!',
                },
                {
                  from: 'fe',
                  to: 'idx',
                  label: '4. Sync Quorum Commit (Witness + Index)',
                  cost: 'Strong ACK',
                  detail:
                    'S3 updates the strongly consistent distributed metadata index synchronously across quorum replicas BEFORE returning 200 OK—eliminating the pre-2020 eventual-consistency stale LIST/overwrite window.',
                },
                {
                  from: 'client',
                  to: 'fe',
                  label: '5. Immediate GET / LIST -> 200 OK (Exact Version)',
                  kind: 'return',
                  cost: '0 stale reads',
                  detail:
                    'Any subsequent GET, HEAD, or LIST from any client immediately observes the committed object and ETag—enabling leaderless Iceberg/Delta commits directly on S3 without DynamoDB lock tables.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="FinOps Silent Bleed: Abandoned Incomplete Multipart Uploads">
                If a client crashes after uploading 40 GiB of parts via <code>UploadPart</code> and never calls{' '}
                <code>CompleteMultipartUpload</code> or <code>AbortMultipartUpload</code>, those orphan parts stay billed
                at full S3 Standard rates forever and are invisible to normal <code>ListObjectsV2</code>! Always attach an
                S3 Lifecycle rule with <code>AbortIncompleteMultipartUpload: DaysAfterInitiation = 7</code>.
              </Callout>
              <p>
                Notice why <strong>S3 Conditional Writes</strong> (<code>If-None-Match: *</code> and{' '}
                <code>If-Match: &quot;etag&quot;</code>, added in 2024) are a milestone: distributed consensus and
                Lakehouse metadata commits (like Apache Iceberg root pointer swaps) previously needed an external
                DynamoDB lock table because S3 lacked atomic Compare-and-Swap. Now S3 performs linearizable CAS
                natively at storage-engine level.
              </p>
            </>
          ),
          terms: ['Strong Read-After-Write Consistency', 'Multipart Upload (MPU)'],
        },
        {
          id: 'lifecycle-glacier-and-lakehouse-scans',
          title: 'Lifecycle Tiering (Glacier Traps) & SOTA Lakehouse Scans (Parquet / Iceberg)',
          subtitle:
            'Why tiny files explode Glacier Deep Archive bills via 40 KiB metadata tax + 180-day minimums, and how Apache Parquet + Iceberg Range GETs scan petabytes on S3',
          tag: 'Internals · Tiering & SOTA Lakehouse',
          fragments: 2,
          takeaway:
            'Never lifecycle-transition millions of small (< 128 KiB) objects to Glacier without compaction; instead compact into 128–512 MiB Apache Parquet / Iceberg files for Range-GET predicate pushdown.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Lifecycle Tiering &amp; The Glacier Small-Object Trap
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Cold tiers trade <strong>lower $/GB-month</strong> for <strong>higher per-request PUT/restore
                    fees</strong>, <strong>minimum object sizes</strong>, and <strong>minimum retention locks</strong>:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Standard-IA / Glacier Instant:</strong> 128 KiB minimum billable object size + 30/90-day
                      minimum duration + per-GB retrieval fee.
                    </li>
                    <li>
                      <strong>Glacier Flexible / Deep Archive:</strong> Tape/cold spin-up takes 12–48 hr restore +{' '}
                      <strong>180-day minimum lock</strong> + <strong>40 KiB metadata overhead per object</strong> (32
                      KiB billed at S3 Standard + 8 KiB at Glacier!).
                    </li>
                    <li>
                      <strong>100M × 8 KiB trap:</strong> Transitioning costs <code>$5,000</code> in API fees and adds
                      4 TB of metadata—more expensive than leaving them uncompacted in Standard!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. SOTA 2024–2026 Lakehouse: Iceberg + Parquet on S3
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Modern analytics engines (Trino, Spark, DuckDB, Snowflake) treat S3 as a zero-copy columnar
                    storage engine:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>No LIST storms:</strong> Apache Iceberg / Delta Lake snapshots store exact file manifests
                      and column min/max bounds—skipping 99% of files before issuing any S3 GET.
                    </li>
                    <li>
                      <strong>HTTP Byte-Range Pushdown:</strong> Readers issue <code>Range: bytes=start-end</code> to
                      fetch only the <strong>Parquet footer</strong> and relevant <strong>column row-groups</strong>{' '}
                      (reading 50 MiB instead of 50 GiB).
                    </li>
                    <li>
                      <strong>Managed Table Compaction:</strong> <strong>S3 Tables</strong> (2024) auto-compacts small
                      streaming files into 128–512 MiB Parquet targets natively.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>compaction</strong> fixes both Glacier economics and Lakehouse query speed:
                merging 10,000 tiny <code>8 KiB</code> JSON events into a single <code>128 MiB</code> Zstd-compressed
                Parquet file reduces S3 transition/PUT costs by 10,000×, shrinks Glacier index metadata from{' '}
                <code>400 MiB</code> to <code>40 KiB</code>, and gives query engines vectorized columnar scans.
              </p>
            </>
          ),
          terms: ['Glacier Metadata Amplification'],
          references: [
            {
              label: 'Delta Lake: High-Performance ACID Table Storage over Cloud Object Stores',
              authors: 'Armbrust, M., Das, T., Sun, L., Yavuz, B., Zhu, S., et al.',
              venue: 'VLDB Endowment',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-object-glacier-and-consistency',
          title: 'Diagnostic Check: Glacier Small-Object Economics & S3 Consistency',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Lifecycle transitions to Glacier Deep Archive bill per-1,000 objects plus 40 KiB metadata per object and 180-day minimums—making compaction into Parquet mandatory before tiering.',
          visual: (
            <CheckQuestion
              scenario="A telemetry service writes 200 million individual 4 KiB JSON files per month (~800 GiB/mo) to S3 Standard. To cut storage spend, an engineer adds an S3 Lifecycle rule that transitions every object to Glacier Deep Archive ($0.00099/GB-mo) after 1 day."
              prompt="Why does the monthly AWS S3 bill spike sharply higher instead of dropping to ~$0.80/month?"
              options={[
                {
                  id: 'a',
                  label: 'S3 strong consistency replicates every Glacier object 3× synchronously across three AWS Regions',
                  detail: 'Cross-Region replication triples raw Glacier storage charges automatically.',
                },
                {
                  id: 'b',
                  label: 'Glacier Deep Archive charges $0.045/GB NAT Gateway processing per transitioned object',
                  detail: 'Lifecycle transitions route every object through a VPC NAT Gateway.',
                },
                {
                  id: 'c',
                  label: '200M Lifecycle transitions cost $10,000 in API fees plus ~8 TB of 40 KiB/object metadata charges',
                  detail: 'Per-1,000 transition fees ($0.05/1k) and 32 KiB Standard + 8 KiB Glacier metadata dwarf the 800 GiB payload.',
                },
                {
                  id: 'd',
                  label: 'Multipart Upload (MPU) forces each 4 KiB file to pad to a 5 MiB minimum S3 part size',
                  detail: 'S3 rounds every PUT object up to 5 MiB on disk.',
                },
              ]}
              correctId="c"
              explanation="At $0.05 per 1,000 Glacier Deep Archive transitions, 200 million objects trigger 200,000 × $0.05 = $10,000 in transition API fees every month! Worse, S3 bills 40 KiB of metadata per archived object (32 KiB at S3 Standard rates + 8 KiB at Glacier rates), adding 200M × 40 KiB = 8 TB of billable metadata on top of the 800 GiB payload—plus a 180-day minimum storage duration. Compacting into 128 MiB Parquet/Iceberg files (~6,400 objects/mo) eliminates 99.99% of transition and metadata costs."
            />
          ),
          notes: (
            <p>
              Note also option (d)’s distractor: the <code>5 MiB</code> minimum part size applies only to intermediate
              parts of a <strong>Multipart Upload</strong> (and the final part can be smaller than 5 MiB), whereas
              single-PUT objects have no 5 MiB padding.
            </p>
          ),
        },
      ],
    },
    {
      id: 'distributed-posix-filesystems-and-synthesis-lab',
      number: '3.2.2',
      title: 'Distributed POSIX File Systems (EFS / FSx Lustre) & Tier Synthesis Lab',
      depth: 'sota',
      summary:
        'Understand why Portable Operating System Interface (POSIX) metadata coherence makes shared filesystems harder to scale than object stores, contrast Amazon Elastic File System (EFS) against FSx for Lustre MDT/OST striping, benchmark all tiers, and test your mental model in CloudStorageTiersLab.',
      prerequisites: ['Section 3.1.2 (Block Storage)', 'Section 3.2.1 (Object Storage)'],
      terms: [
        'Metadata Server (MDS)',
        'Network File System Version 4 (NFSv4)',
        'FSx for Lustre (MDT / OST)',
        'Data Repository Association (DRA)',
      ],
      slides: [
        {
          id: 'posix-semantics-and-metadata-bottleneck',
          title: 'Distributed POSIX Semantics: Metadata Server (MDS) Contention, EFS & FSx Lustre',
          subtitle:
            'Why shared open(), stat(), atomic rename(), and byte-range locks create Metadata Server (MDS) Round-Trip Time (RTT) bottlenecks in Network File System Version 4 (NFSv4) / Amazon Elastic File System (EFS), and how FSx for Lustre High-Performance Computing (HPC) / Machine Learning (ML) storage separates Metadata Targets (MDTs) from Object Storage Targets (OSTs)',
          tag: 'SOTA · Distributed File Systems',
          fragments: 2,
          takeaway:
            'Strict POSIX linearizability across N clients forces Metadata Server (MDS) round-trips per open/stat—making multi-AZ EFS stall on small-file bursts while single-AZ FSx for Lustre decouples MDT from striped NVMe OSTs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EfsVsLustreArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why POSIX Is Harder Than S3
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      POSIX guarantees immediate cross-client visibility for <code>rename()</code>,{' '}
                      <code>unlink()</code>, <code>flock()</code>, and byte-range writes across hundreds of nodes.
                      In <strong>Amazon EFS</strong> (built on <strong>NFSv4</strong>), every metadata mutation must
                      replicate synchronously across multiple Availability Zones (~<strong>2–3 ms</strong> RTT)—so
                      unpacking 50,000 tiny Python/Node packages sequentially takes minutes even when bandwidth is near
                      zero!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. FSx for Lustre: Striping + S3 Data Repository Association (DRA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>FSx for Lustre</strong> places a high-IOPS NVMe <strong>Metadata Target (MDT)</strong> in a
                      single AZ (~0.4 ms stat) and stripes large tensors/checkpoints in 1 MiB chunks across parallel{' '}
                      <strong>Object Storage Targets (OSTs)</strong> for <strong>100s of GiB/s</strong> GPU feeding.
                      Through an S3 <strong>Data Repository Association (DRA)</strong>, training jobs read S3 objects
                      via standard POSIX paths and flush checkpoints durably back to multi-AZ S3.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how **EFS Throughput Modes** also changed in recent years: legacy EFS <em>Bursting</em> mode tied
                throughput strictly to stored GiB (just like EBS <code>gp2</code>—forcing teams to store dummy 10 TiB
                padding files to unlock throughput!). Modern <strong>EFS Elastic Throughput</strong> removes capacity
                coupling and scales automatically per workload, though per-file <em>metadata latency</em> (~2–3 ms
                multi-AZ NFSv4 RTT) remains physics-bound.
              </p>
            </>
          ),
          terms: ['Metadata Server (MDS)', 'FSx for Lustre (MDT / OST)', 'Data Repository Association (DRA)'],
          references: [
            {
              label: 'Network File System (NFS) Version 4 Protocol',
              authors: 'Haynes, T. & Noveck, D.',
              venue: 'IETF RFC 7530',
              year: 2015,
            },
            {
              label: 'The Lustre Storage Architecture',
              authors: 'Braam, P.',
              venue: 'Cluster File Systems / arXiv:1903.01955',
              year: 2019,
            },
            {
              label: 'Ceph: A Scalable, High-Performance Distributed File System',
              authors: 'Weil, S. A., Brandt, S. A., Miller, E. L., Long, D. D. E., & Maltzahn, C.',
              venue: 'USENIX OSDI',
              year: 2006,
            },
          ],
        },
        {
          id: 'storage-tiers-latency-and-cost-comparison',
          title: 'Cloud Storage Decision Matrix: Latency Spectrum & Workload Fit',
          subtitle:
            'Comparing first-byte latency across Local NVMe, EBS io2/gp3, FSx Lustre, EFS, S3 Express One Zone, and S3 Standard',
          tag: 'SOTA · Storage Tier Synthesis',
          fragments: 0,
          takeaway:
            'Match workload semantics to the lowest-coordination tier: databases take AZ-pinned Block (io2/gp3), GPU training takes FSx Lustre + S3 DRA, shared K8s configs take EFS, and data lakes take S3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical First-Byte / Write-Commit Latency Across Cloud Storage Tiers (ms, Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Local NVMe Instance Store',
                    sublabel: 'Host PCIe · Ephemeral (0 replication)',
                    value: 0.08,
                    displayValue: '0.08 ms',
                    tone: 'teal',
                  },
                  {
                    label: 'EBS io2 Block Express',
                    sublabel: 'SRD Fabric · 5-nines 1-AZ · $0.125/GB + IOPS',
                    value: 0.25,
                    displayValue: '0.25 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'FSx for Lustre (NVMe)',
                    sublabel: '1-AZ Parallel POSIX MDT/OST · 100s GiB/s',
                    value: 0.45,
                    displayValue: '0.45 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'EBS gp3 (SSD Block)',
                    sublabel: '1-AZ Nitro NVMe · $0.08/GB (3,000 IOPS incl.)',
                    value: 0.6,
                    displayValue: '0.60 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'Amazon EFS (Elastic)',
                    sublabel: 'Multi-AZ NFSv4 POSIX · $0.30/GB Standard',
                    value: 2.5,
                    displayValue: '2.50 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'S3 Express One Zone',
                    sublabel: 'Single-AZ NVMe Object · 10x req rate',
                    value: 4.0,
                    displayValue: '4.00 ms',
                    tone: 'purple',
                  },
                  {
                    label: 'Amazon S3 Standard',
                    sublabel: 'Multi-AZ RS(k,m) · 11-nines · $0.023/GB',
                    value: 25.0,
                    displayValue: '25.0 ms',
                    tone: 'ok',
                  },
                ]}
                footnote="Latencies reflect typical small-block or Time-to-First-Byte (TTFB) service commitments; large sequential throughput scales independently via queue depth, Lustre OST striping, or S3 prefix parallelism."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Use this quick Staff-level selection heuristic:
              </p>
              <ul>
                <li>
                  <strong>Transactional Database WAL / B-Tree:</strong> Never put PostgreSQL data directories on EFS or
                  S3! Use <code>EBS gp3</code> / <code>io2 Block Express</code> (or Local NVMe only when replicated at
                  the application layer like Cassandra/Kafka with RF=3).
                </li>
                <li>
                  <strong>Shared Kubernetes ReadWriteMany (RWX) Configs / Uploads:</strong> <code>EFS</code> (multi-AZ
                  durable NFSv4) if metadata rate is moderate.
                </li>
                <li>
                  <strong>Distributed PyTorch Checkpointing &amp; HPC:</strong> <code>FSx for Lustre</code> linked to{' '}
                  <code>S3</code> via DRA (or <code>S3 Express One Zone</code> via PyTorch S3 connector).
                </li>
                <li>
                  <strong>Data Lakes, Artifacts, Backups &amp; Event Archives:</strong> <code>S3 Standard</code> +
                  compacted 128–512 MiB Parquet/Iceberg + Lifecycle transitions + <code>AbortIncompleteMultipartUpload</code>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'cloud-storage-tiers-lab',
          title: 'Interactive Lab: Cloud Storage Tiers, Burst Credits & Durability Simulator',
          subtitle:
            'Predict at Step 0 before tracing EBS gp2 burst cliffs, S3 Reed-Solomon erasure coding, Glacier metadata amplification, and EFS vs. Lustre metadata contention',
          tag: 'Interactive Lab · Cloud Storage',
          fragments: 0,
          takeaway:
            'gp2 burst exhaustion clamps IOPS 10×, S3 RS(10,4) gives 11-nines durability at 1.4× footprint with strong index commits, small files explode Glacier bills, and Lustre MDT/OST avoids EFS multi-AZ metadata stalls.',
          visual: <CloudStorageTiersLab />,
          notes: (
            <>
              <p>
                Work through all four presets starting at <strong>Step 0 (Inspect &amp; Predict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>EBS gp2 Burst Cliff:</strong> Watch a <code>100 GiB</code> <code>gp2</code> volume drain{' '}
                  <code>5.4M</code> burst credits at <code>-2,700/s</code> and slam into a <code>300 IOPS</code> wall
                  after 33 minutes.
                </li>
                <li>
                  <strong>S3 Erasure + Strong Read:</strong> Observe <code>RS(10, 4)</code> across 3 AZs at{' '}
                  <code>1.4×</code> raw capacity plus synchronous metadata commit for immediate <code>200 GET</code>.
                </li>
                <li>
                  <strong>Glacier Small-File Tax:</strong> See how <code>100M × 8 KiB</code> objects trigger{' '}
                  <code>$5,000</code> in transition API fees plus <code>4 TB</code> of billable <code>40 KiB</code>{' '}
                  per-object metadata.
                </li>
                <li>
                  <strong>EFS MDS vs. Lustre:</strong> Compare EFS’s <code>2.5 ms</code> multi-AZ synchronous{' '}
                  <code>stat()/open()</code> lock wall against FSx for Lustre’s single-AZ NVMe MDT + striped OSTs.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Burst Credit Token Bucket',
            'Reed-Solomon Erasure Coding',
            'Glacier Metadata Amplification',
            'Metadata Server (MDS)',
          ],
        },
        {
          id: 'check-cloud-storage-synthesis',
          title: 'Diagnostic Check: Multi-Tier Storage Architecture & Failure Modes',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Effective cloud storage design matches each workload to its exact consistency and latency envelope: Block for database WALs, FSx Lustre + S3 DRA for parallel ML I/O, and compacted Parquet on S3 for durable analytics.',
          visual: (
            <CheckQuestion
              scenario="A platform team is designing storage for three workloads in one AWS Region: (1) a 400 GiB PostgreSQL primary sustaining 3,000 random 16 KiB write IOPS continuously, (2) a 64-node PyTorch training job that unpacks 1.5M source/label files via POSIX and writes 50 GiB/s distributed checkpoints, and (3) 100 TiB of analytics logs queried via Trino/Iceberg."
              prompt="Which storage architecture avoids all three failure cliffs (burst exhaustion, POSIX MDS stall, and O(N) folder renames / LIST storms)?"
              options={[
                {
                  id: 'a',
                  label: '1: 400 GiB EBS gp2 | 2: Amazon EFS General Purpose | 3: Uncompacted 4 KiB JSON in Glacier Deep Archive',
                  detail: 'gp2 sustains 3,000 IOPS permanently, EFS hits 50 GiB/s on 1.5M files, and Glacier runs Trino.',
                },
                {
                  id: 'b',
                  label: '1: Local Ephemeral NVMe | 2: Shared Multi-Attach EBS ext4 | 3: S3 Standard with folder-rename commits',
                  detail: 'Multi-Attach ext4 lets 64 GPU nodes mount one block volume read-write simultaneously.',
                },
                {
                  id: 'c',
                  label: '1: Amazon EFS Elastic | 2: S3 via s3fs FUSE mount | 3: EBS io2 Block Express snapshots',
                  detail: 'EFS optimizes PostgreSQL 16 KiB WAL fsyncs while s3fs delivers native POSIX locking for 1.5M files.',
                },
                {
                  id: 'd',
                  label: '1: EBS gp3 (3,000 baseline IOPS) | 2: FSx for Lustre + S3 DRA | 3: S3 Standard + compacted Parquet/Iceberg',
                  detail: 'gp3 avoids gp2 burst exhaustion, Lustre MDT/OST scales parallel POSIX + S3 sync, and Iceberg uses Range GETs.',
                },
              ]}
              correctId="d"
              explanation="400 GiB gp2 only provides 1,200 baseline IOPS and would exhaust burst credits in ~37 minutes at 3,000 IOPS—whereas EBS gp3 includes 3,000 baseline IOPS and 125 MiB/s regardless of volume size (a). Multi-Attach ext4 corrupts filesystems without a cluster lock manager and local NVMe loses data on host failure (b). EFS multi-AZ RTT crushes PostgreSQL WAL latency and s3fs lacks scalable POSIX metadata locks (c). Option (d) matches every workload cleanly: EBS gp3 for steady 3,000-IOPS block WALs, FSx for Lustre (decoupled NVMe MDT + striped OSTs with S3 Data Repository Association) for 50 GiB/s parallel POSIX ML I/O, and S3 Standard with compacted Apache Iceberg/Parquet for zero-rename Range-GET analytics."
            />
          ),
          notes: (
            <p>
              With cloud storage tiers (Block, Object, and Distributed POSIX) mastered, Chapter 4 explores{' '}
              <strong>Managed Stateful Platforms &amp; DBaaS Control Planes</strong> (RDS/Aurora, Neon, connection
              proxies, and Multi-AZ failover), followed by Cloud Networking in Chapter 5.
            </p>
          ),
        },
      ],
    },
  ],
};
