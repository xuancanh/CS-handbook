import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { EffectBracketFiberLab } from './labs/EffectBracketFiberLab';

function Fs2PullStreamSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="FS2 pull-based backpressured stream showing downstream demand arrows pulling Chunk of 4 items lazily from a file source"
    >
      {/* Stages */}
      <rect x="20" y="50" width="160" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="100" y="79" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Source (File)</text>
      <text x="100" y="99" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Scope-managed FD</text>

      <rect x="225" y="50" width="150" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="300" y="79" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">map / filter</text>
      <text x="300" y="99" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Chunk&lt;4&gt; batch</text>

      <rect x="420" y="50" width="150" height="72" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="495" y="79" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">take(3)</text>
      <text x="495" y="99" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">halts early!</text>

      <rect x="615" y="50" width="165" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="697" y="79" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Sink (HTTP)</text>
      <text x="697" y="99" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">drives pull rate</text>

      {/* Top arrows: demand pulls left */}
      <line x1="615" y1="32" x2="100" y2="32" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 3" />
      <polygon points="100,27 88,32 100,37" fill="var(--warn)" />
      <text x="360" y="23" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        1. Downstream Pull Demand (backpressure propagates naturally)
      </text>

      {/* Bottom arrows: chunks flow right */}
      <line x1="180" y1="86" x2="215" y2="86" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="215,81 224,86 215,91" fill="var(--ok)" />
      <line x1="375" y1="86" x2="410" y2="86" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="410,81 419,86 410,91" fill="var(--ok)" />
      <line x1="570" y1="86" x2="605" y2="86" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="605,81 614,86 605,91" fill="var(--ok)" />

      <text x="400" y="156" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        2. Only ONE Chunk of 4 bytes/rows is fetched at a time; take(3) closes the file handle immediately via Scope!
      </text>
    </svg>
  );
}

