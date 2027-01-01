import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function CatalystPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Spark Catalyst optimization pipeline from SQL AST through Unresolved, Analyzed, Optimized Logical Plans, Physical Plans, and CBO Cost Selection"
    >
      <defs>
        <marker id="catArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {[
        {
          x: 12,
          w: 142,
          title: '1. Unresolved Plan',
          sub: 'SQL / DataFrame AST',
          detail1: 'Names & types unknown',
          detail2: 'e.g. col("rev")',
          tone: 'var(--bg-subtle)',
          stroke: 'var(--border-strong)',
          fg: 'var(--text)',
        },
        {
          x: 174,
          w: 146,
          title: '2. Analyzed Plan',
          sub: 'Catalog Binding',
          detail1: 'Resolves tables, cols,',
          detail2: 'data types & schemas',
          tone: 'var(--accent-soft)',
          stroke: 'var(--accent)',
          fg: 'var(--accent)',
        },
        {
          x: 340,
          w: 152,
          title: '3. Optimized Plan',
          sub: 'RBO + CBO Rules',
          detail1: 'Predicate pushdown,',
          detail2: 'prune, DP join order',
          tone: 'var(--purple-soft)',
          stroke: 'var(--purple)',
          fg: 'var(--purple)',
        },
        {
          x: 512,
          w: 146,
          title: '4. Physical Plans',
          sub: 'SparkStrategies',
          detail1: 'BroadcastHash vs.',
          detail2: 'SortMerge candidates',
          tone: 'var(--warn-soft)',
          stroke: 'var(--warn)',
          fg: 'var(--warn)',
        },
        {
          x: 678,
          w: 130,
          title: '5. Selected Plan',
          sub: 'Cost Model + Codegen',
          detail1: 'Lowest cost → RDDs',
          detail2: '+ WholeStageCodegen',
          tone: 'var(--ok-soft)',
          stroke: 'var(--ok)',
          fg: 'var(--ok)',
        },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y={24} width={b.w} height={104} rx={8} fill={b.tone} stroke={b.stroke} strokeWidth="1.5" />
          <text x={b.x + b.w / 2} y={46} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={b.fg}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y={63} textAnchor="middle" fontSize="8.4" fontWeight="600" fill="var(--text-secondary)">
            {b.sub}
          </text>
          <text x={b.x + b.w / 2} y={89} textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            {b.detail1}
          </text>
          <text x={b.x + b.w / 2} y={104} textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            {b.detail2}
          </text>
          {i < 4 && (
            <line
              x1={b.x + b.w}
              y1={76}
              x2={b.x + b.w + 20}
              y2={76}
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#catArr)"
            />
          )}
        </g>
      ))}

      {/* Bottom AQE feedback loop */}
      <rect x="174" y="152" width="634" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="491" y="173" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        Runtime Feedback Loop (AQE — Adaptive Query Execution)
      </text>
      <text x="491" y="191" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        After each ShuffleMapStage completes, real byte/partition stats re-enter Step 3 &amp; 4 to coalesce, switch to Broadcast, or split skew!
      </text>
    </svg>
  );
}

function WholeStageCodegenSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Volcano iterator virtual dispatch overhead versus Tungsten Whole-Stage Java Bytecode Generation fusing Filter, Project, and HashAggregate into one tight loop"
    >
      {/* Left: Volcano */}
      <rect x="14" y="14" width="376" height="198" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="202" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Classic Volcano Iterator (Pre-Tungsten)
      </text>
      <text x="202" y="52" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Virtual next() call + boxed heap object per row per operator
      </text>

      {['HashAggregate.next()', 'Project.next()', 'Filter.next()', 'Scan.next()'].map((lbl, idx) => (
        <g key={lbl}>
          <rect x="64" y={68 + idx * 34} width="276" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x="202" y={84 + idx * 34} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            {lbl} → virtual dispatch + L1 miss
          </text>
        </g>
      ))}

      {/* Right: Whole-Stage Codegen */}
      <rect x="414" y="14" width="392" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="610" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Tungsten Whole-Stage Codegen (Janino JIT)
      </text>
      <text x="610" y="52" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        *(1) Scan → Filter → Project → HashAggregate fused into 1 loop
      </text>

      <rect x="434" y="68" width="352" height="128" rx="8" fill="var(--bg-code)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="450" y="88" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--syn-keyword)">
        while (scan.hasNext()) {'{'}
      </text>
      <text x="464" y="106" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        long rev = batch.getLong(rowIdx, 1); // CPU reg
      </text>
      <text x="464" y="124" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--syn-function)">
        if (rev &lt;= 50) continue; // fused Filter
      </text>
      <text x="464" y="142" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        aggMap.add(country, rev); // off-heap UnsafeRow
      </text>
      <text x="450" y="160" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--syn-keyword)">
        {'}'}
      </text>
      <text x="450" y="182" fontSize="8" fill="var(--text-muted)">
        Zero virtual calls · Zero GC allocation · HotSpot SIMD/unrolling
      </text>
    </svg>
  );
}

