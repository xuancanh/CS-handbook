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

function EventLoopTurnSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Browser Event Loop cycle: pick one Macrotask, completely drain the Microtask queue, then run Rendering at VSync with requestAnimationFrame, Style, Layout, Paint, and Composite"
    >
      <defs>
        <marker id="el-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="el-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="el-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="11.8" fontWeight="700" fill="var(--text)">
        One Turn of the Browser Main-Thread Event Loop (HTML Standard Processing Model)
      </text>

      {/* Step 1: Macrotask Queue */}
      <rect x="28" y="54" width="212" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="134" y="76" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Macrotask Queue (FIFO)
      </text>
      <text x="134" y="93" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        First-In, First-Out · Pick ONE task
      </text>
      <rect x="44" y="104" width="180" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="134" y="122" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        click / input · setTimeout
      </text>
      <text x="134" y="138" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        fetch() · MessageChannel
      </text>

      <line x1="240" y1="107" x2="286" y2="107" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#el-arr-acc)" />

      {/* Step 2: Microtask Drain */}
      <rect x="292" y="54" width="222" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="403" y="76" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Microtask Checkpoint
      </text>
      <text x="403" y="93" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Drain UNTIL EMPTY (no yield!)
      </text>
      <rect x="308" y="104" width="190" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="403" y="122" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Promise.then · async/await
      </text>
      <text x="403" y="138" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        queueMicrotask · MutationObs
      </text>

      <line x1="514" y1="107" x2="560" y2="107" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#el-arr-pur)" />

      {/* Step 3: Rendering Opportunity */}
      <rect x="566" y="54" width="224" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="678" y="76" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Render Opportunity (VSync)
      </text>
      <text x="678" y="93" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Runs if VSync due &amp; DOM dirty
      </text>
      <rect x="582" y="104" width="192" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="678" y="122" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        rAF → Style → Layout → Paint
      </text>
      <text x="678" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        → GPU Composite Commit
      </text>

      {/* Loop back arrow */}
      <path
        d="M 678 160 L 678 184 L 134 184 L 134 166"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
        markerEnd="url(#el-arr-ok)"
      />
      <rect x="220" y="174" width="380" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="188" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Next loop turn (or requestIdleCallback if queues empty)
      </text>
    </svg>
  );
}

function V8ExecutionAndGcSvg() {
  const tiers = [
    { name: 'Ignition', sub: 'Bytecode Interpreter', desc: 'Fast start + Inline Cache stats', tone: 'accent' as const },
    { name: 'Sparkplug', sub: 'Non-Opt Baseline JIT', desc: '1:1 bytecode-to-machine emit', tone: 'teal' as const },
    { name: 'Maglev', sub: 'Mid-Tier SSA / CFG JIT', desc: 'Fast data/branch opts (~10x)', tone: 'purple' as const },
    { name: 'TurboFan', sub: 'Top Optimizing JIT', desc: 'Speculative types + Deopt exit', tone: 'ok' as const },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="V8 4-tier JavaScript JIT pipeline from Ignition to TurboFan plus Orinoco Minor and Major Garbage Collection pauses on the main thread"
    >
      <defs>
        <marker id="v8-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.6" fontWeight="700" fill="var(--text)">
        A. V8 4-Tier JIT Pipeline (Ignition → Sparkplug → Maglev → TurboFan) &amp; Speculative Deoptimization
      </text>

      {tiers.map((t, idx) => {
        const x = 28 + idx * 195;
        const p = palette[t.tone];
        return (
          <g key={t.name}>
            <rect x={x} y="46" width="174" height="66" rx="7" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
            <text x={x + 87} y="65" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill={p.text}>
              {t.name}
            </text>
            <text x={x + 87} y="82" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text)">
              {t.sub}
            </text>
            <text x={x + 87} y="99" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {t.desc}
            </text>
            {idx < tiers.length - 1 && (
              <line x1={x + 174} y1="79" x2={x + 193} y2="79" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#v8-arr)" />
            )}
          </g>
        );
      })}

      {/* Bottom GC comparison */}
      <rect x="28" y="128" width="374" height="66" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="44" y="148" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        B. Orinoco Minor GC (Scavenger — Young Gen 1–16 MB)
      </text>
      <text x="44" y="166" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Semi-space Cheney copy · 1–3 ms parallel helper threads
      </text>
      <text x="44" y="182" fontSize="9" fill="var(--text-secondary)">
        High allocation churn (closures/arrays) triggers frequent mini-stalls
      </text>

      <rect x="418" y="128" width="372" height="66" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="434" y="148" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        C. Orinoco Major GC (Old Gen Mark-Sweep-Compact)
      </text>
      <text x="434" y="166" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Concurrent marking + main-thread pointer-update pause
      </text>
      <text x="434" y="182" fontSize="9" fill="var(--text-secondary)">
        Large retained heaps / DOM leaks cause 20–120 ms Long Task spikes!
      </text>
    </svg>
  );
}

