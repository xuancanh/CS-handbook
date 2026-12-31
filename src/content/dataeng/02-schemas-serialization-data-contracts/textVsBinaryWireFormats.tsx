import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function JsonVsAvroVsProtobufSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Byte-level comparison of JSON text framing, Protobuf tagged wire fields, and Avro schema-less binary framing"
    >
      {/* Row 1: JSON */}
      <rect x="14" y="14" width="792" height="66" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="28" y="34" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        1. JSON Text (~52 bytes) — Repeated field names + ASCII digits + delimiters on EVERY record
      </text>
      <rect x="28" y="43" width="760" height="26" rx="4" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="40" y="60" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123;&quot;order_id&quot;:150,&quot;amount_cents&quot;:-2,&quot;coupon&quot;:&quot;VIP20&quot;&#125;  ← 65% of bytes are repeated keys &amp; quotes!
      </text>

      {/* Row 2: Protobuf */}
      <rect x="14" y="92" width="792" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="28" y="112" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        2. Protobuf Wire (~14 bytes) — Compact (field_num &lt;&lt; 3 | wire_type) tags + LEB128/ZigZag varints
      </text>
      <rect x="28" y="122" width="132" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="94" y="139" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">08 96 01 (f1=150)</text>

      <rect x="172" y="122" width="150" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="247" y="139" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">10 03 (f2=-2 sint32)</text>

      <rect x="334" y="122" width="218" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="443" y="139" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">1A 05 56 49 50 32 30 (&quot;VIP20&quot;)</text>

      <text x="568" y="139" fontSize="8.4" fill="var(--text-secondary)">Unknown tags safely skipped</text>

      {/* Row 3: Avro */}
      <rect x="14" y="172" width="792" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="28" y="192" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. Avro Payload (~11 bytes + optional 10B Single-Object Header) — Zero field names, zero field tags!
      </text>
      <rect x="28" y="202" width="138" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="97" y="219" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">[C3 01 + 8B fp]</text>

      <rect x="178" y="202" width="90" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="223" y="219" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">AC 02 (150)</text>

      <rect x="280" y="202" width="78" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="319" y="219" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">03 (-2)</text>

      <rect x="370" y="202" width="212" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="476" y="219" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">02 0A 56 49 50 32 30</text>

      <text x="596" y="219" fontSize="8.4" fill="var(--text-secondary)">Needs Writer Schema to decode</text>
    </svg>
  );
}

