import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function ParquetFileLayoutSvg() {
  return (
    <svg
      viewBox="0 0 820 262"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Apache Parquet physical file hierarchy: PAR1 magic header, Row Groups containing Column Chunks and Data Pages with Dictionary and RLE, and Footer FileMetaData with Zone Maps"
    >
      <defs>
        <marker id="pqArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top: File Strip */}
      <rect x="14" y="14" width="60" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="44" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">PAR1</text>

      <rect x="82" y="14" width="278" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="221" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Row Group 0 (e.g. 128 MB)</text>
      <text x="221" y="53" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Horizontally partitioned slice of ~1M rows</text>

      <rect x="368" y="14" width="208" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="472" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Row Group 1</text>
      <text x="472" y="53" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Skipped via Zone Map!</text>

      <rect x="584" y="14" width="154" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="661" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">Footer (FileMetaData)</text>
      <text x="661" y="53" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Schema + Offsets + Min/Max</text>

      <rect x="746" y="14" width="60" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="776" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">len+PAR1</text>
      <text x="776" y="53" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">8B tail</text>

      {/* Zoom into Row Group 0 */}
      <line x1="221" y1="66" x2="221" y2="92" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#pqArrow)" />

      <rect x="14" y="96" width="460" height="152" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="28" y="116" fontSize="10" fontWeight="700" fill="var(--accent)">
        Inside Row Group 0 → Column Chunks → Pages (~1 MB each)
      </text>

      {/* Col A */}
      <rect x="28" y="126" width="432" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="40" y="143" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">ColChunk: country</text>
      <rect x="170" y="133" width="110" height="34" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="225" y="149" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">Dict Page</text>
      <text x="225" y="161" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">0:US, 1:DE, 2:JP</text>
      <rect x="288" y="133" width="160" height="34" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="368" y="149" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--text)">Data Page 0 (RLE+BitPack)</text>
      <text x="368" y="161" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">D-levels + R-levels + dict IDs</text>

      {/* Col B */}
      <rect x="28" y="186" width="432" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="40" y="203" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">ColChunk: amount</text>
      <rect x="170" y="193" width="136" height="34" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="238" y="209" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--accent)">Data Page 0 (Zstd)</text>
      <text x="238" y="221" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">min=10, max=4200</text>
      <rect x="314" y="193" width="134" height="34" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="381" y="209" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--text)">Data Page 1 (Zstd)</text>
      <text x="381" y="221" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">min=4250, max=9900</text>

      {/* Right Box: Reader Flow */}
      <rect x="492" y="96" width="314" height="152" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="649" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        S3 / Object-Store Read Path
      </text>
      <text x="508" y="138" fontSize="8.5" fill="var(--text-secondary)">
        1. GET last 8 bytes → Footer length N.
      </text>
      <text x="508" y="158" fontSize="8.5" fill="var(--text-secondary)">
        2. GET last (N+8) bytes → parse FileMetaData.
      </text>
      <text x="508" y="178" fontSize="8.5" fill="var(--text-secondary)">
        3. Prune Row Groups via Min/Max Zone Maps.
      </text>
      <text x="508" y="198" fontSize="8.5" fill="var(--text-secondary)">
        4. Range-GET ONLY projected Column Chunks!
      </text>
      <text x="508" y="220" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        Column Index + Bloom Filters prune pages too!
      </text>
    </svg>
  );
}

