import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function MapReduceVsDagSvg() {
  return (
    <svg
      viewBox="0 0 820 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of MapReduce HDFS disk-barrier shuffle across two jobs versus Spark in-memory pipelined DAG stages"
    >
      <defs>
        <marker id="mrArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dagArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top lane: MapReduce */}
      <rect x="14" y="12" width="792" height="114" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Legacy MapReduce: Synchronous Disk + 3× HDFS Replication Barriers Between Every Step
      </text>

      <rect x="28" y="46" width="124" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="90" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Map 1 (Filter)</text>
      <text x="90" y="86" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Spill local disk</text>
      <text x="90" y="99" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Sort + Partition</text>

      <line x1="152" y1="78" x2="188" y2="78" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#mrArr)" />

      <rect x="192" y="46" width="130" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="257" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Reduce 1</text>
      <text x="257" y="86" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">HTTP fetch + merge</text>
      <text x="257" y="99" textAnchor="middle" fontSize="8.2" fill="var(--danger)">Write HDFS (3× rep)</text>

      <line x1="322" y1="78" x2="366" y2="78" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#mrArr)" />
      <text x="344" y="68" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">BARRIER</text>

      <rect x="370" y="46" width="136" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="438" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Map 2 (Re-read)</text>
      <text x="438" y="86" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Deserialize HDFS</text>
      <text x="438" y="99" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Re-sort + spill</text>

      <line x1="506" y1="78" x2="544" y2="78" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#mrArr)" />

      <rect x="548" y="46" width="242" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="669" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Reduce 2 → Final HDFS Output</text>
      <text x="669" y="86" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Every chained operator pays 2× SerDe + 3× Disk +</text>
      <text x="669" y="99" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">JVM cold-start latency (~20–60s per job)</text>

      {/* Bottom lane: Spark DAG */}
      <rect x="14" y="142" width="792" height="114" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="28" y="162" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Distributed DAG (Spark): Narrow Transforms Pipelined in RAM; Shuffle Only at Wide Boundaries
      </text>

      <rect x="28" y="176" width="276" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="166" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Stage 1 (Pipelined Narrow Operators)
      </text>
      <text x="166" y="214" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Scan(Parquet) → Filter → Project → PartialAgg
      </text>
      <text x="166" y="229" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Fused into 1 CPU loop in RAM; zero intermediate disk!
      </text>

      <line x1="304" y1="208" x2="404" y2="208" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dagArr)" />
      <text x="354" y="195" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">Wide Exchange</text>
      <text x="354" y="224" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Pre-aggregated!</text>

      <rect x="408" y="176" width="382" height="64" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="599" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Stage 2 (Fetch Shuffle Blocks → Final Reduce / Write)
      </text>
      <text x="599" y="214" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ShuffleRead → FinalAgg / Join → Output
      </text>
      <text x="599" y="229" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Persistent executor JVMs + Tungsten off-heap binary memory + Lineage recovery
      </text>
    </svg>
  );
}

function NarrowVsWideDepsSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Narrow dependency 1-to-1 partition pipeline versus Wide dependency all-to-all shuffle boundary"
    >
      {/* Left: Narrow */}
      <rect x="14" y="12" width="384" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="206" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Narrow Dependency (Pipelined Stage)
      </text>
      <text x="206" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        map / filter / project / map-side partial agg
      </text>

      {[0, 1, 2].map((i) => {
        const y = 70 + i * 44;
        return (
          <g key={i}>
            <rect x="38" y={y} width="102" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="89" y={y + 19} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
              Part P{i}
            </text>
            <line x1="140" y1={y + 15} x2="256" y2={y + 15} stroke="var(--ok)" strokeWidth="1.8" />
            <rect x="258" y={y} width="116" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
            <text x="316" y={y + 19} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
              Out P{i} (Same Core)
            </text>
          </g>
        );
      })}

      {/* Right: Wide */}
      <rect x="422" y="12" width="384" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="614" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Wide Dependency (Shuffle Stage Boundary)
      </text>
      <text x="614" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        GROUP BY / JOIN / repartition (all-to-all M×R)
      </text>

      {[0, 1, 2].map((i) => {
        const y1 = 70 + i * 44;
        return (
          <g key={i}>
            <rect x="444" y={y1} width="96" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="492" y={y1 + 19} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
              Map P{i}
            </text>
            {[0, 1, 2].map((j) => {
              const y2 = 70 + j * 44;
              return (
                <line
                  key={j}
                  x1="540"
                  y1={y1 + 15}
                  x2="672"
                  y2={y2 + 15}
                  stroke={i === j ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={i === j ? '1.6' : '1.1'}
                  strokeDasharray={i === j ? undefined : '4 3'}
                />
              );
            })}
            <rect x="674" y={y1} width="110" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
            <text x="729" y={y1 + 19} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
              Red hash={i}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const batchFoundationsAndShuffleTopic: Topic = {
  id: 'batch-foundations-and-shuffle',
  number: '4.1',
  title: 'From MapReduce Disk Barriers to Shuffle Physics',
  summary:
    'Why synchronous HDFS barriers crushed multi-step batch pipelines, how narrow vs. wide DAG dependencies partition work, and the formal cost bounds of shuffle vs. broadcast and memory spill.',
  status: 'ready',
  sections: [
    {
      id: 'mapreduce-vs-dag-intuition',
      number: '4.1.1',
      title: 'MapReduce Disk-Barrier Bottlenecks vs. In-Memory DAGs',
      depth: 'concept',
      summary:
        'Trace a 4-row aggregation across MapReduce vs. a pipelined DAG to see where 3× replication and serialization barriers waste 90% of wall time.',
      terms: ['MapReduce', 'shuffle barrier', 'narrow dependency', 'wide dependency', 'DAG', 'lineage'],
      slides: [
        {
          id: 'four-row-worked-example',
          title: 'First Principles: Tracing a 4-Row Revenue Aggregation',
          subtitle: 'What actually happens to bytes when you group 4 clickstream rows by country and filter revenue > $50.',
          tag: 'Worked Intuition',
          fragments: 2,
          takeaway:
            'Moving compute to data only helps until a wide shuffle forces every partition to exchange keys across the network and disk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tiny Input Dataset (2 Partitions, 4 Rows)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="mono" style={{ fontSize: '0.8rem', minWidth: 0 }}>
                    <strong>Partition 0:</strong><br />
                    (US, $120), (DE, $40)
                  </div>
                  <div className="mono" style={{ fontSize: '0.8rem', minWidth: 0 }}>
                    <strong>Partition 1:</strong><br />
                    (US, $80), (JP, $90)
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Step 1 — Map-Side Filter + Partial Combine (Zero Network)
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Query: <code>SELECT country, SUM(rev) FROM events GROUP BY country HAVING SUM(rev) &gt; 50</code>
                    <br />
                    Each worker filters/combines locally first: Partition 0 emits <code>(US, 120), (DE, 40)</code>; Partition 1 emits <code>(US, 80), (JP, 90)</code>.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Step 2 — Shuffle Partitioning by hash(country) mod 2
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <code>hash(US) % 2 = 0</code> pulls <code>(US, 120)</code> and <code>(US, 80)</code> to Reducer 0 → <code>(US, 200)</code>.
                    <br />
                    <code>hash(DE) % 2 = 1</code> &amp; <code>hash(JP) % 2 = 1</code> move to Reducer 1 → <code>DE=40 (dropped)</code>, <code>JP=90</code>.
                    <br />
                    <strong>The Bottleneck:</strong> In MapReduce, adding a second <code>ORDER BY</code> or <code>JOIN</code> writes those outputs to <strong>3× replicated HDFS</strong> before the next job can even read them!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every distributed batch engine solves one physical problem: raw rows arrive partitioned arbitrarily (by ingestion time or file size), whereas joins and aggregations require all rows sharing the same <strong>grouping key</strong> to meet at the same CPU core.
              </p>
              <p>
                In classic Hadoop MapReduce (2004–2012), each Map→Reduce pair was an isolated OS/JVM job. Chaining a filter, a group-by, and a join meant running three separate MapReduce jobs separated by synchronous writes to the Hadoop Distributed File System (HDFS), each replicating every intermediate byte across three racks.
              </p>
              <Callout kind="invariant" title="Network &amp; Disk Dominate CPU in Naive Shuffle">
                Serializing a JVM object to disk, replicating it 3× across top-of-rack switches, and re-parsing it in a fresh JVM costs orders of magnitude more time than the actual <code>SUM()</code> arithmetic in CPU registers.
              </Callout>
            </>
          ),
        },
        {
          id: 'mapreduce-vs-dag-diagram',
          title: 'MapReduce Disk Barriers vs. Pipelined Execution DAGs',
          subtitle: 'Why Spark eliminated HDFS replication between stages while keeping fault tolerance via lineage.',
          tag: 'Architecture Shift',
          takeaway:
            'A DAG scheduler collapses chains of narrow operators into one fused RAM loop and writes shuffle buffers only once at wide stage boundaries.',
          visual: <MapReduceVsDagSvg />,
          notes: (
            <>
              <p>
                Walk through the two-lane diagram from top to bottom. In Lane 1 (red, legacy MapReduce), every single
                operator pair forces a synchronous <strong>barrier</strong> that serializes rows, spills to local disk,
                and writes 3× replicated files to HDFS before the next step can even launch a fresh JVM.
              </p>
              <p>
                In Lane 2 (green, Spark DAG), all <strong>narrow</strong> operators (<code>Scan → Filter → Project → PartialAgg</code>)
                fuse into one fast CPU loop inside RAM and only cross the network once at the{' '}
                <strong>Wide Exchange</strong> arrow. Fault tolerance no longer requires replicating intermediate state
                3× to HDFS: Spark records the deterministic <strong>lineage graph</strong> (partition transformation
                recipe). If an executor dies mid-stage, only the lost partitions are recomputed from upstream shuffle or
                source Parquet files.
              </p>
              <Callout kind="production" title="Myth Check: Spark Still Writes Shuffle to Disk">
                &ldquo;In-memory&rdquo; does not mean zero disk I/O during shuffles. By default, Spark map tasks spill and materialize sorted shuffle index/data files to local executor NVMe/SSD so reducers can fetch them asynchronously and survive downstream task retries.
              </Callout>
            </>
          ),
        },
        {
          id: 'narrow-vs-wide-deps',
          title: 'Narrow vs. Wide Dependencies: Defining Stage Boundaries',
          subtitle: 'The single graph property that decides whether work stays CPU-local or triggers an all-to-all M×R shuffle.',
          tag: 'DAG Semantics',
          takeaway:
            'Narrow dependencies allow pipelining in a single stage; wide dependencies force a shuffle barrier and a new stage.',
          visual: <NarrowVsWideDepsSvg />,
          notes: (
            <>
              <p>
                Spark’s DAGScheduler splits the logical operator tree into physical <strong>Stages</strong> solely by checking dependency cardinality:
              </p>
              <ul>
                <li>
                  <strong>Narrow Dependency:</strong> Each parent partition is consumed by <em>at most one</em> child partition (1-to-1). Examples: <code>WHERE</code> filters, <code>SELECT</code> projections, <code>UNION ALL</code>, and map-side pre-aggregation. Multiple narrow operators fuse into one stage with zero network traffic.
                </li>
                <li>
                  <strong>Wide Dependency:</strong> Multiple child partitions depend on each parent partition (all-to-all, <em>M</em> mappers × <em>R</em> reducers). Examples: <code>GROUP BY</code>, <code>JOIN</code> (unless broadcast or pre-bucketed), <code>DISTINCT</code>, and <code>ORDER BY</code> (range-partitioned). A wide dependency is a mandatory <strong>ShuffleMapStage</strong> boundary.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'shuffle-cost-models-and-spill',
      number: '4.1.2',
      title: 'Formal Cost Models: Shuffle vs. Broadcast & Spill Bounds',
      depth: 'mechanism',
      summary:
        'Derive the exact network crossover point between Sort-Merge Shuffle and Broadcast Hash Join, plus the M×R small-file I/O explosion and memory-spill equations.',
      terms: ['Sort-Merge Join', 'Broadcast Hash Join', 'bisection bandwidth', 'M×R shuffle files', 'execution memory'],
      slides: [
        {
          id: 'shuffle-vs-broadcast-derivation',
          title: 'Derivation: Shuffle vs. Broadcast Network Crossover',
          subtitle: 'When does shipping the small table to every executor beat shuffling both tables across the cluster?',
          tag: 'Cost Model',
          takeaway:
            'Broadcast beats Shuffle whenever B · P < N + B (for P executors, fact size N, build-side size B), ignoring skewness.',
          visual: (
            <Derivation
              title="Network Transfer Cost: Shuffle-Hash / Sort-Merge vs. Broadcast Join"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define Cluster & Table Sizes',
                  tex: 'N = \\text{fact bytes}, \\quad B = \\text{dimension bytes}, \\quad P = \\text{executor count}',
                  note: 'Assume N ≫ B (e.g., 2 TB fact events joined with a 200 MB users table across P = 32 executors).',
                },
                {
                  label: 'Two-Sided Shuffle Cost (Sort-Merge Join)',
                  tex: 'C_{\\text{shuffle}} \\approx (1 - \\tfrac{1}{P})(N + B) \\approx N + B',
                  note: 'With uniform hashing across P executors, roughly (P-1)/P of both tables crosses the network.',
                },
                {
                  label: 'Broadcast Hash Join Cost (Driver/Torrent → P Executors)',
                  tex: 'C_{\\text{broadcast}} = P \\cdot B',
                  note: 'The large fact table N stays completely stationary (0 network bytes)! Only B is replicated to each of P executors.',
                },
                {
                  label: 'Crossover Threshold',
                  tex: 'P \\cdot B < N + B \\iff B < \\frac{N}{P - 1}',
                  note: 'Subject to memory constraint: B_expanded + overhead < M_exec (executor execution RAM) so the local hash table never OOMs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Even when <span className="mono">P · B &lt; N</span>, broadcast join has two hard physical limits:
              </p>
              <ol>
                <li>
                  <strong>Driver &amp; Executor Memory Bound:</strong> In Spark, the driver collects the entire broadcast relation over RPC before distributing it via BitTorrent-like blocks. A 4 GB compressed table can expand to 15+ GB of deserialized hash entries, triggering driver OOM or executor GC thrashing.
                </li>
                <li>
                  <strong>Skew Immunity:</strong> The hidden superpower of Broadcast Hash Join is <strong>complete immunity to key skew</strong>. Because the fact table is never hash-shuffled, a hot key accounting for 40% of rows stays distributed across its original Parquet splits!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'mr-files-and-spill-metrics',
          title: 'The M × R Shuffle Explosion & Memory Spill Cliff',
          subtitle: 'Why 10,000 mappers × 2,000 reducers breaks local disks, and how unified memory splits Storage vs. Execution.',
          tag: 'Scaling Limits',
          takeaway:
            'Sort-based shuffle turns M × R random files into M sequential data+index pairs, but undersized execution RAM triggers exponential external merge-sort spill.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Shuffle I/O Amplification Across Strategies (2 TB Fact, 2,000 Map × 1,000 Reduce)"
                defaultScale="log"
                items={[
                  {
                    label: 'Hash Shuffle (Legacy Spark 1.x)',
                    sublabel: '2,000 × 1,000 = 2,000,000 tiny random open files on local disk',
                    value: 2000000,
                    displayValue: '2.0M files (inode/seek cliff)',
                    tone: 'danger',
                  },
                  {
                    label: 'Sort Shuffle (Spark Standard)',
                    sublabel: '1 sorted data file + 1 offset index file per map task',
                    value: 4000,
                    displayValue: '4,000 files (random read on fetch)',
                    tone: 'warn',
                  },
                  {
                    label: 'Remote Push Shuffle (Celeborn)',
                    sublabel: 'Merged sequentially by reducer partition on remote NVMe/RAM',
                    value: 1000,
                    displayValue: '1,000 sequential partition files',
                    tone: 'ok',
                  },
                  {
                    label: 'Single-Node Vectorized (if fits)',
                    sublabel: 'DuckDB/Polars in-RAM morsel hash table',
                    value: 1,
                    displayValue: '0 network shuffle files',
                    tone: 'teal',
                  },
                ]}
              />

              <div className="panel-box">
                <div className="panel-box-title">Spark Unified Memory Equation (Per Executor JVM)</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  <code>Usable = (Heap - 300 MB) × spark.memory.fraction (default 0.6)</code>
                  <br />
                  When a task’s sort/aggregation buffer exceeds its dynamic share (<code>Usable / activeTasks</code>), Spark freezes the <code>AppendOnlyMap</code>, sorts it in RAM, and spills a serialized partition run to local SSD — paying an extra <strong>SerDe + Compression + Disk Write + Merge Read</strong> cycle.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Early Spark used <strong>Hash-Based Shuffle</strong>, opening <code>R</code> file descriptors per mapper concurrently — creating <span className="mono">M × R = 2,000,000</span> tiny files and exhausting OS file descriptors and page-cache buffers.
              </p>
              <p>
                Modern Spark defaults to <strong>Sort-Based Shuffle</strong>: each mapper buffers records up to its execution memory budget, sorts by <code>partitionId</code>, and writes <strong>one data file + one index file</strong>. While that fixes mapper-side file count, reducers must still perform <span className="mono">M</span> tiny random disk reads across all executor nodes — a classic HDD/EBS IOPS cliff that disaggregated remote shuffle (Section 4.2.3) eliminates.
              </p>
            </>
          ),
        },
        {
          id: 'check-shuffle-vs-broadcast',
          title: 'Retrieval Check: Shuffle Crossover & Skew Resilience',
          subtitle: 'Predict the behavior of a skewed join under Spark defaults.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Fact table `clicks` = 800 GB Parquet (10% of rows have `user_id = NULL` or bot ID). Dimension table `campaigns` = 45 MB post-filter Parquet (~180 MB expanded in JVM). Cluster = 20 executors (32 GB each). `spark.sql.autoBroadcastJoinThreshold` = 10 MB (default), AQE = OFF."
              prompt="What happens at runtime if you run `clicks JOIN campaigns ON clicks.campaign_id = campaigns.id` without raising the broadcast threshold or enabling AQE?"
              options={[
                {
                  id: 'a',
                  label: 'Spark automatically broadcasts `campaigns` because 45 MB fits in 32 GB RAM',
                  detail: 'Optimizer always overrides static thresholds using executor heap size.',
                },
                {
                  id: 'b',
                  label: 'Spark chooses Sort-Merge Join, shuffling 800 GB and stalling on a single straggler partition',
                  detail: '45 MB > 10 MB static threshold; skewed `campaign_id` concentrates 10% of rows onto 1 reducer.',
                },
                {
                  id: 'c',
                  label: 'Spark drops rows with skewed keys automatically to prevent OOM',
                  detail: 'Engines discard hot keys unless `SKEW` hints are passed.',
                },
                {
                  id: 'd',
                  label: 'The query runs as a narrow dependency with zero network transfer',
                  detail: 'Both tables share identical file splits on S3.',
                },
              ]}
              correctId="b"
              explanation="With AQE disabled and the default 10 MB static broadcast threshold, Catalyst rejects BroadcastHashJoin for the 45 MB table and emits a SortMergeJoin. All 800 GB of `clicks` is shuffled across the network, and the single partition receiving the 10% skewed key suffers severe disk spill or OOM."
            />
          ),
          notes: (
            <>
              <p>
                Notice why 45 MB looks tiny to a human yet exceeds Spark’s conservative 10 MB default: static planning sees raw estimated file stats before runtime decompression/filtering. Raising <code>autoBroadcastJoinThreshold</code> or enabling AQE turns this 20-minute straggler job into a 15-second broadcast scan.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