export const dataeng02Topic01WireFormats: Topic = {
  id: 'text-vs-binary-wire-formats',
  number: '2.1',
  title: 'Why Text Formats Break at Scale: Avro & Protobuf Wire Encoding',
  summary:
    'Analyze why CSV and JSON fail in petabyte pipelines, derive LEB128 varint and ZigZag bit encodings, and contrast Protobuf field-tag framing with Avro schema-less payloads.',
  status: 'ready',
  sections: [
    {
      id: 'why-csv-json-break',
      number: '2.1.1',
      title: 'Why CSV and JSON Break at Petabyte Scale',
      depth: 'concept',
      summary:
        'Move past toy files to see how quoting ambiguities, un-typed nulls, repeated schema keys, and CPU parsing bottlenecks break CSV/JSON pipelines.',
      terms: ['CSV', 'JSON', 'NDJSON', 'schema drift', 'IEEE 754 precision loss', 'quoting ambiguity'],
      slides: [
        {
          id: 'csv-and-json-failure-modes',
          title: 'First Principles: The Hidden Costs of CSV and JSON',
          subtitle: 'Human readability comes with severe CPU, bandwidth, and data-corruption taxes at billions of events per day.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'CSV lacks types and safe newline boundaries; JSON repeats schema keys on every row and corrupts 64-bit IDs in float64 parsers.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why CSV Fails Beyond Megabytes
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>No type system:</strong> <code>&quot;&quot;</code> vs <code>NULL</code>, <code>&quot;0042&quot;</code> vs integer <code>42</code>, and date formats (<code>03/04/25</code>) are ambiguous guesses.</li>
                    <li><strong>Non-splittable multiline trap:</strong> A quoted description containing <code>\n</code> breaks naive line-splitting across Spark/Hadoop byte ranges!</li>
                    <li><strong>Quoting/escape drift:</strong> Unescaped commas or trailing backslashes silently shift every subsequent column by 1 slot.</li>
                    <li><strong>Zero evolution:</strong> Reordering or inserting a middle column corrupts positional parsers immediately.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why JSON Struggles at Petabyte Scale
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Repeated-key bloat:</strong> Storing <code>&quot;event_timestamp&quot;:</code> 10<sup>10</sup> times wastes 60–85% of raw bytes on field names &amp; punctuation.</li>
                    <li><strong>CPU parsing tax:</strong> Byte-by-byte UTF-8 lexing, escape decoding, and hash-map allocation often consume 40–70% of Spark/Flink worker CPU!</li>
                    <li><strong>Silent 64-bit integer corruption:</strong> JSON has only <code>number</code>; JavaScript/jq/default parsers load <code>int64</code> IDs into IEEE 754 <code>float64</code> (53-bit mantissa), silently rounding IDs &gt; <code>9,007,199,254,740,992</code>!</li>
                    <li><strong>Schema drift:</strong> One producer emits <code>price: &quot;19.99&quot;</code> (string) instead of <code>19.99</code> (number) and crashes downstream jobs.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['CSV', 'JSON', 'float64 precision loss', 'splittability'],
          notes: (
            <>
              <p>
                Suppose an ad-tech pipeline emits 100 billion click events/day. If each JSON event has 200 bytes of
                repeated field names and only 80 bytes of actual values, moving to binary serialization eliminates 20 TB
                of daily network/Kafka traffic before compression even starts — and eliminates character-by-character JSON
                deserialization CPU bottlenecks.
              </p>
              <Callout kind="pitfall" title="The 2⁵³ Snowflake / Twitter ID Trap in JSON">
                64-bit distributed IDs (Snowflake IDs, Stripe/Kafka internal IDs) routinely exceed{' '}
                <code>2^53 ≈ 9 × 10^15</code>. Passing them as unquoted JSON numbers through any browser, Node/JS
                service, or Python/SQL <code>DOUBLE</code> coercion silently alters the low bits (e.g.,{' '}
                <code>9007199254740993 → 9007199254740992</code>), causing phantom duplicate joins! Binary formats
                encode exact 64-bit integer types natively.
              </Callout>
            </>
          ),
        },
        {
          id: 'serialization-throughput-chart',
          title: 'Relative Wire Size & Decode Throughput (Text vs. Binary)',
          subtitle: 'Replacing ASCII parsing and repeated keys with typed binary framing cuts both wire bytes and CPU cycles.',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Typical Payload Size for 1,000-Field/Nested Event Batch (Relative Bytes)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                {
                  label: 'JSON (uncompressed UTF-8)',
                  sublabel: 'Repeated keys + ASCII integers + quotes',
                  value: 100,
                  displayValue: '1.00× (Baseline)',
                  tone: 'danger',
                },
                {
                  label: 'Protobuf (wire binary)',
                  sublabel: 'Field tags + varint/ZigZag + packed arrays',
                  value: 34,
                  displayValue: '~0.34×',
                  tone: 'accent',
                },
                {
                  label: 'Avro (payload binary)',
                  sublabel: 'Zero tags/names; requires writer schema',
                  value: 26,
                  displayValue: '~0.26×',
                  tone: 'ok',
                },
                {
                  label: 'Parquet (columnar + Zstd)',
                  sublabel: 'Cross-row RLE + dictionary + column compression',
                  value: 11,
                  displayValue: '~0.11×',
                  tone: 'purple',
                },
              ]}
              footnote="Exact ratios depend on schema width, string entropy, and numeric sparsity; Avro shines on wide schemas because tags are omitted."
            />
          ),
          terms: ['Protobuf', 'Avro', 'Parquet', 'wire size'],
          notes: (
            <p>
              Notice the progression: row-oriented binary formats (<strong>Protobuf</strong> and <strong>Avro</strong>)
              shrink single-event wire payloads 3–4× for streaming backbones (Kafka, gRPC), while columnar formats (
              <strong>Parquet</strong>, <strong>ORC</strong>, <strong>Lance</strong>, <strong>Vortex</strong>) exploit
              cross-row correlation across thousands of rows to shrink analytical storage 8–15× further.
            </p>
          ),
        },
      ],
    },
    {
      id: 'avro-and-protobuf-internals',
      number: '2.1.2',
      title: 'Binary Wire Internals: Varint, ZigZag, Protobuf Tags & Avro Framing',
      depth: 'internals',
      summary:
        'Decode exact Protobuf tag bits and LEB128 varints, understand ZigZag mapping for signed integers, and compare Avro’s schema-less payload against Protobuf’s self-tagged fields.',
      prerequisites: ['Section 2.1.1 (Text vs Binary)'],
      terms: ['LEB128', 'varint', 'ZigZag', 'wire_type', 'field_number', 'Single-Object Encoding', 'sync marker'],
      slides: [
        {
          id: 'protobuf-tag-and-varint-bits',
          title: 'Protobuf Bit Layout: Field Tags, Wire Types & LEB128 Varints',
          subtitle: 'Every Protobuf field starts with a single varint header packing the field number and how many bytes follow.',
          tag: 'Wire Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="Protobuf 1-Byte Field Key Header (for field_number 1..15)"
                wordWidthLabel="8-bit Tag Byte = (field_number << 3) | wire_type"
                segments={[
                  {
                    id: 'cont',
                    bits: '7',
                    name: 'MSB (Cont.)',
                    value: '0',
                    widthWeight: 1,
                    tone: 'warn',
                    description:
                      'LEB128 continuation bit: 0 = final byte of tag (field numbers 1–15 fit in 1 byte!); 1 = more tag bytes follow (field numbers 16–2047 take 2 tag bytes).',
                  },
                  {
                    id: 'fnum',
                    bits: '6:3',
                    name: 'field_number',
                    value: '0011 (3)',
                    widthWeight: 4,
                    tone: 'accent',
                    description:
                      '4-bit field identifier in the 1-byte fast path (e.g., field #3). Hot fields should always use field numbers 1–15 to save 1 byte per record!',
                  },
                  {
                    id: 'wtype',
                    bits: '2:0',
                    name: 'wire_type',
                    value: '010 (2 = LEN)',
                    widthWeight: 3,
                    tone: 'ok',
                    description:
                      '3-bit wire type tells an old parser how to skip unknown fields: 0=Varint, 1=64-bit(I64), 2=Length-delimited(LEN: string/bytes/submsg/packed), 5=32-bit(I32).',
                    hardwareEffect: 'Header 0x1A = (3 << 3) | 2 = field #3, length-delimited.',
                  },
                ]}
              />
              <Derivation
                title="LEB128 Varint & ZigZag Bijection (Why int32(-2) Costs 10 Bytes!)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. LEB128 Varint (7 payload bits/byte, little-endian groups)',
                    tex: '150_{10} = 10010110_2 \\;\\longrightarrow\\; \\underbrace{1\\,0010110}_{\\text{0x96 (more=1)}} \\;\\underbrace{0\\,0000001}_{\\text{0x01 (more=0)}}',
                    note: 'Lower 7 bits come first with MSB=1; upper bits follow with MSB=0. Small numbers (0..127) take just 1 byte.',
                  },
                  {
                    label: '2. Negative int32 Trap (Sign-Extended to 64-bit Two’s Complement)',
                    tex: '-2_{10} \\xrightarrow{\\text{int32}} \\texttt{FF FF FF FF FF FF FF FF FE 01}_{16}\\quad (\\mathbf{10\\text{ bytes!}})',
                    note: 'Protobuf always sign-extends negative int32/int64 to 64 bits before LEB128 encoding — burning 10 bytes for -1 or -2!',
                  },
                  {
                    label: '3. ZigZag Encoding (sint32 / Avro int & long)',
                    tex: '\\text{ZigZag}_W(n) = (n \\ll 1) \\oplus (n \\gg_{\\text{arith}} (W - 1))',
                    note: 'Maps 0→0, -1→1, 1→2, -2→3, 2→4... So sint32(-2) encodes as 0x03 (1 byte instead of 10!).',
                  },
                ]}
              />
            </div>
          ),
          terms: ['wire_type', 'LEB128', 'ZigZag', 'sint32', 'field_number'],
          notes: (
            <>
              <p>
                Two crucial Protobuf engineering rules emerge directly from these bits:
              </p>
              <ul>
                <li>
                  <strong>Always use <code>sint32</code>/<code>sint64</code> for columns that can be negative</strong>{' '}
                  (refunds, temperature deltas, coordinates), because regular <code>int32</code> burns 10 bytes on
                  every negative value!
                </li>
                <li>
                  <strong>Why Protobuf can skip unknown fields without a schema lookup:</strong> Because every tag embeds{' '}
                  <code>wire_type</code>, an old consumer encountering a newly added field <code>#9</code> knows immediately
                  whether to read 1 varint (<code>0</code>), 8 bytes (<code>1</code>), a length prefix + N bytes (
                  <code>2</code>), or 4 bytes (<code>5</code>) — and preserves those unknown bytes when re-serializing!
                </li>
                <li>
                  <strong><code>proto3</code> explicit <code>optional</code>:</strong> In standard <code>proto3</code>,
                  scalar fields default to zero and omit zero values on the wire (making <code>0</code> indistinguishable
                  from “unset”). Always declare <code>optional int32 discount = 5;</code> in analytics schemas so
                  explicit zero vs missing <code>NULL</code> stays distinct.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'avro-vs-protobuf-framing',
          title: 'Avro vs. Protobuf: Schema-Less Payloads & Splittable Container Files',
          subtitle: 'Avro strips all tags from the record payload, trading per-record self-description for maximum density and splittable batch files.',
          tag: 'Wire Comparison',
          takeaway: 'Avro payloads contain zero field tags or names — decoding requires the exact Writer Schema (via container header or 10-byte Single-Object fingerprint).',
          visual: <JsonVsAvroVsProtobufSvg />,
          terms: ['Avro', 'Single-Object Encoding', 'Writer Schema', 'Reader Schema', 'sync marker'],
          notes: (
            <>
              <p>
                Unlike Protobuf, <strong>Apache Avro</strong> stores <strong>no field numbers or type tags</strong>{' '}
                inside each record. Fields are concatenated strictly in schema order using ZigZag varints for{' '}
                <code>int</code>/<code>long</code>, IEEE 754 for <code>float</code>/<code>double</code>, length-prefixed
                UTF-8 for <code>string</code>, and a ZigZag branch index for <code>union</code>s (e.g.,{' '}
                <code>[&quot;null&quot;, &quot;string&quot;]</code>).
              </p>
              <ul>
                <li>
                  <strong>How Avro solves Kafka streaming (Single-Object Encoding / Confluent Wire Format):</strong>{' '}
                  Each Kafka message prepends a small schema-ID header (e.g., Confluent’s <code>0x00</code> magic byte +
                  4-byte Schema Registry ID, or Avro’s standard Single-Object <code>0xC3 0x01</code> + 8-byte CRC-64-AVRO
                  fingerprint). The consumer fetches the immutable <strong>Writer Schema</strong> once, caches it, and
                  performs <em>schema resolution</em> into its own <strong>Reader Schema</strong>.
                </li>
                <li>
                  <strong>Why Avro won Hadoop/batch container files (<code>.avro</code>):</strong> An Avro Object
                  Container File writes the JSON schema once in the file header, packs records into compressed blocks,
                  and inserts a 16-byte random <strong>sync marker</strong> between blocks. Distributed engines (Spark)
                  can seek to any byte offset in a 10 GB <code>.avro</code> file, scan to the next sync marker, and split
                  decoding across dozens of workers in parallel! (Raw concatenated Protobuf streams lack built-in sync
                  markers.)
                </li>
              </ul>
              <Callout kind="invariant" title="Avro vs. Protobuf Rule of Thumb">
                Choose <strong>Protobuf</strong> for gRPC microservice RPCs and strongly typed code-gen ecosystems (Go,
                Rust, C++, Java) where backward/forward skipping without a registry lookup matters. Choose{' '}
                <strong>Avro</strong> (or Protobuf + Schema Registry) for Kafka/CDC event pipelines and row-oriented
                batch landing where dynamic Writer/Reader schema resolution and sync-marker splittability shine.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Protocol Buffers Encoding Guide',
              authors: 'Google',
              note: 'Canonical specification of LEB128 varints, ZigZag sint32/sint64, and wire types 0–5.',
            },
            {
              label: 'Apache Avro Specification (Binary Encoding & Single-Object Encoding)',
              authors: 'Apache Software Foundation',
              note: 'Defines schema-less binary layout, union indexing, object container sync markers, and schema resolution.',
            },
          ],
        },
        {
          id: 'check-wire-formats',
          title: 'Retrieval Check: Debugging Protobuf Bloat & Avro Decoding Failures',
          subtitle: 'Apply wire-encoding mechanics to two real production incidents.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Incident A: A telemetry Protobuf message logs temperature deltas (-5°C to +5°C) using `int32 delta = 2;`, and payload size spiked unexpectedly on negative readings. Incident B: A team writes raw tag-less Avro record bytes directly into Kafka without a schema-ID header, and after a producer deploys v2 (reordering/adding a field), consumers start crashing with EOF / garbage strings."
              prompt="Which diagnosis explains BOTH incidents accurately?"
              options={[
                {
                  id: 'a',
                  label: 'Incident A: Protobuf int32 encodes negatives as 10-byte 64-bit two’s-complement varints (fix: sint32 ZigZag). Incident B: Avro payloads have zero field tags, so consumers MUST know the exact Writer Schema per message (fix: Confluent 5-byte/Avro 10-byte schema-ID framing)',
                  detail: 'sint32 maps -5 to 9 (1 byte); Avro cannot skip unknown fields without the exact Writer Schema',
                },
                {
                  id: 'b',
                  label: 'Incident A: Protobuf always pads all integers to 8 bytes. Incident B: Avro sync markers only work for JSON',
                  detail: 'Protobuf uses fixed 64-bit fields for int32',
                },
                {
                  id: 'c',
                  label: 'Incident A: Field number 2 is reserved for strings. Incident B: Avro automatically embeds field names when strings are present',
                  detail: 'Field numbers 1–15 are string-only in Protobuf',
                },
                {
                  id: 'd',
                  label: 'Incident A: LEB128 compresses negative numbers better than positive ones. Incident B: Consumers just need to sort Avro fields alphabetically',
                  detail: 'Alphabetical sorting resolves schema drift without a registry',
                },
              ]}
              correctId="a"
              explanation="In Protobuf, int32/int64 sign-extend negative integers to 64 bits before LEB128 varint encoding, taking 10 bytes for -1 or -5; switching to sint32 applies ZigZag encoding ((n << 1) ^ (n >> 31)), turning -5 into unsigned 9 (1 byte). In Avro, records carry zero field tags or names: if a consumer tries to decode v2 bytes using its v1 Reader Schema without looking up the producer's exact Writer Schema via a message header ID/fingerprint, byte boundaries misalign immediately."
            />
          ),
          terms: ['sint32', 'ZigZag', 'Writer Schema', 'schema-ID header'],
          notes: (
            <p>
              Notice how knowing wire-level mechanics turns mysterious size spikes and deserialization crashes into
              10-second root-cause diagnoses.
            </p>
          ),
        },
      ],
    },
  ],
};
