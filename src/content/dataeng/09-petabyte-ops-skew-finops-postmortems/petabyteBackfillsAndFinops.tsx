import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

export const petabyteBackfillsAndFinopsTopic: Topic = {
  id: 'petabyte-backfills-and-finops',
  number: '9.2',
  title: 'Safe Petabyte Backfills & Cloud Data FinOps Unit Economics',
  summary:
    'Design chunked, rate-limited petabyte backfills with dry-run validation and checkpointed resume so historical reprocessing never melts live CDC/warehouses, and master cloud Data FinOps levers (egress traps, auto-suspend caching, retention tiering, and cost attribution).',
  status: 'ready',
  sections: [
    {
      id: 'safe-petabyte-backfills',
      number: '9.2.1',
      title: 'Safe Petabyte Backfills: Chunking, Rate-Limiting & Dry-Run Validation',
      depth: 'mechanism',
      summary:
        'Why launching an unbounded 3-year backfill takes down production catalogs and downstream warehouses, and how to execute chunked, throttled, verifiable replays.',
      terms: ['backfill', 'window chunking', 'concurrency cap', 'dry-run validation', 'CDC saturation', 'checkpointing'],
      slides: [
        {
          id: 'why-naive-backfills-melt-prod',
          title: 'Basics: Why Unthrottled 3-Year Backfills Break Production',
          subtitle: 'Understand catalog lock stampedes, pool starvation, and dry-run checks before launching a 1,095-day replay.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Never unleash 1,000 parallel backfill jobs onto shared production catalogs; validate on 1 day first, chunk into 10–30 min windows, and cap concurrency.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>What Breaks on "Clear 1,095 Days"</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Catalog Stampede:</strong> Hundreds of jobs commit snapshots at once, triggering OCC conflicts (<code>CommitFailedException</code>).</li>
                  <li><strong>Live SLA Starvation:</strong> Backfill tasks steal 100% of warehouse slots, delaying today’s morning executive dashboards.</li>
                  <li><strong>Downstream Saturation:</strong> Flooding Kafka CDC or Postgres Reverse-ETL with 3 years of historical rows breaks connection pools and p99 latency.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Safe Backfill Guardrails</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Dry-Run Validation:</strong> Test SQL logic, schema diffs, and <code>EXPLAIN</code> byte cost on <strong>1 single day</strong> (&lt;$5) before touching 3 years!</li>
                  <li><strong>Window Chunking:</strong> Group 1,095 days into e.g. 7-day chunks so each job takes 10–30 minutes instead of 26,000 tiny container boots.</li>
                  <li><strong>Concurrency Cap &amp; Isolated Pool:</strong> Limit <code>max_active_runs = 4</code> in a dedicated non-prod pool so live SLAs never stall.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['backfill', 'window chunking', 'concurrency cap', 'dry-run validation'],
          notes: (
            <>
              <p>
                Read the left card first: clicking “Clear 3 years” in Airflow or Dagster feels effortless—yet spawning
                1,095 parallel runs immediately turns into a self-inflicted DoS attack against your metadata catalog,
                compute cluster, and downstream sinks.
              </p>
              <p>
                On the right card are the three simple safety habits that prevent $50,000 runaway backfills: dry-run 1
                day first, chunk dates into 10–30 minute windows, and cap concurrency inside an isolated worker pool. The
                next slide traces the full 4-stage protocol step by step.
              </p>
            </>
          ),
        },
        {
          id: 'backfill-protocol-sequence',
          title: 'The 4-Stage Safe Petabyte Backfill Protocol',
          subtitle: 'Reprocessing 2 PB of 3-year history without OOMing the metastore, breaching S3 API limits, or starving live SLAs.',
          tag: 'Operational Protocol',
          visual: (
            <SequenceDiagram
              title="Safe Chunked Petabyte Backfill Sequence"
              actors={[
                { id: 'eng', label: 'Operator / CI', sublabel: 'Dry-Run & Plan' },
                { id: 'orch', label: 'Orchestrator', sublabel: 'Airflow/Dagster Pool' },
                { id: 'compute', label: 'Compute Cluster', sublabel: 'Isolated Backfill Pool' },
                { id: 'sink', label: 'Catalog / DW', sublabel: 'Live Prod SLA' },
              ]}
              steps={[
                {
                  from: 'eng',
                  to: 'compute',
                  label: '1. Dry-Run on 1 Sample Day + EXPLAIN Cost Check',
                  detail: 'Validate schema parity, output row count deltas, and exact TB scanned on 1 partition (e.g., 2025-11-15) before queuing 1,095 days.',
                  cost: '< $5 test',
                },
                {
                  from: 'eng',
                  to: 'orch',
                  label: '2. Submit Chunked Windows (e.g. 7-day chunks) with Pool Cap = 4',
                  detail: 'Never launch 1,095 DAG runs at once! Chunk into 156 weekly windows with max_active_runs=4 and dedicated non-prod worker pool.',
                  cost: 'bounded queue',
                },
                {
                  from: 'orch',
                  to: 'compute',
                  label: '3. Execute Chunk [T_i, T_i+7) → WAP Audit → Atomic Publish',
                  detail: 'Writes go to WAP branch / staging partition, verify row-count & null contracts, then atomically commit Iceberg snapshot.',
                  cost: 'idempotent',
                },
                {
                  from: 'compute',
                  to: 'sink',
                  label: '4. Rate-Limited Downstream Sync (Token Bucket / Priority Queue)',
                  detail: 'If syncing backfilled silver rows into a live OLTP/CDC/Reverse-ETL sink or warehouse, cap rows/sec so live dashboards & checkout queries stay < p99 SLA.',
                  kind: 'return',
                  cost: 'SLA protected',
                },
              ]}
            />
          ),
          terms: ['dry-run validation', 'pool cap', 'isolated backfill pool', 'rate limiting'],
          notes: (
            <>
              <p>
                What breaks when an engineer clicks "Clear &amp; Re-run 1,095 days" with default orchestrator settings?
                Four cascading failures happen within 90 seconds:
              </p>
              <ol>
                <li>
                  <strong>Catalog / Metastore Lock Stampede:</strong> 500 concurrent Spark jobs hammer Hive Metastore /
                  Iceberg REST Catalog with simultaneous optimistic-concurrency retries on table snapshots, failing on{' '}
                  <code>CommitFailedException</code>.
                </li>
                <li>
                  <strong>Warehouse / Cluster Starvation:</strong> Backfill tasks steal 100% of compute slots, delaying
                  this morning’s executive KPIs past their 08:00 SLA.
                </li>
                <li>
                  <strong>Downstream CDC / Reverse-ETL Saturation:</strong> Publishing 10 billion historical rows
                  into a Kafka CDC topic or Snowflake/Postgres serving table overwhelms connection pools and spikes
                  replication lag by hours.
                </li>
                <li>
                  <strong>Silent $50,000 Bug Multiplication:</strong> Discovering a wrong <code>JOIN</code> condition
                  after all 1,095 days ran instead of catching it on a 1-day dry run!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'backfill-chunk-sizing',
          title: 'Sizing Backfill Chunks: Metadata Overhead vs. Retry Blast Radius',
          subtitle: 'Choosing between 1-hour, 1-day, and 30-day chunks.',
          tag: 'Sizing Trade-Off',
          fragments: 1,
          takeaway: 'Size each backfill chunk so it completes in 10–30 minutes (small enough for cheap retries, large enough to avoid per-job startup and catalog-commit tax).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Too Small (1-Hour Chunks × 3 Years = 26,280 Jobs)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>Container/JVM cold-start (45s × 26,280 = 328 cluster-hours wasted!).</li>
                    <li>26,280 Iceberg snapshot commits inflate manifest metadata lists.</li>
                    <li>Creates tiny uncompacted Parquet files unless followed by compaction.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Sweet Spot (10–30 Min / Chunk + Chronological Order)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>Usually 1-day to 7-day windows (~256 MB–5 GB output per partition).</li>
                    <li>Spot/preemptible preemption loses at most 15 min of work, never 12 hours.</li>
                    <li>Run <strong>newest-first</strong> when consumers care about recent 30 days immediately, or <strong>oldest-first</strong> when stateful cumulative tables depend on prior days!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['chunk sizing', 'spot preemption', 'newest-first vs oldest-first'],
          notes: (
            <p>
              Notice the ordering rule: for independent daily snapshot transformations, running{' '}
              <strong>newest-first</strong> restores fresh product metrics within the first hour while older years catch
              up overnight. For stateful rolling pipelines (e.g., cumulative LTV or SCD Type 2 chains), you{' '}
              <em>must</em> enforce <code>depends_on_past=True</code> and run strictly <strong>oldest-first</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cloud-data-finops',
      number: '9.2.2',
      title: 'Cloud Data FinOps: Egress Traps, Auto-Suspend & Retention Tiering',
      depth: 'sota',
      summary:
        'Master the unit economics of petabyte data platforms: cross-AZ/cross-region egress traps, warehouse auto-suspend vs. SSD cache eviction, storage tiering + snapshot expiration, and query cost attribution.',
      terms: ['FinOps', 'cross-AZ egress', 'auto-suspend', 'SSD cache eviction', 'storage tiering', 'unit economics'],
      slides: [
        {
          id: 'data-finops-basics',
          title: 'Basics: Cloud Data FinOps & Hidden Transfer Tariffs',
          subtitle: 'Why S3 storage bytes are rarely the biggest line item on a petabyte data platform invoice.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Cross-AZ shuffle networking ($0.02/GB), un-expired Iceberg snapshots, and mis-tuned auto-suspend routinely cost 3–5× more than active compute.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>FinOps Terms (Plain English)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Cloud Data FinOps:</strong> Measuring and optimizing unit cost per pipeline, dataset, or dashboard (e.g., $/million events or $/TB scanned).</li>
                  <li><strong>Cross-AZ Egress Tax:</strong> Reading S3 in the same AWS region is $0/GB, <em>but</em> Spark/Trino shuffle traffic between pods in different Availability Zones costs ~$0.01/GB out + $0.01/GB in = <strong>$20,000 per PB shuffled!</strong></li>
                  <li><strong>Auto-Suspend vs. Cache Eviction:</strong> Suspending a warehouse saves credits, yet wiping local NVMe SSD cache too aggressively forces slow, costly S3 refetches.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Quick 1 PB Cost Check</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  1 PB S3 Standard = $23,000 / mo<br />
                  Unexpired 3× CoW snapshots = <strong>$69,000 / mo</strong>!<br />
                  2 PB cross-AZ shuffle = <strong>$40,000 / mo</strong>!<br /><br />
                  Fix: Single-AZ job pinning + 30d snapshot vacuum + IA/Glacier tiering → <strong>~$18,000 / mo</strong>!
                </div>
              </div>
            </div>
          ),
          terms: ['FinOps', 'cross-AZ egress', 'auto-suspend', 'SSD cache eviction', 'storage tiering'],
          notes: (
            <>
              <p>
                Compare the vocabulary on the left card with the back-of-the-envelope numbers on the right. Most engineers
                assume compute is the whole bill—yet on petabyte platforms, multi-AZ Spark/Trino shuffles and un-expired
                Copy-on-Write Iceberg snapshots often double or triple the invoice silently!
              </p>
              <p>
                The next slide charts a full 1 PB platform breakdown before and after applying these four FinOps levers.
              </p>
            </>
          ),
        },
        {
          id: 'finops-cost-drivers',
          title: 'Where Petabyte Cloud Bills Actually Bleed (2024–2026 Unit Economics)',
          subtitle: 'Storage bytes are cheap ($23/TB-mo); unpinned network egress, un-expired snapshots, and cold-cache warehouses burn budgets.',
          tag: 'FinOps',
          visual: (
            <MetricChart
              title="Monthly Cost Breakdown of a 1 PB Unoptimized vs. Tuned Data Platform ($k / mo)"
              defaultScale="linear"
              items={[
                {
                  label: 'Unpinned Cross-AZ Shuffle + Read Egress',
                  sublabel: '2 PB/mo crossing AWS AZs @ $0.01/GB each side (avoidable!)',
                  value: 40,
                  displayValue: '$40k / mo',
                  tone: 'danger',
                },
                {
                  label: 'Idle / Over-Provisioned Compute Warehouses',
                  sublabel: '24×7 XXL clusters or wrong auto-suspend wiping SSD cache',
                  value: 34,
                  displayValue: '$34k / mo',
                  tone: 'warn',
                },
                {
                  label: 'Unexpired Iceberg Snapshots + Noncurrent Versions',
                  sublabel: '3 PB hidden history retained across S3 Standard ($0.023/GB)',
                  value: 69,
                  displayValue: '$69k / mo',
                  tone: 'danger',
                },
                {
                  label: 'Tuned Single-AZ + Tiered + Snapshot GC Baseline',
                  sublabel: 'Single-AZ spot compute + 30d hot / IA-Glacier cold + vacuum',
                  value: 18,
                  displayValue: '$18k / mo',
                  tone: 'ok',
                },
              ]}
              footnote="Cross-AZ data transfer is often the #1 hidden surprise on petabyte AWS/GCP bills when ephemeral Spark/Trino pods span 3 Availability Zones."
            />
          ),
          terms: ['cross-AZ transfer', 'spot compute', 'S3 Standard vs IA', 'snapshot retention'],
          notes: (
            <>
              <p>
                Four Staff-level FinOps rules save hundreds of thousands of dollars annually without degrading SLAs:
              </p>
              <ul>
                <li>
                  <strong>1. Pin Ephemeral Compute to a Single AZ Matching Storage:</strong> Object storage (S3/GCS) in
                  the same region is free to read, but <em>inter-AZ shuffle/RPC traffic</em> between Spark/Trino nodes
                  across <code>us-east-1a/1b/1c</code> costs <code>$0.01/GB</code> outbound + <code>$0.01/GB</code>{' '}
                  inbound = <code>$0.02/GB</code> ($20,000 per petabyte shuffled!). Pin batch/analytics worker nodegroups
                  to one AZ (with multi-AZ fallback only if capacity runs out).
                </li>
                <li>
                  <strong>2. Warehouse Auto-Suspend Balance (Cache vs. Idle):</strong> Setting Snowflake/Databricks SQL
                  <code>AUTO_SUSPEND = 60s</code> saves idle credits, <em>but</em> suspending wipes the local NVMe SSD
                  disk cache! If a BI dashboard queries every 90 seconds, 60s auto-suspend causes continuous cold S3
                  refetches and slower queries. Match auto-suspend (e.g., 5–10 min for interactive BI, 60s for spiky
                  ETL) to query inter-arrival time.
                </li>
                <li>
                  <strong>3. Retention Tiering + Snapshot Vacuum:</strong> Move partitions older than 90 days to
                  Infrequent Access / Archive tiers (saving 45–80%) and run scheduled <code>expire_snapshots()</code> +
                  bucket version expiration—otherwise daily CoW rewrites multiply stored bytes 10x silently.
                </li>
                <li>
                  <strong>4. Query Cost Attribution:</strong> Tag every Spark job, dbt model, and BI dashboard with{' '}
                  <code>team</code>, <code>pipeline</code>, and <code>cost_center</code> so unit economics (
                  <em>cost per 1M events</em>, <em>cost per dashboard</em>) are visible to owners.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-finops-egress',
          title: 'Retrieval Check: Debugging a Mystery Cloud Networking Spike',
          subtitle: 'Compute hours stayed flat, S3 storage stayed flat, yet the monthly AWS bill jumped by $38,000.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A platform team moves their 40-node Spark + Trino Kubernetes cluster from a single-AZ nodegroup to a multi-AZ Karpenter pool spanning 3 Availability Zones in us-east-1 to improve Spot availability. Total Spark compute hours and S3 stored TB remain identical, yet the AWS bill jumps $38,000/month under EC2-Other Data Transfer."
              prompt="What caused the $38k spike and what is the optimal FinOps fix?"
              options={[
                {
                  id: 'a',
                  label: 'Shuffles and distributed RPCs between Spark/Trino executors across different Availability Zones incur $0.01/GB each side ($0.02/GB total). Fix: configure Karpenter / node-affinity to colocate all workers of a given job inside a single AZ (with AZ-level fallback if Spot capacity is exhausted)',
                  detail: 'Inter-AZ shuffle traffic inside the same region is metered per GB',
                },
                {
                  id: 'b',
                  label: 'Snowflake-style AUTO_SUSPEND=60s wiped local SSD caches, forcing S3 GET fees of $0.02/GB within us-east-1',
                  detail: 'S3-to-EC2 transfer in the same region is $0/GB (excluding API request fees)',
                },
                {
                  id: 'c',
                  label: 'Iceberg snapshot expiration left orphan Parquet files in S3 Intelligent-Tiering',
                  detail: 'Orphan files raise S3 storage charges, not EC2-Other Data Transfer fees',
                },
                {
                  id: 'd',
                  label: 'Z-order compaction doubles Parquet dictionary size across multi-AZ nodes',
                  detail: 'Compaction layout affects file sizes, not per-GB inter-AZ networking tariffs',
                },
              ]}
              correctId="a"
              explanation="While S3 ↔ EC2 reads within the same AWS region have zero per-GB transfer charge, Pod-to-Pod traffic across Availability Zones (such as Spark shuffle fetch, Trino exchange buffers, and Kafka/Flink inter-broker/worker traffic) is billed as Regional Data Transfer (~$0.01/GB out + $0.01/GB in). Pinning each job's worker pool to a single AZ via Kubernetes topology/Karpenter scheduling eliminates cross-AZ shuffle fees while preserving Spot elasticity across AZs at job-submission granularity."
            />
          ),
          terms: ['EC2 Regional Data Transfer', 'Karpenter single-AZ', 'shuffle egress'],
          notes: (
            <p>
              Another common variant of this trap: reading an S3 bucket in <code>us-east-1</code> from a compute
              cluster in <code>us-west-2</code>—cross-region egress adds <code>$0.02/GB</code> plus 70 ms WAN RTT
              latency! Always co-locate compute in the bucket’s exact region.
            </p>
          ),
        },
      ],
    },
  ],
};
