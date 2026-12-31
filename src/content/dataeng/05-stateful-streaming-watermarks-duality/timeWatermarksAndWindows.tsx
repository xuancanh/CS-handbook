import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, StateTrace } from '@/primitives';

function TimeDomainsSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Event time when a mobile click occurred versus Ingestion time at Kafka versus Processing time inside Flink, showing skew from offline buffering"
    >
      <defs>
        <marker id="tdArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="248" height="206" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="138" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Event Time (Source Clock)
      </text>
      <text x="138" y="56" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        When the fact actually happened
      </text>
      <rect x="30" y="72" width="216" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="138" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        User clicks in subway @ 10:00:02
      </text>
      <text x="138" y="106" textAnchor="middle" fontSize="8" fill="var(--ok)">
        Deterministic on replay/backfill!
      </text>
      <text x="138" y="148" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Embedded in payload (`event_ts`).
      </text>
      <text x="138" y="164" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Requires Watermarks to track completeness.
      </text>

      <line x1="262" y1="115" x2="294" y2="115" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tdArr)" />

      <rect x="298" y="14" width="236" height="206" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="416" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Ingestion Time (Broker)
      </text>
      <text x="416" y="56" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Kafka append timestamp
      </text>
      <rect x="314" y="72" width="204" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="416" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Phone reconnects @ 10:04:15
      </text>
      <text x="416" y="106" textAnchor="middle" fontSize="8" fill="var(--accent)">
        Stable across Flink restarts
      </text>
      <text x="416" y="148" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Monotonic per partition, but shifted
      </text>
      <text x="416" y="164" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        by mobile/edge network delays.
      </text>

      <line x1="534" y1="115" x2="566" y2="115" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tdArr)" />

      <rect x="570" y="14" width="236" height="206" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="688" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Processing Time (Worker)
      </text>
      <text x="688" y="56" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Operator wall-clock (`System.currentTimeMillis`)
      </text>
      <rect x="586" y="72" width="204" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="688" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Backfill replays @ 14:00:00!
      </text>
      <text x="688" y="106" textAnchor="middle" fontSize="8" fill="var(--danger)">
        NON-DETERMINISTIC!
      </text>
      <text x="688" y="148" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Zero watermark wait, but replaying
      </text>
      <text x="688" y="164" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        yesterday’s log dumps all rows into NOW().
      </text>
    </svg>
  );
}

function WindowTypesSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Tumbling non-overlapping windows, Sliding overlapping hopping windows, and dynamic inactivity-gap Session windows"
    >
      {/* Row 1: Tumbling */}
      <rect x="14" y="12" width="792" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="28" y="34" fontSize="10" fontWeight="700" fill="var(--accent)">Tumbling (size=10s)</text>
      <text x="28" y="52" fontSize="8" fill="var(--text-muted)">Disjoint fixed panes (1 event → 1 window)</text>
      <rect x="230" y="22" width="160" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="310" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">[00, 10)</text>
      <rect x="396" y="22" width="160" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="476" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">[10, 20)</text>
      <rect x="562" y="22" width="160" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="642" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">[20, 30)</text>

      {/* Row 2: Sliding */}
      <rect x="14" y="84" width="792" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="28" y="106" fontSize="10" fontWeight="700" fill="var(--purple)">Sliding (size=10s, slide=5s)</text>
      <text x="28" y="124" fontSize="8" fill="var(--text-muted)">Overlapping: each event enters size/slide=2 panes</text>
      <rect x="230" y="92" width="180" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="320" y="106" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">[00, 10)</text>
      <rect x="320" y="118" width="180" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="410" y="132" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">[05, 15)</text>
      <rect x="410" y="92" width="180" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="500" y="106" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">[10, 20)</text>
      <rect x="500" y="118" width="180" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="590" y="132" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">[15, 25)</text>

      {/* Row 3: Session */}
      <rect x="14" y="160" width="792" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="28" y="182" fontSize="10" fontWeight="700" fill="var(--teal)">Session (gap=5s)</text>
      <text x="28" y="200" fontSize="8" fill="var(--text-muted)">Keyed activity bursts; merges on late bridge event</text>
      <rect x="230" y="170" width="190" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="325" y="193" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--teal)">Session 1: [02, 14)</text>
      <text x="462" y="193" textAnchor="middle" fontSize="8.2" fill="var(--warn)">gap &gt; 5s</text>
      <rect x="504" y="170" width="218" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="613" y="193" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--teal)">Session 2: [21, 31)</text>
    </svg>
  );
}

