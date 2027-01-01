import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { HttpCacheHydrationLab } from './labs/HttpCacheHydrationLab';

function RenderingWaterfallsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Client-Side Rendering waterfall (serial HTML, JS download/parse, API fetch, then FCP/LCP), Monolithic Server-Side Rendering (slow DB blocks TTFB, followed by uncanny valley before hydration), and Streaming SSR with Selective Hydration (fast shell FCP plus prioritized interactive boundaries)"
    >
      <rect x="10" y="8" width="800" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Network + Main-Thread Waterfalls: CSR vs. Monolithic SSR vs. Streaming SSR + Selective Hydration
      </text>

      {/* Row 1: CSR */}
      <rect x="24" y="48" width="126" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="87" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. CSR (SPA)
      </text>
      <text x="87" y="80" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Blank until JS+API
      </text>

      <rect x="162" y="50" width="52" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="188" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        HTML
      </text>

      <rect x="218" y="50" width="224" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="330" y="72" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Download + Parse + Exec JS
      </text>

      <rect x="446" y="50" width="170" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="531" y="72" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        API JSON Waterfall
      </text>

      <rect x="620" y="50" width="152" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="696" y="72" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Late FCP / LCP / TTI
      </text>

      {/* Row 2: Monolithic SSR */}
      <rect x="24" y="102" width="126" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="87" y="119" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Monolith SSR
      </text>
      <text x="87" y="134" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Slowest DB = TTFB
      </text>

      <rect x="162" y="104" width="268" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="296" y="126" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Server Blocked on Slowest DB (TTFB Stall)
      </text>

      <rect x="434" y="104" width="90" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="479" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        FCP / LCP
      </text>

      <rect x="528" y="104" width="264" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="660" y="126" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Uncanny Valley: Full-Tree Hydrate → TTI
      </text>

      {/* Row 3: Streaming SSR */}
      <rect x="24" y="156" width="126" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="87" y="173" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Streaming SSR
      </text>
      <text x="87" y="188" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        + Selective Hydrate
      </text>

      <rect x="162" y="158" width="84" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="204" y="180" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shell FCP!
      </text>

      <rect x="252" y="158" width="196" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="350" y="180" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Hydrate Shell (Interactive!)
      </text>

      <rect x="454" y="158" width="128" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="518" y="180" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Stream $RC Swap
      </text>

      <rect x="588" y="158" width="144" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="660" y="180" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Priority Hydrate
      </text>
    </svg>
  );
}