export const eventLoopAndFrameBudgetsTopic: Topic = {
  id: 'event-loop-and-frame-budgets',
  number: '4.1',
  title: 'Browser Event Loop, Microtasks & Frame Budgets',
  summary:
    'Trace the HTML Event Loop turn across Macrotasks, full Microtask queue drains, and requestAnimationFrame; derive 60 Hz (16.6 ms) and 120 Hz (8.3 ms) VSync budgets; diagnose V8 JIT deoptimizations and Garbage Collection Long Tasks; and yield cleanly via scheduler.yield().',
  status: 'ready',
  sections: [
    {
      id: 'event-loop-task-queues-concept',
      number: '4.1.1',
      title: 'The Browser Event Loop: Macrotasks, Microtasks & Rendering',
      depth: 'concept',
      summary:
        'Understand why a browser executes exactly one Macrotask per Event Loop turn, drains the entire Microtask queue before entering rendering, and batches visual updates right before VSync.',
      prerequisites: [
        'Chapter 2 (DOM, CSSOM, Render Tree, Layout, Paint & Compositor Pipeline)',
        'Chapter 3 (JS Execution Contexts, Promises & Microtask Queues)',
      ],
      terms: [
        'Browser Event Loop',
        'Macrotask (Task Queue)',
        'Microtask Checkpoint',
        'requestAnimationFrame (rAF)',
      ],
      slides: [
        {
          id: 'why-tabs-freeze-and-vocabulary',
          title: 'Why Tabs Freeze: Single Main Thread & Core Vocabulary',
          subtitle:
            'Why one 200 ms JavaScript loop locks clicks, scrolling, and paint—plus a zero-jargon Event Loop glossary',
          tag: 'Concept · Motivation & Glossary',
          fragments: 2,
          takeaway:
            'A browser tab runs JavaScript, layout, and painting on ONE shared main thread without preemption; any 200 ms synchronous loop freezes the entire tab until it finishes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Why One 200 ms Loop Freezes the Entire Browser Tab
                </div>
                <div className="lab-grid-2" style={{ alignItems: 'center' }}>
                  <pre style={{ margin: 0, padding: '0.5rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.74rem', overflowX: 'auto' }}>
                    <code>{`button.addEventListener('click', () => {
  const start = performance.now();
  // Blocks the tab's ONLY main thread for 200 ms:
  while (performance.now() - start < 200) {}
  statusEl.textContent = 'Done';
});`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Unlike a multi-core server, a tab’s <strong>main thread</strong> alternates between running JS,
                    computing layout, and handing painted pixels to the <strong>Graphics Processing Unit (GPU)</strong>.
                    While that <code>while</code> loop spins for <code>200 ms</code>, the operating system does{' '}
                    <em>not</em> interrupt it—so button hover animations, text selection, and new clicks freeze until
                    the function returns.
                  </p>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Vocabulary Primer: Execution Queues
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Event Loop:</strong> Scheduler loop that runs one Macrotask, drains all Microtasks, then paints if a frame is due.
                      </li>
                      <li>
                        <strong>Macrotask:</strong> One queued unit of main-thread work (e.g., user <code>click</code>, <code>setTimeout</code>, or network callback).
                      </li>
                      <li>
                        <strong>Microtask:</strong> High-priority follow-up (<code>Promise.then</code>, <code>queueMicrotask</code>, <code>MutationObserver</code>) drained completely before paint.
                      </li>
                      <li>
                        <strong>MutationObserver:</strong> Browser API that watches DOM tree edits and delivers change records as a Microtask.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Vocabulary Primer: Frame Sync &amp; Hardware
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>VSync (Vertical Synchronization):</strong> Display refresh pulse (every 16.67 ms at 60 Hz; 8.33 ms at 120 Hz).
                      </li>
                      <li>
                        <strong>requestAnimationFrame (rAF):</strong> Hook that runs JS right before Style, Layout, and Paint for the upcoming VSync frame.
                      </li>
                      <li>
                        <strong>requestIdleCallback:</strong> Low-priority hook that runs housekeeping only when all queues are empty and spare frame time remains.
                      </li>
                      <li>
                        <strong>Graphics Processing Unit (GPU):</strong> Dedicated graphics chip that composites painted layers onto the screen.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three parts of this opening canvas from top to bottom before moving to the Event Loop
                diagram:
              </p>
              <ol>
                <li>
                  <strong>Top Panel (The 200 ms Freeze):</strong> Look at the <code>while</code> loop inside the{' '}
                  <code>click</code> listener. Because a browser tab executes JS with <em>run-to-completion</em>{' '}
                  semantics on one shared main thread, the browser cannot repaint a spinner, scroll a list, or dispatch
                  a second click until <code>200 ms</code> elapses and the handler returns.
                </li>
                <li>
                  <strong>Bottom-Left Panel (Execution Queues):</strong> To keep the UI responsive, browsers split work
                  into discrete <strong>Macrotasks</strong> (run one at a time) and high-priority{' '}
                  <strong>Microtasks</strong> (such as <code>Promise.then</code> and <code>MutationObserver</code>{' '}
                  callbacks) that finish immediately after the current script exits.
                </li>
                <li>
                  <strong>Bottom-Right Panel (Frame Sync &amp; Hardware):</strong> Visual updates align to the monitor’s{' '}
                  <strong>VSync</strong> pulse via <code>requestAnimationFrame (rAF)</code>, then the main thread
                  hands layers to the <strong>GPU</strong>. Non-urgent background work can wait for{' '}
                  <code>requestIdleCallback</code> when queues are empty.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Browser Event Loop',
            'Macrotask (Task Queue)',
            'Microtask Checkpoint',
            'requestAnimationFrame (rAF)',
          ],
          references: [
            {
              label: 'Tasks, microtasks, queues and schedules',
              authors: 'Archibald, J.',
              venue: 'web.dev / jakearchibald.com',
              year: 2024,
            },
          ],
        },
        {
          id: 'event-loop-turn-anatomy',
          title: 'One Turn of the Browser Event Loop: Macrotasks, Microtasks & Render',
          subtitle:
            'How the single main thread multiplexes JavaScript (JS), DOM (Document Object Model) events, Promises, and UI (User Interface) frames',
          tag: 'Concept · Event Loop Model',
          fragments: 2,
          takeaway:
            'Each Event Loop turn executes ONE Macrotask from a FIFO (First-In, First-Out) task queue, completely drains the Microtask queue until empty, and only then runs requestAnimationFrame (rAF) and rendering if a VSync (Vertical Synchronization) frame is due.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EventLoopTurnSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. One Macrotask vs. Full Microtask Drain
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The browser pops <strong>one</strong> Macrotask (HTML parser chunk, input event,{' '}
                      <code>setTimeout</code>, or <code>MessageChannel</code> two-port message). Once the JS call stack
                      empties, the <strong>Microtask Checkpoint</strong> runs <em>every</em> queued{' '}
                      <code>Promise.then</code>, <code>queueMicrotask</code>, and <code>MutationObserver</code> (DOM edit
                      watcher) record—even new ones enqueued mid-drain—before returning to the loop!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. VSync Render Gate &amp; Idle Fallback
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      After microtasks drain, if a vertical display sync pulse (<strong>VSync</strong>) is due and the
                      DOM changed, the browser executes <code>requestAnimationFrame</code> (<code>rAF</code>) callbacks
                      first, then runs Style → Layout → Paint → <strong>GPU (Graphics Processing Unit)</strong>{' '}
                      Composite Commit. Only when all queues are empty does <code>requestIdleCallback</code> run.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three numbered boxes in the SVG diagram from left to right to trace a single Event Loop turn:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Macrotask Queue (Left, Blue):</strong> User input (<code>click</code>,{' '}
                  <code>keydown</code>), timers (<code>setTimeout</code>), <code>fetch()</code> completions, and{' '}
                  <code>MessageChannel</code> posts sit in FIFO task queues. The browser runs at most{' '}
                  <strong>one</strong> macrotask per turn so a fresh user tap can cut ahead of pending timers on the
                  next turn.
                </li>
                <li>
                  <strong>Step 2 — Microtask Checkpoint (Center, Purple):</strong> As soon as that one macrotask clears
                  the JS call stack, the loop drains the <em>entire</em> Microtask Queue (<code>Promise.then</code>,{' '}
                  <code>async</code>/<code>await</code>, <code>queueMicrotask</code>, <code>MutationObserver</code>)
                  until empty.
                </li>
                <li>
                  <strong>Step 3 — Render Opportunity &amp; Loop Back (Right, Green + Dashed Return):</strong> If a{' '}
                  <strong>VSync</strong> deadline has arrived, <code>rAF</code> runs, followed by Style, Layout, Paint,
                  and a GPU composite commit. Finally, the dashed bottom arrow loops back to pick the next macrotask—or
                  runs <code>requestIdleCallback</code> if queues are empty.
                </li>
              </ol>
              <Callout kind="pitfall" title="Infinite Microtask Starvation Freezes the Tab">
                Because the microtask checkpoint loops <code>while (!microtaskQueue.isEmpty())</code>, a recursive{' '}
                <code>Promise.resolve().then(loop)</code> starves both rendering (<code>rAF</code>) and user clicks
                forever—unlike recursive <code>setTimeout(loop, 0)</code>, which schedules a future macrotask turn.
              </Callout>
            </>
          ),
          terms: ['Browser Event Loop', 'Macrotask (Task Queue)', 'Microtask Checkpoint', 'requestAnimationFrame (rAF)'],
          references: [
            {
              label: 'HTML Living Standard §8.1.7: Event Loops — Processing Model',
              authors: 'WHATWG (Web Hypertext Application Technology Working Group)',
              venue: 'html.spec.whatwg.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'macrotask-vs-microtask-vs-raf',
          title: 'Execution Ordering Trace: Macrotask vs. Microtask vs. rAF',
          subtitle: 'Worked JS snippet with step-by-step Call Stack, Microtask, rAF, and Macrotask queue transitions',
          tag: 'Concept · State Trace',
          fragments: 2,
          takeaway:
            'Synchronous code runs first, then all nested Microtasks drain before requestAnimationFrame (rAF) paints the frame, while setTimeout(..., 0) waits for a subsequent Event Loop turn.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Worked JavaScript Snippet Under Trace (Click Macrotask at VSync Boundary)
                </div>
                <pre style={{ margin: 0, padding: '0.45rem 0.6rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.73rem', overflowX: 'auto' }}>
                  <code>{`button.addEventListener('click', function clickHandler() {
  console.log('A');
  setTimeout(function T() { console.log('T'); }, 0);
  requestAnimationFrame(function R() { console.log('rAF'); });
  Promise.resolve().then(function M1() {
    console.log('M1');
    queueMicrotask(function M2() { console.log('M2'); });
  });
  console.log('B');
}); // User clicks button → dispatches clickHandler Macrotask`}</code>
                </pre>
              </div>
              <StateTrace
                title="Tracing clickHandler(): Call Stack, Microtask Queue, rAF List & Macrotask Queue"
                columns={['Runtime Queue / Output', 'Contents', 'Transition']}
                steps={[
                  {
                    label: '1. Sync click()',
                    summary:
                      'clickHandler() runs synchronously: logs "A", registers setTimeout(T, 0), rAF(R), and Promise.then(M1), then logs "B".',
                    state: {
                      'Call Stack': '[clickHandler]',
                      'Microtask Queue': '[M1 (Promise.then)]',
                      'rAF Callback List': '[R (frame callback)]',
                      'Macrotask Queue': '[T (setTimeout 0)]',
                      'Console Output': '"A", "B"',
                    },
                  },
                  {
                    label: '2. Microtask M1',
                    summary:
                      'Call stack empties → Microtask Checkpoint pops M1, which logs "M1" and enqueues queueMicrotask(M2) into the SAME checkpoint!',
                    status: 'normal',
                    state: {
                      'Call Stack': '[M1] → empty',
                      'Microtask Queue': '[M2 (newly enqueued!)]',
                      'rAF Callback List': '[R (still waiting!)]',
                      'Macrotask Queue': '[T (still waiting!)]',
                      'Console Output': '"A", "B", "M1"',
                    },
                  },
                  {
                    label: '3. Microtask M2',
                    summary:
                      'Checkpoint stays open until Microtask Queue is empty! M2 runs immediately, logging "M2", before rendering can begin.',
                    status: 'normal',
                    state: {
                      'Call Stack': '[M2] → empty',
                      'Microtask Queue': '[] (DRAINED)',
                      'rAF Callback List': '[R (ready at VSync)]',
                      'Macrotask Queue': '[T (waiting)]',
                      'Console Output': '"A", "B", "M1", "M2"',
                    },
                  },
                  {
                    label: '4. VSync & rAF',
                    summary:
                      'Microtask queue is empty and VSync is due → Rendering step invokes R ("rAF"), then commits Style/Layout/Paint.',
                    status: 'ok',
                    state: {
                      'Call Stack': '[R] → Render Pipeline',
                      'Microtask Queue': '[]',
                      'rAF Callback List': '[] (executed)',
                      'Macrotask Queue': '[T (next turn)]',
                      'Console Output': '"A", "B", "M1", "M2", "rAF"',
                    },
                  },
                  {
                    label: '5. Next Macrotask',
                    summary:
                      'In the next Event Loop turn, the browser pops T (setTimeout 0) and logs "T". Note: if VSync was NOT due after step 3, T could run before R!',
                    status: 'ok',
                    state: {
                      'Call Stack': '[T] → empty',
                      'Microtask Queue': '[]',
                      'rAF Callback List': '[]',
                      'Macrotask Queue': '[]',
                      'Console Output': '"A", "B", "M1", "M2", "rAF", "T"',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why Nested Microtasks Run Before rAF</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>M2</code> is queued inside <code>M1</code>, yet executes in the <em>same</em> turn before{' '}
                      <code>rAF</code>. Because <strong>Blink</strong> (Chromium’s C++ rendering and DOM engine) runs a
                      microtask checkpoint whenever the V8 call stack empties, Promises finish updating state before the
                      browser snapshots the DOM for paint.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Subtle Trap: setTimeout(0) vs. rAF Ordering
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Rendering only runs when a VSync deadline is ready (~every 16.6 ms at 60 Hz). If{' '}
                      <code>clickHandler()</code> finished 2 ms into a frame and VSync isn’t due yet,{' '}
                      <code>setTimeout(0)</code> may fire <em>before</em> <code>rAF</code>! Never rely on{' '}
                      <code>setTimeout(0)</code> to synchronize with paint—always use <code>rAF</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the code box and the 5-step <code>StateTrace</code> above to watch every queue transition:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Sync <code>clickHandler</code>):</strong> Lines 2–9 execute straight through on the Call
                  Stack, logging <code>"A"</code> and <code>"B"</code> while placing <code>T</code> in the Macrotask
                  Queue, <code>R</code> in the rAF Callback List, and <code>M1</code> in the Microtask Queue.
                </li>
                <li>
                  <strong>Steps 2–3 (Full Microtask Drain):</strong> When <code>clickHandler</code> returns,{' '}
                  <strong>Blink</strong> (Chromium’s rendering engine) triggers a Microtask Checkpoint. <code>M1</code>{' '}
                  logs <code>"M1"</code> and pushes <code>M2</code> into the <em>same</em> queue—so <code>M2</code>{' '}
                  runs immediately (<code>"M2"</code>) before any render step can start.
                </li>
                <li>
                  <strong>Steps 4–5 (VSync Render &amp; Next Macrotask):</strong> With the Microtask Queue empty and a
                  VSync frame due, <code>rAF</code> runs <code>R</code> (<code>"rAF"</code>) and paints. Only on the
                  next Event Loop turn does <code>T</code> (<code>setTimeout(..., 0)</code>) run and log{' '}
                  <code>"T"</code>. Note that every individual <code>rAF</code> callback also runs its own microtask
                  checkpoint before Style/Layout begins!
                </li>
              </ol>
              <Callout kind="production" title="Batching State Updates Without Thrashing">
                Frameworks like Vue and React use microtasks (<code>queueMicrotask</code> / <code>Promise.resolve</code>)
                to flush multiple synchronous state mutations in one batch before the browser paints—ensuring users never
                observe a half-updated DOM frame.
              </Callout>
            </>
          ),
          terms: ['Microtask Checkpoint', 'requestAnimationFrame (rAF)'],
          references: [
            {
              label: 'In Depth: Microtasks and the JavaScript Runtime Environment',
              authors: 'MDN Web Docs Contributors',
              venue: 'developer.mozilla.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-event-loop-ordering',
          title: 'Diagnostic Check: Event Loop & Microtask Queue Drain',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'The Microtask Checkpoint drains all queued and newly-enqueued microtasks before Rendering (rAF + Paint) or the next Macrotask.',
          visual: (
            <CheckQuestion
              scenario="Inside a click handler at VSync boundary, code runs: console.log('1'); setTimeout(() => console.log('2'), 0); requestAnimationFrame(() => console.log('3')); Promise.resolve().then(() => { console.log('4'); queueMicrotask(() => console.log('5')); }); console.log('6');"
              prompt="Which console output sequence occurs when the browser renders immediately after the microtask checkpoint?"
              options={[
                {
                  id: 'a',
                  label: '1, 6, 4, 3, 5, 2',
                  detail: 'queueMicrotask defers 5 until after requestAnimationFrame runs.',
                },
                {
                  id: 'b',
                  label: '1, 6, 4, 5, 3, 2',
                  detail: 'Sync (1, 6) → complete Microtask drain (4, 5) → rAF render (3) → Macrotask (2).',
                },
                {
                  id: 'c',
                  label: '1, 6, 3, 4, 5, 2',
                  detail: 'requestAnimationFrame runs immediately after the call stack clears.',
                },
                {
                  id: 'd',
                  label: '1, 6, 2, 4, 5, 3',
                  detail: 'setTimeout(0) executes before Promise microtasks.',
                },
              ]}
              correctId="b"
              explanation="Synchronous code logs '1' and '6'. Before the Event Loop can move to the rendering opportunity (rAF) or pop the next macrotask (setTimeout), the Microtask Checkpoint must drain completely—executing Promise.then ('4') AND the nested queueMicrotask ('5') it enqueued. Next, VSync triggers rAF ('3'), and the following Event Loop turn pops setTimeout ('2')."
            />
          ),
          notes: (
            <>
              <p>
                Option A is a common misconception: people assume microtasks queued <em>during</em> a microtask checkpoint
                wait for the next turn. Only <code>setTimeout</code> and <code>MessageChannel</code> defer to the next
                macrotask turn; microtasks queued during a checkpoint run inside that same checkpoint.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'vsync-budgets-long-tasks-v8',
      number: '4.1.2',
      title: 'VSync Frame Budgets, V8 Long Tasks & Main-Thread Yielding',
      depth: 'mechanism',
      summary:
        'Derive 60 Hz (16.6 ms) and 120 Hz (8.3 ms) frame budgets, trace how V8 speculative JIT deoptimizations and Garbage Collection pauses cause > 50 ms Long Tasks, and compare setTimeout(0) against scheduler.yield().',
      prerequisites: ['Section 4.1.1 (Browser Event Loop & Microtasks)'],
      terms: [
        'VSync Frame Budget',
        'Long Task (> 50 ms)',
        'V8 Inline Cache (IC) & Deoptimization',
        'Orinoco Garbage Collector',
        'scheduler.yield()',
      ],
      slides: [
        {
          id: 'vsync-frame-budget-math',
          title: 'VSync Frame Budgets (16.6 ms / 8.3 ms) & The 50 ms Long Task Cliff',
          subtitle:
            'Why Hertz (Hz) and Frames Per Second (fps) leave only ~4–10 ms of main-thread JavaScript headroom per frame',
          tag: 'Mechanism · Frame Budgets',
          fragments: 0,
          takeaway:
            'At 60 Hz (16.67 ms) or 120 Hz (8.33 ms), Renderer-to-GPU IPC (Inter-Process Communication) overhead leaves ~4–10 ms for JS + CSS Layout/Paint; any task > 50 ms violates the RAIL (Response, Animation, Idle, Load) responsiveness model.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving Main-Thread Frame Budgets & the 50 ms Long Task Threshold"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '60 Hz vs. 120 Hz VSync Period',
                    tex: 'T_{60} = \\frac{1000\\text{ ms}}{60\\text{ fps}} \\approx 16.67\\text{ ms}, \\qquad T_{120} = \\frac{1000\\text{ ms}}{120\\text{ fps}} \\approx 8.33\\text{ ms}',
                    note: 'Display hardware scans out a new frame at fixed Vertical Synchronization (VSync) intervals; missing a deadline drops frames (jank).',
                  },
                  {
                    label: 'Effective Main-Thread Budget After Renderer → GPU Process Overhead',
                    tex: 'B_{\\text{main}} = T_{\\text{frame}} - T_{\\text{IPC + GPU}} \\approx 10\\text{ ms (60 Hz) or } 4\\text{ ms (120 Hz)}',
                    note: 'The tab’s Renderer process sends painted frame tiles over IPC (Inter-Process Communication) to the separate browser GPU (Graphics Processing Unit) process for rasterization and display scanout—consuming ~4–6 ms before JS + Style + Layout + Paint.',
                  },
                  {
                    label: 'Why the Long Tasks API Defines 50 ms as the Stall Threshold',
                    tex: 'T_{\\text{human}} = 100\\text{ ms} \\implies T_{\\text{task}} \\le 50\\text{ ms} \\text{ leaves } \\ge 50\\text{ ms for input + render}',
                    note: 'Under Google RAIL, responses < 100 ms feel instant. If a background task blocks the main thread for > 50 ms when a user taps, total response blows past 100 ms.',
                  },
                ]}
              />
              <MetricChart
                title="Main-Thread Frame Budgets vs. Common Browser Work (Linear ms)"
                defaultScale="linear"
                items={[
                  {
                    label: '120 Hz VSync Frame Budget (ProMotion / OLED — Organic Light-Emitting Diode)',
                    sublabel: 'Effective JS+Layout budget ≈ 4 ms',
                    value: 8.33,
                    displayValue: '8.33 ms',
                    tone: 'teal',
                  },
                  {
                    label: '60 Hz VSync Frame Budget (Standard LCD — Liquid Crystal Display)',
                    sublabel: 'Effective JS+Layout budget ≈ 10 ms',
                    value: 16.67,
                    displayValue: '16.67 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'World Wide Web Consortium (W3C) Long Task Threshold',
                    sublabel: 'Blocks input queue > 50% of 100 ms RAIL window',
                    value: 50,
                    displayValue: '50.0 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'Unchunked Single-Page Application (SPA) Hydration + Major GC',
                    sublabel: 'Hydration (attaching JS listeners/state to server HTML) drops 5–11 frames',
                    value: 145,
                    displayValue: '145.0 ms',
                    tone: 'danger',
                  },
                ]}
                footnote="Definitions: Single-Page Application (SPA) updates one HTML page dynamically via JS; Hydration attaches JS event listeners and state to server-rendered HTML; CSS transform/opacity animations run on the Compositor thread off the main thread, whereas JS input handlers and Layout block on the main thread."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three-step <code>Derivation</code> and the <code>MetricChart</code> bars below it:
              </p>
              <ol>
                <li>
                  <strong>Derivation Step 1 (60 Hz vs. 120 Hz Period):</strong> Dividing <code>1000 ms</code> by{' '}
                  <code>60 fps</code> gives <code>16.67 ms</code> per frame on a standard <strong>LCD (Liquid Crystal
                  Display)</strong>, while <code>120 fps</code> on mobile <strong>OLED (Organic Light-Emitting
                  Diode)</strong> / ProMotion screens cuts that window in half to <code>8.33 ms</code>.
                </li>
                <li>
                  <strong>Derivation Step 2 (IPC &amp; GPU Overhead):</strong> In multi-process browsers, the tab’s{' '}
                  <strong>Renderer process</strong> must ship composited layer tiles across{' '}
                  <strong>IPC (Inter-Process Communication)</strong> to the separate <strong>GPU process</strong>. That
                  handoff plus rasterization eats <code>~4–6 ms</code>, leaving only <code>~10 ms</code> (60 Hz) or{' '}
                  <code>~4 ms</code> (120 Hz) for JavaScript, Style Recalc, Layout, and Paint.
                </li>
                <li>
                  <strong>Derivation Step 3 &amp; MetricChart (50 ms Cliff vs. 145 ms Hydration):</strong> The{' '}
                  <strong>World Wide Web Consortium (W3C)</strong> sets the Long Task alarm at <code>50 ms</code> so a
                  user tap arriving mid-task still has <code>50 ms</code> left inside the <code>100 ms</code> RAIL
                  instant-feel window. By contrast, unchunked <strong>SPA Hydration</strong> plus Garbage Collection
                  (the red <code>145 ms</code> bar) freezes input and drops up to 11 consecutive 60 Hz frames.
                </li>
              </ol>
              <Callout kind="invariant" title="No Preemption Inside a JavaScript Task">
                The browser main thread runs JS with <strong>run-to-completion</strong> semantics: the OS (Operating
                System) will not preempt a running JS function to run a click handler. Only explicit{' '}
                <code>await</code> points that yield to a new Macrotask return control to the browser scheduler!
              </Callout>
            </>
          ),
          terms: ['VSync Frame Budget', 'Long Task (> 50 ms)'],
          references: [
            {
              label: 'Long Tasks API 1',
              authors: 'Panicker, S., Grigorik, I., & Weiss, Y.',
              venue: 'W3C Web Performance Working Group',
              year: 2024,
            },
            {
              label: 'Measure Performance with the RAIL Model',
              authors: 'Walton, P. & Basques, K.',
              venue: 'web.dev / Google Chrome Developers',
              year: 2024,
            },
          ],
        },
        {
          id: 'v8-execution-and-gc-stalls',
          title: 'Inside V8: Tiered JIT, Hidden-Class Deopts & GC Pauses',
          subtitle:
            'How Google’s V8 JS / WebAssembly engine compiles hot code—and why megamorphic call sites and Orinoco Garbage Collection (GC) blow frame budgets',
          tag: 'Mechanism · V8 Internals',
          fragments: 2,
          takeaway:
            'V8’s 4-tier JIT (Ignition → Sparkplug → Maglev → TurboFan) relies on stable object Shapes for Inline Caches (ICs); monomorphic → polymorphic → megamorphic degradation, speculative Deoptimization, and Orinoco Old-Gen GC compaction trigger > 50 ms Long Tasks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <V8ExecutionAndGcSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. JIT Tiers, Inline Caches (ICs) &amp; Deoptimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hot functions climb from <strong>Ignition</strong> to <strong>Sparkplug</strong> (1:1 baseline
                      machine code), <strong>Maglev</strong> (mid-tier JIT using{' '}
                      <strong>Static Single Assignment (SSA)</strong>—each variable assigned once—and a{' '}
                      <strong>Control-Flow Graph (CFG)</strong> of branch blocks), and <strong>TurboFan</strong> (top
                      optimizing compiler for JS and <strong>WebAssembly</strong>, a portable binary format).{' '}
                      <strong>Inline Caches (ICs)</strong> track object shapes:{' '}
                      <code>monomorphic (1 shape) → polymorphic (2–4) → megamorphic (5+, slow hash fallback)</code>.
                      Breaking an assumed type triggers <strong>Deoptimization</strong>—discarding fast machine code
                      and bailing back to Ignition bytecode!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Orinoco GC: Young Gen Scavenger vs. Old Gen Compact
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      V8’s <strong>Orinoco Garbage Collector (GC)</strong> splits heap RAM (Random-Access Memory) into{' '}
                      <strong>Young Gen</strong> (1–16 MB, cleaned in 1–3 ms by the <strong>Scavenger</strong>{' '}
                      semi-space copier) and <strong>Old Gen</strong> (long-lived objects cleaned via{' '}
                      <strong>Mark-Sweep-Compact</strong>). Allocating thousands of temporary objects in hot{' '}
                      <code>rAF</code> loops or retaining removed DOM nodes promotes garbage into Old Gen—forcing
                      main-thread compaction pauses (&gt; 50 ms).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three labeled bands (A, B, C) in the SVG diagram and the two detail panels below it:
              </p>
              <ol>
                <li>
                  <strong>Band A (4-Tier JIT Pipeline):</strong> Every JS function starts in <strong>Ignition</strong>{' '}
                  (fast bytecode startup) while recording object shapes in <strong>Inline Caches (ICs)</strong>. Warm
                  functions compile via <strong>Sparkplug</strong> (1:1 baseline emit without optimization), then{' '}
                  <strong>Maglev</strong> (fast SSA + CFG optimizations), and finally <strong>TurboFan</strong> (top
                  speculative machine code alongside WebAssembly).
                </li>
                <li>
                  <strong>Panel 1 (Why IC Megamorphism &amp; Deopts Hurt Frame Budgets):</strong> An IC starts{' '}
                  <em>monomorphic</em> (1 shape = single pointer compare + direct offset load), widens to{' '}
                  <em>polymorphic</em> (2–4 shapes = short branch chain), and degrades to <em>megamorphic</em> (5+
                  shapes = global hash lookup). Worse, if TurboFan specialized on a number and suddenly receives a
                  string, <strong>Deoptimization</strong> throws away the compiled code and falls back to Ignition—spiking
                  CPU mid-frame. Always initialize object properties in consistent constructor order!
                </li>
                <li>
                  <strong>Bands B &amp; C + Panel 2 (Orinoco Minor vs. Major GC):</strong> Short-lived allocations die
                  cheaply in <strong>Young Gen</strong> via the parallel <strong>Scavenger</strong> semi-space copy
                  (Band B, 1–3 ms). However, holding closures over detached DOM subtrees leaks wrappers into{' '}
                  <strong>Old Gen</strong> (Band C), where <strong>Mark-Sweep-Compact</strong> pointer updates pause the
                  main thread for <code>20–120 ms</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['V8 Inline Cache (IC) & Deoptimization', 'Orinoco Garbage Collector'],
          references: [
            {
              label: 'Trash talk: the Orinoco garbage collector',
              authors: 'Marshall, P. (V8 Team)',
              venue: 'v8.dev/blog',
              year: 2019,
            },
            {
              label: 'Maglev — V8’s Fastest Optimizing JIT',
              authors: 'Verwaest, T. & Leszek Swirski (V8 Team)',
              venue: 'v8.dev/blog',
              year: 2023,
            },
          ],
        },
        {
          id: 'main-thread-yielding-mechanisms',
          title: 'Breaking Up Long Tasks: setTimeout(0) vs. scheduler.yield()',
          subtitle:
            'Using modern WICG (Web Platform Incubator Community Group) Prioritized Task Scheduling APIs (Application Programming Interfaces) to yield without losing queue priority',
          tag: 'Mechanism · Yielding',
          fragments: 2,
          takeaway:
            'setTimeout(fn, 0) incurs a 4 ms nested clamp and drops your continuation behind unrelated background scripts; scheduler.yield() yields to urgent user input/rendering and resumes with elevated continuation priority.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Comparing Yield Mechanisms When a User Click & Analytics Task Are Queued"
                actors={[
                  { id: 'chunk1', label: 'Long Work Chunk 1', sublabel: 'wants to yield' },
                  { id: 'sched', label: 'Browser Scheduler', sublabel: 'Input / Render / Task' },
                  { id: 'bg', label: 'Queued Analytics', sublabel: '3rd-party macrotask' },
                ]}
                steps={[
                  {
                    from: 'chunk1',
                    to: 'sched',
                    label: 'Option A: await new Promise(r => setTimeout(r, 0))',
                    detail:
                      'Yields to Browser Scheduler, which processes pending user clicks + paint—GOOD. However, setTimeout(0) enters the back of the generic timer queue (and clamps to ≥ 4 ms after nesting depth > 5!).',
                  },
                  {
                    from: 'bg',
                    to: 'sched',
                    label: 'Analytics steals slot before Chunk 2!',
                    kind: 'fault',
                    cost: '+30 ms delay',
                    detail:
                      'Because setTimeout(0) has normal/low priority at the tail of the queue, already-queued 3rd-party scripts run BEFORE your Chunk 2 continuation—stalling user-visible work!',
                  },
                  {
                    from: 'chunk1',
                    to: 'sched',
                    label: 'Option B: await scheduler.yield()',
                    cost: 'Prioritized',
                    detail:
                      'Explicitly yields the main thread so urgent input events and VSync rendering run immediately, while placing Chunk 2 in a prioritized continuation queue.',
                  },
                  {
                    from: 'sched',
                    to: 'chunk1',
                    label: 'Resume Chunk 2 AHEAD of Analytics',
                    kind: 'return',
                    cost: 'Fast resume',
                    detail:
                      'Once user input and paint finish, the scheduler resumes Chunk 2 BEFORE queued normal/background macrotasks (Analytics), avoiding both starvation and 4 ms timer clamping.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Legacy Yield Fallback Pattern</div>
                    <pre style={{ margin: '0 0 0.4rem', padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.73rem', overflowX: 'auto' }}>
                      <code>{`function yieldToMain() {
  if ('scheduler' in window && 'yield' in scheduler) {
    return scheduler.yield();
  }
  return new Promise((r) => setTimeout(r, 0));
}`}</code>
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Pair with <code>navigator.scheduling?.isInputPending()</code> or a <code>performance.now()</code>{' '}
                      5 ms time-slice check before yielding on every loop iteration.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Promise.resolve() Never Yields!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A classic bug is writing <code>await Promise.resolve()</code> inside a long loop to "yield."
                      Promises queue <strong>Microtasks</strong>, which drain <em>before</em> input or paint—creating
                      zero responsiveness improvement while adding async state-machine overhead!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step <code>SequenceDiagram</code> and the two code/pitfall panels below it:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (Why <code>setTimeout(0)</code> Underperforms):</strong> Yielding with{' '}
                  <code>setTimeout(r, 0)</code> lets the Browser Scheduler handle a pending tap and paint,{' '}
                  <em>but</em> puts your Chunk 2 continuation at the back of the generic timer queue (and clamps nested
                  timers &gt; 5 levels deep to <code>&ge; 4 ms</code>). As Step 2 shows, an already-queued third-party
                  analytics macrotask cuts in line and adds <code>+30 ms</code> of delay before Chunk 2 resumes.
                </li>
                <li>
                  <strong>Steps 3–4 (How <code>scheduler.yield()</code> Fixes Priority):</strong> Standardized in{' '}
                  <strong>WICG Prioritized Task Scheduling</strong> (shipped in Chromium 129+),{' '}
                  <code>await scheduler.yield()</code> still lets urgent user input and VSync painting run first, then
                  places Chunk 2 in a prioritized continuation lane ahead of unrelated background analytics.
                </li>
                <li>
                  <strong>Panels 1 &amp; 2 (Safe Fallback &amp; Microtask Trap):</strong> Use the feature-detection
                  wrapper in Panel 1 to fall back to <code>setTimeout(0)</code> on older browsers, and remember Panel 2:
                  never use <code>await Promise.resolve()</code> to yield, because microtasks drain before input or
                  paint!
                </li>
              </ol>
              <Callout kind="production" title="Avoid Yielding on Every Tiny Iteration">
                Yielding has context-switch and microtask overhead (~50–200 µs). Check elapsed time with{' '}
                <code>performance.now() - sliceStart &gt; 5</code> (or <code>isInputPending()</code>) inside batch loops
                so you yield roughly every ~5 ms rather than 10,000 times.
              </Callout>
            </>
          ),
          terms: ['scheduler.yield()'],
          references: [
            {
              label: 'Prioritized Task Scheduling (scheduler.postTask & scheduler.yield)',
              authors: 'Haseley, S. & WICG',
              venue: 'wicg.github.io/scheduling-apis',
              year: 2024,
            },
            {
              label: 'Optimize Long Tasks',
              authors: 'Wagner, J.',
              venue: 'web.dev / Google Chrome Developers',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-vsync-and-yielding',
          title: 'Diagnostic Check: Frame Budgets & Main-Thread Yielding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Yielding to input and VSync requires deferring across a Macrotask boundary (e.g., scheduler.yield()), never via Promise microtasks.',
          visual: (
            <CheckQuestion
              scenario="A 120 Hz mobile page runs an 80 ms JSON normalization loop. To keep interactions responsive, an engineer inserts await Promise.resolve() every 5 ms inside the async loop."
              prompt="What happens to a user tap arriving at t = 10 ms—and which fix actually yields to the tap within the 8.33 ms VSync budget?"
              options={[
                {
                  id: 'a',
                  label: 'The tap runs at t = 15 ms; Promise.resolve yields to input',
                  detail: 'Microtasks yield between frames before continuing the loop.',
                },
                {
                  id: 'b',
                  label: 'The tap runs at t = 16.7 ms; 120 Hz ignores microtasks',
                  detail: 'VSync hardware interrupts the V8 call stack every 8.33 ms.',
                },
                {
                  id: 'c',
                  label: 'The tap runs at t = 10 ms; async functions run in a Web Worker',
                  detail: 'Using async/await automatically moves loops off the main thread.',
                },
                {
                  id: 'd',
                  label: 'The tap waits ~80 ms; switch to scheduler.yield() (or setTimeout) every ~5 ms',
                  detail: 'Promise.resolve queues microtasks that drain before input/paint; only macrotask yields allow input & rAF.',
                },
              ]}
              correctId="d"
              explanation="await Promise.resolve() only schedules a microtask on the current Event Loop turn. Because the Microtask Checkpoint drains completely before the browser can process queued input events or render a frame, the tap waits the full 80 ms! Replacing it with await scheduler.yield() (checking elapsed time every ~5 ms) yields to a new turn so the tap + 120 Hz paint execute immediately while preserving continuation priority."
            />
          ),
          notes: (
            <>
              <p>
                Notice Option C is another common misconception: <code>async</code>/<code>await</code> is syntactic
                sugar over Promises on the <strong>same main thread</strong>—it never moves CPU work to a background
                thread (offloading heavy loops off the main thread requires an explicit <strong>Web Worker</strong>
                running on a separate OS thread without direct DOM access).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