export const timeWatermarksAndWindowsTopic: Topic = {
  id: 'time-watermarks-and-windows',
  number: '5.1',
  title: 'Time Domains, Watermarks & Window Semantics',
  summary:
    'Why processing-time streaming breaks on replays and network jitter, how watermarks propagate across parallel partitions without stalling on idle shards, and how late-data policies govern Tumbling, Sliding, and Session windows.',
  status: 'ready',
  sections: [
    {
      id: 'event-ingestion-processing-time',
      number: '5.1.1',
      title: 'Event Time vs. Ingestion Time vs. Processing Time',
      depth: 'concept',
      summary:
        'Trace a 5-event clickstream through offline mobile delay to understand why deterministic analytics requires event-time processing.',
      terms: ['event time', 'ingestion time', 'processing time', 'out-of-order stream', 'determinism'],
      slides: [
        {
          id: 'time-domains-worked-example',
          title: 'First Principles: Why Processing Time Breaks on Replays & Jitter',
          subtitle: 'Tracing a 5-event stream when one user’s mobile device buffers clicks offline for 12 seconds.',
          tag: 'Intuition',
          fragments: 2,
          takeaway:
            'Only Event Time guarantees identical window outputs whether events stream live or replay from Kafka days later.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Incoming Events at Flink Operator (10s Tumbling Windows)</div>
                <div className="mono" style={{ fontSize: '0.79rem', lineHeight: 1.55 }}>
                  e1: (event_ts = 10:00:02, arrived = 10:00:03) → Window [00, 10)<br />
                  e2: (event_ts = 10:00:08, arrived = 10:00:09) → Window [00, 10)<br />
                  e3: (event_ts = 10:00:11, arrived = 10:00:12) → Window [10, 20)<br />
                  e4: (event_ts = 10:00:06, arrived = 10:00:18) → <strong>Subway offline delay!</strong>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Processing Time Answer (Wrong!)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>[00, 10)</code> gets 2 events (<code>e1, e2</code>); <code>[10, 20)</code> gets 2 events (<code>e3, e4</code>).
                      If you replay the topic tomorrow at 14:00, ALL 4 events fall into <code>14:00:00</code>!
                    </div>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        Event Time Answer (Correct)
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        <code>[00, 10)</code> truly owns 3 events (<code>e1, e2, e4</code>); <code>[10, 20)</code> owns 1 event (<code>e3</code>).
                        <br />
                        <strong>Core dilemma:</strong> How long does the engine wait before closing <code>[00, 10)</code>? → <strong>Watermarks!</strong>
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In an unbounded stream, you can never inspect the &ldquo;end of the file&rdquo; before aggregating. If you bucket by <strong>Processing Time</strong> (the worker’s local wall clock), results depend on GC pauses, consumer lag, and network latency—making historical backfills produce completely bogus spikes.
              </p>
              <p>
                <strong>Event Time</strong> solves determinism by bucketing records using the source-generated timestamp inside each event, forcing the stream engine to solve a new problem: estimating <em>completeness</em> in event time without knowing the future.
              </p>
            </>
          ),
        },
        {
          id: 'time-domains-diagram',
          title: 'Comparing the Three Time Domains',
          subtitle: 'Event time vs. Ingestion time vs. Processing time across failure, replay, and latency.',
          tag: 'Mental Model',
          visual: <TimeDomainsSvg />,
          notes: (
            <>
              <p>
                <strong>Ingestion time</strong> is a pragmatic middle ground when legacy producers lack reliable clocks: Kafka assigns a broker timestamp upon append. While immune to Flink restart skew, ingestion time still differs from true user action time whenever edge clients batch offline.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'watermarks-idleness-and-late-data',
      number: '5.1.2',
      title: 'Watermark Propagation, Idle Partitions & Late-Data Policies',
      depth: 'mechanism',
      summary:
        'Derive the multi-input min-watermark invariant, diagnose idle-partition stalls, and compare Drop vs. Allowed Lateness + Side Outputs.',
      terms: ['watermark', 'bounded out-of-orderness', 'idle partition', 'withIdleness', 'allowedLateness', 'side output'],
      slides: [
        {
          id: 'watermark-propagation-math',
          title: 'Formal Watermark Invariant & Multi-Partition Min-Rule',
          subtitle: 'A watermark W(t) is an assertion that no future event will arrive with event_ts < W(t).',
          tag: 'Formal Theory',
          takeaway:
            'Every downstream operator advances its clock strictly as the minimum across all active upstream input channels: W = min_i W_i.',
          visual: (
            <Derivation
              title="Watermark Generation & Multi-Input Propagation Invariants"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Bounded-Out-of-Orderness Heuristic (Per Partition i)',
                  tex: 'W_i(t) = \\max_{e \\in \\text{seen}_i}(e.\\text{ts}) - \\delta',
                  note: 'δ is the slack bound (e.g., 5s). Larger δ reduces late data at the exact cost of +δ window emission latency.',
                },
                {
                  label: 'Multi-Channel / Shuffle Alignment Invariant',
                  tex: 'W_{\\text{op}}(t) = \\min_{i \\in \\text{ActiveInputs}} W_i(t)',
                  note: 'Because a join or keyBy receives events from every upstream Kafka partition, the operator cannot claim time T is complete until EVERY active partition passes T.',
                },
                {
                  label: 'The Idle-Partition Deadlock',
                  tex: '\\text{If Partition } k \\text{ receives 0 events} \\implies W_k \\text{ freezes} \\implies W_{\\text{op}} \\text{ stalls forever!}',
                  note: 'Fix: `WatermarkStrategy.withIdleness(timeout)` marks silent partitions IDLE so `min` temporarily excludes them until traffic resumes.',
                },
                {
                  label: 'Window Trigger & Purge Condition',
                  tex: '\\text{Fire}(w):\\; W_{\\text{op}} \\ge w.\\text{end}, \\qquad \\text{Purge}(w):\\; W_{\\text{op}} \\ge w.\\text{end} + L_{\\text{allowed}}',
                  note: 'State stays in RocksDB between Fire and Purge if allowedLateness L_allowed > 0 so late events can emit delta/updated panes.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="The Silent Regional Partition Incident">
                Suppose your Kafka topic has 16 partitions hashed by <code>region</code>, and traffic from a low-volume region drops to zero overnight. Without <code>withIdleness()</code>, that one quiet partition freezes <code>W_k</code> at midnight—halting ALL downstream windows across all regions and blowing up RocksDB memory as open windows accumulate!
              </Callout>
            </>
          ),
        },
        {
          id: 'late-data-policies-trace',
          title: 'Late-Data Policies: Drop vs. Allowed Lateness + Side Outputs',
          subtitle: 'Tracing what happens when an event arrives with event_ts < W_global.',
          tag: 'Correctness',
          visual: (
            <StateTrace
              title="Late Event Lifecycle for 10s Window [00, 10) (δ = 3s)"
              columns={['Policy Stage', 'Window / Event State', 'Transition']}
              steps={[
                {
                  label: 'Normal Firing (W = 10s)',
                  status: 'normal',
                  summary:
                    'Source reaches event_ts = 13s → W = 13 - 3 = 10s. Window [00, 10) fires initial aggregate count = 2.',
                  state: {
                    globalWatermark: '10s',
                    windowStatus: 'EMITTED (count = 2)',
                    rocksDbState: 'Retained if L_allowed > 0; else purged',
                    downstreamSink: 'Initial row emitted',
                  },
                },
                {
                  label: 'Late Event within L_allowed=10s',
                  status: 'ok',
                  summary:
                    'Event (ts = 6s) arrives when W = 14s (< 10 + 10 = 20s). Window re-fires updated count = 3 (or retraction + update)!',
                  state: {
                    globalWatermark: '14s (< purge boundary 20s)',
                    windowStatus: 'RE-FIRED (count = 3)',
                    rocksDbState: 'Updated count = 3 kept until W >= 20s',
                    downstreamSink: 'Upsert/Retract update emitted to sink',
                  },
                },
                {
                  label: 'Very Late Event (> L_allowed)',
                  status: 'fault',
                  summary:
                    'Event (ts = 6s) arrives when W = 25s (>= 20s). Window state was already purged—cannot update inline; routed to Side Output DLQ!',
                  state: {
                    globalWatermark: '25s (>= purge boundary 20s)',
                    windowStatus: 'PURGED (state deleted from RocksDB)',
                    rocksDbState: 'Freed (0 bytes)',
                    downstreamSink: 'Routed to Side Output (`late-events` tag) for batch reconciliation',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the crucial requirement of <code>allowedLateness &gt; 0</code>: downstream sinks <strong>must support idempotent upserts or retractions</strong> (e.g., Kafka compacted key, Postgres/ClickHouse upsert, Iceberg merge). If your sink is append-only (like raw S3 Parquet logs), re-firing a window creates duplicate rows unless downstream deduplicates by window key!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tumbling-sliding-session-windows',
      number: '5.1.3',
      title: 'Tumbling, Sliding & Session Windows (Pane Optimization & State Bounds)',
      depth: 'mechanism',
      summary:
        'Compare fixed, overlapping, and data-driven session windows—and how pane pre-aggregation prevents O(size/slide) state blowups.',
      terms: ['Tumbling window', 'Sliding window', 'Session window', 'pane optimization', 'window merging'],
      slides: [
        {
          id: 'window-types-and-panes',
          title: 'Tumbling, Sliding & Session Windows: Mechanics & State Bounds',
          subtitle: 'Why a naive 24-hour sliding window advancing every 1 minute duplicates state 1,440× without pane splitting.',
          tag: 'Window Internals',
          fragments: 1,
          takeaway:
            'Sliding windows use sub-panes (GCD of size and slide) to bound write amplification to 1×; session windows dynamically merge sorted per-key intervals in state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <WindowTypesSvg />

              <Fragment index={1}>
                <CheckQuestion
                  scenario="A fraud pipeline tracks a 1-hour rolling distinct-device count per user, evaluated every 1 minute (`SlidingWindow(size=60m, slide=1m)`). Without pane optimization, every incoming click must be copied into 60 separate window accumulators in RocksDB."
                  prompt="How do modern streaming engines (and SQL pre-aggregation patterns) eliminate this 60× write amplification for associative/commutative aggregates?"
                  options={[
                    {
                      id: 'a',
                      label: 'Switch from Event Time to Processing Time so old windows close immediately',
                      detail: 'Breaks determinism and still touches 60 overlapping buckets per event.',
                    },
                    {
                      id: 'b',
                      label: 'Disable checkpoints so RocksDB stays purely in memory',
                      detail: 'Destroys fault tolerance without reducing the 60× per-event state copies.',
                    },
                    {
                      id: 'c',
                      label: 'Set `allowedLateness` to 60 minutes so windows stay open longer',
                      detail: 'Increases total retained state rather than reducing per-event copies.',
                    },
                    {
                      id: 'd',
                      label: 'Divide the window into disjoint 1-minute sub-panes (1× write per event) and roll up 60 panes at emission',
                      detail: 'Each event updates only 1 sub-pane; the final aggregate combines 60 pre-aggregated panes.',
                    },
                  ]}
                  correctId="d"
                  explanation="Pane optimization (or two-stage Tumbling-1m → Sliding-60m-hop-1m aggregation) writes each incoming event to exactly 1 disjoint sub-pane of width GCD(size, slide) = 1 minute, cutting RocksDB write amplification by 60×."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Session Windows</strong> differ fundamentally from Tumbling/Sliding windows because their boundaries are <em>data-driven</em> rather than clock-aligned. Each incoming event for key <code>k</code> creates a provisional interval <code>[ts, ts + gap)</code>. When a late event arrives inside the gap between two existing intervals, the engine merges both windows and combines their accumulators!
              </p>
              <Callout kind="invariant" title="Session Window State Cost">
                Unlike Tumbling windows (where a single 8-byte counter per key suffices), Session windows must inspect and potentially merge existing interval entries per key in RocksDB <code>ListState</code>/<code>MapState</code>. Always cap session lengths or apply state TTL for bot keys that never stop clicking!
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