export const dataeng02Topic02ColumnarFormats: Topic = {
  id: 'columnar-formats-parquet-orc-ai',
  number: '2.2',
  title: 'Columnar Formats: Parquet, ORC & 2024–2026 AI Formats (Lance, Vortex)',
  summary:
    'Trace Google Dremel Repetition & Definition levels for nested schemas, dissect Parquet/ORC physical layouts and zone maps, and examine why AI/vector workloads spurred Lance and Vortex.',
  status: 'ready',
  sections: [
    {
      id: 'dremel-and-parquet-orc',
      number: '2.2.1',
      title: 'Dremel Repetition/Definition Levels, Parquet/ORC Layout & Predicate Pushdown',
      depth: 'internals',
      summary:
        'See how Parquet flattens arbitrary nested JSON/Protobuf trees into pure columnar arrays using (R, D) integers, and how RLE, Dictionary encoding, and Zone Maps eliminate 95%+ of I/O.',
      prerequisites: ['Section 2.1.2 (Nested Binary Schemas)'],
      terms: ['Parquet', 'ORC', 'Dremel', 'Repetition Level', 'Definition Level', 'Row Group', 'Zone Map', 'RLE', 'Dictionary Encoding', 'late materialization'],
      slides: [
        {
          id: 'why-nested-columns-need-rd',
          title: 'Basics: Nested Columnar Storage, RLE, Dictionary & Zone Maps',
          subtitle: 'Why storing arrays like tags: ["promo", "vip"] in columns requires two tiny marker streams plus lightweight encodings.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Parquet/ORC pack columns into independent Row Groups using Dictionary + RLE compression and Min/Max Zone Maps so queries skip untouched data.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core Columnar Encodings (Plain English)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Dictionary Encoding:</strong> Replaces repeated strings (<code>&quot;US&quot;, &quot;DE&quot;, &quot;US&quot;</code>) with tiny integers (<code>0, 1, 0</code>) plus a small lookup table.</li>
                  <li><strong>RLE (Run-Length Encoding):</strong> Stores consecutive identical values as <code>(value, count)</code>—e.g., 5,000 copies of <code>&quot;US&quot;</code> become <code>(&quot;US&quot;, 5000)</code>.</li>
                  <li><strong>Zone Map (Min/Max Stats):</strong> Records the smallest and largest value in each file block so <code>WHERE amount &gt; 500</code> skips any block whose <code>max &lt;= 500</code>.</li>
                  <li><strong>Bloom Filter:</strong> A tiny compact bitset telling a reader “<code>user_id = &apos;u_991&apos;</code> is <em>definitely not</em> in this block,” enabling skipping even on unsorted IDs.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>The Nested Array Puzzle (Why Dremel Exists)</div>
                <div className="mono" style={{ fontSize: '0.76rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  Order 1: tags = [&quot;promo&quot;, &quot;vip&quot;]<br />
                  Order 2: tags = []<br />
                  Order 3: tags = [&quot;fraud&quot;]<br /><br />
                  Flat leaf values: [&quot;promo&quot;, &quot;vip&quot;, &quot;fraud&quot;]<br />
                  <span style={{ color: 'var(--danger)' }}>Problem:</span> How do we know &quot;vip&quot; belongs to Order 1, Order 2 was empty, and &quot;fraud&quot; starts Order 3?
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Google’s <strong>Dremel</strong> paper solved this with two small integer streams: <strong>Repetition (R)</strong> and <strong>Definition (D)</strong> levels (next slide!).
                </p>
              </div>
            </div>
          ),
          terms: ['Dictionary Encoding', 'RLE', 'Zone Map', 'Bloom Filter', 'Dremel'],
          notes: (
            <>
              <p>
                Start on the left panel to anchor four building blocks used in every modern analytical file format
                (<strong>Apache Parquet</strong> and <strong>Apache ORC</strong>): Dictionary Encoding shrinks strings,
                RLE collapses sorted runs, Zone Maps prune blocks via <code>[min, max]</code> bounds, and Bloom Filters
                prune point lookups when rows are not sorted.
              </p>
              <p>
                Now look at the puzzle on the right panel: flat numeric columns like <code>total_usd</code> align 1-to-1
                with row numbers. But real events contain nested lists like <code>tags[]</code> where Order 1 has two
                tags, Order 2 has zero tags, and Order 3 has one tag. Storing only the non-empty strings loses list
                boundaries—which is exactly what Dremel’s <code>R</code> and <code>D</code> integers preserve cleanly.
              </p>
            </>
          ),
        },
        {
          id: 'dremel-rd-levels-trace',
          title: 'How Parquet Flattens Nested Arrays: Dremel Repetition (R) & Definition (D) Levels',
          subtitle: 'Every value in a nested column is paired with two tiny integers (R, D) so nested structs/lists reconstruct losslessly without pointers.',
          tag: 'Dremel Internals',
          visual: (
            <StateTrace
              title="Trace: Encoding repeated string tags (max R = 1, max D = 1) Across 3 Orders"
              columns={['Record / Element', 'Stored Column Stream (tags)', 'Transition']}
              steps={[
                {
                  label: 'Order 1: tags = ["promo", "vip"]',
                  status: 'ok',
                  summary: 'First element of a new record always gets R=0. Second element within the SAME list gets R=1 (repeated at depth 1).',
                  state: {
                    'Element 1 ("promo")': 'val="promo", R=0 (new record), D=1 (defined)',
                    'Element 2 ("vip")': 'val="vip", R=1 (repeats tags[]), D=1 (defined)',
                    'Null Stored?': 'No — both values defined (D == max_D)',
                  },
                },
                {
                  label: 'Order 2: tags = [] (empty list)',
                  status: 'normal',
                  summary: 'List is empty, so no string bytes are written — ONLY a tiny sentinel (R=0, D=0) enters the D-level stream!',
                  state: {
                    'Element 1 ("promo")': 'val="promo", R=0, D=1',
                    'Element 2 ("vip")': 'val="vip", R=1, D=1',
                    'Order 2 Sentinel': 'val=<omitted>, R=0 (new record), D=0 (tags empty/null)',
                  },
                },
                {
                  label: 'Order 3: tags = ["fraud"]',
                  status: 'ok',
                  summary: 'R=0 signals that Order 2’s empty list ended and Order 3 begins. Millions of R/D integers compress via RLE+Bit-Packing to <1 bit/row!',
                  state: {
                    'Values Buffer': '["promo", "vip", "fraud"]  (ONLY non-null leaves!)',
                    'R-Level Stream': '[0, 1, 0, 0]  (bit-packed 1-bit ints)',
                    'D-Level Stream': '[1, 1, 0, 1]  (bit-packed 1-bit ints)',
                  },
                },
              ]}
            />
          ),
          terms: ['Dremel', 'Repetition Level', 'Definition Level', 'Bit-Packing', 'RLE'],
          notes: (
            <>
              <p>
                Originally introduced in Google’s 2010 <strong>Dremel</strong> paper (Melnik et al.) and adopted by{' '}
                <strong>Apache Parquet</strong>, Repetition (<code>R</code>) and Definition (<code>D</code>) levels
                solve a subtle problem: if you store nested records like <code>orders[].items[].tags[]</code> as flat
                columnar buffers, how do you distinguish an <em>empty list</em>, a <em>null element</em>, and{' '}
                <em>which parent record</em> each leaf belongs to?
              </p>
              <ul>
                <li>
                  <strong>Definition Level (<code>D</code>):</strong> Counts how many optional/repeated ancestor fields
                  along the path are actually defined (non-null/non-empty). If <code>D == max_D</code>, a real leaf
                  value is present in the data buffer; if <code>D &lt; max_D</code>, the leaf is omitted and{' '}
                  <code>D</code> pinpoints <em>exactly which nesting level</em> was NULL!
                </li>
                <li>
                  <strong>Repetition Level (<code>R</code>):</strong> Tells the reader <em>at which repeated ancestor
                  level</em> the field repeated since the previous value. <code>R = 0</code> always starts a brand-new
                  top-level record.
                </li>
              </ul>
              <Callout kind="invariant" title="Why R/D Streams Are Almost Free">
                If a column is flat and required (<code>max_R = 0, max_D = 0</code>), Parquet stores zero R/D bytes.
                Even for deeply nested optional arrays, R and D are tiny integers in <code>[0, 3]</code> that compress
                via hybrid <strong>RLE / Bit-Packing</strong> down to fractions of a bit per row.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Dremel: Interactive Analysis of Web-Scale Datasets',
              authors: 'Sergey Melnik, Andrey Gubarev, Jing Jing Long, Geoffrey Romer, et al.',
              venue: 'VLDB',
              year: 2010,
              note: 'Defined the nested-columnar striping algorithm (Repetition & Definition levels) underlying Apache Parquet.',
            },
          ],
        },
        {
          id: 'parquet-orc-layout-encodings',
          title: 'Parquet & ORC Physical Layout, Encodings & Min/Max Zone Maps',
          subtitle: 'How hybrid PAX layouts balance sequential columnar compression with distributed file splittability.',
          tag: 'Storage Internals',
          takeaway: 'Parquet/ORC place metadata in the file footer so engines can prune entire Row Groups via Min/Max Zone Maps and range-read only needed columns.',
          visual: <ParquetFileLayoutSvg />,
          terms: ['Row Group', 'Column Chunk', 'Data Page', 'Dictionary Encoding', 'Zone Map', 'ORC Stripe', 'Bloom Filter'],
          notes: (
            <>
              <p>
                Both <strong>Apache Parquet</strong> and <strong>Apache ORC</strong> implement a <em>PAX</em> (Partition
                Attributes Across) hybrid layout:
              </p>
              <ol>
                <li>
                  <strong>Horizontal Split (Row Groups / ORC Stripes):</strong> A 1 GB Parquet file is sliced into
                  horizontal <strong>Row Groups</strong> (typically 128 MB–256 MB uncompressed, ~1M rows; ORC calls them{' '}
                  <strong>Stripes</strong>, ~64 MB). Each Row Group is independently decodable and splittable across
                  workers.
                </li>
                <li>
                  <strong>Vertical Split (Column Chunks → Data Pages):</strong> Inside each Row Group, values for one
                  column are stored contiguously in a <strong>Column Chunk</strong>, subdivided into ~1 MB{' '}
                  <strong>Data Pages</strong> (the unit of compression like Zstd/Snappy and page-level pruning).
                </li>
                <li>
                  <strong>Specialized Column Encodings (Before Zstd/Snappy!):</strong>
                  <ul>
                    <li>
                      <strong>Dictionary + RLE/Bit-Pack:</strong> Maps repeated strings (<code>&quot;US&quot;</code>,{' '}
                      <code>&quot;DE&quot;</code>) to compact integer IDs, then bit-packs or run-length encodes sorted
                      runs. If dictionary cardinality exceeds a threshold (e.g., 1 MB page limit on high-entropy UUIDs),
                      Parquet falls back to <code>PLAIN</code> encoding!
                    </li>
                    <li>
                      <strong><code>DELTA_BINARY_PACKED</code>:</strong> Stores sorted timestamps or monotonic IDs as
                      tiny deltas from a block minimum.
                    </li>
                    <li>
                      <strong><code>BYTE_STREAM_SPLIT</code>:</strong> Transposes IEEE 754 float/double bytes (grouping
                      all exponents together, all mantissa bytes together) so LZ4/Zstd achieve much higher compression
                      on floating-point embeddings and sensor streams.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Predicate Pushdown &amp; Late Materialization:</strong> Footer statistics (and Parquet{' '}
                  <code>ColumnIndex</code> / <code>OffsetIndex</code> plus optional Split-Block{' '}
                  <strong>Bloom Filters</strong> for high-cardinality equality lookups like <code>user_id = &apos;u_991&apos;</code>)
                  let engines skip entire Row Groups or Data Pages when <code>[min, max]</code> excludes the filter.{' '}
                  <strong>Late materialization</strong> decodes only filter columns first (<code>country == &apos;JP&apos;</code>),
                  builds a surviving row-index mask, and decompresses remaining projected columns only for matching rows.
                </li>
              </ol>
              <Callout kind="pitfall" title="Wide-Table Footer & Small-Row-Group Cliffs">
                If you store 5,000 columns in Parquet with tiny 5 MB Row Groups, the footer <code>FileMetaData</code>{' '}
                (containing per-column-chunk stats for every row group) balloons to tens of megabytes — causing driver
                OOMs during query planning! Conversely, if your data is unsorted on filter column <code>user_id</code>,
                every Row Group’s <code>[min, max]</code> spans <code>[&quot;u_0001&quot;, &quot;u_9999&quot;]</code>,
                defeating Zone-Map pruning completely (fix: sort / Z-order / Hilbert-cluster before writing).
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'ai-columnar-lance-vortex',
      number: '2.2.2',
      title: '2024–2026 AI Columnar SOTA: Lance & Vortex vs. Parquet',
      depth: 'sota',
      summary:
        'Understand why traditional analytical formats hit a wall on random-access ML dataloaders, multimodal blobs, and vector search — and how Lance and Vortex rethink columnar internals.',
      prerequisites: ['Section 2.2.1 (Parquet Layout & Pages)'],
      terms: ['Lance', 'Vortex', 'random access take', 'structural encoding', 'cascading encoding', 'compressed-domain compute'],
      slides: [
        {
          id: 'why-parquet-stalls-ai-workloads',
          title: 'Where Parquet Breaks on Multimodal AI & Random-Access ML Workloads',
          subtitle: 'Parquet was engineered for sequential SQL table scans — shuffling 100M training samples or fetching top-K vector hits exposes its O(page) bottleneck.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: 'Parquet couples compression to 1 MB Data Pages and lacks O(1) offset lookup for variable-length rows; Lance enables O(1) random row access and Vortex enables extensible compressed-domain compute.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Lance (Multimodal AI &amp; Vector Table/File Format)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>The Parquet pain:</strong> Fetching 1 random row (e.g., top-10 RAG hit or shuffled PyTorch minibatch) forces Parquet to locate the page and decompress up to ~1 MB of surrounding rows + decode RLE/D-levels sequentially.</li>
                    <li><strong>Lance’s design (v2 structural encodings):</strong> Eliminates page-boundary decompression traps and stores out-of-line large blobs/embeddings with direct byte-offset lookup — achieving <strong>O(1) random row access</strong> (~100× faster random <code>take()</code> than Parquet on NVMe/S3!).</li>
                    <li><strong>Zero-copy &amp; schema evolution:</strong> Aligns directly with Apache Arrow buffers and lets you append new embedding/label columns without rewriting untouched image/text columns.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Vortex (Extensible Cascading Columnar Format)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>The Parquet pain:</strong> Parquet’s encoding set is fixed in Thrift spec and wraps everything in opaque Zstd/Snappy blocks, forcing full CPU decompression before filtering.</li>
                    <li><strong>Vortex’s design (LF AI &amp; Data / SpiralDB):</strong> Represents Arrow arrays as recursive trees of lightweight, <strong>cascading encodings</strong> (e.g., Frame-of-Reference + Bit-Packing, FSST fast string compression, ALP floating-point compression, Run-End).</li>
                    <li><strong>Compressed-domain compute:</strong> Supports <strong>random access</strong> and evaluating filters/projections directly on compressed Vortex arrays without eagerly decompressing every byte to flat Arrow RAM.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Lance', 'Vortex', 'random access', 'FSST', 'ALP', 'compressed-domain compute'],
          notes: (
            <>
              <p>
                Traditional analytics engines execute <strong>sequential full-column scans</strong> across a few filtered
                Row Groups — where Parquet and ORC remain unbeatable ecosystems with universal engine support (Spark,
                Trino, Snowflake, BigQuery, DuckDB).
              </p>
              <p>
                However, 2024–2026 AI/ML data pipelines introduced fundamentally different access patterns:
              </p>
              <ul>
                <li>
                  <strong>Global random shuffle &amp; top-K retrieval:</strong> Reading <code>row_indices = [412, 889012, 19402234]</code>{' '}
                  across multimodal tensors (images, audio, 1536-dim float32 embeddings) breaks Parquet’s page-level
                  compression granularity, turning 1,000 small lookups into gigabytes of wasted page decompression.
                </li>
                <li>
                  <strong>Adding derived feature/embedding columns:</strong> Recomputing a 1536-dim embedding shouldn’t
                  force rewriting 50 TB of existing raw text/image columns! Both <strong>Lance</strong> (used heavily
                  with LanceDB and Ray Data/Daft) and <strong>Vortex</strong> (backed by SpiralDB and contributed to LF
                  AI &amp; Data, with DuckDB/DataFusion integrations) directly target these bottlenecks while staying
                  Arrow-native.
                </li>
              </ul>
              <Callout kind="research" title="Parquet vs. ORC vs. Lance vs. Vortex Decision Matrix">
                Default to <strong>Parquet</strong> for Iceberg/Delta SQL lakehouse interoperability across Trino, Spark,
                Snowflake, and DuckDB (use <strong>ORC</strong> primarily in legacy Hive/Trino-heavy JVM stacks). Evaluate{' '}
                <strong>Lance</strong> when combining multimodal blobs, vector indexes (IVF-PQ/HNSW), and shuffled ML
                training reads; watch <strong>Vortex</strong> for ultra-fast compressed-domain scan + random-access
                Arrow workloads.
              </Callout>
            </>
          ),
        },
        {
          id: 'columnar-workload-comparison',
          title: 'Parquet vs. ORC vs. Lance / Vortex Access Pattern Fit',
          subtitle: 'No format dominates every dimension: sequential SQL interoperability vs. O(1) random row take.',
          tag: 'Trade-Offs',
          visual: (
            <MetricChart
              title="Qualitative Workload Fit Index (Higher = Stronger Architectural Fit)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                {
                  label: 'Parquet — Lakehouse SQL Interop (Iceberg/Delta)',
                  sublabel: 'Universal engine support + Zone Maps + Zstd/Dict',
                  value: 98,
                  displayValue: 'Universal Std',
                  tone: 'ok',
                },
                {
                  label: 'Parquet — Random Row Take (ML Shuffle / RAG)',
                  sublabel: 'Page-granularity Zstd decompression bottleneck',
                  value: 20,
                  displayValue: 'O(Page) Slow',
                  tone: 'danger',
                },
                {
                  label: 'Lance — Multimodal Random Take & Vector Hybrid',
                  sublabel: 'O(1) offset lookup + out-of-line blobs + Arrow',
                  value: 94,
                  displayValue: 'O(1) Fast Take',
                  tone: 'purple',
                },
                {
                  label: 'Vortex — Cascading Compressed-Domain Scan',
                  sublabel: 'ALP/FSST/BitPack trees + zero-copy Arrow compute',
                  value: 90,
                  displayValue: 'Extensible SOTA',
                  tone: 'teal',
                },
              ]}
              footnote="Workload fit reflects architectural design trade-offs rather than a single synthetic microbenchmark."
            />
          ),
          terms: ['Parquet', 'Lance', 'Vortex', 'Iceberg', 'Delta Lake'],
          notes: (
            <>
              <p>
                Compare the four workload bars from top to bottom. The green top bar confirms why{' '}
                <strong>Parquet</strong> remains the universal standard for SQL lakehouses (Iceberg, Delta, DuckDB,
                Spark): sequential full-column scans get massive Zstd/dictionary compression and Zone-Map pruning.
              </p>
              <p>
                Now look at the red second bar: when PyTorch or a RAG pipeline asks Parquet for 1,000 random row
                indices, Parquet must decompress whole ~1 MB Data Pages just to pluck 1 row per page. The bottom two bars
                show the 2024–2026 response: <strong>Lance</strong> gives <code>O(1)</code> random row lookups plus
                out-of-line image/vector storage, while <strong>Vortex</strong> enables evaluating filters directly on
                compressed arrays without unpacking everything into raw RAM first.
              </p>
            </>
          ),
        },
        {
          id: 'check-columnar-formats',
          title: 'Retrieval Check: Parquet Zone Maps, Dremel & Random-Access Cliffs',
          subtitle: 'Diagnose why predicate pushdown failed in a 10 TB Parquet table and why ML training stalled.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A team stores 10 TB of user click logs in Parquet with 128 MB Row Groups sorted only by ingestion_time. Analysts filter WHERE user_id = 'u_849201', yet queries still scan 99% of all Row Groups. Meanwhile, an ML team runs PyTorch random-index training reads directly off those Parquet files and sees 100% CPU saturation with tiny GPU utilization."
              prompt="Which pair of root causes + fixes addresses BOTH bottlenecks?"
              options={[
                {
                  id: 'a',
                  label: 'Parquet lacks Row Group Min/Max statistics entirely (fix: convert to CSV); PyTorch is slow because Parquet stores field names on every row',
                  detail: 'CSV supports faster random seeks by line number',
                },
                {
                  id: 'b',
                  label: 'Set Row Group size to 64 KB so every row is its own Row Group, fixing both SQL pruning and PyTorch random access',
                  detail: 'Tiny Row Groups have zero footer overhead',
                },
                {
                  id: 'c',
                  label: 'Switch from Zstd to JSON inside Parquet Data Pages so PyTorch skips decompression',
                  detail: 'JSON inside Parquet enables O(1) random indexing',
                },
                {
                  id: 'd',
                  label: 'Unsorted user_id makes every Row Group’s [min, max] Zone Map span the full keyspace (fix: sort/Z-order by user_id or enable Parquet Bloom Filters); PyTorch random take() decompresses whole ~1 MB Parquet pages per sample (fix: pre-shuffle batches sequentially or store training features in Lance/Vortex)',
                  detail: 'Zone Maps only prune when min/max ranges are disjoint or narrow; page-level compression penalizes random single-row reads',
                },
              ]}
              correctId="d"
              explanation="Parquet Row Group Min/Max Zone Maps only prune when the column is sorted or clustered (otherwise min ≈ 'u_0000' and max ≈ 'u_9999' in every Row Group, matching every query). Sorting/clustering by user_id or writing column Bloom Filters fixes SQL pruning. For random-row ML training, Parquet must decompress an entire Data Page (~1 MB) just to extract 1 random row; either pre-shuffle shards for sequential reads or use an O(1) random-access columnar format like Lance or Vortex."
            />
          ),
          terms: ['Zone Map', 'Bloom Filter', 'Z-order', 'Lance', 'Vortex'],
          notes: (
            <p>
              In Chapter 6 (Cloud Warehouses &amp; Open Lakehouses), we will see how Iceberg/Delta Lake manifest stats add
              file-level Min/Max pruning <em>above</em> Parquet’s Row-Group Zone Maps.
            </p>
          ),
        },
      ],
    },
  ],
};
