import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function CooperativeResizeSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Java ConcurrentHashMap cooperative resizing with ForwardingNode MOVED=-1 routing lookups and writers to nextTable while multiple threads migrate bucket strides"
    >
      <defs>
        <marker id="chm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="chm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Old Table */}
      <rect x="12" y="10" width="380" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Old Table (cap = N = 4) — Migrated Buckets = ForwardingNode
      </text>

      {[
        { idx: 0, text: 'ForwardingNode (MOVED = -1) → nextTable', tone: 'ok' },
        { idx: 1, text: 'ForwardingNode (MOVED = -1) → nextTable', tone: 'ok' },
        { idx: 2, text: 'Stride 2: T2 migrating (locked bin 2)', tone: 'warn' },
        { idx: 3, text: 'Active chain: k=3 → k=7 (reads/writes OK!)', tone: 'normal' },
      ].map((b) => (
        <g key={b.idx} transform={`translate(26, ${44 + b.idx * 38})`}>
          <rect
            x="0"
            y="0"
            width="352"
            height="30"
            rx="5"
            fill={b.tone === 'ok' ? 'var(--ok-soft)' : b.tone === 'warn' ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
            stroke={b.tone === 'ok' ? 'var(--ok)' : b.tone === 'warn' ? 'var(--warn)' : 'var(--border-strong)'}
          />
          <text x="10" y="19" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            [{b.idx}] {b.text}
          </text>
        </g>
      ))}

      {/* New Table */}
      <rect x="448" y="10" width="380" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="462" y="31" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        nextTable (cap = 2N = 8): Low (i) &amp; High (i + N) Split
      </text>

      {[
        { idx: 0, text: 'lo: k=8 (bit 2 == 0)', tone: 'ok' },
        { idx: 1, text: 'lo: k=1 → k=9', tone: 'ok' },
        { idx: 4, text: 'hi: k=4 (bit 2 == 1, moved from [0]!)', tone: 'ok' },
        { idx: 5, text: 'hi: k=5 (moved from [1]!)', tone: 'ok' },
      ].map((b, row) => (
        <g key={b.idx} transform={`translate(462, ${44 + row * 38})`}>
          <rect x="0" y="0" width="352" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="10" y="19" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            next[{b.idx}] {b.text}
          </text>
        </g>
      ))}

      <path d="M 378 59 L 460 59" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#chm-arr-ok)" />
      <path d="M 378 97 L 460 135" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#chm-arr)" />
      <text x="420" y="196" textAnchor="middle" fontSize="9.2" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Any writer hitting ForwardingNode helps migrate a 16-bucket stride before retrying in nextTable!
      </text>
    </svg>
  );
}

function SplitOrderedListSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Shalev and Shavit Split-Ordered List showing a bucket pointer array indexing bit-reversed sentinel nodes inside a single Harris lock-free linked list"
    >
      <defs>
        <marker id="so-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top: Bucket Array */}
      <rect x="12" y="10" width="816" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
        Bucket Array buckets[0..3] (Doubles N=2 → N=4 Without Moving Any Existing Data Nodes!)
      </text>
      {[
        { b: 0, rev: '0000', x: 30, targetX: 90, label: 'b=0 (0b00)' },
        { b: 2, rev: '0100', x: 230, targetX: 280, label: 'b=2 (0b10)' },
        { b: 1, rev: '1000', x: 430, targetX: 470, label: 'b=1 (0b01)' },
        { b: 3, rev: '1100', x: 630, targetX: 670, label: 'b=3 (0b11)' },
      ].map((slot) => (
        <g key={slot.b}>
          <rect x={slot.x} y="40" width="164" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={slot.x + 82} y="60" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {slot.label} → rev {slot.rev}
          </text>
          <path d={`M ${slot.x + 82} 72 L ${slot.targetX} 122`} stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#so-arr)" />
        </g>
      ))}

      {/* Bottom: Single Harris Linked List ordered by bit-reversed key */}
      <rect x="12" y="102" width="816" height="114" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="26" y="121" fontSize="11" fontWeight="700" fill="var(--teal)">
        Single Harris Lock-Free List Ordered by so_key = reverse_bits(hash) | regular_bit
      </text>

      {[
        { x: 26, title: 'Sentinel b=0', sub: 'so=0000_0', isSentinel: true },
        { x: 146, title: 'Key 4 (0100)', sub: 'so=0010_1', isSentinel: false },
        { x: 266, title: 'Sentinel b=2', sub: 'so=0100_0', isSentinel: true },
        { x: 386, title: 'Key 6 (0110)', sub: 'so=0110_1', isSentinel: false },
        { x: 506, title: 'Sentinel b=1', sub: 'so=1000_0', isSentinel: true },
        { x: 626, title: 'Key 9 (1001)', sub: 'so=1001_1', isSentinel: false },
        { x: 740, title: 'Sent b=3', sub: '1100_0', isSentinel: true, w: 74 },
      ].map((n, idx, arr) => {
        const w = n.w ?? 108;
        return (
          <g key={n.title}>
            <rect
              x={n.x}
              y="134"
              width={w}
              height="52"
              rx="6"
              fill={n.isSentinel ? 'var(--purple-soft)' : 'var(--ok-soft)'}
              stroke={n.isSentinel ? 'var(--purple)' : 'var(--ok)'}
            />
            <text x={n.x + w / 2} y="155" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
              {n.title}
            </text>
            <text x={n.x + w / 2} y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={n.isSentinel ? 'var(--purple)' : 'var(--ok)'}>
              {n.sub}
            </text>
            {idx < arr.length - 1 && (
              <path d={`M ${n.x + w} 160 L ${arr[idx + 1].x - 2} 160`} stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#so-arr)" />
            )}
          </g>
        );
      })}
      <text x="420" y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Notice monotonic order: 0000_0 &lt; 0010_1 &lt; 0100_0 &lt; 0110_1 &lt; 1000_0 &lt; 1001_1 &lt; 1100_0 (LSB=0 sentinels always precede bucket keys!)
      </text>
    </svg>
  );
}

