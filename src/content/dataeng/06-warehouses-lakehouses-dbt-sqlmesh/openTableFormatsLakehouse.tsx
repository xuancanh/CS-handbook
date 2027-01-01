import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram, StateTrace } from '@/primitives';

function IcebergSnapshotTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Apache Iceberg hierarchical snapshot metadata tree from REST Catalog pointer through Metadata JSON, Manifest List, Manifest Files, to immutable Parquet Data and Delete Files"
    >
      <defs>
        <marker id="iceArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Catalog */}
      <rect x="12" y="40" width="142" height="148" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="83" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        REST Catalog
      </text>
      <text x="83" y="82" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        (Polaris / Unity / Nessie)
      </text>
      <rect x="24" y="98" width="118" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="83" y="116" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        current_ptr =
      </text>
      <text x="83" y="131" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        v42.metadata.json
      </text>
      <text x="83" y="166" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Atomic CAS Swap!
      </text>

      <line x1="154" y1="114" x2="184" y2="114" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iceArr)" />

      {/* Metadata JSON */}
      <rect x="188" y="30" width="154" height="168" rx="9" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="265" y="52" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Metadata JSON (v42)
      </text>
      <text x="265" y="72" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Schema &amp; Partition Spec
      </text>
      <rect x="200" y="86" width="130" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="265" y="102" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        snap s1 → snap-list-1
      </text>
      <text x="265" y="114" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--purple)">
        snap s2 → snap-list-2 (HEAD)
      </text>
      <text x="265" y="146" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Refs: main→s2,
      </text>
      <text x="265" y="160" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        branch wap→s3
      </text>
      <text x="265" y="178" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Time Travel by snap_id!
      </text>

      <line x1="342" y1="114" x2="372" y2="114" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iceArr)" />

      {/* Manifest List */}
      <rect x="376" y="40" width="142" height="148" rx="9" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="447" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        Manifest List (Avro)
      </text>
      <text x="447" y="82" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        1 file per Snapshot
      </text>
      <rect x="388" y="96" width="118" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="447" y="114" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        manifest-A (2026-01)
      </text>
      <text x="447" y="130" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        manifest-B (2025-12)
      </text>
      <text x="447" y="152" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        Partition bounds prune
      </text>
      <text x="447" y="163" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        manifest-B instantly!
      </text>

      <line x1="518" y1="114" x2="548" y2="114" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iceArr)" />

      {/* Manifest File + Data */}
      <rect x="552" y="20" width="254" height="196" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="679" y="42" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Manifest Files (Avro) → Parquet Data
      </text>
      <rect x="566" y="54" width="226" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="679" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        part-000.parquet [min/max cols]
      </text>
      <text x="679" y="88" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        part-001.parquet [min/max cols]
      </text>
      <text x="679" y="102" textAnchor="middle" fontSize="7.4" fill="var(--ok)">
        Unchanged manifests reused O(1) across snapshots!
      </text>

      <rect x="566" y="120" width="226" height="82" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="679" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Delete Manifests (MoR Only)
      </text>
      <text x="679" y="154" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        pos-del-01.parquet (file, row_pos)
      </text>
      <text x="679" y="170" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        eq-del-01.parquet (user_id=991)
      </text>
      <text x="679" y="188" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Readers merge deletes on-the-fly until compaction
      </text>
    </svg>
  );
}

