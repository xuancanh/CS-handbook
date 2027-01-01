import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MetricChart } from '@/primitives';

function SkewStragglerSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Spark or Trino hash shuffle sending 999 balanced tasks in 8 seconds while Task 773 hits a NULL hot key and stalls the barrier stage for 4 hours"
    >
      {/* Left: Stage Barrier */}
      <rect x="14" y="14" width="446" height="218" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="237" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Hash Shuffle Stage (999 Fast Tasks + 1 Straggler)
      </text>

      {/* Task bars */}
      <text x="28" y="64" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Task 000</text>
      <rect x="92" y="53" width="38" height="14" rx="3" fill="var(--ok)" />
      <text x="138" y="64" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">8s (idle 3h 59m)</text>

      <text x="28" y="88" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Task 001</text>
      <rect x="92" y="77" width="42" height="14" rx="3" fill="var(--ok)" />
      <text x="142" y="88" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">9s (idle 3h 59m)</text>

      <text x="28" y="112" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">Task 773</text>
      <rect x="92" y="101" width="340" height="16" rx="3" fill="var(--danger)" />
      <text x="262" y="113" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        4h 02m · hash(NULL) = 68% of 10 TB!
      </text>

      <text x="28" y="138" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Task 999</text>
      <rect x="92" y="127" width="36" height="14" rx="3" fill="var(--ok)" />
      <text x="136" y="138" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">8s (idle 3h 59m)</text>

      <line x1="432" y1="46" x2="432" y2="152" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="424" y="166" textAnchor="end" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Stage Barrier: next stage cannot start until Task 773 finishes!
      </text>

      <rect x="28" y="178" width="416" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="236" y="195" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        99.9% of executors burn idle EC2 billing while Task 773 spills 6.8 TB to EBS disk or hits OOMKilled.
      </text>
      <text x="236" y="209" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Notice: Adding 10x more executors does NOT speed up hash(NULL)!
      </text>

      {/* Right: Remedies */}
      <rect x="476" y="14" width="330" height="218" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="641" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Skew Mitigation Arsenal
      </text>

      <rect x="490" y="50" width="302" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="504" y="68" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        A. Filter / Isolate Hot Keys + Broadcast
      </text>
      <text x="504" y="84" fontSize="7.8" fill="var(--text-secondary)">
        Split NULL / sentinel keys from hash join; broadcast small side.
      </text>

      <rect x="490" y="108" width="302" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="504" y="126" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        B. Key Salting (rand() % K + Explode)
      </text>
      <text x="504" y="142" fontSize="7.8" fill="var(--text-secondary)">
        Fan out hot key across K tasks; 2-stage group-by for aggs.
      </text>

      <rect x="490" y="168" width="302" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="504" y="186" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        C. Spark AQE Skew-Join Splitting
      </text>
      <text x="504" y="202" fontSize="7.8" fill="var(--text-secondary)">
        Runtime coalescing + splitting partitions &gt; factor × median.
      </text>
    </svg>
  );
}