export const bracketFibersStreamsTopic: Topic = {
  id: 'bracket-fibers-streams',
  number: '8.2',
  title: 'Safe Resource Brackets, Cancellation & FS2 Streams',
  summary:
    'Why try/finally fails under async fiber cancellation, how Bracket and LIFO Scopes guarantee leak-free cleanup via uninterruptible masking, and how pull-based chunked streams like FS2 achieve natural backpressure.',
  status: 'ready',
  sections: [
    {
      id: 'sec-8-2-1-bracket-scope',
      number: '8.2.1',
      title: 'Safe Resource Acquisition: Bracket, Scope & Cancellation',
      depth: 'mechanism',
      summary:
        'Trace the async cancellation race that breaks try/finally, learn uninterruptible masking and LIFO Scope teardown, and experiment live in EffectBracketFiberLab.',
      terms: ['Bracket', 'Scope', 'uninterruptible', 'ExitCase', 'structured concurrency'],
      slides: [
        {
          id: 's-8-2-1-motivation',
          title: 'Why try/finally Leaks Sockets Under Async Cancellation',
          subtitle: 'In concurrent code, cancellation can strike right between acquire() returning and entering try.',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Invisible Window</div>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Consider <code>conn = openSocket(); try {'{'} query(conn); {'}'} finally {'{'} close(conn); {'}'}</code>.
                    If another fiber wins a <code>race()</code> and cancels this fiber right as{' '}
                    <code>openSocket()</code> succeeds (or mid-way through <code>close()</code>), the socket leaks
                    permanently — exhausting file descriptors in production under load!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Bracket (3-Phase Contract)</div>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
                      Pairs <code>acquire</code> (masked/uninterruptible), <code>use</code> (interruptible), and{' '}
                      <code>release(res, exitCase)</code> (masked/uninterruptible).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Scope / Resource (Composable)</div>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
                      Collects multiple acquired resources and runs their finalizers strictly in reverse{' '}
                      <strong>LIFO</strong> order when the scope exits (success, error, or cancel).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This is the functional equivalent of Rust&apos;s RAII <code>Drop</code> or Go&apos;s <code>defer</code>,
              upgraded for async fiber cancellation and algebraic exit cases (<code>Succeeded</code>,{' '}
              <code>Errored</code>, <code>Canceled</code>).
            </p>
          ),
        },
        {
          id: 's-8-2-1-sequence',
          title: 'Sequence Trace: Fiber Cancellation Race Protected by Bracket',
          subtitle: 'Step through how uninterruptible masking forces release() to complete before Fiber A dies.',
          visual: (
            <SequenceDiagram
              title="Race Cancellation With Safe Bracket Finalization"
              actors={[
                { id: 'race', label: 'race() Coordinator', sublabel: 'Structured Parent' },
                { id: 'fibA', label: 'Fiber A', sublabel: 'DB Query + Bracket' },
                { id: 'pool', label: 'DB Pool', sublabel: 'Socket #7' },
              ]}
              steps={[
                { from: 'fibA', to: 'pool', label: 'acquire() [MASKED]', detail: 'Requests Socket #7 with cancellation deferred.', kind: 'normal' },
                { from: 'pool', to: 'fibA', label: 'Socket #7 handle', detail: 'Bracket registers release(#7) before unmasking.', kind: 'return' },
                { from: 'race', to: 'fibA', label: 'cancel()', detail: 'Fiber B finished first! race() cancels slow Fiber A during use().', kind: 'fault' },
                { from: 'fibA', to: 'pool', label: 'release(#7, Canceled) [MASKED]', detail: 'Even though canceled, finalizer runs uninterruptibly and returns Socket #7.', kind: 'normal' },
                { from: 'fibA', to: 'race', label: 'ack: finalized', detail: 'Parent race() only returns AFTER release completes — zero zombie fibers!', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at Step 5: in <strong>structured concurrency</strong>, canceling a fiber does not just fire
              and forget — the parent <em>backpressures/awaits</em> until the child&apos;s finalizers finish cleanly.
              That prevents use-after-close crashes when shutting down a server!
            </p>
          ),
        },
        {
          id: 's-8-2-1-lab',
          title: 'Interactive Lab: Bracket Masking & FS2 Pull Backpressure',
          subtitle: 'Toggle Protected vs. Unsafe under Race Cancel, then switch tabs to explore pull backpressure.',
          visual: <EffectBracketFiberLab />,
          notes: (
            <p>
              Try selecting <strong>Race Cancel</strong> and flipping between <strong>Protected: Bracket / Scope</strong>{' '}
              and <strong>Unsafe: try / finally</strong>. Then switch to the <strong>FS2 Pull Backpressure</strong> tab
              and push source capacity far higher than sink demand.
            </p>
          ),
        },
        {
          id: 's-8-2-1-check',
          title: 'Quick Check: Teardown Order of Composed Scopes',
          subtitle: 'Verify the safe order for closing dependent resources.',
          visual: (
            <CheckQuestion
              prompt="Inside a single Scope, you first acquire (1) a DB connection, then (2) a transaction on that connection, then (3) a temporary table handle. In what order does Scope execute their release finalizers?"
              options={[
                { id: 'a', label: 'FIFO: DB connection -> transaction -> temp table', detail: 'Closing the connection first breaks the other two!' },
                { id: 'b', label: 'In parallel on separate fibers', detail: 'Creates race conditions between dependent handles.' },
                { id: 'c', label: 'Alphabetical by resource name', detail: 'Scopes never sort names.' },
                { id: 'd', label: 'LIFO: temp table -> transaction -> DB connection', detail: 'Reverse of acquisition guarantees dependencies remain valid.' },
              ]}
              correctId="d"
              explanation="Dependent resources must be torn down in Last-In-First-Out (LIFO) order so the temp table and transaction can safely flush/rollback while the underlying DB connection is still open."
            />
          ),
          notes: (
            <p>
              Also note: if release (3) throws an error, a lawful <code>Scope</code> <em>still</em> runs releases (2)
              and (1) and attaches any secondary errors as suppressed exceptions.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-8-2-2-fs2-streams',
      number: '8.2.2',
      title: 'Backpressured Functional Streams: FS2, Pulls & Chunks',
      depth: 'internals',
      summary:
        'Why eager lists OOM and push callbacks flood consumers, how pull-based Chunked streams (FS2) combine streaming I/O with Scope safety, and Staff tuning tips.',
      terms: ['FS2', 'Pull', 'Chunk', 'backpressure', 'bounded queue'],
      slides: [
        {
          id: 's-8-2-2-diagram',
          title: 'Pull-Based Chunked Streaming Architecture (FS2)',
          subtitle: 'Demand travels upstream; small contiguous Chunks travel downstream in O(chunkSize) memory.',
          visual: <Fs2PullStreamSvg />,
          notes: (
            <div>
              <p>
                <strong>FS2</strong> (Functional Streams for Scala) represents a stream as a pure{' '}
                <code>Pull</code> state machine wrapped in a resource <code>Scope</code>. Three properties make it
                bulletproof for gigabyte ETL pipelines:
              </p>
              <ul>
                <li><strong>Pull-driven backpressure:</strong> Upstream never runs faster than the sink requests.</li>
                <li><strong>Chunking:</strong> Elements move in contiguous arrays (<code>Chunk</code>) rather than 1-item-at-a-time monadic binds — cutting overhead dramatically.</li>
                <li><strong>Integrated Scopes:</strong> When <code>take(3)</code> stops early, the file handle closes automatically.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 's-8-2-2-trace',
          title: 'Worked Example: take(3) Over an 8-Row File (Chunk Size = 4)',
          subtitle: 'Watch how Chunk 2 is never even read from disk.',
          visual: (
            <StateTrace
              title="FS2 Pipeline Trace: readChunks(4).filter(even).take(3)"
              columns={['Stage', 'Buffer / State', 'Action']}
              steps={[
                {
                  label: 'Sink pulls first batch',
                  summary: 'Scope opens file.csv; Source reads only rows [1, 2, 3, 4].',
                  status: 'normal',
                  state: { rows_read: '4 of 8', filtered: '[2, 4]', emitted: '2 items (need 1 more)', file_fd: 'OPEN' },
                },
                {
                  label: 'Sink pulls second batch',
                  summary: 'Source reads rows [5, 6, 7, 8] -> filter yields [6, 8]; take(3) emits 6 and halts!',
                  status: 'ok',
                  state: { rows_read: '8 (Chunk 2)', filtered: '[6]', emitted: '3 items (DONE!)', file_fd: 'CLOSING' },
                },
                {
                  label: 'Scope unwinds cleanly',
                  summary: 'File descriptor closed immediately even though row 8 was never emitted.',
                  status: 'ok',
                  state: { rows_read: '8 max', filtered: 'discarded tail', emitted: '[2, 4, 6]', file_fd: 'CLOSED' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Think about what happens on a 100 GB log file: instead of reading all 100 GB or crashing with OOM, the
              stream pulls one tiny chunk at a time and closes the socket/file the instant the consumer has enough.
            </p>
          ),
        },
        {
          id: 's-8-2-2-triage',
          title: 'Staff Production Triage: Streaming Pitfalls',
          subtitle: 'The three issues that turn a clean FS2/ZStream pipeline into a 3 AM alert.',
          visual: (
            <div style={{ display: 'grid', gap: 10 }}>
              <Callout kind="pitfall" title="Never Use Queue.unbounded Between Producer & Slow Consumer">
                Dropping an unbounded queue between a fast Kafka consumer and a slow database writer destroys
                backpressure and turns traffic spikes into GC death spirals. Always use{' '}
                <code>Queue.bounded(capacity)</code>.
              </Callout>
              <Callout kind="production" title="Chunk Size Tuning">
                Chunk size 1 means every element pays a full fiber/Pull bind overhead. Typical sweet spots are{' '}
                <strong>64–1,024 rows</strong> or <strong>4–64 KB byte chunks</strong> (matching socket/disk pages).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              When profiling a slow stream, check two metrics first: (1) chunk sizes (are you accidentally emitting
              singleton chunks with <code>Stream.emit</code> inside a loop?), and (2) async boundaries (excessive{' '}
              <code>parEvalMap</code> hopping between fibers hurts cache locality).
            </p>
          ),
        },
        {
          id: 's-8-2-2-check',
          title: 'Quick Check: Why FS2 Uses Chunks',
          subtitle: 'Confirm the performance motivation behind Chunk<O>.',
          visual: (
            <CheckQuestion
              prompt="Why does FS2 process elements internally as Chunk<O> batches instead of pulling one single element per monadic step?"
              options={[
                { id: 'a', label: 'Because Scala cannot hold individual Ints inside generics', detail: 'Boxing exists, though batching addresses interpreter cost too.' },
                { id: 'b', label: 'To amortize Pull/effect scheduling overhead across many elements and improve CPU cache locality', detail: 'Matches contiguous array/byte-buffer hardware access.' },
                { id: 'c', label: 'To disable backpressure completely', detail: 'Bounded chunk pulls preserve full backpressure.' },
                { id: 'd', label: 'Because files can only be read in 1 GB blocks', detail: 'Chunks are typically a few KB.' },
              ]}
              correctId="b"
              explanation="Batching items into contiguous Chunks slashes per-element Pull state-machine allocations and keeps data hot in L1/L2 CPU caches while maintaining bounded O(chunkSize) backpressure."
            />
          ),
          notes: (
            <p>
              Next up, Chapter 9 puts all our FP tools together in real production architecture: parser combinators,
              pure UI state loops (Elm/TEA), Nix immutable builds, and GC fusion profiling!
            </p>
          ),
        },
      ],
    },
  ],
};