const SPLIT_ORDER_CODE = `// Shalev & Shavit (JACM 2006) Split-Ordered Key + Lazy Bucket Init
uint64_t so_regular_key(uint64_t hash) {
  return reverse_bits(hash) | 1ULL;        // LSB = 1 (regular data node)
}
uint64_t so_sentinel_key(uint64_t bucket) {
  return reverse_bits(bucket) & ~1ULL;     // LSB = 0 (sentinel precedes keys in bucket)
}

Node *get_bucket_head(uint64_t b) {
  Node *head = atomic_load_explicit(&buckets[b], memory_order_acquire);
  if (head != NULL) return head;
  return initialize_bucket(b);             // lazy recursive parent-bucket split!
}

Node *initialize_bucket(uint64_t b) {
  uint64_t parent = b & ~(1ULL << floor_log2(b)); // clear highest set bit of b
  Node *parent_head = get_bucket_head(parent);    // ensure parent sentinel exists first
  Node *dummy = alloc_sentinel(so_sentinel_key(b));
  // Insert dummy into single Harris list starting from parent_head:
  Node *existing = harris_list_insert_or_get(parent_head, dummy);
  atomic_store_explicit(&buckets[b], existing, memory_order_release);
  return existing;
}`;

export const concurrentHashTablesAndSplitOrderTopic: Topic = {
  id: 'concurrent-hash-tables-and-resizing',
  number: '7.1',
  title: 'Concurrent Hash Tables, Cooperative Resizing & Split-Ordered Lists',
  summary:
    'Why coarse-locked maps and linked lists collapse at 95/5 multicore load, Java CHM cooperative ForwardingNode resizing, LongAdder striped counters, false-sharing buckets, and Shalev–Shavit Split-Ordered Lists.',
  status: 'ready',
  sections: [
    {
      id: 'multicore-map-collapse-and-chm',
      number: '7.1.1',
      title: 'Why Coarse Maps Collapse, Cooperative Resizing & Counter Sharding',
      depth: 'concept',
      summary:
        'Analyzing 95/5 multicore scaling collapse under coarse RWLocks, Java ConcurrentHashMap ForwardingNode cooperative resizing, LongAdder CounterCells, and bucket-array false sharing.',
      prerequisites: [
        'Chapter 3: Gunther’s USL, RWLock reader RFO collapse, false sharing, and sharded locks',
        'Chapter 5: Harris mark-bit lists and EBR/Hazard Pointers',
      ],
      terms: [
        'Cooperative Resizing',
        'ForwardingNode (MOVED)',
        'LongAdder / CounterCell',
        'Bucket False Sharing',
      ],
      slides: [
        {
          id: 'why-coarse-maps-collapse-95-5',
          title: 'Why Coarse-Locked Maps & Linked Lists Collapse Under 95/5 Multicore Load',
          subtitle: 'Even 95% read-heavy workloads degrade below 1× single-core speed at 32–64 cores under global RWLocks',
          tag: 'Concept · Scaling Collapse',
          fragments: 2,
          takeaway:
            'A global RWLock bounces its shared reader-count cache line on every read, while unindexed linked lists serialize O(N) pointer chases—turning 64 cores into retrograde slowdown.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="64-Core Hash Map Throughput (95% Get / 5% Put, Uniform Keys — Normalized to 1 Core)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Global Mutex (Coarse)',
                    sublabel: 'Every get() and put() serializes on 1 futex/spin line',
                    value: 0.4,
                    displayValue: '0.4× (retrograde)',
                    tone: 'danger',
                  },
                  {
                    label: 'Global pthread_rwlock (95/5)',
                    sublabel: 'Every rdlock()/unlock() fires RFO on shared __readers line',
                    value: 1.8,
                    displayValue: '1.8× (collapses >8c)',
                    tone: 'warn',
                  },
                  {
                    label: '64-Way Striped Locks (Padded)',
                    sublabel: 'Disjoint shards scale, but naive resize still stops the world',
                    value: 28,
                    displayValue: '~28×',
                    tone: 'accent',
                  },
                  {
                    label: 'Lock-Free / Cooperative / OLC',
                    sublabel: '0 read-side RFOs + incremental or cooperative migration',
                    value: 52,
                    displayValue: '~52× (near-linear)',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why Linked Lists Don’t Scale</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Traversing an <span className="mono">O(N)</span> sorted linked list forces either a long-held lock
                      (catastrophic contention) or hand-over-hand lock coupling (<span className="mono">2·N</span> atomic
                      RMWs per lookup!). Hashing or SkipLists shrink lookups to <span className="mono">O(1)</span> or{' '}
                      <span className="mono">O(log N)</span>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why 95/5 Still Bounces Cache Lines</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A global <code>RWLock</code> turns <em>reads into hardware writes</em> on the lock’s shared reader
                      counter—producing 128 RFO invalidations per lookup cycle across 64 cores!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of the 64-Core Scaling Chart:</strong> Compare all four bars from top to bottom. A
                coarse global mutex (<code>0.4×</code>) serializes every lookup and insertion onto one futex cache line,
                actually running <em>slower</em> than 1 core once cross-socket cache transfers dominate. Switching to a
                global <code>pthread_rwlock</code> (<code>1.8×</code>) still collapses past ~8 cores because every
                <code>rdlock()</code> and <code>unlock()</code> performs an atomic increment/decrement on the shared{' '}
                <code>__readers</code> cache line—turning 95% reads into hardware writes!
              </p>
              <p>
                Under Chapter 3’s Universal Scalability Law, that shared-counter coherence crosstalk (<code>beta &gt; 0</code>)
                forces retrograde collapse. Partitioning into 64 padded lock stripes jumps throughput to <code>~28×</code>,
                and removing read-side atomic writes altogether (via lock-free reads or Optimistic Lock Coupling) unlocks
                near-linear <code>~52×</code> scaling.
              </p>
            </>
          ),
        },
        {
          id: 'lock-striping-and-chm-cooperative-resizing',
          title: 'Lock Striping & Java ConcurrentHashMap Cooperative Resizing',
          subtitle: 'Replacing stop-the-world resize pauses with ForwardingNodes and multi-threaded transfer strides',
          tag: 'Concept → Mechanism · CHM',
          takeaway:
            'Java CHM (JDK 8+) uses lock-free volatile reads, per-bucket synchronized heads for writes, and ForwardingNode (MOVED=-1) markers so arriving writers help migrate 16-bucket strides in parallel.',
          visual: (
            <div className="lab-card">
              <CooperativeResizeSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                  <div className="panel-box-title">The Resize Deadlock / Tail Trap</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Fixed stripe locks (e.g. JDK 7 <code>Segment[]</code>) cannot grow stripe count without locking
                    every segment at once—causing multi-millisecond P99.9 latency stalls when rehashing millions of
                    keys.
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                  <div className="panel-box-title">JDK 8+ Cooperative Transfer</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When a bucket finishes splitting into <code>nextTable[i]</code> and <code>nextTable[i + N]</code>,
                    old slot <code>table[i]</code> is replaced with a <code>ForwardingNode</code> (<code>hash == MOVED</code>).
                    Readers follow it lock-free; writers help claim another 16-bucket stride via CAS on{' '}
                    <code>transferIndex</code>!
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How Java <code>ConcurrentHashMap</code> (Doug Lea, JDK 8+) Splits Bins Without Re-hashing:</strong>{' '}
                Because capacity <span className="mono">N = 2^k</span> is a power of two, every node in old bucket{' '}
                <span className="mono">i</span> has bit <span className="mono">k</span> of its spread hash equal to
                either <code>0</code> (stays at index <span className="mono">i</span> in <code>nextTable</code>) or{' '}
                <code>1</code> (moves to <span className="mono">i + N</span>). Even better: CHM reuses the last contiguous
                run of nodes sharing the same bit (<code>lastRun</code>) without allocating new node copies, and converts deeply
                collided bins (&gt;= 8 nodes when cap &gt;= 64) into balanced <code>TreeBin</code> red-black trees to
                defeat hash-flooding DoS attacks!
              </p>
            </>
          ),
        },
        {
          id: 'shared-size-counter-longadder',
          title: 'The Hidden Bottleneck: Shared size() Counters & LongAdder Striping',
          subtitle: 'Why a single atomic_size.fetch_add(1) destroys 64-core sharded map scaling',
          tag: 'Mechanism · Counter Striping',
          takeaway:
            'Updating one global atomic size counter on every insert/delete serializes all 64 shards on a single cache line; LongAdder / CounterCell stripes updates across @Contended cells.',
          visual: (
            <StateTrace
              title="Why Sharded Maps Need Striped Counters (baseCount + CounterCell[])"
              columns={['Design', 'Insert / Delete Cost', 'size() Semantics']}
              steps={[
                {
                  label: 'Single Global Atomic size',
                  summary: 'Every insert across 64 independent bucket shards executes fetch_add(&size, 1) on ONE 64 B line!',
                  status: 'fault',
                  state: {
                    'Bucket Contention': 'Low (1/64 per shard)',
                    'size Cache Line': '64 cores RFO ping-pong!',
                    '64-Core Scaling': 'Caps at ~4× despite 64 shards!',
                  },
                },
                {
                  label: 'LongAdder / CounterCell[]',
                  summary: 'Fast path tries CAS(&baseCount, b, b+1); on first CAS failure, thread hashes its threadProbe to an @Contended (128 B padded) CounterCell[slot].',
                  status: 'ok',
                  state: {
                    'Uncontended Fast Path': '1 CAS on baseCount',
                    'Contended Path': 'Local RFO on padded CounterCell[i]',
                    'size() Read': 'Sum baseCount + all CounterCells (weakly consistent)',
                  },
                },
                {
                  label: 'Trade-Off: Exact vs. Weak size()',
                  summary: 'Summing cells without freezing writers yields an approximate snapshot (exact only at quiescence)—an intentional trade-off for 20× higher write throughput.',
                  status: 'normal',
                  state: {
                    'Insert Throughput': 'Scales linearly to 64+ cores',
                    'Memory Overhead': '128 B × active writer threads',
                    'Used In': 'Java CHM, Rust dashmap/scc, folly',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the 3-Step Counter Trace:</strong> Even when you shard buckets across 1,024
                locks (Step 1), keeping a single global <code>atomic&lt;size_t&gt; size</code> counter funnels every
                insert and delete across all 64 cores onto one 64-byte cache line—capping the whole map at ~4× speedup!
              </p>
              <p>
                Step 2 shows how Java’s <code>ConcurrentHashMap</code> and <code>LongAdder</code> fix this: on the
                uncontended fast path, a thread tries one CAS on <code>baseCount</code>; as soon as CAS fails, it routes
                increments to a per-thread <code>CounterCell[slot]</code> annotated with <code>@Contended</code> (128
                bytes of padding to defeat both 64 B false sharing and 128 B x86 spatial prefetchers). Step 3 highlights
                the intentional trade-off: <code>size()</code> sums cells without freezing writers, returning a weakly
                consistent snapshot in exchange for 20× higher write throughput.
              </p>
            </>
          ),
        },
        {
          id: 'bucket-array-false-sharing',
          title: 'Bucket-Array False Sharing vs. Cache-Line Probe Windows',
          subtitle: 'Why compact 16-byte bucket headers bounce across cores—and how SwissTable/Dash pack probes',
          tag: 'Mechanism · Cache Layout',
          fragments: 2,
          takeaway:
            'Packing 4 independent 16-byte {lock, head} buckets onto one 64 B cache line causes 4-way false sharing on writes; pad lock-striped buckets or align open-addressing probe groups to 64 B.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Trap: Unpadded 16-Byte Bucket Array
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Suppose <code>struct Bucket &#123; Spinlock mu; Node* head; &#125;</code> is 16 bytes. Buckets{' '}
                    <code>[0, 1, 2, 3]</code> sit on the <em>exact same</em> 64-byte cache line! Core 0 writing key in
                    bucket 0 steals the cache line from Core 1 writing bucket 3—creating 4× false-sharing RFOs visible
                    in <code>perf c2c</code> at offsets <code>+0x00, +0x10, +0x20, +0x30</code>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Fix: 64 B Bucket Alignment or Embedded Locks
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Option A: Put <code>alignas(64)</code> on shard mutexes (or pack 8–16 keys inside one 64–256 B
                    inline bucket like <code>Dash</code> / <code>scc::HashMap</code> so one cache line serves both lock
                    metadata and fingerprints!). Option B: Lock-free buckets using a single atomic pointer (zero write
                    RFOs on reads!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge difference between <strong>pointer-chasing chained buckets</strong> (each lookup misses
                L1/L2 on bucket header + node + key/value) versus <strong>cache-line inline buckets</strong> (used by
                Meta’s <code>F14</code>/<code>folly</code>, <code>Dash</code>, and Rust <code>scc</code>): storing 8–16
                1-byte hash tags (fingerprints) in a single 64-byte cache line lets SIMD or bitmask checks filter 99% of
                non-matching slots within <em>one</em> cache-line fetch!
              </p>
            </>
          ),
        },
        {
          id: 'check-chm-and-longadder',
          title: 'Diagnostic Check: Cooperative Resizing & CounterCell Bouncing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          takeaway:
            'Moving to a sharded map eliminates bucket lock contention, so remaining 64-core write bottlenecks usually trace to a shared atomic size counter or unpadded 16 B bucket structs.',
          visual: (
            <CheckQuestion
              scenario="An engineer shards a C++ hash map into 1024 independent buckets, each with its own std::mutex. On a 64-core server running 50% insert / 50% erase across random keys, throughput plateaus at 3 cores' speed. perf c2c shows 94% of RmtHitm stalls on a single 8-byte field total_elements_."
              prompt="Why did 1024-way bucket sharding fail to scale, and which redesign fixes both throughput and resizing stalls?"
              options={[
                {
                  id: 'a',
                  label: 'Increasing shards from 1024 to 65,536 will reduce hash collisions on total_elements_',
                  detail: 'More bucket locks reduce the rate at which threads increment total_elements_.',
                },
                {
                  id: 'b',
                  label: 'Every insert/erase updates the single shared atomic total_elements_ cache line; replace it with cache-line-padded striped CounterCells (LongAdder) and pad/align shard headers to 64 B',
                  detail: 'Distributing size increments across per-core padded cells eliminates the global RFO hotspot, while cooperative/incremental resizing prevents resize stalls.',
                },
                {
                  id: 'c',
                  label: 'Replace std::mutex in each bucket with a single global pthread_rwlock_t',
                  detail: 'Shared reader locks eliminate total_elements_ cache-line invalidations.',
                },
                {
                  id: 'd',
                  label: 'Convert ForwardingNodes to Harris mark bits inside total_elements_',
                  detail: 'Bit-packing size inside the pointer eliminates the need for atomic size updates.',
                },
              ]}
              correctId="b"
              explanation="No matter how many bucket shards you add, a single shared atomic total_elements_.fetch_add(1) forces every insert and erase on all 64 cores to contend for Modified ownership of that one cache line! Replacing it with a LongAdder-style CounterCell[] array (each cell padded to 64–128 B) eliminates the RFO bottleneck (at the cost of size() summing cells approximately), and ensuring bucket headers are cache-line padded prevents adjacent-bucket false sharing."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Diagnosing the perf c2c Hotspot:</strong> Notice why 1,024 bucket locks failed to help: every
                insert and erase still incremented the single 8-byte <code>total_elements_</code> field, generating 94%
                of all Remote HITM cache-line stalls on that one address. Option A still shares{' '}
                <code>total_elements_</code>, Option C makes reads worse by adding a global RWLock, and Option D is
                nonsense (packing size into pointers breaks atomicity).
              </p>
              <p>
                Replacing the global counter with cache-line-padded <code>CounterCell[]</code> slots (plus padding 16 B
                bucket headers so four adjacent buckets don’t share one 64 B line) removes the shared-write bottleneck
                completely.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'split-ordered-lists-and-resizing-invariants',
      number: '7.1.2',
      title: 'Linearizable Lock-Free Resizing & Split-Ordered Lists',
      depth: 'mechanism',
      summary:
        'Why lock-free resizing cannot move nodes between buckets, Shalev–Shavit (JACM 2006) bit-reversed Split-Ordered Lists, Harris mark-bit preservation across doubling, and lock-free open addressing.',
      prerequisites: [
        'Section 7.1.1: Hash-table resizing pitfalls and bucket layouts',
        'Chapter 5: Harris lock-free linked list (LSB mark bit) and Safe Memory Reclamation (HP/EBR)',
      ],
      terms: [
        'Split-Ordered List',
        'Bit-Reversed Key',
        'Sentinel Dummy Node',
        'Linearizable Resizing',
        'Open-Addressing Forwarding',
      ],
      slides: [
        {
          id: 'lock-free-resizing-trap',
          title: 'The Lock-Free Resizing Trap: Why You Cannot Move Nodes Across Arrays',
          subtitle: 'Moving a node from old_table[i] to new_table[j] with single-word CAS breaks Linearizability',
          tag: 'Mechanism · Resizing Invariant',
          fragments: 2,
          takeaway:
            'Moving an existing node from an old bucket list to a new bucket list cannot be done atomically with single-word CAS—either concurrent lookups miss the node (false negative) or duplicate inserts break set uniqueness.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Broken Order 1: Unlink Old First, Link New Second
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    If a helper unlinks node <code>K</code> from <code>old_table[i]</code> before linking{' '}
                    <code>K</code> into <code>new_table[j]</code>, any concurrent <code>find(K)</code> reading{' '}
                    <code>new_table</code> (or <code>old_table</code>) observes <code>K</code> missing—violating
                    Linearizability even though <code>K</code> was never deleted!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Broken Order 2: Link New First, Unlink Old Second
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    If <code>K</code> exists in both lists simultaneously, a concurrent <code>delete(K)</code> or{' '}
                    <code>insert(K)</code> running on <code>old_table</code> diverges from operations running on{' '}
                    <code>new_table</code>—losing updates unless every bucket is frozen immutably first (like{' '}
                    <code>ForwardingNode</code> / freeze bits).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Both Naive Migration Orders Fail Linearizability:</strong> Study the two cards side by side.
                In Broken Order 1 (unlink old first, link new second), there is an instant where node <code>K</code>{' '}
                sits in <em>neither</em> table—causing a concurrent <code>find(K)</code> to falsely return &ldquo;not
                found&rdquo; even though <code>K</code> was never deleted. In Broken Order 2 (link new first, unlink old
                second), <code>K</code> lives in <em>both</em> tables simultaneously, so a concurrent update on the old
                table can be lost when migration finishes.
              </p>
              <p>
                There are only two sound ways to make lock-free hash-table resizing linearizable: (1){' '}
                <strong>Never move existing nodes</strong> (Shalev &amp; Shavit’s <em>Split-Ordered Lists</em>, 2006), or
                (2) <strong>Freeze/mark old entries</strong> immutably before copying them to the new table (used in
                open-addressing lock-free tables such as Cliff Click’s table and Rust <code>papaya</code>).
              </p>
            </>
          ),
        },
        {
          id: 'shalev-shavit-split-ordered-lists',
          title: 'Shalev & Shavit (JACM 2006): Split-Ordered Lists & Bit-Reversal',
          subtitle: 'Keeping every key in ONE Harris lock-free list so table doubling only adds lazy sentinel pointers',
          tag: 'Mechanism · Split-Ordered',
          fragments: 2,
          takeaway:
            'By sorting one Harris list by bit-reversed hashes (LSB=0 for sentinels, LSB=1 for regular keys), doubling N → 2N splits every bucket in place without moving a single node.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SplitOrderedListSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <BitField
                    title="Split-Ordered Key Bit Layout (MSB-first Comparison)"
                    wordWidthLabel="64-bit so_key"
                    defaultSelectedId="tag"
                    segments={[
                      {
                        id: 'rev',
                        bits: '63:1',
                        name: 'reverse_bits(hash_or_bucket)',
                        value: '63 bits',
                        widthWeight: 4.5,
                        tone: 'teal',
                        description:
                          'Reversing bit significance places low-order bucket bits at the MSB! Keys in bucket b=0b01 and its split child b+N=0b11 sit immediately adjacent under numeric < comparison.',
                      },
                      {
                        id: 'tag',
                        bits: '0',
                        name: 'REG',
                        value: '0 or 1',
                        widthWeight: 1.1,
                        tone: 'purple',
                        description:
                          'LSB = 0 marks a Sentinel (dummy) bucket anchor node; LSB = 1 marks a regular data node. Thus Sentinel(b) strictly precedes every regular key in bucket b!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why Doubling Preserves Monotonic Order</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Before doubling (<span className="mono">N=2</span>), bucket <span className="mono">1 (0b01)</span>{' '}
                      holds keys ending in <code>...1</code> (e.g., <code>0b1001=9</code> and <code>0b1011=11</code>).
                      Bit-reversed, <code>9</code> is <code>1001...</code> and <code>11</code> is <code>1101...</code>.
                      When <span className="mono">N→4</span> adds bucket <span className="mono">3 (0b11)</span>, its
                      sentinel key <code>1100_0</code> lands <em>automatically</em> right between <code>9</code> and{' '}
                      <code>11</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the 4-bit example by hand: with <span className="mono">N = 2</span>, bucket <code>1</code>{' '}
                (<code>0001</code>) reverses to <code>1000_0</code> (<code>16</code>). Keys <code>9 (1001)</code> and{' '}
                <code>11 (1011)</code> reverse to <code>1001_1 (19)</code> and <code>1101_1 (27)</code>. When table size
                doubles to <span className="mono">N = 4</span>, new bucket <code>3 (0011)</code> has sentinel{' '}
                <code>1100_0 (24)</code>. Notice <span className="mono">16 &lt; 19 &lt; 24 &lt; 27</span>—the new
                sentinel splits the exact sub-list of keys whose bit 1 is <code>1</code> without relocating a single
                existing node!
              </p>
            </>
          ),
          references: [
            {
              label: 'Split-Ordered Lists: Lock-Free Extensible Hash Tables',
              authors: 'Ori Shalev & Nir Shavit',
              venue: 'Journal of the ACM (JACM), 53(3), pp. 379–405',
              year: 2006,
            },
          ],
        },
        {
          id: 'split-ordered-walkthrough-and-harris-marks',
          title: 'Split-Ordered Lazy Bucket Initialization & Harris Mark-Bit Safety',
          subtitle: 'Tracing recursive parent initialization and why sentinel dummy nodes are never marked or freed',
          tag: 'Mechanism · Code & Invariants',
          takeaway:
            'Every Split-Ordered bucket lazily initializes from its cleared-MSB parent sentinel and delegates insert/find/delete to Harris’s mark-bit list guarded by EBR or Hazard Pointers.',
          visual: (
            <CodeWalkthrough
              title="Split-Ordered List: Bit-Reversal & Lazy Parent Initialization"
              filename="split_ordered.c"
              language="c"
              code={SPLIT_ORDER_CODE}
              steps={[
                {
                  title: 'Bit-reversed regular vs. sentinel keys',
                  lines: [2, 3, 4, 5, 6, 7],
                  tag: 'Key Encoding',
                  explanation:
                    'Regular nodes set LSB = 1; sentinel nodes set LSB = 0. Because bit-reversal puts low hash bits at the MSB, keys are strictly grouped by modulo-2^k buckets.',
                },
                {
                  title: 'Fast-path bucket lookup vs. lazy init',
                  lines: [9, 10, 11, 12, 13],
                  tag: 'Lazy Split',
                  explanation:
                    'Doubling size merely updates the atomic bucket count! A new bucket slot starts NULL and is initialized lazily on its first lookup/insert.',
                },
                {
                  title: 'Recursive parent-bucket invariant',
                  lines: [15, 16, 17, 18, 19, 20, 21, 22],
                  tag: 'Parent Link',
                  explanation:
                    'Clearing the highest 1-bit of b yields parent p (e.g. b=3 (0b11) -> parent=1 (0b01)). Inserting sentinel(b) starting from buckets[parent] guarantees O(1) expected traversal length and handles concurrent duplicate initializers via CAS!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How Harris Mark Bits Interact with Sentinels:</strong> Because <code>delete(key)</code> only ever
                searches for regular keys (<code>LSB = 1</code>) and marks <code>node-&gt;next |= 0x1</code> before
                physical unlinking, sentinel nodes (<code>LSB = 0</code>) are <em>never marked or unlinked</em>—so
                <code>buckets[b]</code> remains valid for the entire lifetime of the table! Meanwhile, retired regular
                nodes are safely reclaimed using Hazard Pointers or EBR (Chapter 5).
              </p>
              <Callout kind="pitfall" title="Segment Array Resizing Detail">
                If you double a single contiguous <code>buckets[]</code> array by allocating a <code>2N</code> array,
                you would have to copy pointers. Shalev &amp; Shavit avoid copying even bucket pointers by using a
                two-level <strong>segment directory</strong> (powers of 2: segment 0 size 2, segment 1 size 2, segment 2
                size 4, ...) allocated lazily with CAS!
              </Callout>
            </>
          ),
        },
        {
          id: 'open-addressing-lock-free-maps',
          title: 'Lock-Free Open Addressing: Cliff Click, Hopscotch & Rust papaya',
          subtitle: 'Eliminating linked-list pointer chasing with flat slot arrays and per-entry migration bits',
          tag: 'Mechanism · Open Addressing',
          fragments: 3,
          takeaway:
            'Open-addressing concurrent maps store key-value pairs directly in contiguous arrays for L1 locality, using state bits (COPYING / COPIED) to migrate entries lock-free during resize.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">1. Why Beat Split-Ordered Lists?</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Split-Ordered Lists still chase heap pointers (1–3 LLC misses per lookup + allocator overhead per
                    entry). Contiguous open-addressing probes stay inside 1–2 cache lines.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Cliff Click State Machine
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Slots transition monotonically via CAS: <code>EMPTY → KEY_SET → VAL</code>. During resize, a
                    migrator marks the old slot value <code>PRIME</code> (frozen, copy-in-progress), copies to{' '}
                    <code>new_table</code>, then marks old slot <code>TOMBSTONE_COPIED</code>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Rust <code>papaya</code> Incremental Resize
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Rust’s <code>papaya</code> (2024+) combines SwissTable-style SIMD/metadata probing with incremental
                    per-stride cooperative copying and <code>seize</code> SMR—avoiding both linked-list pointer chasing
                    and resize latency spikes.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the 3 Open-Addressing Advances:</strong> Card 1 explains the motivation—linked
                lists chase heap pointers across DRAM (1–3 LLC misses per lookup), whereas contiguous open-addressing
                probes stay inside 1–2 cache lines. Card 2 shows Cliff Click’s classic monotonic state machine (freezing
                slots with <code>PRIME</code> before copying during resize), and Card 3 shows how modern Rust{' '}
                <code>papaya</code> pairs SwissTable-style SIMD metadata probing with incremental copying and{' '}
                <code>seize</code> SMR to avoid resize tail stalls.
              </p>
              <p>
                Notice the key invariant of lock-free open addressing: a key <strong>never moves slots within the same
                table</strong> (deletes leave a tombstone until resize). Why? Because sliding keys backward (as in
                single-threaded Robin Hood hashing) would cause concurrent linear-probing readers to skip over a shifted
                key and return a false-negative miss!
              </p>
            </>
          ),
        },
        {
          id: 'check-split-order-invariant',
          title: 'Diagnostic Check: Split-Ordered List Bit-Reversal Invariant',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          takeaway:
            'Bit-reversal puts the low-order bucket bits at the MSB so every new bucket sentinel lands strictly between the keys it splits in the single global Harris list.',
          visual: (
            <CheckQuestion
              scenario="A Split-Ordered List currently has capacity N = 4. A developer inserts keys with hashes h1 = 0b0011 (3), h2 = 0b0111 (7), and h3 = 0b1011 (11), all mapping to bucket b = 3 (0b11). Now the table doubles to N = 8, creating bucket b' = 7 (0b111)."
              prompt="Using 4-bit hash reversal + LSB tag (0=sentinel, 1=regular), in what exact sorted order do the nodes sit in the Harris list, and which existing nodes must be moved?"
              options={[
                {
                  id: 'a',
                  label: 'Sentinel(3)=1100_0, Key(11)=1101_1, Sentinel(7)=1110_0, Key(7)=1110_1, Key(3)=1100_1 — Key(3) and Key(11) must be unlinked and moved to bucket 7',
                  detail: 'Reversing 4 bits puts Key(3) after Sentinel(7).',
                },
                {
                  id: 'b',
                  label: 'Sentinel(3)=1100_0 < Key(3)=1100_1 < Key(11)=1101_1 < Sentinel(7)=1110_0 < Key(7)=1110_1 — ZERO existing nodes are moved!',
                  detail: 'rev(3)=1100, rev(11)=1101, rev(7)=1110; Sentinel(7)=1110_0 splits right before Key(7) without touching Key(3) or Key(11)!',
                },
                {
                  id: 'c',
                  label: 'Sentinel(7)=0111_0 must be inserted at the head of bucket 0 because 7 is prime',
                  detail: 'Prime bucket indices sort ahead of even buckets.',
                },
                {
                  id: 'd',
                  label: 'Keys 3, 7, and 11 are all marked LSB=1 deleted and re-inserted into a fresh Harris list',
                  detail: 'Doubling N requires logical deletion of all entries in bucket 3.',
                },
              ]}
              correctId="b"
              explanation="Reverse the 4-bit hashes: h=3 (0011) -> 1100 (so_key 1100_1); h=11 (1011) -> 1101 (so_key 1101_1); h=7 (0111) -> 1110 (so_key 1110_1). Note that under N=8, 3 % 8 = 3, 11 % 8 = 3, and 7 % 8 = 7. Sentinel(7) has rev(0111)=1110 with LSB=0 (1110_0), which sits strictly after 1101_1 and strictly before 1110_1! Zero existing nodes move!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Step-by-Step Bit-Reversal Check:</strong> Reverse each 4-bit binary hash left-to-right and
                append the LSB tag (<code>0</code> for sentinel, <code>1</code> for data key):
              </p>
              <ul>
                <li>
                  <code>h = 3 (0b0011)</code> reverses to <code>1100</code> → sentinel <code>1100_0</code>, key{' '}
                  <code>1100_1</code>.
                </li>
                <li>
                  <code>h = 11 (0b1011)</code> reverses to <code>1101</code> → key <code>1101_1</code>.
                </li>
                <li>
                  <code>h = 7 (0b0111)</code> reverses to <code>1110</code> → new sentinel <code>1110_0</code>, key{' '}
                  <code>1110_1</code>.
                </li>
              </ul>
              <p>
                Sorting numerically gives{' '}
                <code>1100_0 &lt; 1100_1 &lt; 1101_1 &lt; 1110_0 &lt; 1110_1</code>—splitting bucket <code>3</code>’s
                keys (<code>3, 11</code>) cleanly from bucket <code>7</code>’s key (<code>7</code>) with zero node
                relocations!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
