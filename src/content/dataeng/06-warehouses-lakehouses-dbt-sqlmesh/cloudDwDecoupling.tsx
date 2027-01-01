import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';

function StorageComputeDecouplingSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Snowflake and BigQuery storage-compute decoupling: isolated virtual warehouses reading shared immutable object storage micro-partitions with local NVMe SSD cache"
    >
      {/* Compute Layer */}
      <rect x="14" y="14" width="792" height="102" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Elastic Compute Tier (Ephemeral Virtual Warehouses / BigQuery Dremel Slots)
      </text>

      <rect x="28" y="46" width="236" height="56" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="146" y="66" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        ETL Warehouse (XL, Auto-Suspend)
      </text>
      <text x="146" y="83" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Heavy MERGE/Ingest · Local NVMe Cache
      </text>

      <rect x="292" y="46" width="236" height="56" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="66" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        BI Warehouse (M, Multi-Cluster)
      </text>
      <text x="410" y="83" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Zero contention with ETL! Hot SSD Cache
      </text>

      <rect x="556" y="46" width="236" height="56" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="674" y="66" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Cloud Services / Dremel Shuffle
      </text>
      <text x="674" y="83" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Metadata pruning · Result Cache · Security
      </text>

      {/* Storage Layer */}
      <rect x="14" y="136" width="792" height="86" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="28" y="158" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Shared Durable Object Storage (S3 / GCS / Colossus) — Immutable Micro-Partitions (50–500 MB)
      </text>
      <rect x="28" y="170" width="180" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="118" y="187" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        MP_01 [2026-01-01..03]
      </text>
      <text x="118" y="200" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        min/max/NDV zone maps
      </text>

      <rect x="224" y="170" width="180" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="314" y="187" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        MP_02 [2026-01-04..06]
      </text>
      <text x="314" y="200" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Pruned at compile time!
      </text>

      <rect x="420" y="170" width="372" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="606" y="187" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--teal)">
        Zero-Copy Cloning &amp; Time Travel
      </text>
      <text x="606" y="200" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Immutable files mean cloning a 10 TB DB just duplicates metadata pointers!
      </text>
    </svg>
  );
}