export const ssrStreamingHydrationAndStateTopic: Topic = {
  id: 'ssr-streaming-hydration-and-state',
  number: '6.2',
  title: 'Rendering Architectures (CSR, SSR, Streaming) & State Reconciliation',
  summary:
    'Contrast Client-Side Rendering (CSR), Static Site Generation (SSG) / Incremental Static Regeneration (ISR), Monolithic Server-Side Rendering (SSR), Streaming SSR with Selective Hydration, React Server Components (RSC), and concurrency-safe Optimistic UI state reconciliation.',
  status: 'ready',
  sections: [
    {
      id: 'csr-ssr-streaming-selective-hydration',
      number: '6.2.1',
      title: 'CSR vs. SSR vs. Streaming SSR & Selective Hydration',
      depth: 'internals',
      summary:
        'Dissect network/CPU waterfalls across CSR, SSG/ISR, and SSR, inspect React 18+ renderToPipeableStream out-of-order HTML chunk flushing, and compare Hydration Mismatches against React Server Components (RSC) and O(1) Resumability.',
      prerequisites: [
        'Topic 6.1 (HTTP Caching & CDN)',
        'Chapter 4 (Event Loop, INP & LCP)',
        'Chapter 5 (ESM Bundlers & Speculative Navigation)',
      ],
      terms: [
        'Client-Side Rendering (CSR)',
        'Server-Side Rendering (SSR)',
        'Selective Hydration',
        'React Server Components (RSC)',
        'Resumability',
      ],
      slides: [
        {
          id: 'csr-vs-ssr-waterfalls',
          title: 'CSR vs. SSR vs. SSG/ISR: Network & Main-Thread Waterfalls',
          subtitle:
            'Comparing Client-Side Rendering (CSR), Server-Side Rendering (SSR), Static Site Generation (SSG), and Incremental Static Regeneration (ISR) across FCP, LCP, TTI, and TBT',
          tag: 'Internals · Rendering Waterfalls',
          fragments: 3,
          takeaway:
            'CSR stalls First Contentful Paint (FCP) behind a serial JS-then-API waterfall; Monolithic SSR fixes FCP only to create an interactive "uncanny valley" until the entire Document Object Model (DOM) finishes hydrating.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.65rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>
                  On-Canvas Vocabulary Primer: Rendering, Hydration &amp; Concurrency Terms
                </div>
                <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <li>
                      <strong>CSR vs. SSR:</strong> <strong>Client-Side Rendering (CSR)</strong> sends an empty HTML shell
                      and builds the UI in the browser via JS; <strong>Server-Side Rendering (SSR)</strong> builds
                      ready-to-paint HTML on the server per request.
                    </li>
                    <li>
                      <strong>Hydration:</strong> The browser executes downloaded JavaScript to walk the server-rendered
                      HTML, attach event listeners, and initialize component state so static markup becomes interactive.
                    </li>
                    <li>
                      <strong>Selective Hydration:</strong> Hydrating interactive islands or user-clicked{' '}
                      <code>&lt;Suspense&gt;</code> boundaries first instead of blocking the entire page.
                    </li>
                    <li>
                      <strong>$RC (React Complete):</strong> React’s tiny inline boundary-swap helper script that moves
                      a late-streamed HTML chunk into its placeholder slot without re-fetching.
                    </li>
                    <li>
                      <strong>TBT &amp; TTI:</strong> <strong>Total Blocking Time (TBT)</strong> sums main-thread stalls
                      over 50 ms before interactivity; <strong>Time to Interactive (TTI)</strong> is when the page reliably
                      responds to user input.
                    </li>
                  </ul>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <li>
                      <strong>Head-of-Line (HOL) Blocking:</strong> When one slow task or query at the front of a queue
                      stalls every faster item waiting behind it.
                    </li>
                    <li>
                      <strong>React Server Components (RSC) &amp; Flight Wire Format:</strong> Server-only components whose
                      JS never ships to the browser; they stream a serialized component tree + client-reference stream
                      called the <strong>Flight</strong> wire format.
                    </li>
                    <li>
                      <strong>CLS (Cumulative Layout Shift):</strong> Unexpected visual jumping when late-loading content
                      pushes already-painted UI elements downward.
                    </li>
                    <li>
                      <strong>SDKs (Software Development Kits):</strong> Third-party helper libraries (analytics, auth,
                      payments) whose client bundles add JS download and hydration weight.
                    </li>
                    <li>
                      <strong>Monotonic Epochs:</strong> Incrementing request generation counters (1, 2, 3…) used to detect
                      and discard stale out-of-order network responses.
                    </li>
                  </ul>
                </div>
              </div>

              <RenderingWaterfallsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. CSR — Client-Side Rendering
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Single-Page Applications (SPAs) ship an empty <code>&lt;div id=&quot;root&quot;&gt;</code>. The browser
                      cannot paint content until JavaScript (JS) downloads, parses, executes, and completes client{' '}
                      <code>fetch()</code> JavaScript Object Notation (JSON) waterfalls—hurting <strong>FCP</strong> and{' '}
                      <strong>Largest Contentful Paint (LCP)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. SSG / ISR vs. Monolithic SSR
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>SSG</strong> pre-renders HTML at build time (CDN-cached); <strong>ISR</strong> refreshes
                      static pages in the background via CDN <code>stale-while-revalidate</code>. Dynamic{' '}
                      <strong>SSR</strong> renders per request—but monolithic <code>renderToString</code> buffers the
                      entire HTML until the slowest database query finishes!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. The SSR Uncanny Valley (TBT / TTI)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Monolithic SSR, pixels paint early—but buttons are dead until JS downloads, parses the serialized
                      state, and runs synchronous hydration across the whole DOM. That gap inflates{' '}
                      <strong>Total Blocking Time (TBT)</strong>, delays <strong>Time to Interactive (TTI)</strong>, and
                      spikes <strong>Interaction to Next Paint (INP)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk row-by-row through <code>RenderingWaterfallsSvg</code> to compare the three rendering pipelines:
              </p>
              <ol>
                <li>
                  <strong>Row 1 — CSR (Single-Page App):</strong> The server sends an almost empty <code>HTML</code>{' '}
                  shell. Nothing meaningful paints until the browser downloads, parses, and executes the JS bundle, and
                  only <em>then</em> fires JSON API fetches—pushing <strong>FCP</strong>, <strong>LCP</strong>, and{' '}
                  <strong>TTI</strong> far to the right.
                </li>
                <li>
                  <strong>Row 2 — Monolithic SSR:</strong> The server runs database queries and renders HTML before
                  sending byte #1—so the slowest query sets <strong>TTFB</strong>. Once HTML arrives,{' '}
                  <strong>FCP/LCP</strong> paint early, but the page enters an “uncanny valley”: buttons look clickable
                  while the main thread is locked running full-tree synchronous <strong>Hydration</strong>, inflating{' '}
                  <strong>TBT</strong> and delaying <strong>TTI</strong>.
                </li>
                <li>
                  <strong>Row 3 — Streaming SSR + Selective Hydration:</strong> The server flushes the outer shell
                  immediately (fast <strong>Shell FCP!</strong>), hydrates the shell first, and streams slow{' '}
                  <code>&lt;Suspense&gt;</code> regions later via <code>$RC</code> swaps—while prioritizing hydration on
                  whichever region the user clicks.
                </li>
              </ol>
              <p>
                In production, match the model to the route: static marketing/docs belong on <strong>SSG</strong> or{' '}
                <strong>ISR</strong> behind CDN edge caching; dynamic interactive pages benefit from{' '}
                <strong>Streaming SSR</strong> (fast shell + async data).
              </p>
            </>
          ),
          terms: [
            'Client-Side Rendering (CSR)',
            'Server-Side Rendering (SSR)',
            'Static Site Generation (SSG)',
            'Incremental Static Regeneration (ISR)',
            'Time to Interactive (TTI)',
          ],
          references: [
            {
              label: 'Rendering on the Web',
              authors: 'Miller, J. & Osmani, A.',
              venue: 'web.dev / Google Chrome Developers',
              year: 2024,
            },
          ],
        },
        {
          id: 'streaming-ssr-selective-hydration',
          title: 'Streaming SSR (renderToPipeableStream) & Selective Hydration',
          subtitle:
            'Out-of-order HTML chunk flushing via <Suspense> boundaries and click-prioritized main-thread hydration',
          tag: 'Internals · Streaming & Suspense',
          fragments: 2,
          takeaway:
            'Streaming SSR flushes the app shell immediately without waiting for slow queries, streams out-of-order <template> replacements via $RC(), and lets Selective Hydration prioritize whichever <Suspense> subtree the user clicks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="React 18+ Streaming SSR & Selective Hydration Protocol"
                actors={[
                  { id: 'server', label: 'Node / Edge SSR', sublabel: 'renderToPipeableStream' },
                  { id: 'browser', label: 'Browser Parser', sublabel: 'HTTP/2 Chunked Stream' },
                  { id: 'react', label: 'Client React', sublabel: 'Selective Hydrator' },
                ]}
                steps={[
                  {
                    from: 'server',
                    to: 'browser',
                    label: 'Chunk 1 (t=20ms): Shell HTML + <template id="B:0"> + Spinner',
                    cost: '20 ms TTFB',
                    detail: 'onShellReady fires immediately! Browser paints <NavMenu> and the <Suspense> skeleton without blocking on the 420 ms recommendations query.',
                  },
                  {
                    from: 'browser',
                    to: 'react',
                    label: 'User taps <NavMenu> while <Feed> is still streaming!',
                    cost: 'Priority boost',
                    detail: 'React captures the DOM click event during hydration, yields between <Suspense> chunks, and synchronously prioritizes hydrating <NavMenu> first.',
                  },
                  {
                    from: 'server',
                    to: 'browser',
                    label: 'Chunk 2 (t=420ms): <div hidden id="S:0">...</div> + $RC("B:0","S:0")',
                    kind: 'return',
                    cost: 'Out-of-order',
                    detail: 'When the slow DB promise resolves, React writes the hidden HTML fragment and an inline <script> calling $RC() to swap the fallback in-place—zero re-fetching!',
                  },
                  {
                    from: 'browser',
                    to: 'react',
                    label: 'Hydrate <Feed> subtree independently & replay queued click',
                    cost: 'Non-blocking',
                    detail: 'React hydrates <Feed> in yieldable work units (5 ms time-slices) without stalling other already-interactive regions.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Out-of-Order Streaming Without Waiting for Head-of-Line (HOL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Head-of-Line (HOL) blocking</strong> happens when one slow task stalls everything waiting
                      behind it. Because HTTP streams are append-only, React renders placeholders (<code>&lt;!--$?--&gt;&lt;template
                      id=&quot;B:0&quot;&gt;</code>) in order, then appends resolved boundaries at the bottom of the
                      document as soon as each <code>Promise</code> settles—even if Boundary #2 finishes before Boundary #1!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Crawler Trap: onShellReady vs. onAllReady
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Stream to human browsers on <code>onShellReady</code> for instant TTFB, but buffer until{' '}
                      <code>onAllReady</code> for legacy crawlers/bots that do not execute inline <code>$RC()</code>{' '}
                      swap scripts—or inspect HTTP status before flushing headers (once Chunk 1 flushes, HTTP status is
                      locked at <code>200 OK</code>!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four steps of the <code>SequenceDiagram</code> to see how React 18+ coordinates server
                streaming with client-side Selective Hydration:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (20 ms Shell Flush):</strong> <code>onShellReady</code> fires immediately without waiting
                  for the 420 ms recommendations query. The browser receives <code>&lt;NavMenu&gt;</code> plus a
                  placeholder <code>&lt;template id=&quot;B:0&quot;&gt;</code> and spinner, achieving a 20 ms{' '}
                  <strong>TTFB</strong>.
                </li>
                <li>
                  <strong>Step 2 (User Tap Priority Boost):</strong> When the user taps <code>&lt;NavMenu&gt;</code>{' '}
                  while <code>&lt;Feed&gt;</code> is still streaming, React intercepts the DOM click, yields between
                  hydration work units, and hydrates <code>&lt;NavMenu&gt;</code> first.
                </li>
                <li>
                  <strong>Step 3 (420 ms Out-of-Order Swap):</strong> Once the slow DB promise resolves, the server
                  appends <code>&lt;div hidden id=&quot;S:0&quot;&gt;...&lt;/div&gt;</code> and an inline script calling{' '}
                  <code>$RC(&quot;B:0&quot;,&quot;S:0&quot;)</code> (React Complete) to move the real HTML into place with
                  zero extra client fetches.
                </li>
                <li>
                  <strong>Step 4 (Yieldable Hydration):</strong> Client React hydrates <code>&lt;Feed&gt;</code> in ~5 ms
                  time-slices and replays any queued click without freezing already-interactive regions.
                </li>
              </ol>
              <Callout kind="pitfall" title="Streaming Commits HTTP Status Codes Early">
                Once Chunk 1 flushes <code>HTTP/2 200 OK</code> headers to the wire, a late-failing{' '}
                <code>&lt;Suspense&gt;</code> query cannot retroactively change the HTTP status to <code>404</code> or{' '}
                <code>500</code>! Critical route-level redirects and auth checks must resolve <em>inside</em> the shell
                before <code>onShellReady</code> flushes.
              </Callout>
            </>
          ),
          terms: ['renderToPipeableStream', 'Selective Hydration', 'Suspense Boundary', 'onShellReady vs. onAllReady'],
          references: [
            {
              label: 'New Suspense SSR Architecture in React 18',
              authors: 'Clark, A. & React Working Group',
              venue: 'github.com/reactwg/react-18 / react.dev',
              year: 2022,
            },
          ],
        },
        {
          id: 'hydration-mismatch-and-rsc',
          title: 'Internals: Hydration Mismatches, React Server Components (RSC) & Resumability',
          subtitle:
            'Why non-deterministic client renders trigger Error #418/#425—and how RSC and O(1) Resumability shrink the hydration tax',
          tag: 'Internals · Hydration & RSC',
          fragments: 2,
          takeaway:
            'Traditional hydration walks O(N) DOM nodes and requires matching server/client renders; React Server Components (RSC) strip server-only code from the JS bundle, while Resumability serializes handlers to skip startup walks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Representative Client JS Bundle & Main-Thread Hydration TBT (Lower is Faster)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Monolithic CSR (SPA)',
                    sublabel: 'Full app + markdown/date libs shipped to client',
                    value: 460,
                    displayValue: '460 KB JS · 310 ms TBT',
                    tone: 'danger',
                  },
                  {
                    label: 'Monolithic SSR',
                    sublabel: 'Fast FCP, synchronous full-tree hydration cost',
                    value: 420,
                    displayValue: '420 KB JS · 260 ms TBT',
                    tone: 'warn',
                  },
                  {
                    label: 'Streaming SSR + Lazy',
                    sublabel: 'Code-split Suspense chunks + Selective Hydration',
                    value: 190,
                    displayValue: '190 KB JS · 95 ms TBT',
                    tone: 'accent',
                  },
                  {
                    label: 'Streaming + RSC (0 KB Server)',
                    sublabel: 'Only interactive Client Components ship JS',
                    value: 78,
                    displayValue: '78 KB JS · 35 ms TBT',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative comparative scale for a content-heavy e-commerce/docs route: RSC keeps server-only parsers, third-party Software Development Kits (SDKs), and static subtrees at 0 KB client JS."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Hydration Mismatch Mechanics (#418 / #425)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      During hydration, React walks existing server DOM nodes and compares attributes/text against the
                      client’s first pass. Calling <code>Date.now()</code>, <code>Math.random()</code>, or reading{' '}
                      <code>window.innerWidth</code> during render produces mismatched text—forcing React to discard
                      the server subtree and re-render from scratch on the client!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. RSC Flight Payload vs. O(1) Resumability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>React Server Components (RSC)</strong> execute once on the server and stream a compact
                      <strong>Flight</strong> wire-format tree (serialized UI structure + client component references)—never
                      shipping Server Component JS or double-rendering them on the client. Even further,{' '}
                      <strong>Resumable</strong> frameworks (e.g., Qwik) serialize listener pointers into DOM attributes
                      (<code>on:click=&quot;chunk#fn&quot;</code>) so startup JS execution is <code>O(1)</code> until
                      the user actually interacts!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the four bars in the <code>MetricChart</code> above: moving from Monolithic CSR (460 KB JS / 310 ms{' '}
                <strong>TBT</strong>) to Streaming + <strong>RSC</strong> cuts client JS down to 78 KB and main-thread
                hydration TBT to 35 ms because server-only markdown parsers, database <strong>SDKs</strong>, and static
                markup stay completely off the browser bundle.
              </p>
              <p>
                <strong>Fixing Hydration Mismatches (#418 / #425):</strong> Hydration expects the client’s first render
                pass to match the server’s HTML tree node-for-node. Reading <code>Date.now()</code>,{' '}
                <code>Math.random()</code>, or <code>window.innerWidth</code> directly during render creates a mismatch,
                forcing React to throw away the server subtree and re-render from scratch. Instead, inject a tiny
                blocking theme script in <code>&lt;head&gt;</code> (for zero-flash dark mode) or defer client-only state
                into <code>useEffect</code> / <code>useSyncExternalStore</code> (which separates{' '}
                <code>getServerSnapshot</code> from <code>getSnapshot</code>).
              </p>
              <Callout kind="research" title="RSC vs. SSR Are Complementary, Not Mutually Exclusive">
                SSR generates initial <strong>HTML</strong> for fast FCP on document navigation; RSC streams a{' '}
                <strong>serialized UI tree (Flight protocol)</strong> that supports both initial SSR HTML generation and
                subsequent client-side SPA soft navigations without blowing away existing client component state!
              </Callout>
            </>
          ),
          terms: ['Hydration Mismatch', 'React Server Components (RSC)', 'Resumability', 'useSyncExternalStore'],
          references: [
            {
              label: 'Introducing Zero-Bundle-Size React Server Components',
              authors: 'Clark, A., Abramov, D., & Savvides, S.',
              venue: 'react.dev / React Blog',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-streaming-hydration',
          title: 'Diagnostic Check: Streaming SSR & Selective Hydration',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Streaming SSR unblocks shell FCP/TTFB immediately and Selective Hydration prioritizes user-clicked <Suspense> boundaries while slow boundaries stream in.',
          visual: (
            <CheckQuestion
              scenario="A checkout page wraps a 600 ms RecommendedAddons widget in Suspense, while CartControls renders in the outer shell (25 ms) via renderToPipeableStream. A user clicks Increment Quantity inside CartControls at t = 150 ms."
              prompt="What happens under React 18+ Streaming SSR + Selective Hydration?"
              options={[
                {
                  id: 'a',
                  label: 'Shell HTML already painted at 25 ms; Selective Hydration prioritizes <CartControls /> so the click executes before <RecommendedAddons /> arrives at 600 ms',
                  detail: 'Suspense boundaries decouple both HTML flushing and main-thread hydration priority.',
                },
                {
                  id: 'b',
                  label: 'React discards the server HTML and falls back to Client-Side Rendering because 150 ms precedes 600 ms',
                  detail: 'Clicking before all chunks finish triggers a hydration mismatch error (#418).',
                },
                {
                  id: 'c',
                  label: 'The HTTP response buffers on the server until t = 600 ms because HTTP/2 requires Content-Length',
                  detail: 'renderToPipeableStream waits for onAllReady before flushing any bytes.',
                },
                {
                  id: 'd',
                  label: 'React Server Components execute <CartControls /> on the server again over WebSocket to handle the click',
                  detail: 'Event handlers on client components require a server round-trip before running.',
                },
              ]}
              correctId="a"
              explanation="With renderToPipeableStream and onShellReady, the server flushes the outer shell (<CartControls /> + fallback spinner) at t = 25 ms. When the user clicks at t = 150 ms, React's Selective Hydration interrupts background hydration work and prioritizes the <CartControls /> subtree immediately, while <RecommendedAddons /> streams at t = 600 ms via an inline $RC() swap."
            />
          ),
          notes: (
            <>
              <p>
                Keep <code>&lt;Suspense&gt;</code> boundaries coarse enough to avoid pop-in{' '}
                <strong>Cumulative Layout Shift (CLS)</strong>—where late content jumps existing buttons downward—yet
                granular enough to isolate genuinely slow queries (recommendations, personalized pricing, reviews) from
                the instant shell.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'optimistic-ui-race-reconciliation-sota',
      number: '6.2.2',
      title: 'Optimistic UI, Stale-Request Races, Lab & Synthesis',
      depth: 'sota',
      summary:
        'Design race-free Optimistic User Interface (UI) mutations with snapshots and rollbacks, cancel stale read/write waterfalls with AbortController and monotonic epochs, experiment in the HttpCacheHydrationLab, and verify mastery.',
      prerequisites: ['Section 6.1.2 (Caching & Shielding)', 'Section 6.2.1 (Streaming SSR & Hydration)'],
      terms: [
        'Optimistic UI',
        'AbortController',
        'Stale-Request Race',
        'Monotonic Mutation Epoch',
      ],
      slides: [
        {
          id: 'optimistic-ui-state-machine',
          title: 'Optimistic UI & Mutation Lifecycle: Snapshot, Patch, Rollback & Settle',
          subtitle:
            'Tracing authoritative server cache vs. optimistic User Interface (UI) overlay across success and Application Programming Interface (API) failure paths',
          tag: 'SOTA · Optimistic State Machine',
          fragments: 2,
          takeaway:
            'Optimistic UI applies a reversible speculative patch immediately on user intent (0 ms perceived latency), snapshots prior state for exact rollback on error, and reconciles via server invalidation on settle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Optimistic Todo Toggle Lifecycle (TanStack Query / React useOptimistic Pattern)"
                columns={['Cache / UI Register', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: 'Steady State',
                    summary: 'Client query cache matches authoritative server state.',
                    state: {
                      'Server DB': '{ id: 7, done: false }',
                      'Query Cache': '{ id: 7, done: false }',
                      'Snapshot (prev)': 'null',
                      'In-flight Count': '0',
                      'Rendered UI': 'Unchecked [ ]',
                    },
                  },
                  {
                    label: '1. onMutate (Cancel + Snapshot + Patch)',
                    summary: 'User clicks checkbox: cancel in-flight GETs so stale reads cannot overwrite, save snapshot, apply optimistic patch.',
                    status: 'ok',
                    state: {
                      'Server DB': '{ id: 7, done: false } (PATCH pending)',
                      'Query Cache': '{ id: 7, done: true }',
                      'Snapshot (prev)': '{ id: 7, done: false }',
                      'In-flight Count': '1',
                      'Rendered UI': 'Checked [✓] (0 ms INP!)',
                    },
                  },
                  {
                    label: '2A. Alt Path: Network 500 → onError Rollback',
                    summary: 'If PATCH /todos/7 rejects, onError restores the exact snapshot before triggering final invalidation.',
                    status: 'fault',
                    state: {
                      'Server DB': '{ id: 7, done: false } (500 Error)',
                      'Query Cache': '{ id: 7, done: false }',
                      'Snapshot (prev)': 'Restored → cleared',
                      'In-flight Count': '0',
                      'Rendered UI': 'Reverted [ ] + Toast Error',
                    },
                  },
                  {
                    label: '2B. Happy Path: 200 OK → onSettled Reconcile',
                    summary: 'Server commits done: true; onSettled invalidates query only when no newer mutations remain in flight.',
                    status: 'ok',
                    state: {
                      'Server DB': '{ id: 7, done: true, rev: 12 }',
                      'Query Cache': '{ id: 7, done: true, rev: 12 }',
                      'Snapshot (prev)': 'Discarded',
                      'In-flight Count': '0',
                      'Rendered UI': 'Checked [✓] (Synced)',
                    },
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why cancelQueries() Comes First in onMutate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose a background <code>GET /todos</code> started 100 ms <em>before</em> the user clicked toggle,
                      and returns 50 ms <em>after</em> <code>onMutate</code> patched the cache. Without cancelling
                      in-flight reads first, that stale <code>GET</code> overwrites your optimistic{' '}
                      <code>done: true</code> back to <code>false</code>—causing a jarring UI flicker!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Ephemeral Overlay (useOptimistic) vs. Persistent Cache
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      React 19’s <code>useOptimistic</code> automatically discards the speculative overlay as soon as the
                      async transition settles, whereas TanStack Query mutates the normalized cache directly and therefore
                      requires explicit <code>onError</code> snapshot rollback + <code>onSettled</code> re-sync.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace every register across the four rows of the <code>StateTrace</code> table above:
              </p>
              <ol>
                <li>
                  <strong>Steady State:</strong> Server DB, client Query Cache, and UI all agree on{' '}
                  <code>done: false</code> with <code>In-flight Count = 0</code>.
                </li>
                <li>
                  <strong>1. onMutate:</strong> Immediately on click, the client cancels overlapping <code>GET</code>{' '}
                  queries, stores <code>Snapshot (prev) = &#123; id: 7, done: false &#125;</code>, increments{' '}
                  <code>In-flight Count</code> to <code>1</code>, and patches the UI to Checked <code>[✓]</code> inside
                  the immediate 16.6 ms frame (0 ms perceived <strong>INP</strong>!).
                </li>
                <li>
                  <strong>2A. Network 500 (Alt Path):</strong> If the <code>PATCH</code> fails, <code>onError</code>{' '}
                  restores the saved snapshot back to <code>[ ]</code> and notifies the user with a toast.
                </li>
                <li>
                  <strong>2B. 200 OK (Happy Path):</strong> On success, the snapshot is discarded and{' '}
                  <code>onSettled</code> reconciles against server revision <code>rev: 12</code> once no newer writes are
                  in flight.
                </li>
              </ol>
              <p>
                Compare the two ergonomics: React 19’s <code>useOptimistic</code> layers an ephemeral state overlay that
                automatically disappears when the transition settles, whereas TanStack Query edits a persistent cache and
                therefore needs explicit <code>onError</code> rollback and <code>onSettled</code> re-sync.
              </p>
            </>
          ),
          terms: ['Optimistic UI', 'User Interface (UI)', 'Application Programming Interface (API)', 'useOptimistic'],
          references: [
            {
              label: 'TanStack Query: Optimistic Updates & Concurrent Mutations',
              authors: 'Linsley, T. & TanStack Contributors',
              venue: 'tanstack.com/query/latest/docs',
              year: 2024,
            },
            {
              label: 'React Reference: useOptimistic',
              authors: 'React Core Team',
              venue: 'react.dev/reference/react/useOptimistic',
              year: 2024,
            },
          ],
        },
        {
          id: 'stale-request-race-reconciliation',
          title: 'SOTA Race Reconciliation: AbortController, Monotonic Epochs & Inflight Gates',
          subtitle:
            'Preventing out-of-order HTTP responses from resurrecting deleted state or rolling back newer optimistic writes',
          tag: 'SOTA · Concurrency Races',
          fragments: 2,
          takeaway:
            'Network responses arrive out of invocation order: guard reads with AbortController + request IDs, and guard concurrent optimistic writes with monotonic epochs and inflight-count invalidation gates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Pattern A: Stale Read Race (AbortController + Epoch)
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '0.55rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.72rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`// Prevents slow query "re" overwriting fast "react"
useEffect(() => {
  const controller = new AbortController();
  const reqId = ++latestReadRef.current;

  fetch(\`/api/search?q=\${encodeURIComponent(q)}\`, {
    signal: controller.signal,
  })
    .then((r) => r.json())
    .then((data) => {
      if (reqId === latestReadRef.current) setResults(data);
    })
    .catch((err) => {
      if (err.name !== 'AbortError') setError(err);
    });

  return () => controller.abort();
}, [q]);`}</code>
                  </pre>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Pattern B: Concurrent Optimistic Write Guard
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '0.55rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.72rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`// Prevents slow failed PATCH #1 rolling back PATCH #2
onMutate: async (nextName) => {
  await queryClient.cancelQueries({ queryKey: ['user'] });
  const epoch = ++mutationEpochRef.current;
  const prev = queryClient.getQueryData(['user']);
  queryClient.setQueryData(['user'], (u) => ({ ...u, name: nextName }));
  return { prev, epoch };
},
onError: (_err, _vars, ctx) => {
  if (ctx && ctx.epoch === mutationEpochRef.current) {
    queryClient.setQueryData(['user'], ctx.prev);
  }
},
onSettled: () => {
  // Only refetch when THIS was the last in-flight mutation!
  if (queryClient.isMutating({ mutationKey: ['user'] }) === 1) {
    queryClient.invalidateQueries({ queryKey: ['user'] });
  }
}`}</code>
                  </pre>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why AbortController Alone Is Not Enough for Writes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Aborting an idempotent <code>GET</code> safely saves bandwidth and prevents stale UI overwrites.
                      Never blindly abort an in-flight <code>POST</code>/<code>PATCH</code> after bytes left the socket:
                      the server may still commit it! Instead, serialize via server <code>If-Match</code> ETags or gate
                      client state with <strong>monotonic epoch</strong> numbers (incrementing request generation counters—1,
                      2, 3…—that discard late responses from superseded generations).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Gate invalidateQueries() on isMutating() === 1
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If Mutation #1 finishes while Mutation #2 is still crossing the wire, immediately running{' '}
                      <code>invalidateQueries()</code> fires a <code>GET</code> that reads the server <em>before</em>{' '}
                      Mutation #2 lands—clobbering #2’s optimistic UI! Defer invalidation until the last concurrent
                      mutation settles.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both concurrency guards line-by-line:
              </p>
              <ol>
                <li>
                  <strong>Pattern A (Stale Read Guard):</strong> Each keystroke increments <code>latestReadRef.current</code>{' '}
                  and creates an <code>AbortController</code>. When <code>q</code> changes, the cleanup function aborts
                  the older fetch (ignoring expected <code>AbortError</code> rejections), and <code>reqId ===
                  latestReadRef.current</code> guarantees that even an un-aborted slow response for <code>&quot;re&quot;</code>{' '}
                  can never overwrite newer results for <code>&quot;react&quot;</code>.
                </li>
                <li>
                  <strong>Pattern B (Concurrent Optimistic Write Guard):</strong> Every mutation increments{' '}
                  <code>mutationEpochRef.current</code> in <code>onMutate</code>. In <code>onError</code>, rollback runs{' '}
                  <em>only</em> if <code>ctx.epoch === mutationEpochRef.current</code> (so a slow failed Mutation #1
                  cannot wipe out a newer Mutation #2). In <code>onSettled</code>, <code>invalidateQueries</code> fires
                  only when <code>isMutating() === 1</code>—meaning this was the last in-flight write.
                </li>
              </ol>
              <Callout kind="pitfall" title="Double-Check Server Ordering Too">
                Client-side <code>mutationEpoch</code> guards protect the local cache, but HTTP/2 multiplexing does NOT
                guarantee servers process two concurrent <code>PATCH</code> streams in send order! For multi-field
                documents or counters, pair client optimistic epochs with server-side version numbers (
                <code>If-Match: &quot;rev-12&quot;</code> or idempotency keys) so stale network-delayed writes fail with{' '}
                <code>409 Conflict</code> / <code>412 Precondition Failed</code> instead of silently overwriting newer
                commits.
              </Callout>
            </>
          ),
          terms: ['AbortController', 'Monotonic Mutation Epoch', 'Idempotency / If-Match'],
          references: [
            {
              label: 'Query Cancellation & Concurrent Optimistic Updates',
              authors: 'Linsley, T. & TkDodo (Dorfmeister, D.)',
              venue: 'tanstack.com/query / tkdodo.eu',
              year: 2024,
            },
            {
              label: 'MDN: AbortController Web API',
              authors: 'MDN Web Docs Contributors',
              venue: 'developer.mozilla.org',
              year: 2024,
            },
          ],
        },
        {
          id: 'http-cache-hydration-lab-slide',
          title: 'Interactive Lab: HTTP Caching, Origin Shield, Streaming SSR & Optimistic Races',
          subtitle:
            'Predict at Step 0, then trace SWR + Origin Shield collapsing, Vary key fragmentation, Streaming SSR Selective Hydration, and Optimistic rollback races',
          tag: 'Interactive Lab · POE Simulator',
          fragments: 0,
          takeaway:
            'SWR + Origin Shielding bound origin load to O(1), high-cardinality Vary headers destroy hit rates, Streaming SSR decouples TTFB from slow queries, and monotonic epochs stop stale optimistic rollbacks.',
          visual: <HttpCacheHydrationLab />,
          notes: (
            <>
              <p>
                Explore all four production scenarios using Predict → Observe → Explain (POE):
              </p>
              <ol>
                <li>
                  <strong>SWR &amp; Origin Shield:</strong> Watch 400 concurrent clients receive 14 ms stale hits while
                  Origin Shield coalesces 4 POP revalidations into 1 Origin DB query.
                </li>
                <li>
                  <strong>Vary Cache Explosion:</strong> Observe how <code>Vary: User-Agent</code> fragments 6 requests
                  for the exact same URL into 6 cache misses (0% hit ratio).
                </li>
                <li>
                  <strong>Streaming SSR + Selective Hydration:</strong> See the 25 ms shell paint and{' '}
                  <code>&lt;NavMenu&gt;</code> hydrate on user tap at 180 ms before the 420 ms slow DB chunk swaps in.
                </li>
                <li>
                  <strong>Optimistic UI Race:</strong> Trace how an unguarded slow failing mutation at t = 600 ms rolls
                  the UI back to stale <code>&quot;Alice&quot;</code> over a committed <code>&quot;Ada&quot;</code>.
                </li>
              </ol>
            </>
          ),
          terms: [
            'stale-while-revalidate (SWR)',
            'Origin Shield',
            'Selective Hydration',
            'Stale-Request Race',
          ],
        },
        {
          id: 'check-optimistic-races',
          title: 'Diagnostic Check: Out-of-Order Optimistic Mutations',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Guard concurrent optimistic mutations with cancelQueries, monotonic mutation epochs on rollback, and inflight-gated invalidation.',
          visual: (
            <CheckQuestion
              scenario="Initial title is 'Draft'. A user types rapidly: Mutation #1 patches title='Draf' (saving ctx.prev='Draft'), stalls 800 ms, and rejects with HTTP 503. Mutation #2 patches title='Draft v2' (saving ctx.prev='Draf') and succeeds in 90 ms, leaving the server at 'Draft v2'. Both mutations run queryClient.setQueryData(key, ctx.prev) unconditionally inside onError."
              prompt="What bug occurs at t = 800 ms when Mutation #1 rejects?"
              options={[
                {
                  id: 'a',
                  label: 'TanStack Query automatically aborts the TCP socket of Mutation #1 when Mutation #2 starts',
                  detail: 'In-flight POST/PATCH mutations are auto-cancelled by default.',
                },
                {
                  id: 'b',
                  label: 'Nothing breaks because Mutation #2’s 200 OK already committed title="Draft v2" on the server and client',
                  detail: 'onError is skipped whenever a newer mutation has resolved.',
                },
                {
                  id: 'c',
                  label: 'Mutation #1’s late onError restores ctx.prev ("Draft") over the committed "Draft v2"—erasing the newer edit from the UI until a refetch occurs',
                  detail: 'Unconditional snapshot rollback reverts superseded state unless gated by a monotonic mutation epoch.',
                },
                {
                  id: 'd',
                  label: 'The browser throws a DOMException hydration mismatch error (#418)',
                  detail: 'Optimistic updates mutate the React Fiber tree outside hydration.',
                },
              ]}
              correctId="c"
              explanation="At t = 0, Mutation #1 captures ctx.prev = 'Draft' in its closure. At t = 90 ms, Mutation #2 commits 'Draft v2' on both server and UI. When Mutation #1 rejects at t = 800 ms, an unconditional onError rollback blindly overwrites 'Draft v2' with its stale snapshot 'Draft'—causing silent UI data loss! Guard onError with ctx.epoch === latestEpoch and gate invalidateQueries with isMutating() === 1."
            />
          ),
          notes: (
            <>
              <p>
                Notice also how <code>onMutate</code> snapshot chains can drift if M2 snapshots M1’s <em>unconfirmed</em>{' '}
                optimistic state! For multi-step concurrent writes, either disable/queue overlapping toggles on the same
                entity ID or reconcile purely against server-versioned responses once <code>isMutating === 0</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
