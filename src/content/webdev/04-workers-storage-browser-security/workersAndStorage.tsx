import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function WorkerIsolationSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dedicated Web Worker thread isolation: Main User Interface thread owns the Document Object Model and Event Loop while the Worker runs in a separate Operating System thread and V8 Isolate communicating over asynchronous Inter-Process Communication"
    >
      <defs>
        <marker id="wi-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="wi-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Browser Renderer Thread Boundary: Main UI Thread vs. Dedicated Web Worker (Separate OS Thread &amp; V8 Isolate)
      </text>

      {/* Main UI Thread */}
      <rect x="28" y="48" width="292" height="142" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="174" y="69" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        Main UI (User Interface) Thread
      </text>
      <text x="174" y="85" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        V8 Isolate #1 · 60/120 Hz VSync Render Loop
      </text>
      <rect x="44" y="96" width="260" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="174" y="118" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Owns DOM (Document Object Model) + CSSOM
      </text>
      <rect x="44" y="138" width="260" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="174" y="161" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        window, input events, rAF, localStorage
      </text>

      {/* IPC Channel */}
      <line x1="320" y1="98" x2="494" y2="98" stroke="var(--purple)" strokeWidth="2.1" markerEnd="url(#wi-arr-pur)" />
      <text x="407" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        postMessage(payload, [transfer])
      </text>

      <line x1="500" y1="142" x2="326" y2="142" stroke="var(--teal)" strokeWidth="2.1" markerEnd="url(#wi-arr-teal)" />
      <text x="407" y="160" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        IPC (Inter-Process/Thread Comm.)
      </text>

      <rect x="336" y="108" width="142" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="407" y="122.5" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        No Shared JS Closures!
      </text>

      {/* Worker Thread */}
      <rect x="500" y="48" width="292" height="142" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="646" y="69" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--teal)">
        Dedicated Web Worker (OS Thread)
      </text>
      <text x="646" y="85" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        V8 Isolate #2 · Independent Event Loop
      </text>
      <rect x="516" y="96" width="260" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="646" y="118" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        NO DOM · NO window · NO localStorage
      </text>
      <rect x="516" y="138" width="260" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="646" y="161" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Wasm, IndexedDB, OPFS, Atomics, fetch()
      </text>
    </svg>
  );
}

function SwCachingStrategiesSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Service Worker caching strategies: Network-First prioritizes freshness with offline cache fallback, while Stale-While-Revalidate returns cached bytes immediately and revalidates in the background"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Service Worker (SW) FetchEvent Strategies: Network-First vs. Stale-While-Revalidate (SWR)
      </text>

      {/* Network-First */}
      <rect x="28" y="46" width="374" height="136" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="44" y="67" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Network-First (Freshness Priority)
      </text>
      <text x="44" y="83" fontSize="9.4" fill="var(--text-secondary)">
        HTML documents, live user balances, checkout state
      </text>
      <rect x="44" y="94" width="342" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="215" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1. fetch(req) -&gt; 200 OK? cache.put() &amp; return
      </text>
      <rect x="44" y="134" width="342" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="215" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. Offline / timeout? Fallback to caches.match(req)
      </text>

      {/* SWR */}
      <rect x="418" y="46" width="374" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="67" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Stale-While-Revalidate (SWR — Speed + Freshness)
      </text>
      <text x="434" y="83" fontSize="9.4" fill="var(--text-secondary)">
        Feeds, avatars, CDN (Content Delivery Network) JSON
      </text>
      <rect x="434" y="94" width="342" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="605" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1. respondWith(caches.match) -&gt; ~5 ms TTFB hit!
      </text>
      <rect x="434" y="134" width="342" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="605" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. waitUntil(fetch -&gt; cache.put) updates for next load
      </text>
    </svg>
  );
}

