import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart, SequenceDiagram } from '@/primitives';
import { BatchEngineSizingShuffleLab } from './labs/BatchEngineSizingShuffleLab';

function TrinoMppSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Trino MPP architecture showing Coordinator parsing SQL and pushing pipelined columnar Pages across Workers and heterogeneous storage catalogs"
    >
      <defs>
        <marker id="trArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Coordinator */}
      <rect x="14" y="20" width="210" height="186" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="119" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Trino Coordinator
      </text>
      <text x="119" y="64" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        1. Parse SQL &amp; Analyze Catalogs
      </text>
      <text x="119" y="82" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        2. Cost-Based Distributed Plan
      </text>
      <text x="119" y="100" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        3. Dynamic Split Scheduling
      </text>
      <rect x="28" y="118" width="182" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="119" y="138" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Zero Data Shuffling Through Coord
      </text>
      <text x="119" y="155" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Only schedules Splits &amp; streams final
      </text>
      <text x="119" y="170" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        OutputBuffer Pages back to client
      </text>

      <line x1="224" y1="113" x2="268" y2="66" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#trArr)" />
      <line x1="224" y1="113" x2="268" y2="160" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#trArr)" />

      {/* Workers */}
      <rect x="272" y="18" width="280" height="90" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="412" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Worker Node 1..N (Stage A: Scan + Filter)
      </text>
      <text x="412" y="56" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Columnar Page streams directly in RAM (no barrier!)
      </text>
      <text x="412" y="74" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        HTTP/2 Exchange → Hash Partitioned Pages
      </text>
      <text x="412" y="92" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Dynamic Filtering pushes min/max bloom filters down to scan!
      </text>

      <rect x="272" y="120" width="280" height="90" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="412" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Worker Node 1..N (Stage B: HashJoin / Agg)
      </text>
      <text x="412" y="158" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Concurrent stages run simultaneously in JVM Heap
      </text>
      <text x="412" y="176" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        OOM Cliff if build tables &gt; query.max-memory-per-node
      </text>
      <text x="412" y="194" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Default mode: fast failure (no task retry unless Fault-Tolerant)
      </text>

      {/* Catalogs */}
      <line x1="552" y1="64" x2="594" y2="54" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#trArr)" />
      <line x1="552" y1="64" x2="594" y2="114" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#trArr)" />
      <line x1="552" y1="165" x2="594" y2="174" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#trArr)" />

      {[
        { y: 24, title: 'Iceberg / S3 Catalog', sub: 'Parquet splits + stats' },
        { y: 86, title: 'PostgreSQL / MySQL', sub: 'JDBC predicate pushdown' },
        { y: 148, title: 'Kafka / Elasticsearch', sub: 'Real-time federated joins' },
      ].map((cat) => (
        <g key={cat.title}>
          <rect x="598" y={cat.y} width="208" height="50" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="702" y={cat.y + 21} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            {cat.title}
          </text>
          <text x="702" y={cat.y + 38} textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
            {cat.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const trinoMppAndVectorizedScaleupTopic: Topic = {
  id: 'trino-mpp-and-vectorized-scaleup',
  number: '4.3',
  title: 'Trino MPP & Scale-Up Vectorized Engines (DuckDB, Polars, DataFusion)',
  summary:
    'Pipelined cross-catalog MPP execution and its OOM cliffs in Trino, followed by the 2024–2026 scale-up vectorized revolution (DuckDB, Polars, DataFusion), crossover sizing math, and production triage.',
  status: 'ready',
  sections: [
    {
      id: 'trino-mpp-and-oom-cliffs',
      number: '4.3.1',
      title: 'Trino MPP Pipelined Execution, Cross-Catalog Pushdown & OOM Cliffs',
      depth: 'internals',
      summary:
        'Understand how Trino streams columnar Pages across all stages concurrently for low latency—and why that exact pipelining creates memory-pool OOM cliffs.',
      terms: ['Trino', 'MPP', 'pipelined execution', 'Page', 'Dynamic Filtering', 'Fault-Tolerant Execution'],
      slides: [
        {
          id: 'trino-mpp-vs-spark-primer',
          title: 'Basics: Pipelined MPP vs. Barrier-Based Batch DAGs',
          subtitle: 'Why Trino answers BI queries in hundreds of milliseconds while Spark prioritizes petabyte batch fault tolerance.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Trino runs all query stages simultaneously, streaming in-memory columnar Pages between workers for low latency—at the cost of strict per-node RAM limits.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Pipelined vs. Stage-Barrier Execution</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Stage-Barrier Batch (Classic Spark):</strong> Stage 1 finishes and writes shuffle files to disk before Stage 2 starts. High fault resilience, slower startup.</li>
                  <li><strong>Pipelined MPP (Trino):</strong> All stages launch together! Workers stream ~1 MB columnar <strong>Page</strong> blocks over HTTP/2 straight from Scan → Join → Client in RAM.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Federation &amp; Dynamic Filtering</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Cross-Catalog Federation:</strong> One Trino SQL query can join an Iceberg table on S3 with a live PostgreSQL table and a Kafka stream via connector plugins.</li>
                  <li><strong>Dynamic Filtering:</strong> The join build side pushes discovered key bounds/filters back down into the scan stage at runtime to skip Parquet Row Groups.</li>
                  <li><strong>Fault-Tolerant Execution (FTE):</strong> Optional mode that spools exchanges to S3 so heavy ETL jobs survive worker OOMs.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['MPP', 'pipelined execution', 'Page', 'Dynamic Filtering', 'Fault-Tolerant Execution'],
          notes: (
            <>
              <p>
                Contrast the two execution philosophies on the left card: Spark’s stage barriers make it nearly
                indestructible on 50 TB ETL jobs because lost tasks re-read upstream shuffle files. <strong>Trino</strong>{' '}
                takes the opposite bet for interactive dashboards: keep all stages alive at once and stream columnar{' '}
                <code>Page</code> chunks directly through RAM over HTTP/2 so the first result row arrives in milliseconds.
              </p>
              <p>
                On the right card, note Trino’s signature superpower—<strong>cross-catalog federation</strong>—and its
                built-in escape hatch, <strong>Fault-Tolerant Execution (FTE)</strong>, when an analytical query grows too
                large to stay purely in pipelined RAM.
              </p>
            </>
          ),
        },
        {
          id: 'trino-pipelined-architecture',
          title: 'Trino MPP: Pipelined Memory-First Execution & Cross-Catalog Federation',
          subtitle: 'Why Trino beats Spark on interactive BI latency—until a heavy join hits the node memory cap.',
          tag: 'MPP Internals',
          takeaway:
            'Trino pipelines columnar Pages over HTTP between concurrently running stages without intermediate disk barriers, trading Spark-style task fault-tolerance for sub-second interactive latency.',
          visual: <TrinoMppSvg />,
          notes: (
            <>
              <p>
                Walk left to right across the Trino diagram above. On the left, the <strong>Trino Coordinator</strong>{' '}
                parses SQL, plans across catalogs, and hands file splits to workers—crucially,{' '}
                <em>no intermediate data ever flows through the coordinator</em>.
              </p>
              <p>
                In the center, Stage A workers read S3/Postgres/Kafka and stream ~1 MB columnar <code>Page</code> blocks
                over HTTP/2 straight into Stage B’s in-memory hash joins without writing barriers to disk. Meanwhile,
                Stage B sends <strong>Dynamic Filters</strong> (min/max and key summaries of the small build table) back
                to Stage A so workers skip irrelevant Parquet Row Groups on S3.
              </p>
            </>
          ),
        },
        {
          id: 'trino-oom-vs-fte',
          title: 'Trino’s Memory Pool OOM Cliff & Fault-Tolerant Exchange Spooling',
          subtitle: 'Why cross-catalog joins without pushdown and concurrent build stages trigger QueryExceededMemoryLimitException.',
          tag: 'Failure Modes',
          visual: (
            <SequenceDiagram
              title="Trino Pipelined OOM Cliff vs. Fault-Tolerant Execution (FTE)"
              actors={[
                { id: 'coord', label: 'Coordinator', sublabel: 'Planner & Memory Mgr' },
                { id: 'w1', label: 'Worker 1 (Build)', sublabel: '64 GB JVM Heap' },
                { id: 'pg', label: 'Federated JDBC / S3', sublabel: 'External Source' },
              ]}
              steps={[
                {
                  from: 'coord',
                  to: 'w1',
                  label: 'Schedule All Stages Concurrently',
                  detail: 'Coordinator allocates splits and spins up Scan, Exchange, and HashJoin pipelines in parallel.',
                  cost: '~50 ms',
                },
                {
                  from: 'w1',
                  to: 'pg',
                  label: 'Cross-Catalog Pushdown Check',
                  detail: 'If join/filter expressions (e.g., complex UDF or type mismatch) fail connector pushdown, Worker pulls the FULL remote table over JDBC!',
                  kind: 'fault',
                  cost: 'GBs over wire',
                },
                {
                  from: 'w1',
                  to: 'w1',
                  label: 'Build Hash Table Exceeds query.max-memory-per-node',
                  detail: 'Because stages are pipelined in RAM (default), build hash tables + queued exchange buffers breach the per-node memory pool → query aborts immediately.',
                  kind: 'fault',
                  cost: 'OOM Abort',
                },
                {
                  from: 'coord',
                  to: 'w1',
                  label: 'Mitigation: Spill-to-Disk OR Fault-Tolerant Execution (FTE)',
                  detail: 'Enabling Trino FTE (`retry-policy=TASK`) spools intermediate exchanges to S3/GCS like a batch DAG, trading latency for Spark-grade resilience.',
                  kind: 'return',
                  cost: 'Batch Resilient',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the sequence diagram top to bottom: first, the Coordinator launches Scan, Exchange, and HashJoin
                concurrently on Worker 1. Second, if a type mismatch blocks JDBC predicate pushdown, Worker 1 pulls the
                entire remote Postgres table over the wire. Third, because stages run concurrently in RAM, the build hash
                table breaches <code>query.max-memory-per-node</code> and kills the query immediately unless{' '}
                <strong>Fault-Tolerant Execution (FTE)</strong> spools exchanges to S3.
              </p>
              <Callout kind="pitfall" title="Cross-Catalog Join Traps">
                Joining an Iceberg table on S3 with a PostgreSQL table in Trino is convenient—until a type cast (e.g., <code>VARCHAR</code> vs <code>UUID</code>) prevents predicate pushdown to Postgres, pulling a 500M-row table through a single JDBC connection and OOMing the Trino worker. Always check <code>EXPLAIN</code> for pushed filters!
              </Callout>
              <Callout kind="production" title="When to Enable Trino Fault-Tolerant Execution">
                Trino defaults to <code>retry-policy=QUERY</code> (if one worker OOMs or dies, the entire query restarts). For heavy ETL jobs in Trino, switch to <code>retry-policy=TASK</code> with an S3/GCS exchange manager so stages materialize checkpoints and retry individual tasks without re-running from scratch.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'scale-up-vectorized-revolution',
      number: '4.3.2',
      title: '2024–2026 Scale-Up Vectorized Engines & Sizing Math',
      depth: 'sota',
      summary:
        'Why DuckDB, Polars, and Apache DataFusion outperform multi-node Spark clusters below 1–2 TB via SIMD vectorized morsel-driven execution, plus the interactive sizing lab and production triage playbook.',
      terms: ['DuckDB', 'Polars', 'DataFusion', 'vectorized execution', 'SIMD', 'morsel-driven parallelism', 'late materialization'],
      slides: [
        {
          id: 'vectorized-morsel-internals',
          title: 'Inside DuckDB, Polars & DataFusion: SIMD Vectorized Morsels',
          subtitle: 'How single-node C++/Rust engines saturate every core, L1/L2 cache line, and AVX-512 lane.',
          tag: '2024–2026 SOTA',
          takeaway:
            'Processing fixed-size columnar vectors (e.g. 2,048 values) in cache-resident C++/Rust pipelines eliminates JVM GC, network SerDe, and branch mispredictions—achieving 10–50× higher efficiency per CPU core.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Vectorized Execution + SIMD
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Data Vectors (~2,048 rows):</strong> Arrays of tight primitives fit directly inside L1/L2 CPU cache (~16–32 KB per column vector).</li>
                    <li><strong>Selection Vectors &amp; Late Materialization:</strong> Filters output bitmasks/index arrays rather than copying rows; non-filter columns are decoded only for surviving rows.</li>
                    <li><strong>Zero-Copy Arrow Integration:</strong> Polars and DataFusion operate directly on Apache Arrow buffers in memory.</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Morsel-Driven Parallelism &amp; Out-of-Core Spill
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Work-Stealing Morsels:</strong> Fixed ~100K-row chunks are pulled dynamically by worker threads—eliminating static partition skew across cores!</li>
                    <li><strong>Out-of-Core Partitioned Hash/Sort:</strong> Modern DuckDB &amp; DataFusion gracefully spill partitioned hash-join/aggregate state to local NVMe SSDs rather than crashing at 100% RAM.</li>
                    <li><strong>2024–2026 Ecosystem:</strong> DuckDB (embedded analytics + DuckLake), Polars (streaming lazy DataFrames), DataFusion (modular Rust query engine powering InfluxDB, Ballista, LakeSail).</li>
                  </ul>
                </div>
              </div>

              <MetricChart
                title="Typical Single-Node Hardware Capacity vs. Classic 'Big Data' Reality (2025 Cloud VM)"
                defaultScale="log"
                items={[
                  {
                    label: 'Median Enterprise Analytical Table',
                    sublabel: 'Compressed Parquet (most teams query <100 GB active window)',
                    value: 80,
                    displayValue: '10–100 GB',
                    tone: 'ok',
                  },
                  {
                    label: 'Single Cloud Instance RAM (e.g. r7i.16xlarge)',
                    sublabel: '64 vCPUs, 512 GB DDR5, 0 network shuffle overhead',
                    value: 512,
                    displayValue: '512 GB RAM',
                    tone: 'teal',
                  },
                  {
                    label: 'Local NVMe Scratch Bandwidth (RAID0)',
                    sublabel: 'Out-of-core DuckDB/Polars spill capacity',
                    value: 3800,
                    displayValue: '3.8 TB NVMe @ 14 GB/s',
                    tone: 'accent',
                  },
                  {
                    label: 'Crossover Threshold for Distributed Shuffle',
                    sublabel: 'Multi-TB scans, high concurrency, or >1 TB join working sets',
                    value: 2000,
                    displayValue: '~1.5–3 TB active scan',
                    tone: 'warn',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In 2012, commodity servers had 16 GB RAM and slow spinning disks, making a 20-node Hadoop cluster necessary even for 200 GB of data. By 2025, a single cloud VM easily packs 64–192 cores, 512 GB–2 TB of RAM, and 10+ GB/s NVMe SSDs—while <strong>&ldquo;most teams do not have big data&rdquo;</strong> (90%+ of analytics tables are under 500 GB compressed).
              </p>
              <p>
                Because single-node vectorized engines pay <strong>zero network serialization, zero cluster startup latency, and zero distributed coordination</strong>, one well-sized DuckDB/Polars/DataFusion node routinely beats a 16-node Spark cluster in both wall-clock speed and cloud cost by 5–20× up to the ~1–2 TB active working-set frontier.
              </p>
            </>
          ),
        },
        {
          id: 'crossover-sizing-derivation',
          title: 'Crossover Sizing Math: Scale-Up vs. Distributed Compute',
          subtitle: 'How Staff engineers prove mathematically whether a pipeline belongs on DuckDB/Polars or Spark/Trino.',
          tag: 'Capacity Math',
          visual: (
            <Derivation
              title="Single-Node Vectorized vs. Distributed Cluster Crossover Model"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Decompressed Working Set Bound',
                  tex: 'W_{\\text{mem}} = S_{\\text{parquet}} \\times E_{\\text{codec}} \\times f_{\\text{cols}}',
                  note: 'E_codec ≈ 3–5× (Zstd/Snappy expansion), f_cols = fraction of columns surviving projection pruning.',
                },
                {
                  label: 'Scale-Up Latency (Zero Network Shuffle)',
                  tex: 'T_{\\text{single}} \\approx \\frac{S_{\\text{read}}}{B_{\\text{S3/NVMe}}} + \\frac{W_{\\text{mem}}}{R_{\\text{vec}}} + \\frac{\\max(0, W_{\\text{mem}} - M_{\\text{RAM}})}{B_{\\text{NVMe}}}',
                  note: 'No JVM boot (~0.2s), vectorized throughput R_vec ≈ 5–15 GB/s across 32–64 cores.',
                },
                {
                  label: 'Distributed Latency (Cluster Boot + Network Shuffle)',
                  tex: 'T_{\\text{dist}} \\approx T_{\\text{boot}} + \\frac{S_{\\text{read}}}{P \\cdot B_{\\text{net}}} + \\frac{2 \\cdot S_{\\text{shuf}}}{B_{\\text{bisect}}} \\cdot k_{\\text{skew}}',
                  note: 'T_boot ≈ 15–45s for Spark pods; k_skew ≥ 1 inflates wall time by hot-key straggler ratio.',
                },
                {
                  label: 'Decision Rule',
                  tex: 'W_{\\text{mem}} < 0.7 \\cdot M_{\\text{RAM}} \\;\\land\\; \\text{Low Concurrency} \\implies \\text{Scale-Up (DuckDB/Polars)}',
                  note: 'Distribute ONLY when active scan exceeds ~1–2 TB, high multi-tenant BI concurrency is required (Trino), or stateful cluster jobs exceed single-node NVMe bandwidth.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the third variable in the decision rule: <strong>concurrency</strong>. Even if a dataset is only 80 GB, 100 concurrent BI dashboard users cannot share one embedded DuckDB process without queueing; that’s where Trino MPP, Snowflake virtual warehouses, or serverless DuckDB pools (e.g., MotherDuck) shine. For isolated daily ETL/ELT transforms under 1 TB, single-node DuckDB/Polars is almost unbeatable on price/performance.
              </p>
            </>
          ),
        },
        {
          id: 'batch-engine-sizing-lab',
          title: 'Interactive Lab: Batch Engine Sizing, Shuffle & Skew Simulator',
          subtitle: 'Experiment with dataset size, dimension join size, key skew, and engine topology to locate the exact OOM and crossover cliffs.',
          tag: 'Interactive Lab',
          visual: <BatchEngineSizingShuffleLab />,
          notes: (
            <>
              <p>
                Try the four built-in presets inside the lab above:
              </p>
              <ol>
                <li>
                  <strong>50 GB &ldquo;Big Data&rdquo; Trap:</strong> Watch how Spark spends more time booting and shuffling than scanning, whereas switching to <strong>DuckDB / Polars</strong> drops network shuffle to <code>0 GB</code>.
                </li>
                <li>
                  <strong>5 TB Skewed Join (No AQE) vs. AQE + Celeborn:</strong> Notice how a 35× hot key explodes local executor spill on standard Spark, while AQE’s dynamic broadcast/skew-split + Celeborn sequential merge eliminates the straggler cliff.
                </li>
                <li>
                  <strong>Trino High-Fanout OOM Cliff:</strong> Observe what happens when a 12 GB dimension build side overflows Trino’s pipelined heap budget.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'production-triage-and-check',
          title: 'Staff Production Triage & Final Check',
          subtitle: 'Field-tested debugging recipes for Spark OOMs, Trino memory spills, and DuckDB out-of-core execution.',
          tag: 'Production Ops',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Spark Triage: &ldquo;199/200 Tasks Done, 1 Stuck&rdquo;
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Cause:</strong> Hot key (<code>NULL</code>, empty string, bot ID) in SortMergeJoin/GroupBy.
                    <br />
                    <strong>Fix:</strong> Verify <code>spark.sql.adaptive.skewJoin.enabled=true</code>; filter/salt <code>NULL</code> keys before join; or broadcast small side.
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Spark Triage: Container Killed (`Exit 137` / OOM)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Cause:</strong> Off-heap Tungsten/PyArrow/Python UDF memory exceeded <code>memoryOverhead</code> (cgroups limit), NOT JVM heap!
                    <br />
                    <strong>Fix:</strong> Increase <code>spark.executor.memoryOverhead</code>, reduce tasks per core, or eliminate Python UDFs.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  scenario="A daily ELT pipeline scans 120 GB of compressed Parquet on S3, joins it with a 400 MB lookup table, and aggregates 12 KPIs for a single nightly dashboard build. Currently it runs on a 12-node Spark cluster (`m6i.2xlarge`) and takes 6 minutes (including 45s cluster boot and shuffle)."
                  prompt="What is the highest-leverage architecture optimization for both wall time and cloud spend?"
                  options={[
                    {
                      id: 'a',
                      label: 'Move the job to a single scale-up DuckDB or Polars worker (e.g. 32–64 vCPU, 256 GB RAM)',
                      detail: 'Working set fits in single-node RAM/NVMe; eliminates cluster boot, JVM GC, and all network shuffle.',
                    },
                    {
                      id: 'b',
                      label: 'Double the Spark cluster to 24 nodes and set shuffle.partitions = 2000',
                      detail: 'Increases cluster boot/coordination overhead on a small 120 GB dataset.',
                    },
                    {
                      id: 'c',
                      label: 'Switch from Parquet to uncompressed JSON so Catalyst skips decompression',
                      detail: 'Increases S3 scan size 5–10× and destroys columnar pruning.',
                    },
                    {
                      id: 'd',
                      label: 'Disable WholeStageCodegen in Spark to reduce CPU cache pressure',
                      detail: 'Reverts to slow Volcano virtual dispatch per row.',
                    },
                  ]}
                  correctId="a"
                  explanation="120 GB compressed Parquet (~420 GB raw, <120 GB after column pruning) plus a 400 MB lookup table easily fits inside a single modern scale-up VM running DuckDB or Polars. Eliminating network shuffle and JVM/cluster overhead typically cuts runtime from 6 minutes to ~15–30 seconds at a fraction of the cost."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the distinction between <strong>JVM Heap OOM</strong> (<code>java.lang.OutOfMemoryError</code>) and <strong>Kubernetes/YARN Container OOMKill (Exit Code 137)</strong>: Tungsten off-heap buffers, Netty direct shuffle buffers, and PySpark/Arrow worker processes live <em>outside</em> the JVM heap inside <code>spark.executor.memoryOverhead</code>. Increasing <code>spark.executor.memory</code> without raising <code>memoryOverhead</code> actually leaves less room for off-heap buffers on a fixed-RAM node!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