export const skewAndCompactionTopic: Topic = {
  id: 'skew-and-compaction',
  number: '9.1',
  title: 'Data Skew, Straggler Mitigation & Compaction Pruning Cliffs',
  summary:
    'Analyze Zipfian key skew and stage-barrier Amdahl bounds, master isolated skew broadcast, deterministic key salting, and Spark AQE skew-join splitting, and eliminate small-file metadata bottlenecks and non-sargable partition-pruning cliffs.',
  status: 'ready',
  sections: [
    {
      id: 'stragglers-and-data-skew',
      number: '9.1.1',
      title: 'Straggler Tasks, Zipfian Skew & Stage Barrier Bounds',
      depth: 'concept',
      summary:
        'Why adding 1,000 more cluster nodes fails to accelerate a skewed hash join or aggregation, and how sentinel keys (NULL, -1, anonymous) trigger catastrophic disk spill.',
      prerequisites: ['Chapters 4 & 6 (Spark Shuffle/AQE, Trino MPP, Lakehouse Partitioning)'],
      terms: ['data skew', 'straggler task', 'stage barrier', 'Zipfian distribution', 'sentinel key'],
      slides: [
        {
          id: 'what-is-data-skew-primer',
          title: 'Basics: What Are Data Skew, Stragglers & Stage Barriers?',
          subtitle: 'Before reading the cluster timeline, see how one sentinel key like NULL turns 1,000 workers into 1 bottleneck.',
          tag: 'Basics & Vocabulary',
          takeaway: 'In distributed shuffles, identical keys always hash to the same worker; one giant sentinel key creates a straggler task that stalls the entire stage barrier.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core Skew Vocabulary</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Data Skew (Zipfian Distribution):</strong> An uneven 80/20 power-law key distribution where a few keys hold most of the rows.</li>
                  <li><strong>Sentinel Key:</strong> A placeholder value (like <code>NULL</code>, <code>-1</code>, or <code>&quot;anonymous&quot;</code>) shared by millions of unrelated events.</li>
                  <li><strong>Straggler Task &amp; Stage Barrier:</strong> One overloaded task taking hours while 999 sibling tasks sit idle at the stage barrier waiting to advance.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Tiny 100-Row Hash Example (4 Workers)</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  Rule: reducer = hash(user_id) % 4<br />
                  40 rows have user_id = NULL → ALL go to Worker 2!<br /><br />
                  Worker 0: 20 rows (finishes in 1s)<br />
                  Worker 1: 20 rows (finishes in 1s)<br />
                  Worker 2: 40 + 20 = <strong>60 rows</strong> (spills / OOMs!)<br />
                  Worker 3: 0 rows (idle!)
                </div>
              </div>
            </div>
          ),
          terms: ['data skew', 'straggler task', 'stage barrier', 'Zipfian distribution', 'sentinel key'],
          notes: (
            <>
              <p>
                Start on the right card to see why distributed joins stall: every hash shuffle sends identical keys to
                the exact same reducer so matching rows can meet. When 40% of clickstream rows share a sentinel key like{' '}
                <code>user_id = NULL</code>, Worker 2 gets overwhelmed while Workers 0, 1, and 3 finish early and wait.
              </p>
              <p>
                Now look at the vocabulary on the left card: that waiting point is called a <strong>stage barrier</strong>,
                and the slow worker is a <strong>straggler task</strong>. Adding more machines to the cluster does
                nothing because every <code>NULL</code> still hashes to the exact same single task!
              </p>
            </>
          ),
        },
        {
          id: 'skew-first-principles',
          title: 'First Principles: The 999/1000 Straggler Illusion',
          subtitle: 'Why a 1,000-node Spark or Trino stage is bounded strictly by its single heaviest hash bucket.',
          tag: 'First Principles',
          takeaway: 'In a shuffle stage, wall-clock duration equals max(T_i), not mean(T_i); a single unsplit hot key turns linear horizontal scaling into 1x serial execution.',
          visual: <SkewStragglerSvg />,
          terms: ['straggler', 'stage barrier', 'hash(NULL)', 'disk spill'],
          notes: (
            <>
              <p>
                Walk across the two panels of the diagram above. On the left, look at the horizontal bars: Tasks 000, 001,
                and 999 finish in 8–9 seconds, then sit idle for nearly 4 hours because Task 773 caught{' '}
                <code>hash(NULL)</code> (68% of the 10 TB shuffle) and cannot pass the red dashed stage barrier until it
                spills 6.8 TB or crashes with <code>ExecutorLostFailure (OOMKilled)</code>.
              </p>
              <p>
                On the right are the three remedies we implement on the next slides: (A) filter/split sentinel keys into a
                zero-shuffle broadcast join, (B) salt hot keys across <code>K</code> buckets, or (C) let Spark AQE split
                oversized shuffle blocks dynamically at runtime.
              </p>
              <Callout kind="invariant" title="Adding Nodes Never Fixes Key Skew">
                If 40% of your rows share a single key, scaling from 50 executors to 5,000 executors keeps that 40% on
                the exact same single CPU thread—and wastes 100x more idle cluster dollars waiting at the stage barrier!
              </Callout>
            </>
          ),
        },
        {
          id: 'skew-math-bound',
          title: 'Formal Scaling Bound Under Zipfian Skew',
          subtitle: 'Quantifying why tail skew dominates stage completion time and cluster utilization.',
          tag: 'Formal Theory',
          visual: (
            <Derivation
              title="Stage Barrier Latency & Utilization Under Skew"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Total Work Across P Shuffle Partitions',
                  tex: 'W = \\sum_{i=0}^{P-1} w_i, \\quad \\bar{w} = \\frac{W}{P}',
                  note: 'Uniform shuffles achieve w_i ≈ W/P, giving ideal P-way parallel speedup.',
                },
                {
                  label: '2. Zipfian / Hot-Key Fraction α',
                  tex: 'w_{\\text{max}} \\ge \\alpha W \\implies T_{\\text{stage}}(P) = \\max_{i} T(w_i) \\ge T(\\alpha W)',
                  note: 'If one key accounts for α = 0.40 of all input bytes, stage runtime can NEVER drop below 40% of single-threaded runtime regardless of P → ∞.',
                },
                {
                  label: '3. Cluster Efficiency Loss',
                  tex: '\\eta_{\\text{cluster}} = \\frac{\\sum_{i=0}^{P-1} w_i}{P \\cdot w_{\\text{max}}} = \\frac{1}{P \\cdot (w_{\\text{max}} / W)} \\le \\frac{1}{\\alpha P}',
                  note: 'At α = 0.40 and P = 200 cores, cluster utilization drops below η ≤ 1 / (0.4 × 200) = 1.25%—98.75% of paid cores sit idle!',
                },
              ]}
            />
          ),
          terms: ['Zipfian skew', 'stage latency bound', 'cluster utilization'],
          notes: (
            <p>
              This mathematical bound explains why Staff engineers always inspect the Spark UI{' '}
              <strong>Shuffle Read Size / Records (Min / Median / Max)</strong> percentiles first during any slow-job
              investigation: if Median is <code>12 MB</code> and Max is <code>48 GB</code>, tuning GC or adding nodes is
              futile until you break up <code>w_max</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'skew-mitigation-playbook',
      number: '9.1.2',
      title: 'Skew Mitigation Playbook: Isolation, Key Salting & Spark AQE',
      depth: 'mechanism',
      summary:
        'Master the three production techniques to break skewed keys: isolated skew broadcast, deterministic key salting (+ 2-phase aggregation), and Spark AQE runtime skew-join splitting.',
      terms: ['key salting', '2-phase aggregation', 'AQE skewJoin', 'skewedPartitionThresholdInBytes', 'broadcast join'],
      slides: [
        {
          id: 'skew-mitigation-intuition',
          title: 'Basics: How Key Salting & 2-Phase Aggregation Break Skew',
          subtitle: 'Trace a 4-row hot-key sum on paper before inspecting the SQL/PySpark implementations.',
          tag: 'Basics & Worked Trace',
          takeaway: 'Key salting spreads one hot key across K buckets (K× parallelism) and merges partial results in a tiny second stage.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>2-Phase Salted Aggregation (4 Rows)</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  Input: (acme, $10), (acme, $20), (acme, $30), (acme, $40)<br /><br />
                  <strong>Phase 1 (Add salt 0 or 1):</strong><br />
                  Bucket (acme, 0): $10 + $30 = $40 (Worker A)<br />
                  Bucket (acme, 1): $20 + $40 = $60 (Worker B)<br /><br />
                  <strong>Phase 2 (Drop salt &amp; sum partials):</strong><br />
                  acme: $40 + $60 = <strong>$100</strong> (2 rows shuffled instead of 4!)
                </div>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Choosing the Right Mitigation</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Spark AQE Skew-Join:</strong> Best zero-code default for inner/left shuffle joins when one side has oversized shuffle partitions.</li>
                  <li><strong>Key Salting (2-Phase):</strong> Required for skewed <code>GROUP BY</code>, <code>COUNT(DISTINCT)</code>, or window partitions where AQE skewJoin doesn’t fire.</li>
                  <li><strong>Isolated Hot-Key Split + Broadcast:</strong> Filter out known hot keys (<code>NULL</code>, top bots) and join them separately via Broadcast Join without shuffling!</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['key salting', '2-phase aggregation', 'AQE skewJoin', 'broadcast join'],
          notes: (
            <>
              <p>
                Walk through the 4-row math on the left card: normally, all four <code>acme</code> rows hit one worker.
                By appending a random salt <code>0</code> or <code>1</code>, Phase 1 spreads <code>acme</code> across two
                workers (or 16 workers in production!) to compute partial sums, and Phase 2 sums just those 16 tiny
                numbers.
              </p>
              <p>
                On the right card, note when to pick each tool: let Spark AQE handle standard join skew automatically,
                reach for 2-phase salting on skewed aggregations, and split out known sentinel keys (<code>NULL</code>)
                into a separate broadcast path.
              </p>
            </>
          ),
        },
        {
          id: 'skew-playbook-code',
          title: 'Code Walkthrough: Key Salting vs. Isolated Skew vs. Spark AQE',
          subtitle: 'Implementing deterministic skew elimination in SQL/PySpark when AQE alone cannot solve aggregations or outer joins.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Three Production Skew-Busting Patterns in PySpark / SQL"
              filename="skew_mitigation.sql"
              language="sql"
              code={`-- 1. Spark AQE Automatic Skew-Join (works great for inner/left shuffle joins)
SET spark.sql.adaptive.enabled = true;
SET spark.sql.adaptive.skewJoin.enabled = true;
SET spark.sql.adaptive.skewJoin.skewedPartitionFactor = 5;
SET spark.sql.adaptive.skewJoin.skewedPartitionThresholdInBytes = 256MB;

-- 2. Two-Stage Salted Aggregation (when GROUP BY key has massive skew)
WITH salted AS (
  SELECT user_id, CAST(FLOOR(RAND() * 16) AS INT) AS salt, amount_cents
  FROM raw_events
),
partial_agg AS (
  SELECT user_id, salt, SUM(amount_cents) AS sub_sum
  FROM salted GROUP BY user_id, salt          -- spreads hot key over 16 tasks!
)
SELECT user_id, SUM(sub_sum) AS total_cents
FROM partial_agg GROUP BY user_id;

-- 3. Isolated Hot-Key Split + Broadcast (when NULL or top-5 keys dominate join)
SELECT e.*, u.tier
FROM raw_events e LEFT JOIN users u ON e.user_id = u.user_id
WHERE e.user_id IS NOT NULL AND e.user_id NOT IN ('bot_01', 'anon')
UNION ALL
SELECT e.*, /*+ BROADCAST(hot_u) */ hot_u.tier
FROM raw_events e LEFT JOIN (SELECT * FROM users WHERE user_id IN ('bot_01', 'anon')) hot_u
  ON e.user_id = hot_u.user_id
WHERE e.user_id IS NULL OR e.user_id IN ('bot_01', 'anon');`}
              steps={[
                {
                  title: 'Spark AQE Runtime Skew Join',
                  lines: [2, 3, 4, 5],
                  tag: 'Zero-Code Mitigation',
                  explanation:
                    'After the map stage finishes, AQE inspects exact shuffle block byte sizes. Any partition exceeding max(256MB, 5 × medianPartitionSize) is split into sub-splits and paired with matching splits from the other join side.',
                },
                {
                  title: 'Two-Phase Salted Aggregation',
                  lines: [8, 9, 10, 11, 12, 13, 14, 15, 16],
                  tag: 'GROUP BY Skew',
                  explanation:
                    'When partial map-side combine cannot shrink a high-cardinality DISTINCT or complex UDAF (like COLLECT_LIST or PERCENTILE), salting with 0..15 distributes one hot key across 16 reducers, then sums/merges the 16 partials.',
                },
                {
                  title: 'Isolated Hot-Key Broadcast',
                  lines: [19, 20, 21, 22, 23, 24, 25],
                  tag: 'Join Skew',
                  explanation:
                    'Even better than replicating the whole dimension table K× via salting: route the 99% non-skewed keys through a normal fast hash join, and route ONLY the hot/NULL keys through a zero-shuffle Broadcast Join (or direct NULL bypass).',
                },
              ]}
            />
          ),
          terms: ['skewedPartitionFactor', 'two-phase salting', 'broadcast split'],
          notes: (
            <>
              <p>
                Walk down the 3 highlighted patterns in the code above: Pattern 1 (lines 2–5) turns on AQE so Spark splits
                any join shuffle partition exceeding <code>max(256 MB, 5 × median)</code> automatically; Pattern 2 (lines
                8–16) salts a skewed <code>GROUP BY</code> across 16 buckets; and Pattern 3 (lines 19–25) isolates
                sentinel/bot keys into a small broadcast branch so the 99% clean keys never pay salting overhead.
              </p>
              <Callout kind="pitfall" title="Where Spark AQE Skew Join Does NOT Trigger">
                Spark AQE’s <code>skewJoin</code> optimization does <strong>not</strong> fix: (1) <code>GROUP BY</code>{' '}
                skew with non-associative/memory-heavy aggregations like <code>COUNT(DISTINCT ...)</code> or{' '}
                <code>COLLECT_SET</code> (use 2-phase salting!), (2) <code>FULL OUTER JOIN</code> or skew on the
                right side of a <code>LEFT OUTER JOIN</code> in older Spark versions, or (3) skewed <code>Window</code>{' '}
                functions (<code>PARTITION BY hot_key</code>). Always verify the Spark SQL DAG UI for the{' '}
                <code>AQEShuffleRead (skewed)</code> label!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-skew-mitigation',
          title: 'Retrieval Check: Fixing Skewed COUNT(DISTINCT) & Joins',
          subtitle: 'Why enabling AQE skewJoin still left a nightly aggregation straggling for 3 hours.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Spark 3.5 SQL job computes SELECT merchant_id, COUNT(DISTINCT device_id) FROM clicks GROUP BY merchant_id. AQE skewJoin is enabled (skewJoin.enabled=true). One massive marketplace merchant accounts for 52% of all clicks, causing 1 reducer task to spill 180 GB and run for 3 hours while 999 tasks finish in 12 seconds."
              prompt="Why did AQE skewJoin NOT help, and what is the clean fix?"
              options={[
                {
                  id: 'a',
                  label: 'AQE skewJoin only splits partitions larger than 1 TB; lowering skewedPartitionThresholdInBytes to 1 MB fixes COUNT(DISTINCT)',
                  detail: 'skewJoin applies to SortMerge/ShuffledHash joins, not GROUP BY aggregations',
                },
                {
                  id: 'b',
                  label: 'AQE skewJoin optimizes binary joins, NOT single-table GROUP BY aggregations—and COUNT(DISTINCT) cannot collapse arbitrarily without exact device sets. Fix: rewrite as a two-phase salted aggregation (GROUP BY merchant_id, salt, device_id → GROUP BY merchant_id, salt → SUM/COUNT across salts, or HyperLogLog sketch partial states)',
                  detail: 'Deduplicating (merchant_id, salt, device_id) distributes the hot merchant across K reducers',
                },
                {
                  id: 'c',
                  label: 'Switching from Parquet to Iceberg V3 Deletion Vectors eliminates GROUP BY shuffle skew automatically',
                  detail: 'Deletion Vectors optimize row deletes on disk, not shuffle key distributions',
                },
                {
                  id: 'd',
                  label: 'Setting spark.sql.shuffle.partitions = 20000 breaks a single merchant_id key across 20,000 reducers automatically',
                  detail: 'Every identical merchant_id still hashes to the exact same single partition',
                },
              ]}
              correctId="b"
              explanation="AQE skewJoin splits skewed join partitions, not GROUP BY reducers. Moreover, COUNT(DISTINCT device_id) on a single hot merchant cannot be split naively without double-counting duplicate devices unless you include device_id in the salted key (or hash(device_id) % K as the salt!). Salting by hash(device_id) % K guarantees identical (merchant_id, device_id) pairs still meet on the same salted reducer so each salt counts disjoint devices—letting Phase 2 simply SUM the K sub-counts!"
            />
          ),
          terms: ['COUNT(DISTINCT)', 'deterministic salt', 'AQE skewJoin scope'],
          notes: (
            <p>
              Look closely at that trick: salting <code>COUNT(DISTINCT device_id)</code> by{' '}
              <code>salt = abs(hash(device_id)) % 32</code> (instead of random!) guarantees that any identical{' '}
              <code>device_id</code> always lands in the same salt bucket, so Phase 1 computes exact{' '}
              <code>COUNT(DISTINCT)</code> per <code>(merchant_id, salt)</code> and Phase 2 just does{' '}
              <code>SUM(sub_cnt)</code>—32x speedup with exact results!
            </p>
          ),
        },
      ],
    },
    {
      id: 'compaction-and-pruning-cliffs',
      number: '9.1.3',
      title: 'Small-File Compaction (Binpack vs. Z-Order vs. Liquid) & Partition-Pruning Cliffs',
      depth: 'internals',
      summary:
        'Compare compaction strategies for streaming-fed lakehouses and uncover the subtle SQL predicate anti-patterns that silently disable partition and min/max pruning.',
      terms: ['small-file problem', 'binpack', 'Z-order', 'Liquid Clustering', 'Hilbert curve', 'sargable predicate'],
      slides: [
        {
          id: 'compaction-strategies-chart',
          title: 'Compaction Evolution: Binpack vs. Z-Order vs. Liquid Clustering',
          subtitle: 'Balancing compaction rewrite cost against multi-column data-skipping efficiency.',
          tag: 'Storage Internals',
          fragments: 2,
          takeaway: 'Binpack fixes S3 metadata overhead; Z-order improves multi-column skipping via full-partition rewrites; Liquid Clustering uses Hilbert curves incrementally with zero partition-rigidity cliffs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Binpack (Size-Based Merge)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Concatenates thousands of tiny 1 MB streaming Parquet files into target 256–512 MB files in linear
                      time (no global shuffle). Eliminates S3 LIST/footer tax, but rows stay unsorted.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Sort / Z-Order Compaction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Interleaves bits of <code>(col_A, col_B)</code> onto a 1D Z-curve so Parquet file/row-group{' '}
                      <code>min/max</code> bounds tighten drastically on both columns. Trade-off: rewrites entire static
                      partitions repeatedly (write amp!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Liquid Clustering (Hilbert)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replaces rigid Hive partitions with incremental <strong>Hilbert space-filling curve</strong>{' '}
                      clustering (Delta/Iceberg). Only unclustered new files get rewritten; clustering keys can evolve
                      without rewriting petabytes!
                    </p>
                  </div>
                </Fragment>
              </div>

              <MetricChart
                title="28.8 GB Streaming Partition: Needle-Query Latency (WHERE dt='2026-03-01' AND user_id=42)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Uncompacted (24,000 × 1.2 MB)',
                    sublabel: '9.8s S3 LIST/footer planning + 3.2s scan',
                    value: 13.0,
                    displayValue: '13.0 s',
                    tone: 'danger',
                  },
                  {
                    label: 'Binpack (112 × 256 MB)',
                    sublabel: '0.12s planning + 2.8s scan (user_id spans files)',
                    value: 2.92,
                    displayValue: '2.9 s',
                    tone: 'warn',
                  },
                  {
                    label: 'Z-Order / Liquid Clustering',
                    sublabel: '0.12s planning + 0.4s scan (96% files pruned via min/max)',
                    value: 0.52,
                    displayValue: '0.5 s',
                    tone: 'ok',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Binpack', 'Z-Order', 'Liquid Clustering', 'Hilbert curve', 'data skipping'],
          notes: (
            <p>
              Notice why <strong>Liquid Clustering</strong> (introduced in Delta Lake 3.x and Iceberg adaptive sorting
              workflows) outperforms classic Hive <code>PARTITIONED BY (dt, country, tenant)</code>: over-partitioning
              by 3 columns creates millions of tiny 50 KB files (the <em>small-file explosion</em>), whereas
              under-partitioning forces full scans. Liquid Clustering keeps file sizes healthy (~256–512 MB) while
              maintaining tight multi-dimensional spatial locality.
            </p>
          ),
        },
        {
          id: 'hidden-partition-pruning-cliff',
          title: 'The Hidden Partition-Pruning Cliff (Non-Sargable Predicates)',
          subtitle: 'One careless function call on a partition column turns a 2-second query into a $4,000 full-petabyte scan.',
          tag: 'Production Pitfall',
          fragments: 1,
          takeaway: 'Never wrap a partition or clustering column in CAST(), DATE(), or arithmetic inside WHERE; keep the column naked on one side of the comparison (sargable) or use Iceberg hidden partitioning.',
          visual: (
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Full Petabyte Scan (Pruning Disabled!)
                  </div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.55rem',
                      borderRadius: 6,
                      background: 'var(--bg-code)',
                      fontSize: '0.76rem',
                      overflowX: 'auto',
                    }}
                  >
{`-- Trap 1: Casting partition key dt (DATE) to STRING
SELECT * FROM prod.events
WHERE CAST(dt AS STRING) LIKE '2026-03-%';

-- Trap 2: Function wrapping clustered timestamp
SELECT * FROM prod.events
WHERE DATE(event_ts) = '2026-03-01';

-- Trap 3: Timezone shift on partition key
WHERE CONVERT_TIMEZONE('UTC', 'EST', dt) = '2026-03-01';`}
                  </pre>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    99.9% Files Pruned (Sargable + Iceberg Transforms)
                  </div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.55rem',
                      borderRadius: 6,
                      background: 'var(--bg-code)',
                      fontSize: '0.76rem',
                      overflowX: 'auto',
                    }}
                  >
{`-- Fix 1: Half-open range directly on native DATE type
SELECT * FROM prod.events
WHERE dt >= DATE '2026-03-01' AND dt < DATE '2026-04-01';

-- Fix 2: Iceberg hidden transform PARTITIONED BY (days(event_ts))
-- Iceberg translates raw event_ts bounds automatically!
SELECT * FROM prod.events
WHERE event_ts >= TIMESTAMP '2026-03-01 00:00:00Z'
  AND event_ts <  TIMESTAMP '2026-03-02 00:00:00Z';`}
                  </pre>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['sargable predicate', 'Iceberg hidden partitioning', 'min/max pruning', 'CAST trap'],
          notes: (
            <p>
              This is one of the highest-ROI code review checks at Staff level: whenever an analyst writes{' '}
              <code>WHERE DATE_TRUNC('day', event_ts) = '2026-03-01'</code> on a Hive-partitioned table (or wraps{' '}
              <code>dt</code> in <code>CAST</code>/<code>COALESCE</code>), the query planner treats the expression as an
              opaque black box, fails to match partition directories or Parquet <code>min/max</code> column statistics,
              and reads <strong>all 5 years of history</strong>! Iceberg <strong>hidden partitioning</strong> (e.g.,{' '}
              <code>days(event_ts)</code>) solves the UX problem when users write naked{' '}
              <code>event_ts &gt;= ...</code> predicates, because Iceberg automatically projects the timestamp predicate
              onto the hidden day bucket!
            </p>
          ),
        },
        {
          id: 'check-pruning-cliff',
          title: 'Retrieval Check: Diagnosing a Sudden 100x Query Cost Spike',
          subtitle: 'An identical BI dashboard went from scanning 12 GB ($0.06) to scanning 48 TB ($240) overnight.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A BigQuery / Snowflake / Iceberg table events (50 TB total, partitioned by event_date DATE and clustered by user_id) normally scans 12 GB per dashboard load. After a BI tool upgrade, the generated SQL changed from `event_date BETWEEN '2026-03-01' AND '2026-03-07'` to `FORMAT_DATE('%Y-%m', event_date) = '2026-03'` (or `TO_CHAR(event_date, 'YYYY-MM') = '2026-03'`). Cost jumps 4,000x."
              prompt="Which mechanism explains the cost explosion and what is the permanent guardrail?"
              options={[
                {
                  id: 'a',
                  label: 'FORMAT_DATE() disabled Z-order Hilbert clustering on user_id only, while partition pruning still skipped 99% of data',
                  detail: 'Wrapping the partition column itself defeats partition pruning across the entire 50 TB table',
                },
                {
                  id: 'b',
                  label: 'The BI tool bypassed Iceberg Deletion Vectors by switching from Merge-on-Read to Copy-on-Write',
                  detail: 'SQL predicate syntax does not alter table storage CoW/MoR mode',
                },
                {
                  id: 'c',
                  label: 'Tiny streaming files forced S3 LIST calls costing $240 without reading any Parquet data',
                  detail: 'Scan cost spikes linearly with bytes scanned from disabled pruning',
                },
                {
                  id: 'd',
                  label: 'Applying a non-sargable formatting function to the partition key event_date prevents static/metadata partition pruning, forcing a full 50 TB scan. Fix: rewrite as sargable range `event_date >= DATE "2026-03-01" AND event_date < DATE "2026-04-01"` and enforce `require_partition_filter` + per-query byte scan caps',
                  detail: 'Keep partition columns bare in predicates and enforce catalog-level partition filter requirements',
                },
              ]}
              correctId="d"
              explanation="Non-sargable expressions like FORMAT_DATE(..., event_date), TO_CHAR(event_date, ...), or CAST(event_date AS STRING) hide the column inside an opaque function call, defeating metadata partition pruning and causing a full 50 TB table scan. Always write bare range comparisons on the native partition column and turn on require_partition_filter (BigQuery) or SQL linter/query-governor scan byte limits so unpruned queries are rejected before execution."
            />
          ),
          terms: ['require_partition_filter', 'non-sargable', 'full table scan', 'query governor'],
          notes: (
            <p>
              Defense in depth: enable <code>require_partition_filter = true</code> on multi-terabyte tables and add a
              cost-guardrail rule in CI/SQLMesh/dbt that flags any query whose <code>EXPLAIN</code> plan touches more
              than a threshold number of partitions without explicit approval.
            </p>
          ),
        },
      ],
    },
  ],
};