const CATALYST_CODE = `# PySpark: Inspecting Catalyst Plan Evolution via .explain("extended")
df = (
    spark.read.parquet("s3://lake/events/")   # 40 columns, 2 TB
    .join(spark.read.parquet("s3://lake/orgs/"), "org_id")
    .filter("event_date = '2026-01-15' AND amount > 50")
    .select("org_id", "tier", "amount")
)
df.explain("extended")

# == Parsed Logical Plan ==
# 'Project ['org_id, 'tier, 'amount]
# +- 'Filter (('event_date = 2026-01-15) AND ('amount > 50))
#    +- 'Join Inner, ('org_id = 'org_id)
#
# == Optimized Logical Plan (Predicate Pushdown + Column Pruning) ==
# Project [org_id, tier, amount]
# +- Join Inner, (org_id = org_id)
#    :- Filter (isnotnull(event_date) AND (event_date = 2026-01-15) AND (amount > 50))
#    :  +- Relation [org_id, amount, event_date] parquet  <-- 37 cols pruned!
#    +- Filter isnotnull(org_id)
#       +- Relation [org_id, tier] parquet
#
# == Physical Plan ==
# *(2) Project [org_id, tier, amount]
# +- *(2) BroadcastHashJoin [org_id], [org_id], Inner, BuildRight
#    :- *(2) Filter (amount > 50)
#    :  +- *(2) ColumnarToRow
#    :     +- FileScan parquet [org_id,amount,event_date] PartitionFilters: [event_date=2026-01-15]
#    +- BroadcastExchange HashedRelationBroadcastMode(org_id)`;

