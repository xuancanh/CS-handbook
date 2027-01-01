import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, CodeWalkthrough, MetricChart, SequenceDiagram } from '@/primitives';

function ArrowBufferLayoutSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of row-wise JVM or Pickle object heap pointer-chasing vs Apache Arrow 64-byte aligned contiguous columnar buffers"
    >
      {/* Top: Row-wise */}
      <rect x="14" y="12" width="792" height="96" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="10" fontWeight="700" fill="var(--danger)">
        Legacy Row-Wise JDBC / Pickle / PyObject Heap (O(N) Pointer Chasing &amp; Copies)
      </text>
      <rect x="28" y="46" width="174" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="115" y="66" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Row 0: (42, "alpha")
      </text>
      <text x="115" y="82" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        PyTuple → PyLong → PyUnicode
      </text>

      <rect x="220" y="46" width="174" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="307" y="66" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Row 1: (NULL, NULL)
      </text>
      <text x="307" y="82" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Scattered malloc() + GC headers
      </text>

      <rect x="412" y="46" width="174" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="499" y="66" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Row 2: (99, "ai")
      </text>
      <text x="499" y="82" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        28–56B overhead per field!
      </text>

      <rect x="604" y="46" width="188" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="698" y="66" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Zero SIMD · L1 Cache Thrash
      </text>
      <text x="698" y="82" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Copy 1..5 across Wire/JVM/Py
      </text>

      {/* Bottom: Arrow Columnar */}
      <rect x="14" y="122" width="792" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="143" fontSize="10" fontWeight="700" fill="var(--ok)">
        Apache Arrow IPC / In-Memory RecordBatch (64-Byte Cache/SIMD Aligned, Zero-Copy FFI &amp; Wire Compatible)
      </text>

      <rect x="28" y="156" width="186" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="121" y="174" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Validity Bitmap (1 bit/row)
      </text>
      <text x="121" y="192" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [1, 0, 1, 1] (LSB packed)
      </text>
      <text x="121" y="210" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        64-byte padded buffer #0
      </text>

      <rect x="228" y="156" width="234" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="345" y="174" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Offsets Buffer (int32[N+1])
      </text>
      <text x="345" y="192" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [0, 5, 5, 7, 8]
      </text>
      <text x="345" y="210" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        O(1) slice length = off[i+1] - off[i]
      </text>

      <rect x="476" y="156" width="316" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="634" y="174" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Contiguous Values Data Buffer (UTF-8)
      </text>
      <text x="634" y="192" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        | a | l | p | h | a | a | i | z |
      </text>
      <text x="634" y="210" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        No null sentinel bytes · AVX-512 / GPU DMA ready
      </text>
    </svg>
  );
}