export const cloudDwDecouplingTopic: Topic = {
  id: 'cloud-dw-decoupling',
  number: '6.1',
  title: 'Cloud Data Warehouses: Decoupled Storage, Micro-Partitions & Dremel',
  summary:
    'Why coupled shared-nothing appliances failed elastic cloud workloads, and how Snowflake micro-partitions + virtual warehouses and BigQuery Dremel/Capacitor achieve workload isolation and metadata pruning.',
  status: 'ready',
  sections: [
    {
      id: 'shared-nothing-vs-decoupled',
      number: '6.1.1',
      title: 'Shared-Nothing vs. Decoupled Storage-Compute Architecture',
      depth: 'concept',
      summary:
        'Contrast legacy on-prem/Redshift-classic coupled appliances against modern object-storage-backed cloud data warehouses.',
      terms: ['shared-nothing', 'storage-compute decoupling', 'workload isolation', 'local SSD cache'],
      slides: [
        {
          id: 'decoupling-basics-and-sizing',
          title: 'Basics: Why Storage & Compute Were Separated in the Cloud',
          subtitle: 'Understand Shared-Nothing appliances, object-storage decoupling, Virtual Warehouses, and local NVMe caching.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Shared-nothing ties disks to CPUs; cloud decoupling keeps durable data once on S3/GCS so independent compute clusters scale cleanly.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core Cloud Warehouse Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Shared-Nothing Appliance:</strong> Legacy architecture where each server owns local disks + CPUs; scaling storage forces buying extra CPUs and redistributing terabytes.</li>
                  <li><strong>Storage-Compute Decoupling:</strong> Storing data once on durable cloud object storage (S3/GCS) while spinning up stateless compute clusters on demand.</li>
                  <li><strong>Virtual Warehouse / Slots:</strong> An isolated pool of cloud compute (e.g., an ETL cluster vs. a BI cluster) reading the same shared tables with zero lock contention.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Worked Cost Example (500 TB History)</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  Data: 500 TB total, but nightly ETL touches 2 TB/day<br />
                  • <strong>Coupled Cluster:</strong> Must stay provisioned for 500 TB of local SSD 24×7 even at 3 PM idle!<br />
                  • <strong>Decoupled:</strong> 500 TB on S3 (~$23/TB/mo) + XL compute only 30 min/night + Medium BI compute 9am–5pm!
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>NVMe SSD Cache:</strong> Compute nodes cache hot files on local SSDs via consistent hashing so repeated BI queries skip S3’s 10–50 ms first-byte latency.
                </p>
              </div>
            </div>
          ),
          terms: ['shared-nothing', 'storage-compute decoupling', 'Virtual Warehouse', 'local SSD cache'],
          notes: (
            <>
              <p>
                Start on the left card to learn the three architectural terms behind Snowflake and BigQuery. In a{' '}
                <strong>shared-nothing</strong> warehouse, every node stores a permanent slice of the database on its own
                local disks—meaning storage and compute are welded together.
              </p>
              <p>
                Look at the small cost math on the right card: most warehouses hold years of cold history (500 TB), yet
                daily jobs only touch a tiny working set (2 TB). Decoupling lets you pay cheap object-storage prices for
                all 500 TB while suspending compute to $0 when idle, and local NVMe caches keep hot dashboards fast.
              </p>
            </>
          ),
        },
        {
          id: 'why-decoupling-won',
          title: 'Shared-Nothing vs. Decoupled Cloud Warehouses',
          subtitle: 'You cannot scale ETL CPU independently from 500 TB of cold historical data when data lives on local disks.',
          tag: 'Architecture Shift',
          fragments: 1,
          takeaway:
            'Decoupling durable object storage (S3/GCS) from stateless elastic compute turns storage scaling into ~$23/TB/month and grants instant workload isolation.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Coupled Shared-Nothing (Legacy Teradata / Redshift DC2)
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <li>Data partitioned statically across node-local HDD/SSD disks.</li>
                  <li>Adding storage forces buying idle CPUs; resizing cluster triggers hours-long data redistribution.</li>
                  <li>Nightly ETL spikes steal CPU/IOPS from morning executive BI dashboards!</li>
                </ul>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Decoupled Storage &amp; Compute (Snowflake / BigQuery)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>Source of truth lives on cheap, 11-nines object storage (S3/GCS/Colossus).</li>
                    <li>Independent compute pools (Virtual Warehouses / Slot Reservations) read the same tables simultaneously with <strong>zero lock or CPU contention</strong>.</li>
                    <li>Compute scales to zero when idle and bursts to 64+ nodes in seconds.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels side by side: in legacy coupled appliances (left), adding 100 TB of historical logs
                forced buying extra compute nodes and running multi-hour data reshuffles, while ETL loads contended
                directly with executive BI dashboards.
              </p>
              <p>
                In a decoupled warehouse (right), ETL and BI run on physically separate Virtual Warehouses against the
                same immutable files—giving instant workload isolation and elastic auto-suspend.
              </p>
            </>
          ),
        },
        {
          id: 'decoupled-architecture-diagram',
          title: 'Visual Walkthrough: Decoupled Compute, SSD Cache & Micro-Partitions',
          subtitle: 'How Snowflake and BigQuery overcome object-storage latency with local NVMe caching and zero-copy cloning.',
          tag: 'Mental Model',
          takeaway:
            'Immutable micro-partitions on S3/GCS allow zero-copy cloning (metadata pointer duplication) and consistent-hashed local SSD caching.',
          visual: <StorageComputeDecouplingSvg />,
          notes: (
            <>
              <p>
                Walk top to bottom through the diagram above. Across the top row sit independent compute tiers: an{' '}
                <code>XL</code> warehouse for nightly ETL, an isolated <code>M</code> multi-cluster warehouse for BI
                dashboards, and a Cloud Services / metadata pruning layer that skips irrelevant partitions before compute
                even starts reading.
              </p>
              <p>
                Across the bottom row sits shared durable object storage holding immutable 50–500 MB{' '}
                <strong>micro-partitions</strong>. Because S3/GCS first-byte latency is ~10–50 ms, compute nodes cache
                hot files on local NVMe SSDs using consistent hashing of file names—and because files are immutable,
                cloning a 10 TB production database for dev testing simply copies metadata pointers in milliseconds!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'snowflake-vs-bigquery-internals',
      number: '6.1.2',
      title: 'Snowflake Micro-Partitions vs. BigQuery Dremel & Capacitor',
      depth: 'internals',
      summary:
        'Compare Snowflake’s immutable micro-partition pruning & clustering keys against BigQuery’s multi-level Dremel execution tree, Capacitor storage format, and disaggregated shuffle.',
      terms: ['micro-partition', 'zone map', 'clustering depth', 'Dremel', 'Capacitor', 'search optimization'],
      slides: [
        {
          id: 'micro-partitions-and-overlap-primer',
          title: 'Basics: Micro-Partitions, NDV & Clustering Overlap Depth',
          subtitle: 'Before comparing Snowflake and BigQuery, trace how min/max zone maps skip 99% of files—and when overlap breaks them.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Every micro-partition stores column min/max bounds; pruning fails when random writes make all partitions overlap across the same key range.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Storage &amp; Pruning Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Micro-Partition:</strong> An immutable 50–500 MB (uncompressed) columnar blob managed automatically by Snowflake without manual partitioning DDL.</li>
                  <li><strong>NDV (Number of Distinct Values):</strong> Count of unique values stored in metadata to estimate join selectivity.</li>
                  <li><strong>Clustering Overlap Depth:</strong> How many micro-partitions contain overlapping <code>[min, max]</code> ranges for a given filter value (ideal depth = 1).</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>3-Partition Pruning Example</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  Query: WHERE event_date = &apos;2026-01-05&apos;<br /><br />
                  MP_1: [Jan 01 .. Jan 03] → <span style={{ color: 'var(--ok)' }}>SKIPPED</span><br />
                  MP_2: [Jan 04 .. Jan 06] → <span style={{ color: 'var(--accent)' }}>SCANNED</span><br />
                  MP_3: [Jan 07 .. Jan 09] → <span style={{ color: 'var(--ok)' }}>SKIPPED</span><br /><br />
                  <span style={{ color: 'var(--danger)' }}>Overlap Decay:</span> Random backfill puts Jan 01..Dec 31 in ALL MPs → 0 skipped!
                </div>
              </div>
            </div>
          ),
          terms: ['micro-partition', 'NDV', 'clustering depth', 'zone map'],
          notes: (
            <>
              <p>
                Look at the 3-partition trace on the right: when rows arrive naturally ordered by date, each{' '}
                <strong>micro-partition</strong> covers a tight 2–3 day slice, so querying January 5 scans only{' '}
                <code>MP_2</code> and skips <code>MP_1</code> and <code>MP_3</code> at compile time.
              </p>
              <p>
                Now notice how overlap decay happens: if an engineer later updates or backfills rows in random order,
                every micro-partition ends up spanning <code>[Jan 01 .. Dec 31]</code>—pushing{' '}
                <strong>clustering overlap depth</strong> up and forcing full-table scans unless background clustering
                sorts the files again.
              </p>
            </>
          ),
        },
        {
          id: 'snowflake-vs-bigquery-arch',
          title: 'Inside Snowflake & BigQuery: Pruning, Clustering & Shuffle',
          subtitle: 'How both giants avoid scanning petabytes of object storage on selective queries.',
          tag: 'Engine Internals',
          takeaway:
            'Snowflake relies on Cloud Services metadata zone-maps over 50–500 MB micro-partitions; BigQuery combines Capacitor columnar encoding with a disaggregated Dremel shuffle tier.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Snowflake Internals
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Micro-Partitions:</strong> Immutable 50–500 MB (uncompressed) hybrid columnar blobs stored on S3/Azure/GCS.</li>
                    <li><strong>Metadata Pruning:</strong> Cloud Services (FoundationDB-backed catalog) stores min/max/NDV/null-count per column per partition—pruning 99%+ of files before compute wakes up!</li>
                    <li><strong>Clustering Keys:</strong> Background reclustering sorts overlapping micro-partitions along `(tenant_id, event_date)` to prevent <em>clustering overlap decay</em> from random updates.</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    BigQuery (Dremel + Capacitor + Borg)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Capacitor Format:</strong> Columnar storage on Colossus with run-length, dictionary, and bitmap encoding + embedded min/max metadata.</li>
                    <li><strong>Dremel Multi-Level Serving Tree:</strong> Root Server → Mixers → Leaf Slots fan out scans across thousands of shared multi-tenant slots in seconds.</li>
                    <li><strong>Disaggregated Shuffle Service:</strong> Distributed RAM-backed shuffle tier decouples stage exchanges from worker slot lifecycles (enabling dynamic slot reallocation mid-query).</li>
                  </ul>
                </div>
              </div>

              <MetricChart
                title="Why Clustering Overlap Destroys Zone-Map Pruning (10 TB Table, 200,000 Micro-Partitions)"
                defaultScale="log"
                items={[
                  {
                    label: 'Well-Clustered by `event_date` (Overlap Depth = 1.2)',
                    sublabel: 'WHERE event_date = \'2026-01-15\' scans ~550 partitions',
                    value: 550,
                    displayValue: '550 MPs (~27 GB)',
                    tone: 'ok',
                  },
                  {
                    label: 'Unclustered / Random UUID Ingestion (Overlap Depth = 200K)',
                    sublabel: 'Every micro-partition contains min=Jan 1, max=Dec 31!',
                    value: 200000,
                    displayValue: '200,000 MPs (10 TB full scan!)',
                    tone: 'danger',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Point Lookups (`WHERE user_id = '...'`) on Zone Maps">
                Min/max zone maps work brilliantly on monotonic columns (<code>event_date</code>) or low-overlap clustered keys, but fail completely for high-cardinality point lookups on unclustered columns (like <code>trace_id</code> or <code>email</code>) where every micro-partition’s min–max range spans <code>0000...</code> to <code>ffff...</code>. That’s why Snowflake offers <strong>Search Optimization Service</strong> (auxiliary Bloom/access paths) and BigQuery offers <strong>Search Indexes</strong>.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-micro-partition-pruning',
          title: 'Retrieval Check: Micro-Partition Pruning Failure',
          subtitle: 'Diagnose a sudden 100× warehouse credit spike after changing ingestion order.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 50 TB Snowflake `orders` table is clustered by `order_date`. A dashboard query runs `SELECT * FROM orders WHERE order_id = 'ord_9981273'` (a random UUIDv4). Query profile shows `Partitions scanned: 1,000,000 / 1,000,000`."
              prompt="Why did Snowflake’s min/max metadata fail to prune ANY micro-partitions for that `order_id` filter?"
              options={[
                {
                  id: 'a',
                  label: 'Snowflake disables pruning whenever a query uses `SELECT *`',
                  detail: '`SELECT *` disables column pruning, not row-group/micro-partition pruning.',
                },
                {
                  id: 'b',
                  label: 'Random UUIDv4 values distribute across the full lexicographical range inside almost every micro-partition, so `min <= ord_9981273 <= max` is true for all 1M partitions',
                  detail: 'Zone-map min/max ranges overlap completely across every partition.',
                },
                {
                  id: 'c',
                  label: 'Local NVMe SSD cache was full and evicted the metadata catalog',
                  detail: 'Metadata lives in Cloud Services (FoundationDB), separate from compute SSD cache.',
                },
                {
                  id: 'd',
                  label: 'Virtual Warehouses cannot prune partitions smaller than 1 GB',
                  detail: 'Micro-partitions are normally 50–500 MB uncompressed and prune cleanly when ordered.',
                },
              ]}
              correctId="b"
              explanation="When data is ordered by `order_date`, random UUIDv4 `order_id` values span nearly `[0000..., ffff...]` in every micro-partition. Min/max zone maps evaluate `true` on every partition, forcing a full scan unless Search Optimization or a point-lookup key/hash clustering is added."
            />
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>natural ingestion order</strong> gives free clustering on <code>ingestion_ts</code>—until someone backfills 3 years of data with <code>ORDER BY user_id</code> or runs random <code>UPDATE</code>s across historical partitions, silently shattering zone-map pruning!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
