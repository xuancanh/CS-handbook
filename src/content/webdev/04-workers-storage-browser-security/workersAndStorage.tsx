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

function WhyWebWorkersSvg() {
  return (
    <svg
      viewBox="0 0 820 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked comparison: parsing a 20 MB JSON file on the Main Thread takes 120 ms and drops 7 display frames at 60 Hz, whereas offloading to a Dedicated Web Worker keeps the Main Thread responsive at 60 frames per second"
    >
      <rect x="12" y="10" width="796" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Worked Example: Parsing 20 MB JSON (120 ms CPU Work) vs. 60 Hz Display Budget (16.67 ms / Frame)
      </text>

      {/* Row A: Main Thread Stall */}
      <rect x="28" y="46" width="764" height="78" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="42" y="65" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Main UI Thread Only — 120 ms Parse Stalls Every Click &amp; Scroll (7 Dropped Frames)
      </text>

      <rect x="42" y="76" width="66" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="75" y="97" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Click
      </text>

      <rect x="116" y="76" width="380" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="306" y="97" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        JSON.parse(20 MB): 120 ms (Input &amp; Paint Frozen!)
      </text>

      <rect x="504" y="76" width="184" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="596" y="97" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        7 VSync Ticks Missed!
      </text>

      <rect x="696" y="76" width="82" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="737" y="97" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Late Paint
      </text>

      {/* Row B: Web Worker Offload */}
      <rect x="28" y="136" width="764" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="42" y="155" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Offloaded to Dedicated Web Worker — Main Thread Stays Smooth at 60 fps (16.67 ms Frames)
      </text>

      <rect x="42" y="166" width="126" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="105" y="187" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        postMessage (~1ms)
      </text>

      <rect x="176" y="166" width="316" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="334" y="187" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Main UI: 60 fps Scroll, Clicks &amp; rAF!
      </text>

      <rect x="500" y="166" width="278" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="639" y="187" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Worker OS Thread: 120 ms Parse -&gt; Reply
      </text>
    </svg>
  );
}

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
      <text x="26" y="33" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Browser Renderer Boundary: Main UI Thread vs. Dedicated Web Worker (Separate OS Thread &amp; V8 Isolate)
      </text>

      {/* Main UI Thread */}
      <rect x="26" y="48" width="268" height="142" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="160" y="69" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Main UI (User Interface) Thread
      </text>
      <text x="160" y="85" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        V8 Isolate #1 · 60/120 Hz VSync Loop
      </text>
      <rect x="38" y="96" width="244" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="160" y="118" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Owns DOM + CSSOM (Style Tree)
      </text>
      <rect x="38" y="138" width="244" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="160" y="161" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        window, input, rAF, localStorage
      </text>

      {/* IPC Channel (232px gap: x=294..526, center=410) */}
      <line x1="296" y1="98" x2="520" y2="98" stroke="var(--purple)" strokeWidth="2.1" markerEnd="url(#wi-arr-pur)" />
      <text x="410" y="88" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        postMessage(msg, [transfer])
      </text>

      <line x1="524" y1="142" x2="300" y2="142" stroke="var(--teal)" strokeWidth="2.1" markerEnd="url(#wi-arr-teal)" />
      <text x="410" y="160" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        IPC (Thread Message Channel)
      </text>

      <rect x="324" y="108" width="172" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="122.5" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        No Shared JS Closures!
      </text>

      {/* Worker Thread */}
      <rect x="526" y="48" width="268" height="142" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="660" y="69" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Dedicated Web Worker (OS Thread)
      </text>
      <text x="660" y="85" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        V8 Isolate #2 · Separate Event Loop
      </text>
      <rect x="538" y="96" width="244" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="660" y="118" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        No DOM · No window · No localStorage
      </text>
      <rect x="538" y="138" width="244" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="660" y="161" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Wasm, IndexedDB, OPFS, Atomics, fetch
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
  number: '7.1',
  title: 'Web Workers, Service Workers & Client-Side Storage',
  summary:
    'Off-main-thread concurrency with Dedicated Web Workers, Transferable zero-copy ownership, and SharedArrayBuffer + Atomics; Service Worker caching strategies; IndexedDB vs. Origin Private File System (OPFS).',
  status: 'ready',
  sections: [
    {
      id: 'web-workers-and-ipc',
      number: '7.1.1',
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
          id: 'why-offload-to-web-workers',
          title: 'Why Offload Work? Main-Thread Freezes vs. Dedicated Web Workers',
          subtitle:
            'Why parsing a 20 MB JavaScript Object Notation (JSON) file on the Main UI Thread freezes 7 frames—and the vocabulary for off-thread execution',
          tag: 'On-Ramp · Core Vocabulary',
          fragments: 2,
          takeaway:
            'Heavy CPU work like parsing 20 MB JSON or compressing images blocks the 16.67 ms 60 Hz display frame budget on the Main Thread; Dedicated Web Workers offload it to a separate OS thread so clicks and scrolling stay smooth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <WhyWebWorkersSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Vocabulary Primer: Threads, Isolates &amp; Display Ticks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Operating System (OS) thread:</strong> an independent Central Processing Unit (CPU)
                      execution lane scheduled by the OS kernel. <strong>V8 Isolate:</strong> an isolated JavaScript
                      engine heap and garbage collector. <strong>Inter-Process/Thread Communication (IPC):</strong>{' '}
                      passing messages across isolate boundaries. <strong>VSync &amp; requestAnimationFrame (rAF):</strong>{' '}
                      VSync (Vertical Synchronization) is the display&apos;s 60/120 Hz (ticks per second) refresh pulse
                      (~16.67 ms at 60 Hz); <code>rAF</code> schedules visual paints before each tick.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Vocabulary Primer: Data Handoff &amp; Worker Storage
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Structured Clone:</strong> deep recursive copying of objects between isolate heaps.{' '}
                      <strong>Transferable:</strong> O(1) zero-copy ownership move of raw binary buffers (
                      <code>ArrayBuffer</code>). <strong>SharedArrayBuffer (SAB) + Atomics:</strong> shared live memory
                      pages coordinated safely across threads. <strong>IndexedDB &amp; Origin Private File System (OPFS):</strong>{' '}
                      browser databases and fast Worker file storage.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two rows of the worked example above from left to right. In <strong>Row A</strong>, a
                browser tab runs all user clicks, scrolling, layout, and JavaScript inside one Main User Interface (UI)
                Thread. When your app calls <code>JSON.parse()</code> on a 20 MB response (or runs client-side image
                compression), that single synchronous call monopolizes the CPU for <strong>120 ms</strong>. Because a
                60 Hz screen expects a fresh frame every <code>1000 ms / 60 = 16.67 ms</code>, a 120 ms stall misses{' '}
                <code>floor(120 / 16.67) = 7</code> consecutive VSync display ticks—freezing every click, hover, and
                scroll gesture until the parse finishes.
              </p>
              <p>
                In <strong>Row B</strong>, the Main Thread hands the raw payload to a{' '}
                <strong>Dedicated Web Worker</strong> via <code>postMessage()</code> (~1 ms), freeing the Main Thread
                to keep servicing clicks, scroll events, and <code>requestAnimationFrame (rAF)</code> at a smooth 60
                frames per second. Meanwhile, the Worker&apos;s separate OS thread and private <strong>V8 Isolate</strong>{' '}
                (isolated JavaScript heap &amp; execution engine) finishes the 120 ms parse in parallel and sends back
                only the compact result.
              </p>
              <Callout kind="production" title="Your Mental Roadmap for Chapter 7">
                The two vocabulary cards below the diagram introduce every term you will see next: Section 7.1.1 covers
                thread isolation and the three IPC data-handoff modes (Structured Clone, Transferable, SharedArrayBuffer
                + Atomics); Section 7.1.2 covers Service Workers, IndexedDB, and OPFS; and Section 7.2 covers the
                browser security boundaries that protect script execution and shared memory.
              </Callout>
            </>
          ),
          terms: ['Dedicated Web Worker', 'V8 Isolate', 'VSync', 'requestAnimationFrame (rAF)'],
        },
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Workers Cannot Touch the DOM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Allowing two Operating System (OS) threads to mutate the live{' '}
                      <strong>Document Object Model (DOM)</strong> and{' '}
                      <strong>Cascading Style Sheets Object Model (CSSOM)</strong> simultaneously would require
                      fine-grained locks on every layout box and style pointer—crippling render throughput. Giving each
                      Dedicated Web Worker its own V8 Isolate (isolated JS heap) and message queue guarantees a
                      single-threaded DOM invariant.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Worker Scopes: Dedicated vs. Shared vs. Service
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Dedicated Web Worker</strong> (<code>new Worker(url)</code>) binds 1:1 to a single
                      page tab and dies when that tab closes. A <code>SharedWorker</code> shares one worker across tabs
                      of the same <strong>origin</strong> (scheme + host + port) via <code>MessagePort</code> (a
                      two-way message channel endpoint), whereas a <strong>Service Worker</strong> acts as a background
                      network proxy that outlives individual tabs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across <code>WorkerIsolationSvg</code> from left to right. The left blue box is the{' '}
                <strong>Main UI Thread</strong> (V8 Isolate #1): it drives the 60/120 Hz VSync render loop, exclusively
                owns the live DOM and CSSOM style tree, and has access to <code>window</code>, user input events,{' '}
                <code>requestAnimationFrame (rAF)</code>, and synchronous <code>localStorage</code> (main-thread
                key-value store). The right teal box is the <strong>Dedicated Web Worker</strong> (V8 Isolate #2) on its
                own OS thread and independent event loop: it has <em>no</em> DOM, <code>window</code>, or{' '}
                <code>localStorage</code> access, but can run WebAssembly (Wasm), IndexedDB, Origin Private File System
                (OPFS), <code>Atomics</code>, and network <code>fetch()</code>.
              </p>
              <p>
                Look at the middle gap connecting them: the purple top arrow sends work outward via{' '}
                <code>postMessage(msg, [transfer])</code>, the teal bottom arrow returns results via Inter-Process/Thread
                Communication (IPC), and the amber badge warns <strong>No Shared JS Closures!</strong>—a Worker cannot
                capture variables from your page&apos;s functions. Also keep spawn overhead in mind: booting a fresh V8
                Isolate and OS thread takes <strong>5–30 ms</strong> and ~2–5 MiB of memory, so reuse a small worker pool
                bounded by <code>navigator.hardwareConcurrency</code> rather than spawning a new worker per click.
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
                title="Sending a 64 MiB ArrayBuffer (Raw Binary Buffer) to a Dedicated Web Worker"
                items={[
                  {
                    label: 'Structured Clone: postMessage(buf)',
                    sublabel: 'O(N) deep byte copy across isolate heaps (~128 MiB peak RAM)',
                    value: 45,
                    displayValue: '~45 ms',
                    tone: 'danger',
                  },
                  {
                    label: 'Transferable: postMessage(buf, [buf])',
                    sublabel: 'O(1) backing-store pointer move (~64 MiB RAM, sender neutered)',
                    value: 0.1,
                    displayValue: '~0.05 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'SharedArrayBuffer (SAB)',
                    sublabel: 'Zero-copy shared virtual pages (needs Cross-Origin Isolation; Sec. 7.2.2)',
                    value: 0.05,
                    displayValue: '0 ms copy',
                    tone: 'accent',
                  },
                ]}
                footnote="Transferable detaches the sender ArrayBuffer in O(1); SharedArrayBuffer shares memory concurrently under Atomics."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Transferable Detach Semantics (Zero-Copy)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      An <code>ArrayBuffer</code> (fixed-length raw binary byte buffer), <code>MessagePort</code>, or{' '}
                      <code>ImageBitmap</code> (decoded, graphics-ready image handle) can be listed in the second
                      argument <code>postMessage(msg, [buf])</code>. This moves its backing-store pointer to the
                      receiver in <strong>O(1)</strong> time and immediately <strong>neuters</strong> the sender&apos;s
                      reference (<code>buf.byteLength === 0</code>), enforcing single-writer ownership with zero locks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. SharedArrayBuffer (SAB) Shared Memory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When two threads must read and write the <em>same</em> bytes simultaneously (e.g., WebAssembly
                      thread pools or lock-free audio ring buffers), <code>SharedArrayBuffer</code> maps identical
                      virtual memory pages into both V8 Isolates. Because Spectre (a CPU speculative-execution side
                      channel that leaks memory via high-precision timers; covered in Section 7.2.2) can abuse shared
                      counters, browsers gate <code>SAB</code> behind Cross-Origin-Opener-Policy (COOP) and
                      Cross-Origin-Embedder-Policy (COEP) isolation headers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three horizontal bars in <code>MetricChart</code> from top to bottom for sending a 64 MiB{' '}
                <code>ArrayBuffer</code>: (1) <strong>Structured Clone</strong> (default{' '}
                <code>postMessage(buf)</code>) walks and duplicates every byte into the Worker&apos;s heap—stalling the
                Main Thread for ~45 ms and doubling peak Random Access Memory (RAM) to ~128 MiB; (2){' '}
                <strong>Transferable</strong> (<code>postMessage(buf, [buf])</code>, explained in Card 1) hands over the
                pointer in ~0.05 ms with 0 extra RAM while neutering the sender; (3) <strong>SharedArrayBuffer</strong>{' '}
                (Card 2) requires 0 ms copy because both threads point at the exact same physical pages.
              </p>
              <p>
                Watch out for a common trap: passing a large deeply nested JavaScript object graph (e.g., 50,000 parsed
                JSON nodes) still invokes the <strong>Structured Clone</strong> deep recursive serializer on the Main
                Thread, blocking rendering for tens of milliseconds! When moving large tabular datasets, pack them into a
                flat <code>TypedArray</code> backed by a <code>Transferable</code> <code>ArrayBuffer</code> first.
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
              title="2-Thread SharedArrayBuffer Handshake via Int32Array (32-bit Integer View) & Atomics (index 0 = ready flag)"
              columns={['Shared Slot / Thread', 'Value / State', 'Synchronization Semantics']}
              steps={[
                {
                  label: '1. Allocate SAB',
                  summary:
                    'Main thread allocates SharedArrayBuffer (4 KiB), wraps it in an Int32Array (32-bit signed integer typed view), and posts the SAB handle (not copied) to Worker.',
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
                    'Worker calls Atomics.wait(view, 0, 0): if view[0] === 0, the OS kernel parks the Worker in a futex (fast userspace mutex wait/wake queue) at 0% CPU.',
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
                    'Main writes view[1] = 42, runs Atomics.store(view, 0, 1) (release barrier: hardware/compiler fence guaranteeing prior writes are visible), then calls Atomics.notify(view, 0, 1).',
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
                    'What if Main Thread calls Atomics.wait() instead? The browser throws a TypeError so synchronous futex blocking cannot freeze 60/120 Hz UI; use Atomics.waitAsync() (Promise-based wait).',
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
                Step through the 4-stage <code>StateTrace</code> table above using Next/Prev:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Allocate SAB):</strong> Main allocates a 4 KiB <code>SharedArrayBuffer</code>, wraps
                  it in an <code>Int32Array</code> (32-bit signed integer view), and posts the handle to the Worker so
                  both share <code>view[0]</code> (ready flag = 0) and <code>view[1]</code> (payload = 0).
                </li>
                <li>
                  <strong>Step 2 (Worker Sleeps):</strong> Instead of burning 100% Central Processing Unit (CPU) in a{' '}
                  <code>while (view[0] === 0)</code> spin loop, the Worker calls <code>Atomics.wait(view, 0, 0)</code>.
                  Because <code>view[0]</code> equals 0, the OS kernel puts the Worker to sleep in a{' '}
                  <strong>futex</strong> (fast userspace mutex) wait queue at 0% CPU.
                </li>
                <li>
                  <strong>Step 3 (Store + Notify):</strong> Main writes <code>view[1] = 42</code> and then calls{' '}
                  <code>Atomics.store(view, 0, 1)</code>. Under JavaScript&apos;s <strong>Sequential Consistency</strong>{' '}
                  memory ordering, <code>Atomics.store</code> acts as a hardware and compiler release barrier—forbidding
                  the Just-In-Time (JIT) compiler or CPU store buffer from reordering <code>view[1] = 42</code> after the
                  flag update. Main then calls <code>Atomics.notify(view, 0, 1)</code> to wake the Worker, which reads
                  42 safely.
                </li>
                <li>
                  <strong>Step 4 (Main-Thread Wait Trap):</strong> Highlighted in red—if the Main UI Thread ever calls
                  blocking <code>Atomics.wait()</code>, the browser throws a <code>TypeError</code> immediately to
                  protect the 60/120 Hz UI loop.
                </li>
              </ol>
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
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Transferable ownership detaches the sender buffer in O(1), while SharedArrayBuffer requires Atomics synchronization and bans synchronous Atomics.wait() on the Main Thread.',
          visual: (
            <CheckQuestion
              scenario="A video-editing web app creates const raw = new ArrayBuffer(32 * 1024 * 1024) (32 MiB) on the Main UI Thread and calls encoderWorker.postMessage(raw, [raw]). Later, a developer tries to replace postMessage with a SharedArrayBuffer and calls Atomics.wait(view, 0, 0) on the Main Thread to await frame completion."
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
              explanation="Passing [raw] as a Transferable moves ownership of the 32 MiB backing store to encoderWorker in O(1) time without copying bytes, immediately neutering raw on the Main Thread (raw.byteLength === 0). By contrast, synchronous Atomics.wait() is explicitly forbidden on the Window/Main UI Thread (TypeError) because blocking the UI thread in a kernel futex wait would freeze rendering and user input; Main must use Atomics.waitAsync() or onmessage."
            />
          ),
          notes: (
            <p>
              Keep the rule of thumb crisp: use <strong>Transferable</strong> for one-way pipeline stages (decode →
              transform → render) and <strong>SharedArrayBuffer + Atomics</strong> only when algorithms truly need
              shared-memory lock-free coordination (e.g., Wasm POSIX threads or audio worklets).
            </p>
          ),
        },
      ],
    },
    {
      id: 'service-workers-and-storage',
      number: '7.1.2',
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
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Pitfall: Blind skipWaiting() + clients.claim()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Calling <code>self.skipWaiting()</code> unconditionally during <code>install</code> plus{' '}
                      <code>clients.claim()</code> in <code>activate</code> forces SW v2 to intercept fetch requests from
                      an already-loaded v1 <strong>Hypertext Markup Language (HTML)</strong> document—causing{' '}
                      <strong>version skew</strong> where old v1 HTML requests lazy chunks (<code>chunk-v1.js</code>)
                      that SW v2 purged, failing with <code>404</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production Pattern: Prompted Activation + Reload
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Keep SW v2 in <code>waiting</code>, surface a &ldquo;New version available&rdquo; toast in the
                      page <strong>Application Programming Interface (API)</strong>, and only send{' '}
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
                Follow the four horizontal arrows in the <code>SequenceDiagram</code> from top to bottom to see how the
                browser protects open tabs during a deploy:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (register):</strong> Over <strong>Hypertext Transfer Protocol Secure (HTTPS)</strong>{' '}
                  (or <code>localhost</code>), the browser fetches <code>/sw.js</code> and triggers the{' '}
                  <code>install</code> event if even 1 byte changed.
                </li>
                <li>
                  <strong>Step 2 (atomic pre-cache):</strong> SW v2 downloads its v2 asset list into{' '}
                  <code>Cache Storage</code> (the Service Worker&apos;s programmatic HTTP response store). If any asset
                  returns 404, installation aborts and SW v1 keeps running safely.
                </li>
                <li>
                  <strong>Step 3 (WAIT — anti-skew guard):</strong> Highlighted in red—even after installing cleanly, SW
                  v2 pauses in the <code>waiting</code> state as long as Open Tab (v1) is controlled by SW v1, preventing
                  version skew between v1 HTML and v2 caches.
                </li>
                <li>
                  <strong>Step 4 (activate):</strong> Once all v1 tabs close (or the user confirms the update prompt in
                  Card 2 and reloads), SW v2 activates and safely deletes old v1 caches.
                </li>
              </ol>
              <Callout kind="invariant" title="Service Workers Sleep After ~30 s Idle">
                Service Workers are event-driven proxies that the browser can terminate after ~30 seconds of idle time
                and restart on the next fetch. Never store persistent state in global JS variables inside{' '}
                <code>sw.js</code>; store it in <code>Cache Storage</code> or <code>IndexedDB</code>, and wrap async
                work in <code>event.waitUntil(promise)</code> so the browser does not kill the worker mid-write.
              </Callout>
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Strategy Selection Matrix
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Cache-First:</strong> content-hashed bundles (<code>app.8f3a.js</code>) that never mutate.{' '}
                      <strong>Network-First (with 3 s timeout):</strong> Hypertext Markup Language (HTML) shells &amp;
                      transactional endpoints. <strong>Stale-While-Revalidate (SWR):</strong> fast-loading Content
                      Delivery Network (CDN) JavaScript Object Notation (JSON), avatars, and non-critical feeds where
                      serving 1-version-old data once is acceptable.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two side-by-side panels in <code>SwCachingStrategiesSvg</code>:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Network-First):</strong> Step 1 sends <code>fetch(req)</code> over the network first;
                  if it gets <code>200 OK</code>, it writes a clone into <code>Cache Storage</code> and returns fresh
                  bytes. Step 2 (amber box) falls back to <code>caches.match(req)</code> only if the device is offline
                  or times out—ideal for HTML shells and account balances where stale data is harmful.
                </li>
                <li>
                  <strong>Panel B (Stale-While-Revalidate, SWR):</strong> Step 1 calls{' '}
                  <code>event.respondWith(caches.match)</code> immediately, delivering a{' '}
                  <strong>Time to First Byte (TTFB)</strong> of ~5 ms from local disk. Step 2 (purple box) calls{' '}
                  <code>event.waitUntil(fetch -&gt; cache.put)</code> in the background so the <em>next</em> load sees
                  the updated response.
                </li>
              </ul>
              <p>
                Just as the HTTP <code>Cache-Control: stale-while-revalidate</code> header lets a CDN serve a slightly
                expired copy instantly while refreshing asynchronously, a Service Worker gives you programmable SWR on
                the user&apos;s own device—with full control over offline error pages, timeouts, and cache eviction.
              </p>
              <Callout kind="pitfall" title="Opaque Responses (status 0) Inflate Quota">
                Caching a cross-origin response fetched without{' '}
                <strong>Cross-Origin Resource Sharing (CORS)</strong> headers yields an opaque response (
                <code>status === 0</code> whose headers and body are unreadable to JS). Browsers pad opaque entries with
                up to ~7 MiB of virtual quota accounting to prevent storage-size side-channel leaks—never blindly cache
                opaque responses in SWR loops without bounding entry count!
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
                    note: 'Every IDB put/get opens an async transaction, runs Structured Clone serialization, crosses IPC to the storage engine (LevelDB—an embedded sorted key-value store—or SQLite), adding millisecond overhead per batch.',
                  },
                  {
                    label: 'OPFS Synchronous Access Handle (Dedicated Worker Only)',
                    tex: String.raw`T_{\text{OPFS-Sync}} = \text{syncHandle.read/write}(\text{ArrayBufferView}, \{ \text{at}: \text{offset} \})`,
                    note: 'FileSystemSyncAccessHandle maps directly to OS file descriptors inside a Dedicated Web Worker—zero Structured Clone, zero Promise/microtask hopping per 4 KiB SQLite (embedded SQL database) page!',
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. When to Choose IndexedDB (IDB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Use <strong>IndexedDB</strong> when you need direct access from both the Main Thread and Service
                      Workers, built-in secondary <strong>B-tree</strong> (balanced disk/page search tree) indexes,
                      multi-tab transactional safety, and structured object records—without shipping a WebAssembly
                      database engine.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why OPFS Sync Handles Are Worker-Only
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>await fileHandle.createSyncAccessHandle()</code> provides blocking{' '}
                      <strong>POSIX-like</strong> (Portable Operating System Interface style) <code>read()</code>,{' '}
                      <code>write()</code>, <code>truncate()</code>, and <code>flush()</code> calls that power{' '}
                      <strong>SQLite-over-Wasm</strong> (embedded relational SQL engine compiled to WebAssembly, used by
                      Figma/Linear/Notion). Because synchronous disk Input/Output (I/O) would freeze UI rendering,
                      browsers forbid it outside Dedicated Web Workers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three steps of the <code>Derivation</code> above (click Step 1 → Step 3 to reveal each
                formula):
              </p>
              <ol>
                <li>
                  <strong>Step 1 (IndexedDB Cost Equation):</strong> Every IndexedDB transaction opens an async
                  transaction (<code>T_IDB-TxOpen</code>), runs Structured Clone on each record, crosses an IPC hop to
                  the browser&apos;s storage backend (such as Chromium&apos;s <strong>LevelDB</strong> sorted key-value
                  store), and waits for async callbacks.
                </li>
                <li>
                  <strong>Step 2 (OPFS Sync Handle Equation):</strong> Inside a Dedicated Web Worker,{' '}
                  <code>FileSystemSyncAccessHandle</code> lets SQLite-over-Wasm read and write raw 4 KiB database pages
                  at explicit byte offsets synchronously—skipping Structured Clone and Promise microtasks entirely for
                  ~3–10x faster queries.
                </li>
                <li>
                  <strong>Step 3 (Shared Quota &amp; LRU Eviction):</strong> Cache Storage, IndexedDB, and OPFS all draw
                  from one per-origin quota pool (up to a browser-capped fraction of free disk). Under disk pressure,
                  the browser evicts entire origins <strong>Least Recently Used (LRU)</strong> unless you request
                  persistent storage.
                </li>
              </ol>
              <p>
                Operational gotchas with OPFS <code>FileSystemSyncAccessHandle</code>: (1) it takes an exclusive write
                lock on the file per handle, so two tabs opening the same SQLite database simultaneously must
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
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Coordinate SW upgrades to avoid chunk version skew, and run OPFS FileSystemSyncAccessHandle exclusively inside Dedicated Web Workers.',
          visual: (
            <CheckQuestion
              scenario="A local-first notes app wants to run SQLite-over-WebAssembly directly against Origin Private File System (OPFS) createSyncAccessHandle() on the Main UI Thread for lower latency, while its Service Worker calls self.skipWaiting() + clients.claim() immediately on every deploy without reloading open tabs."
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
              explanation="FileSystemSyncAccessHandle exposes synchronous, blocking file I/O (read, write, flush) that would stall the Main UI Thread's rendering pipeline, so the File System Standard restricts createSyncAccessHandle() strictly to Dedicated Web Workers (not Window or Service Workers). Meanwhile, calling skipWaiting() + clients.claim() without prompting/reloading open v1 tabs lets the v2 Service Worker intercept requests from a v1 HTML document, causing dynamic chunk hash mismatches."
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