export const openTableFormatsLakehouseTopic: Topic = {
  id: 'open-table-formats-lakehouse',
  number: '6.2',
  title: 'Open Table Formats: Iceberg, Delta Lake, DuckLake & CoW vs. MoR',
  summary:
    'How Apache Iceberg snapshot trees, Delta Lake transaction logs, and DuckLake SQL metadata catalogs bring ACID transactions to object storage—and the write vs. read amplification math of Copy-on-Write vs. Merge-on-Read.',
  status: 'ready',
  sections: [
    {
      id: 'iceberg-delta-ducklake-metadata',
      number: '6.2.1',
      title: 'Apache Iceberg Snapshot Trees, Delta Log & DuckLake (2025)',
      depth: 'internals',
      summary:
        'Why Hive-style `LIST` directory tables broke ACID consistency on S3, and how Iceberg, Delta Lake, and DuckLake organize metadata.',
      terms: ['Apache Iceberg', 'Delta Lake', 'DuckLake', 'manifest list', '_delta_log', 'object-store LIST'],
      slides: [
        {
          id: 'why-hive-tables-broke-s3',
          title: 'Basics: Why Classic Hive Directories Broke ACID on S3',
          subtitle: 'Understanding why object storage lacks atomic folder renames—and how open table formats add database transactions on top.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Object stores like S3 have no multi-file atomic rename and slow LIST calls; Iceberg and Delta track active files in an immutable metadata log.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why Legacy Hive Directories Failed</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Mutable Folder Listings:</strong> Hive tracked table contents by running slow <code>S3 ListObjectsV2</code> calls on directory prefixes like <code>dt=2026-01-15/</code>.</li>
                  <li><strong>Torn Reads:</strong> Deleting old Parquet files and writing new ones in place caused concurrent BI queries to crash with <code>FileNotFoundException</code> or read half-updated partitions.</li>
                  <li><strong>No Time Travel:</strong> Overwriting a file destroyed yesterday’s snapshot permanently.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Open Table Format Building Blocks</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Catalog CAS (Compare-And-Swap):</strong> An atomic “swap pointer from <code>v41</code> to <code>v42</code> only if current pointer is still <code>v41</code>” operation.</li>
                  <li><strong>Manifest File:</strong> An Avro metadata file listing exact Parquet data paths plus per-file column min/max bounds.</li>
                  <li><strong>Hidden Partitioning:</strong> Iceberg transforms <code>event_ts</code> into <code>day(event_ts)</code> internally so users query <code>WHERE event_ts &gt;= ...</code> without knowing partition column names!</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['object-store LIST', 'CAS', 'manifest file', 'hidden partitioning'],
          notes: (
            <>
              <p>
                Read the left card first: S3 and GCS are key-value blob stores, not POSIX filesystems—renaming a directory
                copies and deletes thousands of objects one by one, leaving readers exposed to half-written tables.
              </p>
              <p>
                On the right card is the core breakthrough of <strong>Apache Iceberg</strong> and{' '}
                <strong>Delta Lake</strong>: never mutate existing Parquet files in place and never list S3 folders to
                discover data! Write new Parquet files quietly, write a metadata manifest pointing to them, and flip one
                atomic catalog pointer via <strong>Compare-And-Swap (CAS)</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'iceberg-snapshot-tree-diagram',
          title: 'Inside Apache Iceberg: Hierarchical Immutable Snapshot Trees',
          subtitle: 'Replacing slow S3 directory listings with atomic metadata pointer swaps and O(1) snapshot reuse.',
          tag: 'Table Format',
          takeaway:
            'Iceberg replaces mutable Hive directory listings with an immutable tree (Metadata JSON → Manifest List → Manifest Files → Parquet) committed via a single atomic catalog CAS swap.',
          visual: <IcebergSnapshotTreeSvg />,
          notes: (
            <>
              <p>
                Legacy <strong>Hive tables</strong> tracked partitions using directory prefixes on S3 (e.g., <code>s3://bucket/table/dt=2026-01-15/</code>). Updating a partition meant overwriting files in-place while readers ran <code>S3 ListObjectsV2</code>—producing torn reads, <code>FileNotFoundException</code> mid-query, and catastrophic <code>LIST</code> latency at 100K+ files.
              </p>
              <p>
                <strong>Apache Iceberg</strong> solves this by tracking the exact set of active Parquet files in a 3-tier immutable metadata tree rooted at a single pointer in the Catalog. Committing 100 new files rewrites only a new Manifest + Manifest List + Metadata JSON (~milliseconds), leaving existing manifests untouched and enabling instant <strong>Time Travel</strong> and schema evolution by immutable <code>field_id</code>!
              </p>
            </>
          ),
        },
        {
          id: 'iceberg-vs-delta-vs-ducklake',
          title: 'Comparing Iceberg, Delta Lake & DuckLake (2024–2026)',
          subtitle: 'File-based metadata trees on S3 vs. SQL-database-backed transactional catalogs.',
          tag: 'Format Comparison',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Apache Iceberg
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Metadata:</strong> JSON + Avro Manifest Lists &amp; Manifests.</li>
                    <li><strong>Commit:</strong> Catalog CAS swap (REST / Polaris / HMS / Glue).</li>
                    <li><strong>Strengths:</strong> Hidden partitioning, partition evolution without rewrite, wide multi-engine support (Spark, Trino, Snowflake, DuckDB).</li>
                  </ul>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Delta Lake (UniForm)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Metadata:</strong> Ordered <code>_delta_log/000001.json</code> WAL + periodic Parquet checkpoints.</li>
                      <li><strong>Commit:</strong> Conditional PUT (<code>If-None-Match</code> on S3/GCS) or Coordinator.</li>
                      <li><strong>2024–2026:</strong> Deletion Vectors (Roaring bitmaps), Liquid Clustering, &amp; UniForm dual-emitting Iceberg metadata.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      DuckLake (2025 Spec)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Metadata:</strong> Stored directly in a real ACID SQL DB (Postgres / DuckDB / SQLite) instead of JSON/Avro trees on S3!</li>
                      <li><strong>Data Files:</strong> Standard Parquet on S3/object storage.</li>
                      <li><strong>Why:</strong> Eliminates multi-hop S3 JSON reads, tiny-file metadata storms, and OCC file-rename races—allowing sub-ms commits &amp; multi-table ACID transactions.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Callout kind="research" title="Why DuckLake Challenges File-Based Catalog Metadata">
                Planning a query on a high-churn Iceberg or Delta table can require 4–10 sequential S3 HTTP GETs just to traverse JSON → Manifest List → Manifests before touching a single Parquet byte. By storing file paths, column zone maps, and snapshots in an indexed SQL database (DuckLake), query planning becomes a single sub-millisecond indexed SQL lookup while Parquet data stays open on object storage!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the convergence in 2024–2026: Iceberg and Delta both realized that object storage alone is a poor database for high-frequency metadata operations (REST Catalogs like Apache Polaris / Unity Catalog for Iceberg; DynamoDB/S3 conditional-PUT coordinators for Delta; and DuckLake going all-in on a relational SQL catalog).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'rest-occ-and-cow-vs-mor',
      number: '6.2.2',
      title: 'REST Catalogs, OCC Commit Conflicts & CoW vs. MoR',
      depth: 'internals',
      summary:
        'Trace Optimistic Concurrency Control (OCC) commit conflicts across concurrent writers, and contrast Copy-on-Write vs. Merge-on-Read positional and equality delete amplification.',
      terms: ['REST Catalog', 'Optimistic Concurrency Control', 'Copy-on-Write', 'Merge-on-Read', 'positional delete', 'equality delete'],
      slides: [
        {
          id: 'cow-vs-mor-primer',
          title: 'Basics: Optimistic Concurrency (OCC) & CoW vs. MoR Deletes',
          subtitle: 'Before tracing commit races and delete amplification, define how mutable updates work on immutable Parquet files.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Parquet files are immutable: Copy-on-Write rewrites whole files on update/delete (fast reads); Merge-on-Read writes tiny delete markers (fast writes).',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>OCC &amp; Copy-on-Write (CoW)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>OCC (Optimistic Concurrency Control):</strong> Writers assume no conflict, prepare new files, then atomically check at commit time if another writer moved the table snapshot first.</li>
                  <li><strong>Copy-on-Write (CoW):</strong> Updating or deleting 1 row inside a 100 MB Parquet file rewrites a brand-new 100 MB file minus that row—zero read overhead later!</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Merge-on-Read (MoR) Delete Types</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Merge-on-Read (MoR):</strong> Leaves the 100 MB Parquet file untouched and appends a tiny delete file merged by readers at query time.</li>
                  <li><strong>Positional Delete:</strong> Records exact <code>(file_path, row_position)</code>—requires scanning first, fast bitmask skip on read.</li>
                  <li><strong>Equality Delete:</strong> Records predicate <code>(user_id = 991)</code> blindly—fastest CDC write, expensive reader hash-probe until compacted.</li>
                  <li><strong>Deletion Vector (Roaring Bitmap):</strong> Modern compressed per-file bitmask combining fast MoR writes with fast positional skips.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Optimistic Concurrency Control', 'Copy-on-Write', 'Merge-on-Read', 'positional delete', 'equality delete', 'Deletion Vector'],
          notes: (
            <>
              <p>
                Because Parquet files on S3 are immutable, you cannot overwrite 1 byte inside an existing file. Look at
                the two panels: under <strong>Copy-on-Write</strong> (left), deleting 1 row rewrites the entire 100 MB
                file so readers stay fast. Under <strong>Merge-on-Read</strong> (right), writers leave the 100 MB file
                alone and emit a tiny delete marker—shifting merge work to readers until background compaction catches up.
              </p>
            </>
          ),
        },
        {
          id: 'occ-commit-conflicts',
          title: 'REST Catalogs & Optimistic Concurrency Control (OCC) Conflicts',
          subtitle: 'What happens when a streaming Flink job and a background compaction job commit to the same table simultaneously.',
          tag: 'Concurrency',
          visual: (
            <SequenceDiagram
              title="Iceberg REST Catalog Optimistic Concurrency Control (OCC)"
              actors={[
                { id: 'w1', label: 'Writer A (Streaming)', sublabel: 'Appends new files' },
                { id: 'w2', label: 'Writer B (Compaction)', sublabel: 'Rewrites old files' },
                { id: 'cat', label: 'REST Catalog', sublabel: 'Atomic Pointer (v42)' },
              ]}
              steps={[
                {
                  from: 'w1',
                  to: 'cat',
                  label: 'Read Snapshot Base = v42',
                  detail: 'Writer A starts transaction against v42; prepares new data file part-new.parquet on S3.',
                },
                {
                  from: 'w2',
                  to: 'cat',
                  label: 'Read Snapshot Base = v42 & Commit v43',
                  detail: 'Writer B finishes rewriting old files first and swaps Catalog pointer v42 → v43.',
                },
                {
                  from: 'w1',
                  to: 'cat',
                  label: 'Attempt Commit (expected=v42 → v43_A)',
                  detail: 'CAS fails because current catalog head is v43 ≠ v42! Writer A enters OCC retry validation.',
                  kind: 'fault',
                },
                {
                  from: 'w1',
                  to: 'cat',
                  label: 'Validate Disjointness & Rebase → Commit v44',
                  detail: 'For pure Append, Writer A re-bases metadata onto v43 without rewriting Parquet data and commits v44! (If BOTH updated/deleted the same file, conflict aborts & retries job.)',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>REST Catalogs</strong> (such as Apache Polaris, Tabular, Unity Catalog OSS, and Nessie) became the standard Iceberg control plane in 2024–2026: they move locking/CAS logic out of raw filesystem renames, enforce RBAC/credential vending (short-lived S3 STS tokens per table), and allow server-side conflict validation without clients re-uploading manifests repeatedly.
              </p>
              <Callout kind="pitfall" title="Compaction Starving Streaming Writers">
                If a heavy 20-minute CoW rewrite/compaction overlaps with frequent 1-minute streaming <code>MERGE</code> commits updating the same partitions, the slower writer repeatedly loses the OCC race against v43→v44→v45 and burns compute retrying! Use partition-scoped compaction or MoR to avoid write-write collisions.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-vs-mor-amplification',
          title: 'Copy-on-Write (CoW) vs. Merge-on-Read (MoR) Delete Amplification',
          subtitle: 'The fundamental write-amplification vs. read-amplification trade-off in mutable lakehouses.',
          tag: 'Storage Physics',
          visual: (
            <StateTrace
              title="Deleting 1 Row per File Across 4 × 100 MB Parquet Files"
              columns={['Dimension', 'Copy-on-Write (CoW)', 'Merge-on-Read (MoR)']}
              steps={[
                {
                  label: 'Write Path (1-row DELETE)',
                  status: 'normal',
                  summary:
                    'CoW must rewrite all 4 untouched+touched Parquet files (400 MB); MoR writes tiny delete markers (~KB).',
                  state: {
                    bytesWritten: 'CoW: 400 MB rewritten | MoR: < 1 MB delete file',
                    writeLatency: 'CoW: Slow (minutes) | MoR: Fast (seconds)',
                    readAmpAfterWrite: 'CoW: 1.00× (clean) | MoR: >1.0× (must merge deletes)',
                  },
                },
                {
                  label: 'Positional vs. Equality Deletes (MoR)',
                  status: 'fault',
                  summary:
                    'Positional deletes record (file_path, row_pos) (fast reader bitmask); Equality deletes record (user_id=991) without scanning data—creating massive read amplification!',
                  state: {
                    bytesWritten: 'Positional: ~200 KB (requires scan) | Equality: ~10 KB (blind write)',
                    writeLatency: 'Equality is fastest for streaming CDC upserts',
                    readAmpAfterWrite: 'Equality forces EVERY reader to hash-probe every row until compacted!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through both rows of the comparison table: in Row 1, deleting 1 row per file across four 100 MB
                Parquet files forces CoW to rewrite <strong>400 MB</strong>, whereas MoR writes under 1 MB. In Row 2,
                compare MoR’s two delete encodings: <strong>Positional deletes</strong> let readers skip exact row
                offsets quickly, whereas <strong>Equality deletes</strong> force every reader to hash-probe every scanned
                row until compaction runs.
              </p>
              <p>
                Notice the industry trend in 2025–2026: Iceberg v3 and Delta Lake both push toward{' '}
                <strong>Deletion Vectors (Roaring bitmaps)</strong>—compact per-file positional bitmasks that give MoR
                fast writes <em>without</em> the brutal read amplification of equality-delete joins.
              </p>
            </>
          ),
        },
        {
          id: 'check-cow-mor-deletes',
          title: 'Retrieval Check: Uncompacted Equality Deletes on MoR',
          subtitle: 'Predict what happens to BI dashboards when background Iceberg compaction stops for 5 days.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Flink CDC pipeline streams 5,000 UPDATE/DELETE mutations per second into an Apache Iceberg table using Merge-on-Read with Equality Deletes, and background compaction has been failing silently for 5 days."
              prompt="What happens to downstream Trino/DuckDB SELECT queries reading that table?"
              options={[
                {
                  id: 'a',
                  label: 'Queries automatically trigger synchronous compaction during SELECT',
                  detail: 'Readers never mutate table files during SELECT.',
                },
                {
                  id: 'b',
                  label: 'Equality deletes silently expire after 24 hours, causing deleted rows to reappear',
                  detail: 'Iceberg preserves all committed delete files until explicitly compacted and expired.',
                },
                {
                  id: 'c',
                  label: 'Every reader must load all uncompacted equality-delete files and hash-probe every scanned row across all data files created before each delete sequence number—crushing query latency and memory',
                  detail: 'Uncompacted equality deletes create severe read amplification and OOM pressure on readers.',
                },
                {
                  id: 'd',
                  label: 'Positional row offsets become corrupted on S3',
                  detail: 'Equality deletes match by column predicate, not file/row position.',
                },
              ]}
              correctId="c"
              explanation="Equality deletes skip scanning existing Parquet files on write, shifting the join cost to every future reader. If background compaction falls behind, hundreds of equality-delete files accumulate and every SELECT must hash-probe incoming rows against all applicable equality delete sets."
            />
          ),
          notes: (
            <p>
              Whenever you enable MoR streaming upserts on Iceberg or Delta, monitor uncompacted delete-file count as a
              first-class page-worthy metric—if compaction falls behind, reader latency degrades quadratically.
            </p>
          ),
        },
      ],
    },
  ],
};