export const arrowIpcFlightAdbcTopic: Topic = {
  id: 'arrow-ipc-flight-adbc',
  number: '8.1',
  title: 'Zero-Copy Arrow IPC, Arrow Flight & ADBC',
  summary:
    'Quantify the O(N) serialization and copy tax of JDBC/ODBC and JVM-Python Pickle bridges, dissect Apache Arrow 64-byte aligned buffer layouts and the C Data Interface, and scale out with Arrow Flight parallel gRPC streams and ADBC.',
  status: 'ready',
  sections: [
    {
      id: 'serialization-copy-tax',
      number: '8.1.1',
      title: 'Why JDBC/ODBC & JVM↔Python Pickle Bottleneck Analytical & ML Feeds',
      depth: 'concept',
      summary:
        'Hand-trace the 5 redundant copies and O(N) heap allocations occurring when a columnar engine feeds Python ML training or BI tools over legacy row-oriented interfaces.',
      prerequisites: ['Chapters 2 & 4 (Columnar Parquet Formats, Spark/DuckDB Vectorized Compute)'],
      terms: ['serialization tax', 'JDBC', 'ODBC', 'pickle', 'Py4J', 'pointer chasing'],
      slides: [
        {
          id: 'why-row-transfer-burns-cpu',
          title: 'Basics: Why Passing Data Between SQL & Python Burns 80% CPU',
          subtitle: 'Understand JDBC/ODBC row cursors, JVM-to-Python Pickle boxing, and zero-copy FFI before reading Arrow layouts.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Legacy connectors convert fast columnar arrays into row tuples, box every field on the heap, and transpose them right back into columns on arrival.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Legacy Row-Bridge Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>JDBC / ODBC:</strong> Classic 1990s database drivers built around row-by-row cursors (<code>next()</code>)—forcing columnar warehouses to transpose columns back into rows.</li>
                  <li><strong>Pickle / Py4J:</strong> Spark’s legacy JVM-to-Python bridge that serializes rows into streams of tiny Python objects, triggering millions of heap <code>malloc()</code> calls.</li>
                  <li><strong>Pointer Chasing:</strong> Jumping across scattered RAM addresses to read individual boxed objects—destroying CPU L1/L2 cache prefetching.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Zero-Copy Columnar Bridge</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Apache Arrow:</strong> An open, language-independent in-memory columnar standard shared by DuckDB, Polars, Spark, PyArrow, and cuDF.</li>
                  <li><strong>Zero-Copy FFI (Foreign Function Interface):</strong> Instead of copying gigabytes between C++ and Python, DuckDB hands Python a tiny 80-byte struct of RAM pointers!</li>
                  <li><strong>64-Byte Alignment:</strong> Padding buffers to 64-byte boundaries so CPU SIMD instructions (AVX-512) and GPU DMA read them at full memory bandwidth.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['JDBC', 'ODBC', 'pickle', 'Py4J', 'pointer chasing', 'zero-copy'],
          notes: (
            <>
              <p>
                Read the left card first: when DuckDB, Snowflake, or Spark computes a query, your numbers already sit
                inside fast, contiguous arrays in memory. Yet sending those arrays to Python Pandas or PyTorch over
                legacy <strong>JDBC/ODBC</strong> or <strong>Pickle</strong> forces five wasteful steps: transpose
                columns into rows, box every cell, copy over a socket/pipe, unbox in Python, and transpose right back
                into NumPy arrays!
              </p>
              <p>
                Look at the right card: <strong>Apache Arrow</strong> eliminates that entire serialization tax by agreeing
                on one identical memory layout across C++, Rust, Java, and Python.
              </p>
            </>
          ),
        },
        {
          id: 'row-serde-tax-intuition',
          title: 'The O(N) Serialization & Copy Tax Across Engine Boundaries',
          subtitle: 'Modern analytical warehouses store columns contiguously—yet legacy connectors smash them back into rows.',
          tag: 'First Principles',
          takeaway: 'Every row-wise boundary forces columnar-to-row transposition, per-cell object boxing, and O(N) memory copies—turning 1 GB/s analytics into 50 MB/s Python feeds.',
          visual: <ArrowBufferLayoutSvg />,
          terms: ['columnar memory', 'row-wise SerDe', '64B alignment', 'validity bitmap'],
          notes: (
            <>
              <p>
                Walk through what happens when a Spark JVM executor or cloud warehouse sends <strong>10 million rows</strong>{' '}
                (10 columns, ~1 GB logical data) to a Python PyTorch/Pandas worker via legacy <code>pickle</code> or row-wise{' '}
                <strong>JDBC/ODBC</strong>:
              </p>
              <ol>
                <li>
                  <strong>Columnar-to-Row Transpose:</strong> The engine already holds contiguous <code>float64[]</code>{' '}
                  vectors in L2/L3 cache. To obey row-oriented JDBC/ODBC result-set cursors (<code>next()</code>), it
                  scatters values into row tuples.
                </li>
                <li>
                  <strong>Per-Cell Boxing &amp; Wire Framing:</strong> Every 8-byte float or 5-byte string gets tagged,
                  length-prefixed, or allocated as a separate heap object (a Python <code>int</code> object is 28 bytes;
                  a short string is 50+ bytes).
                </li>
                <li>
                  <strong>Socket / Pipe Copy &amp; Deserialization:</strong> The Python receiver parses the byte stream
                  row-by-row, allocates 100 million <code>PyObject</code>s, and then <em>transposes them right back</em>{' '}
                  into contiguous NumPy/Tensor columns!
                </li>
              </ol>
              <p>
                Benchmarks routinely show <strong>70–90% of wall-clock time</strong> in legacy Spark-to-Python UDFs or
                warehouse-to-Pandas pulls is burned purely on SerDe and memory transposition—not math or disk I/O.
              </p>
            </>
          ),
        },
        {
          id: 'transport-benchmark-metrics',
          title: 'Quantifying Transport Overhead: 10M Rows (1 GB Payload)',
          subtitle: 'Comparing end-to-end CPU serialization cycles and copies across legacy vs. Arrow-native stacks.',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Time & Copy Amplification to Transfer 10M Analytical Rows into Python/NumPy"
              defaultScale="log"
              items={[
                {
                  label: 'Legacy Row-Wise JDBC / ODBC',
                  sublabel: '5 memory copies · row-major boxing + client transpose',
                  value: 4200,
                  displayValue: '4,200 ms',
                  tone: 'danger',
                },
                {
                  label: 'JVM ↔ Python Pickle / Py4J',
                  sublabel: '4 memory copies · unpickle 10M PyTuples',
                  value: 3100,
                  displayValue: '3,100 ms',
                  tone: 'warn',
                },
                {
                  label: 'Arrow Flight (Parallel gRPC)',
                  sublabel: '1 network DMA · 4 parallel RecordBatch streams',
                  value: 80,
                  displayValue: '80 ms',
                  tone: 'accent',
                },
                {
                  label: 'Arrow C Data Interface (In-Process)',
                  sublabel: '0 copies · FFI pointer handoff (DuckDB → PyArrow)',
                  value: 4,
                  displayValue: '4 ms',
                  tone: 'ok',
                },
              ]}
              footnote="Arrow in-process FFI exchanges only struct pointers (ArrowArray + ArrowSchema), making handoff O(1) independent of row count N."
            />
          ),
          terms: ['Arrow C Data Interface', 'Arrow Flight', 'zero-copy', 'PyCapsule'],
          notes: (
            <p>
              With the <strong>Arrow C Data Interface</strong> (and its safe Python wrapper, the{' '}
              <strong>Arrow PyCapsule Interface</strong>), transferring a 10 GB table from DuckDB or Polars into
              PyArrow, PyTorch, or cuDF takes <strong>microseconds</strong>: no bytes are copied, and memory ownership
              is managed cleanly via a C <code>release()</code> callback pointer.
            </p>
          ),
        },
      ],
    },
    {
      id: 'arrow-ipc-internals',
      number: '8.1.2',
      title: 'Apache Arrow Specification: Buffers, Alignment & C Data Interface',
      depth: 'internals',
      summary:
        'Inspect the exact Arrow IPC RecordBatch wire/memory layout: 64-byte alignment, LSB validity bitmaps, int32/int64 offsets, and zero-copy C Data Interface structs.',
      terms: ['Arrow IPC', 'RecordBatch', '64-byte alignment', 'ArrowArray', 'ArrowSchema', 'Flatbuffers'],
      slides: [
        {
          id: 'arrow-three-buffers-primer',
          title: 'Basics: How Arrow Represents Strings & Nulls in 3 Flat Buffers',
          subtitle: 'Trace a 4-row string column ["alpha", NULL, "ai", "z"] before inspecting Arrow IPC binary headers.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Arrow stores variable-length strings as three contiguous byte buffers (Validity Bitmap, int32 Offsets, Raw UTF-8 Data) with zero pointers.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Worked 4-Row Example: [&quot;alpha&quot;, NULL, &quot;ai&quot;, &quot;z&quot;]</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  1. <strong>Validity Bitmap:</strong> [1, 0, 1, 1] (bit 1 = NULL)<br />
                  2. <strong>Offsets (int32[5]):</strong> [0, 5, 5, 7, 8]<br />
                  3. <strong>Data Buffer (UTF-8):</strong> &quot;alphaaiz&quot; (8 bytes)<br /><br />
                  Row 2 length = off[3] - off[2] = 7 - 5 = 2 (&quot;ai&quot;)!
                </div>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>IPC &amp; Memory-Mapping Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li><strong>RecordBatch:</strong> A vertical slice of Arrow columns representing N rows (e.g., 65,536 rows) packaged together for processing or streaming.</li>
                  <li><strong>Flatbuffers:</strong> A zero-copy binary metadata format (used by Arrow headers) read directly from RAM without parsing JSON or Protobuf tags.</li>
                  <li><strong><code>mmap()</code>:</strong> Mapping an Arrow IPC file directly into virtual memory so OS pages load on demand with zero deserialization.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['RecordBatch', 'Validity Bitmap', 'Offsets Buffer', 'Flatbuffers', 'mmap'],
          notes: (
            <>
              <p>
                Walk through the 4-row example on the left card: instead of allocating four separate Python string
                objects scattered across the heap, Arrow packs all characters back-to-back into one 8-byte{' '}
                <strong>Data Buffer</strong> (<code>&quot;alphaaiz&quot;</code>). A tiny <strong>Offsets Buffer</strong>{' '}
                gives the exact start/end byte of every row in O(1) time, and a 1-bit-per-row{' '}
                <strong>Validity Bitmap</strong> tracks <code>NULL</code>s cleanly.
              </p>
              <p>
                On the right card, note why <strong>Flatbuffers</strong> and <strong><code>mmap()</code></strong> turn
                Arrow into both an in-memory format and a wire/IPC format: the bytes sitting in RAM are byte-for-byte
                identical to the bytes sent over a socket.
              </p>
            </>
          ),
        },
        {
          id: 'arrow-buffer-bitfield',
          title: 'Inside an Arrow RecordBatch Message (IPC Framing)',
          subtitle: 'How Arrow achieves identical byte layout in RAM and on the wire (zero deserialization).',
          tag: 'Wire & Memory Format',
          visual: (
            <BitField
              title="Arrow IPC Encapsulated Message Format (Stream / File)"
              wordWidthLabel="8-byte aligned IPC framing"
              segments={[
                {
                  id: 'cont',
                  bits: '0..31',
                  name: '0xFFFFFFFF',
                  value: 'Continuation',
                  widthWeight: 1.2,
                  tone: 'purple',
                  description:
                    '4-byte IPC continuation token marking the start of an encapsulated RecordBatch or Schema message (0x00000000 signals end-of-stream).',
                },
                {
                  id: 'meta-len',
                  bits: '32..63',
                  name: 'metadata_len',
                  value: 'int32 LE',
                  widthWeight: 1.2,
                  tone: 'accent',
                  description:
                    'Byte length of the Flatbuffers Message header describing schema, record length, field null_count, and exact (offset, length) of every buffer in the body.',
                },
                {
                  id: 'flatbuf',
                  bits: '64..M',
                  name: 'Flatbuffers Header',
                  value: 'Schema / Batch',
                  widthWeight: 2,
                  tone: 'teal',
                  description:
                    'Zero-copy Flatbuffers metadata: tells the reader the exact byte offset of each validity bitmap, offsets buffer, and values buffer without parsing rows.',
                  hardwareEffect: 'Reader can mmap() a file or recv() a buffer and read columns directly without decoding.',
                },
                {
                  id: 'pad',
                  bits: 'M..64k',
                  name: '64B Align Pad',
                  value: '0x00..',
                  widthWeight: 1,
                  tone: 'default',
                  description:
                    'Arrow recommends 64-byte alignment (and guarantees at least 8-byte alignment in IPC bodies) so buffers align cleanly to CPU cache lines and AVX-512 registers.',
                  hardwareEffect: 'Prevents unaligned SIMD loads and split cache-line penalties.',
                },
                {
                  id: 'body',
                  bits: 'Body',
                  name: 'Contiguous Column Buffers',
                  value: 'Bitmap + Off + Data',
                  widthWeight: 3,
                  tone: 'ok',
                  description:
                    'Concatenated raw buffers: Validity Bitmaps (ceil(N/8) bytes padded to 64B), Offsets (int32/int64), and Values (fixed primitives or UTF-8 bytes).',
                  hardwareEffect: 'Direct DMA / zero-copy mmap() or GPU H2D transfer without CPU touch.',
                },
              ]}
            />
          ),
          terms: ['Flatbuffers', 'IPC Stream', '64B alignment', 'RecordBatch', 'mmap'],
          notes: (
            <>
              <p>
                Notice the key contrast with Parquet (Chapter 2): <strong>Parquet</strong> is a{' '}
                <em>disk/object-store</em> format optimized for minimal byte footprint via dictionary, RLE, bit-packing,
                and Zstd compression—so you <em>must</em> CPU-decode Parquet pages before running vectorized SIMD
                operations. <strong>Apache Arrow</strong> is an <em>in-memory &amp; wire</em> format optimized for{' '}
                <strong>O(1) random access and SIMD execution</strong>: fixed-width values sit uncompressed at{' '}
                <code>base_ptr + index * width</code>, padded to 64-byte (512-bit) cache-line/AVX-512 boundaries.
              </p>
              <Callout kind="invariant" title="Validity Bitmaps &amp; Null Handling">
                Every nullable Arrow array carries a separate <strong>Validity Bitmap</strong> buffer (1 bit per element,
                Least-Significant-Bit ordering: bit <code>i % 8</code> of byte <code>floor(i / 8)</code>). A{' '}
                <code>1</code> means valid; <code>0</code> means null. Because nullness lives out-of-band in a dense
                bitmap, SIMD engines can bitwise-AND two validity bitmaps 512 rows at a time in one CPU instruction!
              </Callout>
            </>
          ),
        },
        {
          id: 'arrow-c-data-interface',
          title: 'Zero-Copy In-Process Exchange: Arrow C Data Interface',
          subtitle: 'How DuckDB (C++), Polars (Rust), and PyArrow share gigabytes in RAM with zero serialization.',
          tag: 'FFI Internals',
          visual: (
            <CodeWalkthrough
              title="Arrow C Data Interface ABI (abi.h) & Python PyCapsule"
              filename="arrow_c_ffi.c"
              language="c"
              code={`struct ArrowArray {
  int64_t length;
  int64_t null_count;
  int64_t offset;
  int64_t n_buffers;          // e.g. 2 for int64 (bitmap, values); 3 for utf8
  int64_t n_children;         // >0 for Struct / List nested types
  const void** buffers;       // raw pointers directly into producer RAM!
  struct ArrowArray** children;
  struct ArrowArray* dictionary;
  void (*release)(struct ArrowArray*);  // consumer calls when done
  void* private_data;
};`}
              steps={[
                {
                  title: 'Buffer Pointer Array (Zero Copy)',
                  lines: [5, 7],
                  tag: 'Raw Pointers',
                  explanation:
                    'buffers[0] points to the validity bitmap, buffers[1] to offsets or values, etc. No bytes are copied across C++/Rust/Python boundaries.',
                },
                {
                  title: 'Nested Types via Children',
                  lines: [6, 8],
                  tag: 'Arbitrary Schemas',
                  explanation:
                    'Structs, Lists, and Maps compose recursively via children[] pointers—so complex nested Arrow schemas cross FFI without flattening.',
                },
                {
                  title: 'Deterministic Lifetime Ownership',
                  lines: [10, 11],
                  tag: 'Memory Safety',
                  explanation:
                    'When the consumer (e.g., PyTorch or Polars) finishes reading, it invokes array->release(array), letting the producer free or decrement Arc/shared_ptr safely.',
                },
              ]}
            />
          ),
          terms: ['ArrowArray', 'ArrowSchema', 'buffers', 'release callback', 'PyCapsule'],
          notes: (
            <>
              <p>
                Walk through the three highlighted steps of the <code>ArrowArray</code> C struct above: lines 5 and 7
                hold the raw memory pointers (<code>buffers[0]</code> for validity bitmap, <code>buffers[1]</code> for
                values/offsets) directly into the producer’s RAM; lines 6 and 8 handle nested structs and lists
                recursively via <code>children[]</code>; and lines 10–11 pass a <code>release()</code> function pointer so
                the consumer safely notifies the producer when it is done reading.
              </p>
              <p>
                Standardized across Python via the <strong>Arrow PyCapsule Protocol</strong> (
                <code>__arrow_c_array__</code>, <code>__arrow_c_stream__</code>), this tiny 80-byte C struct requires{' '}
                <em>no shared runtime dependency</em> (not even linking <code>libarrow.so</code>!). Any C++, Rust,
                Zig, or Go library can export/import Arrow data directly.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'arrow-flight-and-adbc',
      number: '8.1.3',
      title: 'Arrow Flight Parallel Streams & ADBC Columnar Connectivity',
      depth: 'mechanism',
      summary:
        'Scale zero-copy Arrow across the network using Arrow Flight partitioned endpoints and replace legacy ODBC/JDBC drivers with ADBC.',
      terms: ['Arrow Flight', 'GetFlightInfo', 'DoGet', 'FlightEndpoint', 'ADBC', 'Flight SQL'],
      slides: [
        {
          id: 'why-single-socket-stalls',
          title: 'Basics: Why 100-Node Clusters Still Funnel Through 1 Socket',
          subtitle: 'Understand the coordinator bottleneck in JDBC/ODBC before tracing Arrow Flight parallel streams and ADBC.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Arrow Flight splits metadata planning from parallel worker-to-client gRPC data streams; ADBC provides a standard SQL driver API over Arrow.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>The Single-Coordinator Bottleneck</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Suppose a 32-node Trino or Dremio cluster scans 50M ML training rows in 2 seconds. Under classic
                  JDBC/ODBC, all 32 workers must funnel those rows through <strong>one coordinator node</strong> and
                  one TCP socket into one Python client—capping transfer at ~50–150 MB/s while 31 workers sit idle!
                </p>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Arrow Flight &amp; ADBC Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Arrow Flight:</strong> High-speed RPC protocol over HTTP/2 gRPC that returns partition <em>Tickets</em> so clients pull Arrow RecordBatches directly from multiple worker nodes in parallel.</li>
                  <li><strong>Flight SQL:</strong> Standardized SQL command layer on top of Arrow Flight.</li>
                  <li><strong>ADBC (Arrow Database Connectivity):</strong> Drop-in columnar replacement for JDBC/ODBC returning zero-copy Arrow streams across Postgres, DuckDB, Snowflake, and Flight SQL.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Arrow Flight', 'Flight SQL', 'ADBC', 'gRPC'],
          notes: (
            <>
              <p>
                Read the left card to spot the classic hidden bottleneck when feeding distributed ML clusters from a
                warehouse: even when storage and query compute scale horizontally, pulling the output through a single
                JDBC/ODBC cursor forces all traffic through one coordinator node.
              </p>
              <p>
                On the right card, <strong>Arrow Flight</strong> solves horizontal bandwidth with parallel worker streams
                (traced step-by-step on the next slide), while <strong>ADBC</strong> gives application developers a
                clean, standard driver API without rewriting code for custom gRPC calls.
              </p>
            </>
          ),
        },
        {
          id: 'arrow-flight-sequence',
          title: 'Arrow Flight: Partitioned Parallel gRPC Streams',
          subtitle: 'Why single-socket result pagination bottlenecks distributed query engines—and how Flight fans out.',
          tag: 'Network Protocol',
          visual: (
            <SequenceDiagram
              title="Arrow Flight Partitioned Parallel Read (Coordinator + N Workers)"
              actors={[
                { id: 'client', label: 'Client / PyTorch', sublabel: 'N reader threads' },
                { id: 'coord', label: 'Flight Coordinator', sublabel: 'GetFlightInfo' },
                { id: 'w1', label: 'Worker Node 1', sublabel: 'Ticket T1' },
                { id: 'w2', label: 'Worker Node 2', sublabel: 'Ticket T2' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'coord',
                  label: '1. GetFlightInfo(FlightDescriptor)',
                  detail: 'Client sends SQL query or dataset path to coordinator.',
                  cost: '1 RPC',
                },
                {
                  from: 'coord',
                  to: 'client',
                  label: '2. FlightInfo(Schema + [Endpoint(T1, W1), Endpoint(T2, W2)])',
                  detail: 'Coordinator does NOT proxy the data! It returns a list of partition Tickets + worker locations.',
                  kind: 'return',
                  cost: 'metadata only',
                },
                {
                  from: 'client',
                  to: 'w1',
                  label: '3a. DoGet(Ticket T1) → Stream of Arrow RecordBatches',
                  detail: 'Client opens parallel HTTP/2 gRPC stream directly to Worker 1, receiving raw IPC frames.',
                  cost: '10+ GB/s agg.',
                },
                {
                  from: 'client',
                  to: 'w2',
                  label: '3b. DoGet(Ticket T2) → Stream of Arrow RecordBatches',
                  detail: 'Simultaneously streams partition 2 from Worker 2 in parallel—zero coordinator bottleneck!',
                  cost: 'parallel I/O',
                },
              ]}
            />
          ),
          terms: ['GetFlightInfo', 'DoGet', 'FlightDescriptor', 'Ticket', 'Flight SQL'],
          notes: (
            <>
              <p>
                Notice the architectural leap: in classic JDBC/ODBC, even a 100-node MPP warehouse must funnel the entire
                result set through a <strong>single coordinator socket</strong>, creating an immediate bottleneck.{' '}
                <strong>Arrow Flight</strong> separates planning (<code>GetFlightInfo</code>) from data transfer (
                <code>DoGet</code> / <code>DoPut</code>), returning multiple <code>FlightEndpoint</code> tickets so
                distributed clients (e.g., 8 Ray/PyTorch workers) pull partitions directly from worker nodes in parallel
                over HTTP/2 gRPC with custom payload framing avoiding protobuf copy overhead for the RecordBatch body!
              </p>
              <p>
                <strong>ADBC (Arrow Database Connectivity)</strong> brings this same columnar model to database client
                APIs: instead of forcing applications to learn gRPC Flight idioms, ADBC provides a clean standard driver
                API (in C, Go, Python, Rust, Java) returning Arrow streams—supporting PostgreSQL, DuckDB, Snowflake,
                BigQuery, SQLite, and Flight SQL backends seamlessly.
              </p>
            </>
          ),
        },
        {
          id: 'check-arrow-adbc',
          title: 'Retrieval Check: Zero-Copy Arrow & Flight Architecture',
          subtitle: 'Identify why a Python feature extraction job remained CPU-bound even after switching to Parquet.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An ML team loads a 40 GB Parquet dataset in Spark, runs a PySpark @udf (without Arrow enabled) to compute regex features, and then pulls 50M rows into a PyTorch training cluster via standard single-connection psycopg2 / JDBC pagination."
              prompt="Which pair of architectural changes eliminates BOTH bottlenecks?"
              options={[
                {
                  id: 'a',
                  label: 'Enable Snappy compression on Parquet and switch JDBC fetchSize from 1,000 to 10,000',
                  detail: 'Slightly reduces socket round-trips but still incurs full row-wise SerDe and Pickle copies',
                },
                {
                  id: 'b',
                  label: 'Switch from Parquet to JSON Lines so Python json.loads() avoids JVM Pickle overhead',
                  detail: 'JSON parsing is even slower than Pickle SerDe',
                },
                {
                  id: 'c',
                  label: 'Replace row-wise PySpark UDFs with Arrow-backed Pandas/Vectorized UDFs (or DuckDB/Polars via Arrow C Data Interface) AND pull partitions in parallel via Arrow Flight / ADBC instead of single-socket JDBC',
                  detail: 'Eliminates JVM↔Python Pickle boxing AND coordinator socket serialization bottlenecks',
                },
                {
                  id: 'd',
                  label: 'Use Arrow IPC on disk instead of Parquet so S3 storage shrinks by 10x',
                  detail: 'Arrow IPC is uncompressed for RAM/wire speed; Parquet is much smaller on disk',
                },
              ]}
              correctId="c"
              explanation="Row-wise PySpark UDFs serialize every batch through Pickle/Py4J between the JVM and Python workers, and single-connection JDBC transposes columnar batches back into boxed rows through a single coordinator socket. Arrow-backed vectorized UDFs (or in-process DuckDB/Polars exporting via the Arrow C Data Interface) keep columns in 64B-aligned buffers, while Arrow Flight / ADBC streams RecordBatches across parallel endpoints directly into Arrow/PyTorch tensors."
            />
          ),
          terms: ['vectorized UDF', 'Arrow Flight', 'ADBC', 'C Data Interface'],
          notes: (
            <p>
              Remember the division of labor: keep <strong>Parquet / Lance</strong> on object storage for compact
              compressed persistence, and use <strong>Arrow / Flight / ADBC</strong> in memory and on the wire!
            </p>
          ),
        },
      ],
    },
  ],
};
