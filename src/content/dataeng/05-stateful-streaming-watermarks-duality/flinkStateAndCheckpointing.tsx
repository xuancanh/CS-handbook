import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MetricChart, SequenceDiagram } from '@/primitives';

function KeyGroupStateSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Flink Key-Group routing into Embedded RocksDB SSTables and incremental S3 checkpoints"
    >
      <defs>
        <marker id="kgArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Key space */}
      <rect x="14" y="20" width="210" height="186" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="119" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Key-Group Routing (maxParallelism)
      </text>
      <text x="119" y="60" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        kg = murmur3(key) % 128
      </text>
      <rect x="28" y="76" width="182" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="119" y="95" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Task Slot 0 owns KG [0..63]
      </text>
      <text x="119" y="110" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Scale 2→4? Reassign KG [32..63]!
      </text>
      <rect x="28" y="132" width="182" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="119" y="152" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        Why Key-Groups Exist
      </text>
      <text x="119" y="168" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Rescaling never rehashes keys;
      </text>
      <text x="119" y="180" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        each new task downloads its KG range.
      </text>

      <line x1="224" y1="113" x2="264" y2="113" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#kgArr)" />

      {/* Embedded RocksDB */}
      <rect x="268" y="20" width="290" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="413" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Embedded RocksDB (JNI + Off-Heap C++)
      </text>
      <rect x="284" y="56" width="258" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="413" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        SerDe Boundary: Java Object ↔ Byte[]
      </text>
      <text x="413" y="85" textAnchor="middle" fontSize="7.8" fill="var(--danger)">
        Every .value() / .update() pays Kryo/TypeSerializer + JNI copy!
      </text>

      <rect x="284" y="102" width="124" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="346" y="121" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">MemTable (RAM)</text>
      <text x="346" y="135" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Write buffer + BlockCache</text>

      <rect x="418" y="102" width="124" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="480" y="121" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">L0..Ln SSTables</text>
      <text x="480" y="135" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Local NVMe (immutable)</text>

      <text x="413" y="168" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        State &gt; JVM Heap (terabytes per cluster) + TTL compaction filter
      </text>
      <text x="413" y="184" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Immutable SSTs merged in background; Bloom filters skip misses
      </text>

      <line x1="558" y1="113" x2="598" y2="113" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#kgArr)" />

      {/* Incremental Checkpoint */}
      <rect x="602" y="20" width="204" height="186" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="704" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Incremental S3 Checkpoints
      </text>
      <text x="704" y="64" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        SSTables are immutable!
      </text>
      <rect x="616" y="78" width="176" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="704" y="96" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ckpt #41: [sst-1, sst-2]
      </text>
      <text x="704" y="112" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        Ckpt #42: ref(1,2) + sst-3!
      </text>
      <text x="704" y="154" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Uploads ONLY new SST files
      </text>
      <text x="704" y="168" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        since last checkpoint (~100× less S3 I/O)
      </text>
    </svg>
  );
}

function AlignedVsUnalignedSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chandy-Lamport aligned checkpoint blocking fast channel under backpressure versus unaligned checkpoint overtaking queued channel buffers"
    >
      {/* Left: Aligned */}
      <rect x="14" y="12" width="388" height="202" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="208" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Aligned Checkpoint (Default) — Backpressure Stall
      </text>
      <text x="208" y="50" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Operator must pause Channel 0 until Barrier arrives on Channel 1
      </text>

      <rect x="30" y="66" width="214" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="137" y="86" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Ch 0: [Barrier #42] ← BLOCKED!
      </text>
      <rect x="30" y="110" width="214" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="137" y="130" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Ch 1: [e9][e8][e7]... [Barrier #42]
      </text>
      <rect x="260" y="66" width="126" height="76" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="323" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Operator</text>
      <text x="323" y="112" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Stalled waiting for</text>
      <text x="323" y="125" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Ch 1 queue drain!</text>

      <text x="208" y="168" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Small checkpoint size (zero channel buffers),
      </text>
      <text x="208" y="183" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        but barrier alignment latency explodes under backpressure!
      </text>

      {/* Right: Unaligned */}
      <rect x="418" y="12" width="388" height="202" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Unaligned Checkpoint — Barrier Overtakes Queues
      </text>
      <text x="612" y="50" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Barrier jumps to head of input/output buffers; in-flight records spilled
      </text>

      <rect x="434" y="66" width="214" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="541" y="86" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ch 0: [Barrier #42] → Processed!
      </text>
      <rect x="434" y="110" width="214" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="541" y="130" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Ch 1: [e9,e8,e7] → Saved in Ckpt!
      </text>
      <rect x="664" y="66" width="126" height="76" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="727" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Operator</text>
      <text x="727" y="112" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Snapshots state +</text>
      <text x="727" y="125" textAnchor="middle" fontSize="8" fill="var(--text-muted)">in-flight bytes immediately</text>

      <text x="612" y="168" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Completes in seconds even at 100% backpressure;
      </text>
      <text x="612" y="183" textAnchor="middle" fontSize="8.2" fill="var(--warn)">
        trades larger S3 checkpoint size for predictable checkpoint SLAs.
      </text>
    </svg>
  );
}

export const flinkStateAndCheckpointingTopic: Topic = {
  id: 'flink-state-and-checkpointing',
  number: '5.2',
  title: 'Apache Flink Keyed State, RocksDB & Chandy–Lamport Barriers',
  summary:
    'How Flink scales keyed state past JVM RAM with Embedded RocksDB and Key-Groups, and how aligned vs. unaligned Chandy–Lamport checkpoint barriers achieve exactly-once consistency under backpressure.',
  status: 'ready',
  sections: [
    {
      id: 'flink-rocksdb-keyed-state',
      number: '5.2.1',
      title: 'Keyed State Backends: Heap vs. Embedded RocksDB (LSM & SerDe Tax)',
      depth: 'internals',
      summary:
        'Contrast Java HashMapStateBackend with EmbeddedRocksDBStateBackend—including Key-Group rescaling, JNI SerDe overhead, and incremental SSTable checkpoints.',
      terms: ['Keyed State', 'Key-Group', 'EmbeddedRocksDBStateBackend', 'incremental checkpoint', 'SerDe tax', 'State TTL'],
      slides: [
        {
          id: 'why-streaming-needs-keyed-state',
          title: 'Basics: Keyed State, Key-Groups & RocksDB LSM Storage',
          subtitle: 'How a streaming engine remembers counts, sessions, and deduplication keys across terabytes and worker restarts.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Flink partitions state by Key-Groups for instant rescaling and uses Embedded RocksDB (an off-heap LSM-Tree) when state exceeds JVM heap RAM.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Keyed State &amp; Key-Groups (Plain English)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Keyed State:</strong> Per-key memory (e.g., <code>user_42 → last_5_clicks</code>) maintained locally on the exact task slot assigned to that key.</li>
                  <li><strong>Key-Group:</strong> A logical bucket (e.g., 128 fixed buckets) sitting between keys and worker slots so scaling 2 → 4 workers moves bucket files without rehashing billions of keys.</li>
                  <li><strong>State TTL:</strong> Automatic expiration rule deleting stale keys (e.g., inactive users after 30 days) so state doesn’t grow forever.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Heap vs. Embedded RocksDB (JNI + SSTables)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>JVM Heap State:</strong> Fast in-RAM Java objects (~50 ns reads), but GC pauses explode above tens of gigabytes.</li>
                  <li><strong>RocksDB (Off-Heap LSM-Tree):</strong> Buffers writes in a RAM <strong>MemTable</strong>, flushes sorted immutable <strong>SSTables</strong> (Sorted String Tables) to NVMe, and uses C++ <strong>JNI</strong> (Java Native Interface) calls—paying a byte serialization tax (~1.5 μs) to hold terabytes safely!</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Keyed State', 'Key-Group', 'State TTL', 'SSTable', 'JNI'],
          notes: (
            <>
              <p>
                Before reading the architecture diagram on the next slide, check the two fundamental building blocks here.
                On the left, Flink avoids reshuffling billions of individual keys during scaling by grouping them into
                fixed <strong>Key-Groups</strong>: rescaling simply reassigns whole Key-Group ranges to new worker
                slots.
              </p>
              <p>
                On the right, you see the core storage trade-off: storing state on the JVM heap is nanosecond-fast but
                capped by RAM and Garbage Collection, whereas <strong>Embedded RocksDB</strong> runs an off-heap C++
                LSM-Tree on local NVMe—paying a small JNI serialization tax on every lookup in exchange for multi-terabyte
                capacity and incremental immutable file checkpoints.
              </p>
            </>
          ),
        },
        {
          id: 'key-group-and-rocksdb',
          title: 'Key-Group Partitioning & Embedded RocksDB Architecture',
          subtitle: 'Storing terabytes of keyed state per job while retaining sub-minute rescaling and incremental S3 snapshots.',
          tag: 'State Internals',
          takeaway:
            'RocksDB trades a per-access JNI + serialization CPU tax for disk-backed capacity exceeding JVM RAM and zero-copy incremental SSTable checkpoints.',
          visual: <KeyGroupStateSvg />,
          notes: (
            <>
              <p>
                Flink assigns every key to one of <code>maxParallelism</code> (e.g., 128 or 32,768) logical <strong>Key-Groups</strong>. When you rescale a job from 4 to 8 task slots, Flink never re-hashes keys one by one—it simply splits Key-Group ranges across the new slots.
              </p>
              <ul>
                <li>
                  <strong>HashMapStateBackend (JVM Heap):</strong> Stores live Java objects directly in heap memory. Ultra-fast (nanosecond pointer reads, zero SerDe on hot path), but bounded by JVM RAM and vulnerable to Stop-The-World GC pauses above ~50 GB.
                </li>
                <li>
                  <strong>EmbeddedRocksDBStateBackend (Off-Heap C++ LSM-Tree):</strong> Stores serialized bytes in an embedded C++ RocksDB instance on local NVMe + off-heap <code>BlockCache</code>. Every <code>state.value()</code> and <code>state.update()</code> pays a Java-to-byte[] SerDe + JNI tax (~10× slower per-op than heap), yet unlocks multi-terabyte state and <strong>incremental checkpoints</strong> (uploading only newly flushed immutable SSTables).
                </li>
              </ul>
              <Callout kind="production" title="Managed Memory Sizing &amp; ForSt (Flink 2.0 Disaggregated State)">
                RocksDB runs in native C++ memory governed by Flink’s <code>taskmanager.memory.managed.size</code> (outside JVM heap!). If you give RocksDB too little BlockCache, read-heavy joins thrash local SSD IOPS. Modern Flink 2.0 introduces <strong>ForSt</strong> (disaggregated remote-storage state backend) to decouple huge state from local TaskManager NVMe entirely.
              </Callout>
            </>
          ),
        },
        {
          id: 'heap-vs-rocksdb-metrics',
          title: 'State Backend Trade-Off Profile & State TTL Compaction',
          subtitle: 'Comparing latency, capacity, checkpoint size, and background compaction cleanup.',
          tag: 'Cost Profile',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Relative Per-Access Latency & Checkpoint Efficiency"
                defaultScale="log"
                items={[
                  {
                    label: 'Heap State Read/Update Latency',
                    sublabel: 'Direct JVM object pointer dereference (no SerDe)',
                    value: 50,
                    displayValue: '~50 ns (in-RAM)',
                    tone: 'ok',
                  },
                  {
                    label: 'RocksDB State Read (BlockCache Hit)',
                    sublabel: 'JNI boundary + TypeSerializer byte[] decode',
                    value: 1500,
                    displayValue: '~1.5 μs (30× SerDe tax)',
                    tone: 'warn',
                  },
                  {
                    label: 'RocksDB State Read (BlockCache Miss → NVMe)',
                    sublabel: 'Bloom filter + SSTable block read + decompression',
                    value: 45000,
                    displayValue: '~45 μs (NVMe I/O)',
                    tone: 'danger',
                  },
                ]}
              />

              <div className="panel-box">
                <div className="panel-box-title">Preventing Unbounded State Growth: RocksDB Compaction Filter TTL</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Window state expires at <code>watermark &gt;= end + allowedLateness</code>, but raw keyed enrichment/dedup state (<code>ValueState</code>/<code>MapState</code>) lives forever unless configured with <code>StateTtlConfig</code>. Enabling <code>cleanupInRocksdbCompactFilter()</code> piggybacks TTL eviction directly onto background LSM compactions with zero timer-heap overhead!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three log-scale bars from top to bottom to feel the exact hardware cost of state backends:
                reading a Java object on the JVM heap takes ~50 nanoseconds (Bar 1). Moving to RocksDB adds a JNI call
                plus byte deserialization—raising a RAM BlockCache hit to ~1.5 microseconds (Bar 2, 30× slower). If
                BlockCache is undersized and misses to NVMe, latency jumps another 30× to ~45 microseconds (Bar 3)!
              </p>
              <p>
                Below the chart, note the classic production pitfall with <code>StateTtlConfig</code>: using event-time
                or processing-time timer callbacks for millions of keys creates millions of timer objects that bloat
                checkpoints. For RocksDB, always prefer <code>cleanupInRocksdbCompactFilter()</code> so expired keys are
                dropped naturally during background SSTable merges.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chandy-lamport-checkpoint-barriers',
      number: '5.2.2',
      title: 'Chandy–Lamport Snapshots: Aligned vs. Unaligned Checkpoints',
      depth: 'internals',
      summary:
        'Trace how barrier markers flow through DAG edges to produce a globally consistent cut—and why aligned barriers stall under backpressure while unaligned checkpoints spill channel buffers.',
      terms: ['Chandy–Lamport', 'checkpoint barrier', 'barrier alignment', 'unaligned checkpoint', 'exactly-once'],
      slides: [
        {
          id: 'chandy-lamport-primer',
          title: 'Basics: Taking a Consistent Snapshot Without Stopping the Stream',
          subtitle: 'The Chandy–Lamport barrier intuition — how Flink snapshots state across 100 workers while records keep flowing.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Checkpoint barriers act like floating cut-lines in the data stream: everything before Barrier #N belongs to Checkpoint #N, everything after belongs to #N+1.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>The Distributed Snapshot Problem</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Imagine 50 Flink operators streaming 1M events/sec. If Worker A snapshots its RocksDB count at{' '}
                  <code>12:00:00</code> and Worker B snapshots at <code>12:00:02</code>, events sent between{' '}
                  <code>12:00:00</code> and <code>12:00:02</code> would be counted twice or lost on crash! Stopping the
                  whole cluster for 30 seconds to snapshot would violate streaming latency SLAs.
                </p>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Chandy–Lamport Solution (Barrier Markers)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Checkpoint Barrier:</strong> A tiny control marker (<code>#42</code>) injected by Kafka sources right into the data stream—no global pause needed!</li>
                  <li><strong>Aligned Barrier:</strong> Operator waits until Barrier <code>#42</code> arrives on <em>every</em> input channel before snapshotting (small S3 size, blocks fast channels).</li>
                  <li><strong>Unaligned Barrier:</strong> Barrier jumps ahead of queued channel buffers and saves in-flight records in the checkpoint (fast under backpressure).</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Chandy–Lamport', 'checkpoint barrier', 'barrier alignment', 'unaligned checkpoint'],
          notes: (
            <>
              <p>
                Read the left card to understand why taking a distributed snapshot is tricky: you cannot snapshot
                different machines at different points in the message stream without double-counting or dropping in-flight
                events.
              </p>
              <p>
                On the right card, the classic 1985 <strong>Chandy–Lamport</strong> algorithm solves this without a
                stop-the-world pause by flowing <strong>Barrier Markers</strong> down the exact same pipes as normal
                events. The next slide diagrams what happens when one input channel backs up and delays a barrier.
              </p>
            </>
          ),
        },
        {
          id: 'aligned-vs-unaligned-diagram',
          title: 'Aligned vs. Unaligned Chandy–Lamport Barrier Mechanics',
          subtitle: 'Why an operator with 2+ upstream channels stalls under aligned checkpoints when one partition lags.',
          tag: 'Distributed Snapshot',
          takeaway:
            'Aligned checkpoints block fast input channels until all barriers arrive (zero channel state in S3, vulnerable to backpressure timeouts); unaligned checkpoints overtake channel buffers and persist in-flight records immediately.',
          visual: <AlignedVsUnalignedSvg />,
          notes: (
            <>
              <p>
                Flink adapts the classic <strong>Chandy–Lamport distributed snapshot algorithm</strong> using special <strong>Checkpoint Barrier</strong> records injected by sources alongside normal Kafka data records:
              </p>
              <ol>
                <li>
                  <strong>Aligned Checkpoint:</strong> When Barrier #42 arrives on input channel 0, the operator buffers (stops consuming) further events from channel 0 while continuing to drain channel 1 until Barrier #42 arrives there too. Only once all inputs align does the operator snapshot its state and emit Barrier #42 downstream.
                </li>
                <li>
                  <strong>The Backpressure Trap:</strong> If downstream operators are slow (backpressure), channel 1’s input buffers drain at a trickle. Barrier #42 sits stuck behind thousands of queued records—blocking channel 0, propagating backpressure upstream, and triggering checkpoint timeouts!
                </li>
                <li>
                  <strong>Unaligned Checkpoint (Flink 1.11+):</strong> When enabled (or after <code>aligned-checkpoint-timeout</code>), the operator treats Barrier #42 as having <em>overtaken</em> all records currently buffered in its input/output queues, immediately persists those in-flight buffers alongside RocksDB state, and forwards Barrier #42 without waiting.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'checkpoint-sequence-and-check',
          title: 'Barrier Alignment Sequence: Async Snapshot to S3',
          subtitle: 'Trace the distributed snapshot protocol from JobManager CheckpointCoordinator to S3.',
          tag: 'Protocol Trace',
          visual: (
            <SequenceDiagram
              title="Flink Asynchronous Checkpoint Protocol (Incremental + Exactly-Once)"
              actors={[
                { id: 'jm', label: 'JobManager', sublabel: 'CheckpointCoordinator' },
                { id: 'src', label: 'Kafka Source', sublabel: 'Partitions P0, P1' },
                { id: 'op', label: 'Stateful Join', sublabel: 'RocksDB Backend' },
                { id: 's3', label: 'S3 / Object Store', sublabel: 'Durable Storage' },
              ]}
              steps={[
                {
                  from: 'jm',
                  to: 'src',
                  label: 'Trigger Checkpoint #42',
                  detail: 'CheckpointCoordinator broadcasts RPC to all source subtasks.',
                },
                {
                  from: 'src',
                  to: 'op',
                  label: 'Record Kafka Offsets & Inject Barrier #42',
                  detail: 'Source snapshots exact Kafka partition offsets (P0=9012, P1=4410) and emits Barrier #42 downstream.',
                },
                {
                  from: 'op',
                  to: 's3',
                  label: 'Async Snapshot: Upload New SSTables (Non-blocking)',
                  detail: 'RocksDB flushes MemTable + uploads only new SST files asynchronously while operator resumes processing records!',
                },
                {
                  from: 'op',
                  to: 'jm',
                  label: 'Acknowledge Checkpoint #42 (State Handles)',
                  detail: 'Once all sinks also ack Barrier #42 (two-phase commit for exactly-once sinks), Checkpoint #42 is atomically finalized.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the four arrows top to bottom: (1) the JobManager triggers Checkpoint #42; (2) the Kafka source
                records its exact partition offsets and injects Barrier #42 into the stream; (3) the stateful operator
                flushes a local snapshot and uploads only newly created immutable SSTables asynchronously to S3 while
                continuing to process new records; and (4) once all sinks confirm, Checkpoint #42 is committed atomically.
              </p>
              <p>
                In modern Flink production configs, rather than turning Unaligned Checkpoints on permanently (which
                slightly inflates checkpoint storage during healthy operation), set{' '}
                <code>execution.checkpointing.aligned-checkpoint-timeout: 15s</code>. Healthy checkpoints stay compact
                and aligned; only backpressured checkpoints seamlessly degrade to unaligned mode!
              </p>
            </>
          ),
        },
        {
          id: 'check-unaligned-checkpoints',
          title: 'Retrieval Check: Backpressure & Unaligned Checkpoints',
          subtitle: 'Diagnose why checkpoints time out under heavy downstream backpressure.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Flink job with a skewed keyBy join hits heavy backpressure during peak traffic. Checkpoints start taking >10 minutes and repeatedly time out, causing the job to fail and replay from an hour-old snapshot."
              prompt="Why does enabling aligned-checkpoint-timeout (falling back to Unaligned Checkpoints) resolve the checkpoint timeout?"
              options={[
                {
                  id: 'a',
                  label: 'Barriers jump ahead of queued channel buffers and snapshot in-flight records immediately instead of waiting for queues to drain',
                  detail: 'Checkpoint duration becomes independent of backpressured buffer drain time.',
                },
                {
                  id: 'b',
                  label: 'Unaligned checkpoints skip saving Kafka offsets so sources restart faster',
                  detail: 'Kafka offsets are still strictly required for exactly-once replay.',
                },
                {
                  id: 'c',
                  label: 'Unaligned checkpoints disable RocksDB compaction forever',
                  detail: 'RocksDB compaction continues independently of barrier alignment.',
                },
                {
                  id: 'd',
                  label: 'Unaligned checkpoints convert the job to at-most-once semantics',
                  detail: 'Unaligned checkpoints preserve full exactly-once state + buffer consistency.',
                },
              ]}
              correctId="a"
              explanation="Under backpressure, aligned barriers get stuck behind full network buffers. Falling back to unaligned checkpoints lets the barrier overtake queued buffers and persist those in-flight records directly into the checkpoint—preserving exactly-once consistency while completing in seconds."
            />
          ),
          notes: (
            <p>
              With <code>aligned-checkpoint-timeout: 15s</code>, Flink automatically adapts between compact aligned
              checkpoints during normal traffic and fast unaligned snapshots whenever backpressure spikes.
            </p>
          ),
        },
      ],
    },
  ],
};