export const workersAndStorageTopic: Topic = {
  id: 'workers-and-client-storage',
  number: '4.1',
  title: 'Web Workers, Service Workers & Client-Side Storage',
  summary:
    'Off-main-thread concurrency with Dedicated Web Workers, Transferable zero-copy ownership, and SharedArrayBuffer + Atomics; Service Worker caching strategies; IndexedDB vs. Origin Private File System (OPFS).',
  status: 'ready',
  sections: [
    {
      id: 'web-workers-and-ipc',
      number: '4.1.1',
      title: 'Dedicated Web Workers, Transferables & SharedArrayBuffer',
      depth: 'concept',
      summary:
        'Why Workers isolate JavaScript and WebAssembly execution in separate OS threads without DOM access, and how Structured Clone, Transferable, and SharedArrayBuffer trade copy cost against synchronization.',
      terms: [
        'Dedicated Web Worker',
        'Structured Clone',
        'Transferable',
        'SharedArrayBuffer (SAB)',
        'Atomics',
      ],
      slides: [
        {
          id: 'dedicated-worker-isolation-model',
          title: 'Dedicated Web Workers: Isolated Threads Without DOM Access',
          subtitle:
            'Moving heavy JavaScript (JS) and WebAssembly (Wasm) off the User Interface (UI) thread while keeping the Document Object Model (DOM) race-free',
          tag: 'Concept · Thread Isolation',
          fragments: 2,
          takeaway:
            'Dedicated Web Workers run in a separate OS thread and V8 Isolate with zero shared JS closures—preventing DOM data races while keeping the 60/120 Hz UI thread unblocked.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <WorkerIsolationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Workers Cannot Touch the DOM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Allowing two Operating System (OS) threads to mutate the live{' '}
                      <strong>Document Object Model (DOM)</strong> and Cascading Style Sheets Object Model simultaneously
                      would require fine-grained locks on every layout box and style pointer—crippling render
                      throughput. Giving each Dedicated Web Worker its own V8 heap and message queue guarantees a
                      single-threaded DOM invariant.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Worker Scopes: Dedicated vs. Shared vs. Service
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Dedicated Web Worker</strong> (<code>new Worker(url)</code>) binds 1:1 to a single
                      page tab and dies when that tab closes. A <code>SharedWorker</code> multiplexes tabs of the same
                      origin via <code>MessagePort</code>, whereas a <strong>Service Worker</strong> acts as a
                      background network proxy that outlives individual tabs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that spawning a Dedicated Web Worker is not free: creating a fresh V8 Isolate and OS thread
                typically takes <strong>5–30 ms</strong> and ~2–5 MiB of baseline memory. Reuse a small worker pool
                (bounded by <code>navigator.hardwareConcurrency</code>) for repeated tasks like image encoding,
                cryptography, or query parsing rather than spawning a worker per interaction.
              </p>
              <Callout kind="invariant" title="Single-Writer DOM Contract">
                Every Web Worker operates in a distinct execution realm (<code>WorkerGlobalScope</code>) with no{' '}
                <code>window</code> or <code>document</code> bindings. Workers compute results off-thread and emit
                data via <code>postMessage()</code> so only the Main UI thread commits DOM mutations inside{' '}
                <code>requestAnimationFrame</code>.
              </Callout>
            </>
          ),
          terms: ['Dedicated Web Worker', 'V8 Isolate', 'Inter-Process Communication (IPC)'],
          references: [
            {
              label: 'Web Workers (HTML Living Standard §10)',
              authors: 'WHATWG',
              venue: 'html.spec.whatwg.org/multipage/workers.html',
              year: 2025,
            },
            {
              label: 'Web Workers API Guide',
              authors: 'MDN Web Docs Contributors',
              venue: 'developer.mozilla.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'structured-clone-vs-transferable-vs-sab',
          title: 'Data Handoff: Structured Clone vs. Transferable vs. SharedArrayBuffer',
          subtitle:
            'Comparing O(N) deep serialization, O(1) ownership transfer, and shared Random Access Memory (RAM) across threads',
          tag: 'Mechanism · IPC & Zero-Copy',
          fragments: 2,
          takeaway:
            'Transferable objects achieve O(1) zero-copy handoff by neutering the sender buffer, whereas SharedArrayBuffer shares live bytes concurrently under Atomics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Sending a 64 MiB ArrayBuffer to a Dedicated Web Worker (Main-Thread Stall & Peak RAM)"
                items={[
                  {
                    label: 'Structured Clone: postMessage(buf)',
                    sublabel: 'O(N) byte copy across heap (~128 MiB peak RAM)',
                    value: 45,
                    displayValue: '~45 ms',
                    tone: 'danger',
                  },
                  {
                    label: 'Transferable: postMessage(buf, [buf])',
                    sublabel: 'O(1) pointer move (~64 MiB RAM, sender neutered)',
                    value: 0.1,
                    displayValue: '~0.05 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'SharedArrayBuffer (SAB)',
                    sublabel: 'Zero-copy shared virtual pages (requires COOP/COEP)',
                    value: 0.05,
                    displayValue: '0 ms copy',
                    tone: 'accent',
                  },
                ]}
                footnote="Transferable detaches the sender ArrayBuffer in O(1); SharedArrayBuffer shares memory concurrently under Atomics."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Transferable Detach Semantics (Zero-Copy)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Listing an <code>ArrayBuffer</code>, <code>MessagePort</code>, or <code>ImageBitmap</code> in the
                      second argument <code>postMessage(msg, [buf])</code> moves its underlying backing-store pointer to
                      the receiver in <strong>O(1)</strong> time. The sender&apos;s reference is immediately{' '}
                      <strong>neutered</strong> (<code>buf.byteLength === 0</code>), enforcing single-writer ownership
                      with zero locks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. SharedArrayBuffer (SAB) Shared Memory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When two threads must read and write the <em>same</em> memory simultaneously (e.g., WebAssembly
                      thread pools or lock-free audio ring buffers), <code>SharedArrayBuffer</code> maps identical
                      virtual memory pages into both V8 Isolates. Because Spectre side channels can abuse shared clocks,
                      browsers gate <code>SAB</code> behind Cross-Origin Isolation.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle performance trap: passing a large deeply nested JavaScript object graph (e.g., 50,000 parsed
                JSON nodes) still invokes the <strong>Structured Clone</strong> algorithm on the Main Thread, blocking
                rendering for tens of milliseconds! When moving large tabular datasets, pack them into a flat{' '}
                <code>TypedArray</code> backed by a <code>Transferable</code> <code>ArrayBuffer</code> first.
              </p>
              <Callout kind="pitfall" title="Reading a Neutered Buffer Throws or Returns Empty Views">
                After <code>worker.postMessage(buf, [buf])</code>, accessing any <code>Uint8Array(buf)</code> on the
                sending thread observes <code>length === 0</code> because the backing store was detached. If the worker
                needs to return processed bytes without allocating, transfer the <code>ArrayBuffer</code> back in the
                reply: <code>self.postMessage(out, [out.buffer])</code>.
              </Callout>
            </>
          ),
          terms: ['Structured Clone', 'Transferable', 'SharedArrayBuffer (SAB)'],
          references: [
            {
              label: 'StructuredSerializeWithTransfer (HTML Living Standard §2.7)',
              authors: 'WHATWG',
              venue: 'html.spec.whatwg.org/multipage/structured-data.html',
              year: 2025,
            },
            {
              label: 'Surma: Is postMessage Slow? (Structured Clone Benchmarks)',
              authors: 'Das, S. (Chrome DevRel)',
              venue: 'dassur.ma/things/is-postmessage-slow',
              year: 2019,
            },
          ],
        },
        {
          id: 'worker-sab-atomics-trace',
          title: 'Synchronizing SharedArrayBuffer with Atomics & Futex Wait/Wake',
          subtitle:
            'Preventing lost updates and Main-Thread UI freezes when multiple Dedicated Web Workers share an Int32Array',
          tag: 'Mechanism · Shared Memory',
          fragments: 0,
          takeaway:
            'Atomics provides sequentially consistent read-modify-write ops and OS futex sleep/wake; Atomics.wait() is strictly banned on the Main UI Thread.',
          visual: (
            <StateTrace
              title="2-Thread SharedArrayBuffer Handshake via Int32Array & Atomics (index 0 = ready flag)"
              columns={['Shared Slot / Thread', 'Value / State', 'Synchronization Semantics']}
              steps={[
                {
                  label: '1. Allocate SAB',
                  summary:
                    'Main thread allocates SharedArrayBuffer (4 KiB), wraps it in Int32Array view, and posts the SAB handle (not copied) to Worker.',
                  state: {
                    'view[0] (flag)': '0 (EMPTY)',
                    'view[1] (payload)': '0',
                    'Main UI Thread': 'Running (owns DOM)',
                    'Worker Thread': 'Initializing view',
                  },
                },
                {
                  label: '2. Worker Sleeps',
                  summary:
                    'Worker calls Atomics.wait(view, 0, 0): if view[0] === 0, the OS kernel parks the Worker thread in a futex sleep queue (0% CPU).',
                  state: {
                    'view[0] (flag)': '0 (EMPTY)',
                    'view[1] (payload)': '0',
                    'Main UI Thread': 'Prepares payload',
                    'Worker Thread': 'PARKED (Atomics.wait)',
                  },
                },
                {
                  label: '3. Store + Notify',
                  summary:
                    'Main writes view[1] = 42, executes Atomics.store(view, 0, 1) (release barrier), then wakes 1 waiter via Atomics.notify(view, 0, 1).',
                  status: 'ok',
                  state: {
                    'view[0] (flag)': '1 (READY) via Atomics.store',
                    'view[1] (payload)': '42 (visible before flag)',
                    'Main UI Thread': 'Atomics.notify(view, 0, 1)',
                    'Worker Thread': 'WAKING ("ok")',
                  },
                },
                {
                  label: '4. Main-Thread Wait Trap',
                  summary:
                    'What if Main Thread calls Atomics.wait() instead? The browser immediately throws a TypeError so synchronous futex blocking cannot freeze 60/120 Hz UI!',
                  status: 'fault',
                  state: {
                    'view[0] (flag)': '1 (READY)',
                    'view[1] (payload)': '42 (Worker reads 42)',
                    'Main UI Thread': 'TypeError on Atomics.wait()!',
                    'Worker Thread': 'Use Atomics.waitAsync() on Main',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the memory-ordering guarantee: <code>Atomics.store(view, 0, 1)</code> acts as a sequential
                consistency memory fence, ensuring the earlier non-atomic write <code>view[1] = 42</code> cannot be
                reordered after the flag store by either the Just-In-Time (JIT) compiler or Central Processing Unit
                (CPU) store buffer.
              </p>
              <Callout kind="production" title="Main Thread Uses Atomics.waitAsync() Instead of Blocking">
                Because blocking the Main UI Thread in an OS futex wait would hang input, scrolling, and animations
                indefinitely, calling <code>Atomics.wait()</code> on Window throws a <code>TypeError</code>. To wait
                for a Worker signal on the Main Thread without polling, use{' '}
                <code>Atomics.waitAsync(view, 0, 0).value</code>, which returns a <code>Promise</code> resolved via
                microtask when the Worker calls <code>Atomics.notify()</code>.
              </Callout>
            </>
          ),
          terms: ['Atomics', 'Atomics.waitAsync()', 'Memory Ordering'],
          references: [
            {
              label: 'ECMAScript Language Specification §25.4 Atomics Object',
              authors: 'Ecma International (TC39)',
              venue: 'tc39.es/ecma262/#sec-atomics-object',
              year: 2025,
            },
            {
              label: 'Atomics.waitAsync Proposal & Design',
              authors: 'Lars T. Hansen & Shu-yu Guo (TC39)',
              venue: 'v8.dev/features/atomics',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-worker-transfer-vs-sab',
          title: 'Diagnostic Check: Transferable Buffers & SharedArrayBuffer Semantics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Transferable ownership detaches the sender buffer in O(1), while SharedArrayBuffer requires Atomics synchronization and bans synchronous Atomics.wait() on the Main Thread.',
          visual: (
            <CheckQuestion
              scenario="A video-editing web app creates `const raw = new ArrayBuffer(32 * 1024 * 1024)` (32 MiB) on the Main UI Thread and calls `encoderWorker.postMessage(raw, [raw])`. Later, a developer tries to replace `postMessage` with a `SharedArrayBuffer` and calls `Atomics.wait(view, 0, 0)` on the Main Thread to await frame completion."
              prompt="What happens in each of those two designs?"
              options={[
                {
                  id: 'a',
                  label: 'postMessage(raw, [raw]) clones 32 MiB in the background while Main keeps reading raw; Atomics.wait() pauses only the Worker',
                  detail: 'Listing [raw] creates a copy-on-write snapshot for the Main Thread.',
                },
                {
                  id: 'b',
                  label: 'postMessage(raw, [raw]) neuters raw on Main (byteLength === 0) in O(1); calling Atomics.wait() on Main throws TypeError',
                  detail: 'Transferable detaches the sender; Main Thread must use Atomics.waitAsync() or postMessage.',
                },
                {
                  id: 'c',
                  label: 'Both designs silently deadlock because V8 Garbage Collection cannot cross Isolate boundaries',
                  detail: 'V8 refuses to allocate ArrayBuffers larger than 16 MiB across Workers.',
                },
                {
                  id: 'd',
                  label: 'postMessage(raw, [raw]) shares raw concurrently with the Worker without synchronization; Atomics.wait() returns "timed-out"',
                  detail: 'Transferable and SharedArrayBuffer share identical concurrent semantics.',
                },
              ]}
              correctId="b"
              explanation="Passing `[raw]` as a Transferable moves ownership of the 32 MiB backing store to `encoderWorker` in O(1) time without copying bytes, immediately neutering `raw` on the Main Thread (`raw.byteLength === 0`). By contrast, synchronous `Atomics.wait()` is explicitly forbidden on the Window/Main UI Thread (`TypeError`) because blocking the UI thread in a kernel futex wait would freeze rendering and user input; Main must use `Atomics.waitAsync()` or `onmessage`."
            />
          ),
          notes: (
            <p>
              Keep the rule of thumb crisp: use <strong>Transferable</strong> for one-way pipeline stages (decode →
              transform → render) and <strong>SharedArrayBuffer + Atomics</strong> only when algorithms truly need
              shared-memory lock-free coordination (e.g., Wasm pthreads or audio worklets).
            </p>
          ),
        },
      ],
    },
    {
      id: 'service-workers-and-storage',
      number: '4.1.2',
      title: 'Service Workers, Caching Strategies & IndexedDB / OPFS Storage',
      depth: 'mechanism',
      summary:
        'Service Worker lifecycle & version skew protection, Network-First vs. Stale-While-Revalidate (SWR), Navigation Preload, and IndexedDB vs. Origin Private File System (OPFS) for SQLite-over-Wasm.',
      terms: [
        'Service Worker (SW)',
        'Stale-While-Revalidate (SWR)',
        'Navigation Preload',
        'IndexedDB (IDB)',
        'Origin Private File System (OPFS)',
      ],
      slides: [
        {
          id: 'service-worker-lifecycle-and-skew',
          title: 'Service Worker Lifecycle: Install, Wait, Activate & Version Skew',
          subtitle:
            'Why a newly installed Service Worker (SW) enters a waiting state over Hypertext Transfer Protocol Secure (HTTPS) instead of hijacking open tabs',
          tag: 'Mechanism · Proxy Lifecycle',
          fragments: 2,
          takeaway:
            'The Service Worker waiting state prevents version skew (v1 HTML loading v2 lazy JS chunks); skipWaiting() is only safe when paired with a controlled client reload.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Service Worker (SW) v1 → v2 Upgrade Lifecycle Across Open Tab v1"
                actors={[
                  { id: 'tab', label: 'Open Tab (v1)', sublabel: 'HTML + v1 chunks' },
                  { id: 'sw1', label: 'SW v1 (Active)', sublabel: 'Controls Tab v1' },
                  { id: 'sw2', label: 'SW v2 (New)', sublabel: 'Byte-diff detected' },
                  { id: 'srv', label: 'Origin Server', sublabel: 'HTTPS + Cache' },
                ]}
                steps={[
                  {
                    from: 'tab',
                    to: 'srv',
                    label: 'register("/sw.js")',
                    detail: 'Browser fetches /sw.js (must be HTTPS or localhost) and detects a 1-byte change.',
                    cost: 'install event',
                  },
                  {
                    from: 'sw2',
                    to: 'srv',
                    label: 'cache.addAll(v2 assets)',
                    detail: 'SW v2 downloads new shell assets. Any 404 aborts install so SW v1 stays intact.',
                    cost: 'atomic pre-cache',
                  },
                  {
                    from: 'sw2',
                    to: 'sw1',
                    label: 'WAIT (installed)',
                    detail: 'SW v2 halts in waiting! Tab v1 remains under SW v1 so mixed v1/v2 bundles never collide.',
                    cost: 'anti-skew guard',
                    kind: 'fault',
                  },
                  {
                    from: 'tab',
                    to: 'sw2',
                    label: 'All v1 tabs close -> activate',
                    detail: 'Once zero v1 clients remain (or user clicks Update -> SKIP_WAITING + reload), SW v2 activates and purges old v1 caches.',
                    cost: 'activate event',
                    kind: 'return',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Pitfall: Blind skipWaiting() + clients.claim()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Calling <code>self.skipWaiting()</code> unconditionally during <code>install</code> plus{' '}
                      <code>clients.claim()</code> in <code>activate</code> forces SW v2 to intercept fetch requests from
                      an already-loaded v1 Hypertext Markup Language (HTML) document—causing lazy chunk imports (
                      <code>chunk-v1.js</code>) to fail with <code>404</code> or schema mismatches.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production Pattern: Prompted Activation + Reload
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Keep SW v2 in <code>waiting</code>, surface a &ldquo;New version available&rdquo; toast in the
                      page Application Programming Interface (API), and only send{' '}
                      <code>waitingSw.postMessage(&#123; type: &apos;SKIP_WAITING&apos; &#125;)</code> when the user
                      clicks Refresh—paired with a <code>navigator.serviceWorker</code> <code>controllerchange</code>{' '}
                      listener that calls <code>window.location.reload()</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Service Workers are event-driven workers that the browser can terminate after ~30 seconds of idle time
                and spin back up on demand. Never store persistent state in global JS variables inside{' '}
                <code>sw.js</code>; persist state in <code>Cache Storage</code> or <code>IndexedDB</code>, and wrap
                async work in <code>event.waitUntil(promise)</code> so the browser does not kill the worker mid-write.
              </p>
            </>
          ),
          terms: ['Service Worker (SW)', 'Version Skew', 'skipWaiting()'],
          references: [
            {
              label: 'Service Workers W3C Specification',
              authors: 'Russell, A., Song, J., Archibald, J., & Kruisselbrink, M.',
              venue: 'W3C Working Draft / w3c.github.io/ServiceWorker',
              year: 2025,
            },
            {
              label: 'The Service Worker Lifecycle',
              authors: 'Archibald, J.',
              venue: 'web.dev/articles/service-worker-lifecycle',
              year: 2023,
            },
          ],
        },
        {
          id: 'sw-network-first-vs-swr-strategies',
          title: 'Service Worker Caching: Network-First vs. Stale-While-Revalidate',
          subtitle:
            'Trading Time to First Byte (TTFB) latency against freshness and offline resilience with Cache Storage and Navigation Preload',
          tag: 'Mechanism · Fetch Strategies',
          fragments: 2,
          takeaway:
            'Network-First guarantees fresh responses when online with cache fallback offline; Stale-While-Revalidate (SWR) achieves instant ~5 ms TTFB while refreshing in the background.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SwCachingStrategiesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Avoiding the SW Cold-Start Tax (Navigation Preload)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If the Service Worker was terminated while idle, booting its V8 thread on navigation adds{' '}
                      <strong>50–150 ms</strong> before <code>fetch(event.request)</code> even leaves the device.
                      Enabling <code>registration.navigationPreload.enable()</code> tells the browser to start the
                      network request <em>in parallel</em> with SW boot and hand the in-flight promise via{' '}
                      <code>event.preloadResponse</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Strategy Selection Matrix
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Cache-First:</strong> content-hashed bundles (<code>app.8f3a.js</code>) that never mutate.{' '}
                      <strong>Network-First (with 3 s timeout):</strong> HTML shells &amp; transactional endpoints.{' '}
                      <strong>Stale-While-Revalidate (SWR):</strong> fast-loading Content Delivery Network (CDN) JSON,
                      avatars, and non-critical feeds where serving 1-version-old data once is acceptable.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Recall from Chapter 3 how HTTP <code>Cache-Control: stale-while-revalidate</code> works at the HTTP
                cache/CDN layer: a Service Worker implements programmable SWR directly on the client device, giving you
                explicit control over cache keys, offline error pages, and background update budgets via{' '}
                <code>event.waitUntil()</code>.
              </p>
              <Callout kind="pitfall" title="Opaque Responses (status 0) Inflate Quota">
                Caching a cross-origin response fetched without Cross-Origin Resource Sharing (<code>CORS</code>) yields
                an opaque response (<code>status === 0</code>). Browsers pad opaque entries with up to ~7 MiB of
                virtual quota accounting to prevent storage-size side-channel leaks—never blindly cache opaque
                responses in SWR loops without bounding entry count!
              </Callout>
            </>
          ),
          terms: ['Stale-While-Revalidate (SWR)', 'Network-First', 'Navigation Preload'],
          references: [
            {
              label: 'Speed Up Service Worker With Navigation Preloads',
              authors: 'Archibald, J.',
              venue: 'web.dev/articles/navigation-preload',
              year: 2023,
            },
            {
              label: 'Workbox Caching Strategies Reference',
              authors: 'Chrome Developers',
              venue: 'developer.chrome.com/docs/workbox/caching-strategies-overview',
              year: 2024,
            },
          ],
        },
        {
          id: 'indexeddb-vs-opfs-sqlite-wasm',
          title: 'Client-Side Storage: IndexedDB vs. Origin Private File System (OPFS)',
          subtitle:
            'Asynchronous structured-clone B-trees vs. synchronous worker-only file Input/Output (I/O) powering SQLite-over-WebAssembly',
          tag: 'Internals · Browser Storage',
          fragments: 2,
          takeaway:
            'IndexedDB excels at asynchronous Main-Thread object queries; OPFS FileSystemSyncAccessHandle unlocks raw synchronous byte I/O inside Dedicated Web Workers for ~3–10x faster SQLite-over-Wasm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Why Origin Private File System (OPFS) Outperforms IndexedDB (IDB) for Embedded SQLite"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'IndexedDB (IDB) Event-Loop & Serialization Path',
                    tex: String.raw`T_{\text{IDB}} = T_{\text{IDB-TxOpen}} + \sum_{i} \bigl(T_{\text{StructuredClone}}(r_i) + T_{\text{IPC}} + T_{\text{LevelDB/SQLite}}\bigr)`,
                    note: 'Every IDB put/get crosses an async transaction callback and runs Structured Clone serialization—adding millisecond stalls per batch on Main Thread or Worker.',
                  },
                  {
                    label: 'OPFS Synchronous Access Handle (Dedicated Worker Only)',
                    tex: String.raw`T_{\text{OPFS-Sync}} = \text{syncHandle.read/write}(\text{ArrayBufferView}, \{ \text{at}: \text{offset} \})`,
                    note: 'FileSystemSyncAccessHandle maps directly to OS file descriptors inside a Dedicated Web Worker—zero Structured Clone, zero Promise/microtask hopping per 4 KiB SQLite page!',
                  },
                  {
                    label: 'Storage Quota & Eviction Contract',
                    tex: String.raw`\text{Quota}_{\text{Origin}} \le \min(60\%\text{ free disk},\; \text{browser cap}), \quad \text{Eviction} = \begin{cases} \text{LRU (Best-Effort)} \\ \text{Protected if } \texttt{persist()} \end{cases}`,
                    note: 'All origin storage (Cache Storage + IDB + OPFS) shares one quota pool. Under disk pressure, browsers evict entire origins Least Recently Used (LRU) unless navigator.storage.persist() is granted.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. When to Choose IndexedDB (IDB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Use <strong>IndexedDB</strong> when you need direct access from both the Main Thread and Service
                      Workers, built-in secondary B-tree indexes, multi-tab transactional safety, and structured object
                      records—without shipping a WebAssembly database engine.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why OPFS Sync Handles Are Worker-Only
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>await fileHandle.createSyncAccessHandle()</code> provides blocking POSIX-like{' '}
                      <code>read()</code>, <code>write()</code>, <code>truncate()</code>, and <code>flush()</code> calls
                      that power <strong>SQLite-over-Wasm</strong> (local-first apps like Figma/Linear/Notion). Because
                      synchronous disk I/O would freeze UI rendering, browsers forbid it outside Dedicated Web Workers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two operational gotchas with OPFS <code>FileSystemSyncAccessHandle</code>: (1) it takes an exclusive
                write lock on the file per handle, so two tabs opening the same SQLite database simultaneously must
                coordinate via a <code>SharedWorker</code> or the <code>Web Locks API</code> (
                <code>navigator.locks.request()</code>); (2) always call <code>handle.flush()</code> and{' '}
                <code>handle.close()</code> cleanly on completion.
              </p>
              <Callout kind="production" title="Inspecting Headroom With StorageManager">
                Query <code>await navigator.storage.estimate()</code> to observe <code>usage</code> vs.{' '}
                <code>quota</code> before downloading multi-hundred-megabyte offline datasets or local ML weights, and
                request <code>await navigator.storage.persist()</code> so the browser does not LRU-evict user work
                under disk pressure.
              </Callout>
            </>
          ),
          terms: ['IndexedDB (IDB)', 'Origin Private File System (OPFS)', 'FileSystemSyncAccessHandle', 'Least Recently Used (LRU)'],
          references: [
            {
              label: 'File System Standard (Origin Private File System & SyncAccessHandle)',
              authors: 'WHATWG',
              venue: 'fs.spec.whatwg.org',
              year: 2025,
            },
            {
              label: 'SQLite Wasm & OPFS Persistent Storage Architecture',
              authors: 'Hipp, R. & Chrome Aurora Team',
              venue: 'sqlite.org/wasm / developer.chrome.com',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-sw-and-opfs',
          title: 'Diagnostic Check: Service Worker Updates & OPFS Sync I/O',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Coordinate SW upgrades to avoid chunk version skew, and run OPFS FileSystemSyncAccessHandle exclusively inside Dedicated Web Workers.',
          visual: (
            <CheckQuestion
              scenario="A local-first notes app wants to run SQLite-over-WebAssembly directly against Origin Private File System (OPFS) `createSyncAccessHandle()` on the Main UI Thread for lower latency, while its Service Worker calls `self.skipWaiting()` + `clients.claim()` immediately on every deploy without reloading open tabs."
              prompt="Which pair of production failures will this architecture trigger?"
              options={[
                {
                  id: 'a',
                  label: 'OPFS switches silently to IndexedDB, and skipWaiting() deletes all Cache Storage buckets',
                  detail: 'Browsers transparently polyfill sync file handles onto IDB.',
                },
                {
                  id: 'b',
                  label: 'Service Worker waitUntil() rejects on HTTPS, and OPFS bypasses the origin storage quota',
                  detail: 'OPFS files are stored outside origin quota accounting.',
                },
                {
                  id: 'c',
                  label: 'SQLite-over-Wasm runs at 120 Hz on Main Thread, while clients.claim() blocks Navigation Preload permanently',
                  detail: 'Synchronous OPFS is permitted on Window when Web Locks are held.',
                },
                {
                  id: 'd',
                  label: 'createSyncAccessHandle() fails on Main Thread (Dedicated Worker required), and blind skipWaiting() risks v1/v2 chunk version skew in open tabs',
                  detail: 'Synchronous disk I/O is Worker-only; SW hijacking live v1 tabs breaks lazy-loaded assets.',
                },
              ]}
              correctId="d"
              explanation="`FileSystemSyncAccessHandle` exposes synchronous, blocking file I/O (`read`, `write`, `flush`) that would stall the Main UI Thread's rendering pipeline, so the File System Standard restricts `createSyncAccessHandle()` strictly to Dedicated Web Workers (not Window or Service Workers). Meanwhile, calling `skipWaiting()` + `clients.claim()` without prompting/reloading open v1 tabs lets the v2 Service Worker intercept requests from a v1 HTML document, causing dynamic chunk hash mismatches."
            />
          ),
          notes: (
            <p>
              To combine SQLite-over-Wasm cleanly across multiple browser tabs, spawn a single Dedicated Web Worker
              holding the <code>OPFS</code> sync handle and guard it with <code>navigator.locks.request()</code> (or
              proxy tab queries through a <code>SharedWorker</code> / <code>BroadcastChannel</code>).
            </p>
          ),
        },
      ],
    },
  ],
};