export const sparkCatalystTungstenAqeTopic: Topic = {
  id: 'spark-catalyst-tungsten-aqe',
  number: '4.2',
  title: 'Spark Catalyst, Tungsten & Adaptive Query Execution',
  summary:
    'How Catalyst compiles declarative SQL/DataFrames into pruned physical plans, how Tungsten bypasses JVM GC via off-heap UnsafeRow and whole-stage bytecode generation, and how AQE + Celeborn tame runtime skew and shuffle I/O.',
  status: 'ready',
  sections: [
    {
      id: 'spark-catalyst-cbo',
      number: '4.2.1',
      title: 'Catalyst CBO & Logical-to-Physical Query Planning',
      depth: 'mechanism',
      summary:
        'Trace the four Catalyst optimization phases—Analysis, Rule-Based Optimization, Cost-Based Join Reordering, and Physical Strategy selection—with real explain plan inspection.',
      terms: ['Catalyst', 'TreeNode', 'predicate pushdown', 'column pruning', 'CBO', 'BroadcastHashJoin'],
      slides: [
        {
          id: 'catalyst-primer',
          title: 'Basics: Logical vs. Physical Plans, Pushdowns & CBO',
          subtitle: 'Before tracing Catalyst’s 5 boxes, learn how SQL engines separate what you asked for from how hardware executes it.',
          tag: 'Basics & Vocabulary',
          takeaway: 'A query optimizer translates declarative SQL (what to compute) into the cheapest physical plan (which join/scan algorithm to run) using rules and table statistics.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Logical vs. Physical Plans</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>AST (Abstract Syntax Tree):</strong> Raw parsed SQL/DataFrame expression before column names or types are checked.</li>
                  <li><strong>Logical Plan:</strong> Algebraic tree of <em>what</em> to compute (Filter, Join, Aggregate) without specifying algorithms.</li>
                  <li><strong>Physical Plan:</strong> Concrete execution tree picking <em>how</em> to run it (e.g., <code>BroadcastHashJoin</code> vs. <code>SortMergeJoin</code>).</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Three Core Optimizations</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Predicate Pushdown:</strong> Moving <code>WHERE</code> filters <em>below</em> joins and down into Parquet Zone Maps so irrelevant rows are never even read from S3.</li>
                  <li><strong>Column Pruning:</strong> Dropping unused columns early so Parquet only reads the 3 columns your query actually selects.</li>
                  <li><strong>RBO vs. CBO:</strong> <em>Rule-Based</em> rules always help (push filters down); <em>Cost-Based Optimization</em> uses table row/byte histograms to pick join order and join strategy.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['AST', 'Logical Plan', 'Physical Plan', 'predicate pushdown', 'column pruning', 'RBO', 'CBO'],
          notes: (
            <>
              <p>
                When you write Python DataFrames or SQL, you describe <em>what</em> answer you want—you might even call{' '}
                <code>.filter()</code> after <code>.join()</code>. Look at the two panels above: a query optimizer like
                Spark <strong>Catalyst</strong> translates your code through a logical tree into a physical execution
                plan.
              </p>
              <p>
                Notice why <strong>Predicate Pushdown</strong> and <strong>Column Pruning</strong> on the right panel
                matter so much: if a table on S3 has 40 columns and 2 TB of data, pushing a date filter and pruning 37
                unused columns before the join can shrink network I/O by 100× before a single worker touches a byte!
              </p>
            </>
          ),
        },
        {
          id: 'catalyst-four-phases',
          title: 'The Catalyst Optimization Pipeline',
          subtitle: 'Why Python DataFrames, Scala Datasets, and Spark SQL all compile down to identical JVM execution trees.',
          tag: 'Query Planner',
          takeaway:
            'Catalyst decouples logical relational intent from physical execution algorithms, rewriting immutable TreeNodes in four deterministic phases.',
          visual: <CatalystPipelineSvg />,
          notes: (
            <>
              <p>
                Unlike imperative MapReduce code where the optimizer cannot see inside opaque user lambdas, Spark SQL / DataFrame expressions build a typed expression tree (<code>TreeNode</code>) handled by the <strong>Catalyst</strong> extensible optimizer:
              </p>
              <ul>
                <li>
                  <strong>1. Unresolved → Analyzed:</strong> The Analyzer queries the Catalog (Hive Metastore, Glue, or Iceberg REST) to bind column names, verify types, and detect ambiguities early.
                </li>
                <li>
                  <strong>2. Logical Optimization (RBO + CBO):</strong> Applies fixed-point algebraic rules—pushing <code>Filter</code> predicates below <code>Join</code>s and straight into Parquet row-group min/max statistics, pruning unused columns, and folding constants. When <strong>Cost-Based Optimization (CBO)</strong> is enabled with table/column histograms (<code>ANALYZE TABLE ... COMPUTE STATISTICS</code>), Catalyst uses dynamic programming to reorder multi-way joins by estimated intermediate cardinality.
                </li>
                <li>
                  <strong>3. Physical Planning &amp; Cost Selection:</strong> Converts logical joins and aggregates into concrete physical operators (<code>BroadcastHashJoin</code>, <code>ShuffledHashJoin</code>, <code>SortMergeJoin</code>) and selects the cheapest physical tree.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'catalyst-explain-walkthrough',
          title: 'Reading explain("extended"): Spotting Missing Pushdowns',
          subtitle: 'How Staff engineers verify partition pruning, column pruning, and *(N) Whole-Stage Codegen in production plans.',
          tag: 'Plan Triage',
          visual: (
            <CodeWalkthrough
              title="Spark Catalyst Plan Progression"
              filename="catalyst_explain.py"
              language="python"
              code={CATALYST_CODE}
              steps={[
                {
                  title: 'Declarative Query Construction',
                  lines: [2, 3, 4, 5, 6, 7],
                  tag: 'AST',
                  explanation:
                    'Although .filter() was written AFTER .join() on a 40-column Parquet table, Spark executes lazily—nothing runs until an action triggers Catalyst.',
                },
                {
                  title: 'Predicate Pushdown & Column Pruning',
                  lines: [15, 16, 17, 18, 19, 20, 21],
                  tag: 'RBO',
                  explanation:
                    'Catalyst pushed `event_date` and `amount > 50` BEFORE the join, added `isnotnull(org_id)` automatically, and pruned 37 unused columns from `events`.',
                },
                {
                  title: 'PartitionFilters & Physical Join Selection',
                  lines: [24, 25, 26, 27, 28, 29],
                  tag: 'Physical',
                  explanation:
                    '`PartitionFilters` skips non-matching S3 directories completely; `*(2)` marks operators fused by Whole-Stage Codegen, and `BroadcastExchange` ships `orgs` to executors.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Whenever a Spark job is mysteriously slow, run <code>df.explain(&quot;formatted&quot;)</code> or inspect the Spark UI SQL tab. Two red flags jump out immediately:
              </p>
              <Callout kind="pitfall" title="UDF Opacity &amp; Type-Cast Pushdown Killers">
                Wrapping a filter column in a black-box Python UDF or an implicit cast (e.g., <code>CAST(user_id AS STRING) = &apos;123&apos;</code>) blocks Parquet <code>PushedFilters</code> and forces a full-table scan before filtering. Keep expressions in native Catalyst SQL functions so pushdown stays intact.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'tungsten-unsaferow-codegen',
      number: '4.2.2',
      title: 'Tungsten: Off-Heap UnsafeRow & Whole-Stage Bytecode',
      depth: 'internals',
      summary:
        'Why standard Java objects suffer 4–8× memory bloat and GC pauses, how Tungsten packs rows into cache-friendly off-heap byte arrays, and how Janino eliminates virtual dispatch.',
      terms: ['Tungsten', 'UnsafeRow', 'off-heap memory', 'sun.misc.Unsafe', 'WholeStageCodegen', 'Janino'],
      slides: [
        {
          id: 'jvm-gc-and-tungsten-primer',
          title: 'Basics: Why JVM Objects & Virtual Iterators Bottleneck Analytics',
          subtitle: 'Understanding JVM heap overhead, Stop-the-World GC, off-heap memory, and JIT code generation before reading Tungsten internals.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Boxed Java objects waste 4–8× RAM and trigger Garbage Collection stalls; Project Tungsten packs raw bytes off-heap and compiles tight loops.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why Standard JVM Rows Are Slow</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Object Header Bloat:</strong> A regular 8-byte integer boxed as <code>java.lang.Long</code> costs 24 bytes on the JVM heap; a 4-char <code>String</code> costs ~48 bytes!</li>
                  <li><strong>GC (Garbage Collection) Pauses:</strong> Creating millions of short-lived row objects forces the JVM to pause all worker threads to reclaim dead objects.</li>
                  <li><strong>Volcano Iterator Tax:</strong> Classic query engines pull 1 row at a time via virtual <code>next()</code> calls across operators, preventing CPU register reuse.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Tungsten’s Two Hardware Fixes</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Off-Heap Binary Memory:</strong> Managing raw C-style byte arrays directly via <code>sun.misc.Unsafe</code> outside the JVM garbage collector—zero object headers, zero GC pauses.</li>
                  <li><strong>JIT Whole-Stage Codegen:</strong> Using the embedded <strong>Janino</strong> compiler at runtime to fuse Scan + Filter + Project + Aggregate into one tight Java loop that HotSpot JIT compiles to native machine code.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['JVM heap', 'GC pause', 'Volcano iterator', 'off-heap memory', 'JIT', 'Janino'],
          notes: (
            <>
              <p>
                Before inspecting Tungsten’s bit-level byte layout on the next slide, look at the left card to see why
                early Spark 1.x was CPU- and memory-bound: Java objects carry heavy metadata headers and force the JVM
                garbage collector to scan billions of tiny objects.
              </p>
              <p>
                On the right card are Tungsten’s two solutions: store rows in dense, unboxed byte buffers{' '}
                <strong>off-heap</strong> (invisible to GC), and fuse operators into a single loop at runtime so values
                stay in CPU registers instead of bouncing through virtual <code>next()</code> method calls.
              </p>
            </>
          ),
        },
        {
          id: 'unsaferow-bitfield-layout',
          title: 'Inside UnsafeRow: Cache-Friendly Binary Memory Layout',
          subtitle: 'Replacing 100-byte JVM Heap Objects (java.lang.String, boxed Long) with compact 8-byte aligned raw memory.',
          tag: 'Memory Layout',
          takeaway:
            'Tungsten stores rows in raw sun.misc.Unsafe off-heap buffers with an 8-byte-aligned null bitset, fixed-width slots, and packed variable-length payloads—invisible to the JVM garbage collector.',
          visual: (
            <BitField
              title="Spark Tungsten UnsafeRow Memory Layout (3-Column Row: id LONG, amount DOUBLE, country STRING)"
              wordWidthLabel="8-byte aligned binary tuple"
              segments={[
                {
                  id: 'nullbits',
                  bits: '0..63',
                  name: 'Null Bitset',
                  value: '1 word (8 B)',
                  widthWeight: 2,
                  tone: 'warn',
                  description:
                    '1 bit per column (rounded up to 8-byte words). Checks `isNullAt(i)` with a single CPU bitwise AND instead of chasing null Java object pointers.',
                  hardwareEffect: 'Fits in 1 CPU register; zero pointer chasing.',
                },
                {
                  id: 'col0',
                  bits: '64..127',
                  name: 'Col 0: id (BIGINT)',
                  value: '8 B inline',
                  widthWeight: 2,
                  tone: 'accent',
                  description:
                    'Primitive 64-bit integer stored inline without boxing (`java.lang.Long` would cost 24 bytes including 12–16 B object header).',
                  hardwareEffect: 'Contiguous L1 cache line access.',
                },
                {
                  id: 'col1',
                  bits: '128..191',
                  name: 'Col 1: amount (DOUBLE)',
                  value: '8 B inline',
                  widthWeight: 2,
                  tone: 'teal',
                  description:
                    'IEEE-754 64-bit float stored directly at fixed offset +16 bytes from tuple start.',
                },
                {
                  id: 'col2ptr',
                  bits: '192..255',
                  name: 'Col 2: Offset | Len',
                  value: 'offset=32 | len=2',
                  widthWeight: 2,
                  tone: 'purple',
                  description:
                    'For variable-length UTF8String/Binary: upper 32 bits store relative byte offset from row start; lower 32 bits store exact byte length.',
                },
                {
                  id: 'varlen',
                  bits: '256..319',
                  name: 'Var-Len Data ("US")',
                  value: 'padded to 8 B',
                  widthWeight: 2,
                  tone: 'ok',
                  description:
                    'Raw UTF-8 bytes (`0x55 0x53` + 6 zero-padding bytes). Sorting/hashing compares 64-bit words directly without deserializing Strings!',
                  hardwareEffect: 'Pointer-free hash & radix sort on raw bytes.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A single 4-character Java <code>String</code> consumes ~48 bytes on the JVM heap (object header, char/byte array header, hash field, alignment padding), and millions of short-lived row objects trigger multi-second Stop-The-World GC pauses.
              </p>
              <p>
                <strong>Project Tungsten</strong> eliminates JVM object overhead entirely:
              </p>
              <ul>
                <li>
                  <strong>Off-Heap Allocation:</strong> Row buffers live in unmanaged memory allocated via <code>sun.misc.Unsafe</code> (invisible to the JVM garbage collector).
                </li>
                <li>
                  <strong>Cache-Aware Sorting (BytesToBytesMap &amp; UnsafeExternalSorter):</strong> Spark sorts rows by comparing packed 8-byte sort-key prefixes alongside memory addresses—achieving L2/L3 cache locality without dereferencing heap pointers.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'whole-stage-codegen',
          title: 'Whole-Stage Java Bytecode Generation vs. Volcano',
          subtitle: 'Why fusing operators into a single Janino-compiled loop delivers 5–10× CPU speedups.',
          tag: 'Codegen',
          takeaway:
            'WholeStageCodegen collapses virtual Volcano next() calls across an entire stage into one tight Java loop that HotSpot JIT compiles to native instructions.',
          visual: <WholeStageCodegenSvg />,
          notes: (
            <>
              <p>
                In the classic <strong>Volcano iterator model</strong>, every operator implements <code>next()</code>. Pulling 1 billion rows through a 4-operator pipeline executes 4 billion virtual method calls, preventing the CPU branch predictor and compiler register allocator from optimizing across operator boundaries.
              </p>
              <p>
                Tungsten’s <strong>Whole-Stage Code Generation</strong> walks operators marked with <code>*(N)</code> in the physical plan, emits flat Java source code using the <strong>Janino</strong> embedded compiler at runtime, and fuses Scan → Filter → Project → HashAggregate into one loop. Intermediate column values stay in CPU registers instead of writing temporary objects to RAM.
              </p>
              <Callout kind="invariant" title="When Codegen Falls Back: &gt;64 KB JVM Method Limit">
                JVM bytecode methods cannot exceed 64 KB (and HotSpot stops JIT-inlining methods &gt;8 KB). Wide schemas with 500+ columns or huge <code>CASE WHEN</code> expressions blow past this limit, forcing Spark to disable WholeStageCodegen for that stage and fall back to slow interpreted expressions!
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'aqe-and-remote-shuffle',
      number: '4.2.3',
      title: 'Adaptive Query Execution (AQE) & Disaggregated Shuffle',
      depth: 'sota',
      summary:
        'How AQE re-optimizes query plans mid-flight using true shuffle statistics, and why remote push-based shuffle services (Apache Celeborn / Uniffle) eliminate local-disk IOPS cliffs and autoscaling failures.',
      terms: ['AQE', 'coalescePartitions', 'skewJoin', 'Apache Celeborn', 'Apache Uniffle', 'disaggregated shuffle'],
      slides: [
        {
          id: 'aqe-runtime-state-trace',
          title: 'Adaptive Query Execution (AQE): Runtime Plan Rewriting',
          subtitle: 'Stepping through how Spark 3.x+ mutates a running DAG between shuffle stage barriers.',
          tag: 'Runtime Optimizer',
          visual: (
            <StateTrace
              title="AQE Runtime Execution Trace (Orders ⋈ Customers)"
              columns={['AQE Metric / Plan Node', 'State', 'Transition']}
              steps={[
                {
                  label: 'Initial Static Plan',
                  status: 'normal',
                  summary:
                    'Before execution, compressed Parquet metadata looks large; Catalyst conservatively picks SortMergeJoin with 200 shuffle partitions.',
                  state: {
                    joinOperator: 'SortMergeJoin',
                    shufflePartitions: '200 (spark.sql.shuffle.partitions)',
                    customersPostFilter: 'Unknown (est. 1.2 GB)',
                    skewHandling: 'None',
                    stageStatus: 'Running Map Stage 0 & 1',
                  },
                },
                {
                  label: 'Map Stage Barrier',
                  status: 'normal',
                  summary:
                    'Map stages finish writing shuffle outputs and report exact per-partition byte statistics back to the Driver’s AQE coordinator.',
                  state: {
                    joinOperator: 'SortMergeJoin (pending re-plan)',
                    shufflePartitions: '200 raw partitions',
                    customersPostFilter: 'Actual = 38 MB (filter pruned 97%!)',
                    skewHandling: 'Partition #14 = 18 GB (others = 80 MB)',
                    stageStatus: 'Barrier Re-Optimization Triggered',
                  },
                },
                {
                  label: 'AQE Dynamic Switch',
                  status: 'ok',
                  summary:
                    'AQE sees Customers = 38 MB (<= autoBroadcastJoinThreshold) and converts SortMergeJoin → BroadcastHashJoin, OR splits Partition #14 into sub-tasks if both sides stay large.',
                  state: {
                    joinOperator: 'BroadcastHashJoin (Dynamically Demoted!)',
                    shufflePartitions: 'Coalesced 200 → 18 contiguous tasks',
                    customersPostFilter: '38 MB broadcast directly to executors',
                    skewHandling: 'Skew eliminated (Orders never shuffled!) / or split 18 GB → 12× 1.5 GB',
                    stageStatus: 'Completed 11× faster',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Static optimizers guess intermediate sizes blindly after filters, UDFs, and joins. Enabled by default since Spark 3.2 (<code>spark.sql.adaptive.enabled = true</code>), <strong>AQE</strong> pauses at shuffle materialization boundaries to inspect actual runtime map-output statistics and applies three critical transformations:
              </p>
              <ul>
                <li>
                  <strong>1. Dynamically Coalescing Shuffle Partitions:</strong> Merges hundreds of tiny empty/KB partitions (e.g., <code>200 → 12</code>) so downstream stages don’t waste scheduling overhead and write thousands of tiny output files.
                </li>
                <li>
                  <strong>2. Dynamically Switching Join Strategies:</strong> If a post-filter relation shrinks below the broadcast threshold, AQE replaces <code>SortMergeJoin</code> with <code>BroadcastHashJoin</code> mid-query!
                </li>
                <li>
                  <strong>3. Dynamically Optimizing Skew Joins:</strong> When a partition exceeds <code>skewedPartitionFactor</code> (default 5× median) and <code>skewedPartitionThresholdInBytes</code> (default 256 MB), AQE splits the hot partition into smaller chunks and duplicates only the matching key slice of the opposite side.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'remote-shuffle-celeborn',
          title: '2024–2026 SOTA: Remote Disaggregated Shuffle (Celeborn / Uniffle)',
          subtitle: 'Decoupling shuffle storage from ephemeral Kubernetes/Spot executors to cure M×R random reads and scale-down deadlocks.',
          tag: 'SOTA Architecture',
          fragments: 1,
          takeaway:
            'Push-based remote shuffle converts M×R random executor disk reads into sequential partition-merged writes on dedicated NVMe/memory workers—allowing stateless spot executors to scale down safely.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Local Executor Shuffle Traps (K8s / Spot)
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Autoscaling Deadlock:</strong> Executors finished with Map tasks cannot be reclaimed while holding local shuffle files for later Reduce stages.</li>
                  <li><strong>Spot Preemption Cascade:</strong> Losing 1 executor triggers <code>FetchFailedException</code>, recomputing whole upstream stages.</li>
                  <li><strong>Random Read Storm:</strong> 1,000 reducers × 5,000 mappers = 5M tiny random disk seeks across EBS/NVMe.</li>
                </ul>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Apache Celeborn / Uniffle (Remote Push Shuffle)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Push-Merge Architecture:</strong> Mappers buffer &amp; push partition chunks to dedicated Celeborn Workers, which append them <em>sequentially</em> by reducer ID.</li>
                    <li><strong>2× Replication + S3 Tiering:</strong> Survives spot preemption and overflows smoothly to S3/HDFS without executor disk exhaustion.</li>
                    <li><strong>Stateless Executors:</strong> Compute nodes hold zero shuffle state and scale down instantaneously!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the left and right panels: in classic Spark (left), shuffle files live on the compute executor’s
                own local disk, which traps autoscalers and turns spot-VM preemptions into cascading stage retries.
              </p>
              <p>
                <strong>Apache Celeborn</strong> and <strong>Apache Uniffle</strong> (right) decouple shuffle storage from
                compute via <em>push-based disaggregated shuffle</em>: mappers stream partition buffers asynchronously to
                dedicated shuffle workers, which merge and flush sequential partition files (backed by NVMe + optional
                object storage tiering). Once a mapper finishes pushing, the Kubernetes pod is completely stateless.
              </p>
            </>
          ),
        },
        {
          id: 'check-aqe-celeborn',
          title: 'Retrieval Check: Kubernetes Spot Preemptions & Remote Shuffle',
          subtitle: 'Diagnose FetchFailedException failures on ephemeral cloud compute fleets.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Spark cluster on Kubernetes runs Spot compute nodes with 100 GB local EBS volumes. A 10 TB join fails intermittently with FetchFailedException after autoscaler downscales idle-CPU executors or Spot nodes are reclaimed."
              prompt="Which architectural change eliminates BOTH the autoscaling lock-in and the M×R random read bottleneck on shuffle?"
              options={[
                {
                  id: 'a',
                  label: 'Increase spark.sql.shuffle.partitions from 2,000 to 20,000',
                  detail: 'Creates 10× more shuffle fragments and worse random read amplification.',
                },
                {
                  id: 'b',
                  label: 'Switch from Sort-Merge Shuffle to legacy Hash Shuffle',
                  detail: 'Creates M×R open local files and still stores them on Spot nodes.',
                },
                {
                  id: 'c',
                  label: 'Adopt a remote disaggregated shuffle service (Apache Celeborn / Uniffle)',
                  detail: 'Offloads shuffle buffers off compute pods into sequentially merged, replicated remote shuffle workers.',
                },
                {
                  id: 'd',
                  label: 'Disable Catalyst predicate pushdown so fewer tasks run',
                  detail: 'Increases I/O scanned from object storage without fixing shuffle locality.',
                },
              ]}
              correctId="c"
              explanation="Moving shuffle state off ephemeral Spot/K8s compute pods into a dedicated Remote Shuffle Service (like Apache Celeborn or Apache Uniffle) decouples compute elasticity from shuffle durability and transforms M×R random fetches into sequential partition reads."
            />
          ),
          notes: (
            <p>
              Remote shuffle services are now standard on large Kubernetes/Spot Spark fleets because compute nodes can
              scale up and down freely without ever taking shuffle blocks offline.
            </p>
          ),
        },
      ],
    },
  ],
};
