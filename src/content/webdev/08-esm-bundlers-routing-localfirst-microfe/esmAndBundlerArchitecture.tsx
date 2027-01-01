import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function ModuleTreeShakeOnRampSvg() {
  return (
    <svg
      viewBox="0 0 812 178"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 812, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable module example: math.js exports add and unusedHelper, app.js imports only add, and the bundler eliminates unusedHelper via tree-shaking"
    >
      <defs>
        <marker id="ts-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect
        x="8"
        y="8"
        width="796"
        height="162"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Worked Module Example: Splitting Code into ESM &amp; Tree-Shaking Unused Exports
      </text>

      {/* Box 1: math.js */}
      <rect x="20" y="42" width="230" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="135" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. math.js (2 Exports)
      </text>
      <rect x="32" y="72" width="206" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="135" y="93" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        export function add(a, b)
      </text>
      <rect x="32" y="114" width="206" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeDasharray="4 3" />
      <text x="135" y="135" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        export function unusedHelper()
      </text>

      <line x1="250" y1="99" x2="280" y2="99" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />

      {/* Box 2: app.js */}
      <rect x="286" y="42" width="220" height="114" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="396" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        2. app.js (Imports add Only)
      </text>
      <rect x="298" y="72" width="196" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="396" y="93" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        import &#123; add &#125; from &apos;./math.js&apos;
      </text>
      <rect x="298" y="114" width="196" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="396" y="135" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        console.log(add(2, 3));
      </text>

      <line x1="506" y1="99" x2="536" y2="99" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />

      {/* Box 3: bundle.js */}
      <rect x="542" y="42" width="250" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="667" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. Bundler Output (bundle.js)
      </text>
      <rect x="554" y="72" width="226" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="667" y="93" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Keeps: add(a, b) -&gt; shipped!
      </text>
      <rect x="554" y="114" width="226" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="667" y="135" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Drops: unusedHelper() (shaken)
      </text>
    </svg>
  );
}

function RoutingArchitecturesSvg() {
  const cols = [
    {
      title: '1. Classic MPA (Multi-Page)',
      sub: 'Full HTML Document / Nav',
      pros: 'Zero JS router; bfcache ready',
      cons: 'Re-evals CSS/JS unless prerender',
      tone: 'accent',
      x: 20,
    },
    {
      title: '2. Monolithic SPA (Single-Page)',
      sub: 'History API + 1.8 MB JS',
      pros: 'In-memory state preserved',
      cons: 'High TBT/INP; heap leaks',
      tone: 'danger',
      x: 282,
    },
    {
      title: '3. Route-Split ESM + Offline',
      sub: 'Navigation API + OPFS/SW',
      pros: 'Small critical JS + offline',
      cons: 'Guard chunk skew & waterfalls',
      tone: 'ok',
      x: 544,
    },
  ] as const;

  const toneMap = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 812 178"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 812, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Classic Multi-Page Application, Monolithic Single-Page Application, and Route-Split ESM with Navigation API and Local-First Offline Capability"
    >
      <rect
        x="8"
        y="8"
        width="796"
        height="162"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Navigation Models: Classic MPA vs. Monolithic SPA vs. Route-Split ESM + Local-First App
      </text>
      {cols.map((c) => {
        const p = toneMap[c.tone];
        return (
          <g key={c.title}>
            <rect x={c.x} y="42" width="248" height="114" rx="8" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
            <text x={c.x + 124} y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill={p.text}>
              {c.title}
            </text>
            <text x={c.x + 124} y="78" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {c.sub}
            </text>
            <rect x={c.x + 12} y="88" width="224" height="26" rx="4" fill="var(--bg-elevated)" stroke={p.stroke} />
            <text x={c.x + 124} y="105" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
              + {c.pros}
            </text>
            <rect x={c.x + 12} y="120" width="224" height="26" rx="4" fill="var(--bg-elevated)" stroke={p.stroke} />
            <text x={c.x + 124} y="137" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              - {c.cons}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ImportWaterfallVsPreloadSvg() {
  return (
    <svg
      viewBox="0 0 812 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 812, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 4-hop nested dynamic import waterfall versus flattened parallel download using link rel=modulepreload"
    >
      <rect
        x="8"
        y="8"
        width="796"
        height="176"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Nested Dynamic import() Waterfall (4 Sequential RTTs) vs. &lt;link rel=&quot;modulepreload&quot;&gt; (1 RTT)
      </text>

      {/* Waterfall */}
      <text x="24" y="54" fontSize="9" fontWeight="700" fill="var(--danger)">
        Serial Cascade (~405 ms):
      </text>
      <rect x="165" y="40" width="95" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="212.5" y="54" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        index.html
      </text>

      <rect x="264" y="40" width="110" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="319" y="54" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        entry.js (75ms)
      </text>

      <rect x="378" y="66" width="130" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="443" y="80" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        import(route.js) 90ms
      </text>

      <rect x="512" y="92" width="138" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="581" y="106" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        import(chart.js) 100ms
      </text>

      <rect x="654" y="92" width="132" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="720" y="106" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        fetch(/api) 80ms
      </text>

      <line x1="20" y1="124" x2="792" y2="124" stroke="var(--border)" strokeDasharray="4 4" />

      {/* Flattened */}
      <text x="24" y="150" fontSize="9" fontWeight="700" fill="var(--ok)">
        modulepreload (~240 ms):
      </text>
      <rect x="165" y="135" width="95" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="212.5" y="149" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        index.html
      </text>

      <rect x="264" y="135" width="210" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="369" y="149" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        entry + route + chart (parallel!)
      </text>

      <rect x="478" y="135" width="142" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="549" y="149" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        fetch(/api) early!
      </text>

      <rect x="624" y="135" width="162" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="705" y="149" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        -165 ms saved on LCP
      </text>
    </svg>
  );
}

const ESM_VS_CJS_STEPS = [
  {
    label: 'Module Instantiate (ESM)',
    summary:
      'Before any code executes, the JS engine links counter.js export slot "count" directly to main.js as a read-only live binding.',
    status: 'normal' as const,
    state: {
      'counter.js slot': 'count = 0 (mutable inside counter.js)',
      'ESM main.js import': '-> points to counter.js::count (0)',
      'CJS main.js require()': 'copied primitive value 0 at load time',
    },
  },
  {
    label: 'Mutator increment() runs',
    summary:
      'Calling increment() mutates the exported binding inside counter.js. Observe the divergence between ESM and CJS!',
    status: 'ok' as const,
    state: {
      'counter.js slot': 'count = 1',
      'ESM main.js import': '-> reads 1 immediately (live immutable view!)',
      'CJS main.js require()': 'still 0 (stale value snapshot!)',
    },
  },
  {
    label: 'Importer tries count = 99',
    summary:
      'ESM bindings are live AND read-only from the importer side: assigning to an imported binding throws TypeError.',
    status: 'fault' as const,
    state: {
      'counter.js slot': 'count = 1 (protected)',
      'ESM main.js import': 'TypeError: Assignment to constant variable',
      'CJS main.js require()': 'mutates local copy only (divergent state)',
    },
  },
];

const NAVIGATION_API_CODE = `// Modern SPA interception via Navigation API (no pushState monkey-patching)
window.navigation.addEventListener('navigate', (event) => {
  if (!event.canIntercept || event.hashChange || event.downloadRequest) return;

  const url = new URL(event.destination.url);
  if (url.origin !== location.origin) return;

  event.intercept({
    focusReset: 'after-transition',
    scroll: 'after-transition',
    async handler() {
      // event.signal aborts automatically if user clicks another link mid-flight!
      const [mod, data] = await Promise.all([
        import(\`/routes/\${routeChunkFor(url.pathname)}\`),
        fetch(\`/api/view\${url.pathname}\`, { signal: event.signal }).then(r => r.json()),
      ]);
      renderRoute(mod.default, data);
    },
  });
});`;

export const esmAndBundlerArchitectureTopic: Topic = {
  id: 'esm-bundlers-and-speculative-routing',
  number: '5.1',
  title: 'ES Modules, Tree-Shaking, Chunk Splitting & Speculative Navigation',
  summary:
    'Why monolithic bundles break Total Blocking Time (TBT) and Interaction to Next Paint (INP), SPA vs. MPA vs. offline Progressive Web Apps (PWAs), ECMAScript Module (ESM) live immutable bindings vs. CommonJS (CJS), static tree-shaking soundness, Rollup/Vite/Rspack chunk splitting, Navigation API, Speculation Rules prefetch/prerender, and 2024–2026 Rust bundlers + View Transitions.',
  status: 'ready',
  sections: [
    {
      id: 'monolithic-bundles-esm-and-routing',
      number: '5.1.1',
      title: 'Monolithic Bundles vs. ESM Live Bindings & Client Routing',
      depth: 'concept',
      summary:
        'Why modules and bundlers exist, quantifying why monolithic JavaScript bundles blow up Total Blocking Time (TBT) and Interaction to Next Paint (INP), comparing SPA, MPA, and offline-capable apps, and contrasting ESM live bindings with CommonJS and tree-shaking soundness.',
      prerequisites: [
        'Chapter 3 (JS Execution Contexts & Reactivity)',
        'Chapter 4 (Event Loop, V8 JIT & Core Web Vitals)',
      ],
      terms: [
        'ECMAScript Modules (ESM)',
        'Live Immutable Binding',
        'Tree-Shaking',
        'sideEffects Flag',
        'Import Maps',
      ],
      slides: [
        {
          id: 'why-modules-and-bundlers-exist',
          title: 'Why Modules and Bundlers Exist: From 2 MB Scripts to On-Demand Code',
          subtitle:
            'Everyday motivation, a hand-traceable dead-code removal example, and an on-canvas vocabulary primer for Chapter 5',
          tag: 'On-Ramp · Core Vocabulary',
          fragments: 2,
          takeaway:
            'Shipping one giant JavaScript bundle freezes mobile page startup for over a second; splitting code into ECMAScript Modules lets bundlers eliminate unused exports and defer non-critical routes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ModuleTreeShakeOnRampSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Shipping One 2 MB Bundle Freezes Startup
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Imagine opening a shopping app to read one product description, yet your phone must first download,
                    parse, compile, and initialize code for the Admin Console, PDF exporter, and 40 chart types you
                    never opened. Splitting code into small files called <strong>modules</strong> lets a{' '}
                    <strong>bundler</strong> (like Vite, Rollup, or Rspack) trace imports, drop unused functions (
                    <strong>tree-shaking</strong>), and load heavy features only when navigated to.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Vocabulary Primer A: Modules &amp; Metrics
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.76rem', gap: '0.28rem' }}>
                      <div>
                        <strong>ECMAScript Modules (ESM):</strong> Standard JS <code>import</code>/<code>export</code>{' '}
                        syntax forming a static dependency graph before execution.
                      </div>
                      <div>
                        <strong>CommonJS (CJS):</strong> Legacy Node <code>require()</code> system resolved dynamically
                        at runtime.
                      </div>
                      <div>
                        <strong>Abstract Syntax Tree (AST):</strong> Tree structure parsed from source text so engines
                        and bundlers can analyze or transform code.
                      </div>
                      <div>
                        <strong>Total Blocking Time (TBT):</strong> Sum of Main Thread blocking time (&gt; 50 ms chunks)
                        during page load.
                      </div>
                      <div>
                        <strong>Interaction to Next Paint (INP):</strong> Delay from tap/click/key press until the next
                        visual frame paints.
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Vocabulary Primer B: Rendering, Storage &amp; Routing
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.76rem', gap: '0.28rem' }}>
                      <div>
                        <strong>Largest Contentful Paint (LCP):</strong> Time until the largest visible hero image or
                        text block renders.
                      </div>
                      <div>
                        <strong>Back/Forward Cache (bfcache):</strong> In-memory snapshot enabling instant Browser
                        Back/Forward restores.
                      </div>
                      <div>
                        <strong>Service Worker (SW):</strong> Background browser thread intercepting network fetches and
                        managing offline caches.
                      </div>
                      <div>
                        <strong>Origin Private File System (OPFS):</strong> Fast, sandboxed per-origin file storage
                        inside the browser.
                      </div>
                      <div>
                        <strong>Navigation API:</strong> Modern <code>window.navigation</code> standard for clean
                        client-side route interception.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before diving into V8 parser timings and routing protocols, trace the simple diagram at the top from left
                to right. Box 1 shows <code>math.js</code> exporting two functions: <code>add(a, b)</code> and{' '}
                <code>unusedHelper()</code>. Box 2 shows <code>app.js</code> importing only <code>add</code>. Because
                ESM <code>import</code> statements sit statically at the top of the file, the bundler knows with 100%
                certainty before running a single line that nothing ever references <code>unusedHelper</code>, so Box 3 (
                <code>bundle.js</code>) ships only <code>add</code> and drops <code>unusedHelper</code>—a process
                called <strong>tree-shaking</strong>.
              </p>
              <p>
                Step 1 explains why this matters on real devices: a monolithic 2 MB script forces the Main Thread to
                parse and initialize every route upfront, freezing taps while the user stares at a static screen. Step 2
                introduces the ten terms used throughout Topic 5.1 and Topic 5.2—scan both columns once so acronyms like{' '}
                <strong>TBT</strong>, <strong>INP</strong>, <strong>LCP</strong>, <strong>bfcache</strong>,{' '}
                <strong>SW</strong>, and <strong>OPFS</strong> feel completely concrete as we trace real architectures
                next.
              </p>
            </>
          ),
          terms: ['ECMAScript Modules (ESM)', 'Tree-Shaking'],
        },
        {
          id: 'monolithic-js-tbt-inp-routing',
          title: 'Why Monolithic JS Bundles Break TBT/INP & Routing Trade-Offs',
          subtitle:
            'Tracing Main Thread parse, compile, and top-level evaluation cost across Single-Page Apps (SPAs), Multi-Page Apps (MPAs), and offline-capable apps',
          tag: 'Concept · Bundle Cost & Routing',
          fragments: 2,
          takeaway:
            'A 1.8 MB monolithic bundle burns ~1.1 s on mid-tier mobile CPUs before a single tap executes; route-splitting ESM shrinks critical Main Thread work into sub-100 ms budgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RoutingArchitecturesSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Worked Cost: 1.8 MB Monolith on Mid-Tier Android
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even gzipped to <code>520 KB</code> over the wire, V8 still decompresses and parses the full{' '}
                      <code>1.8 MB</code> source into a <code>UTF-16</code> (2-byte-per-code-unit) Abstract Syntax Tree (
                      <strong>AST</strong>, ~<code>640 ms</code>) plus runs top-level module initialization (~
                      <code>460 ms</code>) = <code>1,100 ms</code> single Long Task! Total Blocking Time (
                      <strong>TBT</strong>, blocking time over 50 ms) jumps to <code>1,050 ms</code> and early taps
                      stall Interaction to Next Paint (<strong>INP &gt; 500 ms</strong>). Splitting to a{' '}
                      <code>140 KB</code> critical chunk keeps startup under <code>95 ms</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SPA vs. MPA vs. Offline-Capable PWAs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Single-Page Applications (SPAs)</strong> preserve in-memory audio/canvas/scroll state
                      across routes but must manually manage focus, scroll, abort signals, and memory leaks.{' '}
                      <strong>Multi-Page Applications (MPAs)</strong> reset the JS heap every navigation (zero leak
                      accumulation, native Back/Forward Cache or <strong>bfcache</strong>).{' '}
                      <strong>Offline-capable Progressive Web Apps (PWAs)</strong> pair Service Workers (
                      <strong>SW</strong>) with Origin Private File System (<strong>OPFS</strong>) storage so shells
                      work even offline.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three columns of the diagram above from left to right. Column 1 (
                <strong>Classic MPA</strong>) loads a fresh HTML document per click: it needs zero client routing
                JavaScript and plays nicely with <strong>bfcache</strong> (so Back/Forward is instant), though cold
                navigations re-evaluate CSS and JS unless prerendered. Column 2 (<strong>Monolithic SPA</strong>) keeps
                in-memory state alive across route transitions, but ships all routes upfront in one 1.8 MB script—causing
                severe TBT/INP stalls and gradual memory leaks over long sessions. Column 3 (
                <strong>Route-Split ESM + Offline</strong>) combines small per-route chunks with the{' '}
                <strong>Navigation API</strong> and <strong>OPFS/SW</strong> caching, giving fast startup without
                losing offline resilience.
              </p>
              <p>
                Look closely at the red cost box on the left: gzip/Brotli compression only shrinks network bytes (1.8 MB
                down to 520 KB). Once decompressed, V8&apos;s parser must still build the <code>UTF-16</code> AST and
                execute top-level module code for every feature inside that bundle—creating a 1,100 ms Long Task (1,050 ms
                of TBT above the 50 ms budget). Splitting down to a 140 KB critical entry chunk brings initial execution
                under 95 ms.
              </p>
            </>
          ),
          terms: ['ECMAScript Modules (ESM)', 'Tree-Shaking'],
        },
        {
          id: 'esm-live-bindings-vs-cjs',
          title: 'ECMAScript Modules (ESM) Live Immutable Bindings vs. CommonJS',
          subtitle:
            'Why ECMA-262 §16.2 links exported memory slots across modules rather than copying values at require() time',
          tag: 'Foundations · Module Semantics',
          fragments: 2,
          takeaway:
            'ESM imports are live, read-only references to the exporter’s lexical environment slot, initialized statically during Parse -> Instantiate -> Evaluate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Live Binding Trace: ESM import { count } vs. CommonJS const { count } = require()"
                columns={['Binding / Context', 'Observed Value', 'State Change']}
                steps={ESM_VS_CJS_STEPS}
              />
              <Fragment index={1} focusMode="highlight">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      CommonJS (CJS): Dynamic Runtime Value Copy
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Node&apos;s legacy <code>require(&apos;./counter&apos;)</code>, imports resolve dynamically at
                      runtime (even inside <code>if</code> branches) and execute synchronously. Destructuring{' '}
                      <code>const &#123; count &#125; = require(...)</code> copies the primitive value <code>0</code>{' '}
                      into a local variable—so later updates inside <code>counter.js</code> leave callers holding a stale
                      snapshot, and dynamic lookups block static dead-code pruning.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      ECMAScript Modules (ESM): Static Live Read-Only Slot
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Static <code>import &#123; count &#125; from &apos;./counter.js&apos;</code> is parsed before any
                      code runs, forming a static dependency <strong>Directed Acyclic Graph (DAG)</strong> (or tracked
                      cycle). The engine links <code>count</code> directly to <code>counter.js</code>&apos;s memory
                      slot: readers always see live updates, yet assigning <code>count = 99</code> in the importer
                      throws a <code>TypeError</code>.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="invariant" title="3-Phase ESM Loader Lifecycle (ECMA-262 §16.2)">
                  <ol style={{ margin: '0.25rem 0 0', paddingLeft: '1.2rem', fontSize: '0.82rem' }}>
                    <li>
                      <strong>Parse &amp; Fetch Graph:</strong> Static <code>import</code> / <code>export</code>{' '}
                      declarations are parsed <em>before execution</em>—allowing parallel discovery of the full module
                      Directed Acyclic Graph (DAG).
                    </li>
                    <li>
                      <strong>Instantiate:</strong> Engine allocates Lexical Environment slots in memory and wires every{' '}
                      <code>import</code> binding directly to its exporter&apos;s slot (enabling deterministic hoisted
                      function circular imports).
                    </li>
                    <li>
                      <strong>Evaluate:</strong> Post-order depth-first execution populates values; uninitialized{' '}
                      <code>let</code>/<code>const</code> accessed across cycles throw a Temporal Dead Zone (TDZ){' '}
                      <code>ReferenceError</code>.
                    </li>
                  </ol>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the three states in the <code>StateTrace</code> table above to see ESM and CommonJS diverge
                in real time. In Step 1 (<strong>Module Instantiate</strong>), both ESM and CJS start with{' '}
                <code>count = 0</code>, but ESM wires a pointer to <code>counter.js::count</code> while CJS copies the
                number <code>0</code> into <code>main.js</code>. In Step 2 (<strong>Mutator increment() runs</strong>),{' '}
                <code>counter.js</code> updates <code>count</code> to <code>1</code>: ESM immediately observes{' '}
                <code>1</code> through the live link, whereas CJS is stuck reading its stale snapshot <code>0</code>. In
                Step 3 (<strong>Importer tries count = 99</strong>), ESM enforces read-only protection from the importer
                side by throwing <code>TypeError</code>, preventing callers from corrupting another module&apos;s state.
              </p>
              <p>
                Next, examine the two comparison boxes and the 3-phase Callout below. Because ESM separates{' '}
                <strong>Parse</strong>, <strong>Instantiate</strong>, and <strong>Evaluate</strong>, browsers and
                bundlers can map out the entire module graph before executing a single line—which is why static
                tree-shaking works cleanly on ESM but breaks on dynamic CJS <code>require()</code>.
              </p>
            </>
          ),
          terms: ['Live Immutable Binding', 'ECMAScript Modules (ESM)'],
          references: [
            {
              label: 'ECMAScript Language Specification (ECMA-262) §16.2 Modules',
              authors: 'TC39',
              venue: 'tc39.es/ecma262',
              year: 2025,
            },
          ],
        },
        {
          id: 'tree-shaking-soundness-and-importmaps',
          title: 'Static Tree-Shaking Soundness, Side Effects & Browser Module-Map Caches',
          subtitle:
            'Why Rice’s Theorem makes dead-code elimination conservative without purity hints—and why unhashed Import Maps cause cache-busting cascades',
          tag: 'Foundations · Soundness & Caching',
          fragments: 2,
          takeaway:
            'Sound tree-shaking drops an unused export only when the module and call expressions are proven side-effect free ("sideEffects": false / /*#__PURE__*/); browser import maps concentrate cache invalidation in the HTML shell.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Tree-Shaking Soundness Condition & Import Map Cache Coupling"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Static Reachability & Rice’s Theorem Boundary',
                    tex: String.raw`\text{Drop}(m, e) \iff e \notin \text{Reachable}(G_{\text{ESM}}) \;\land\; \text{Effects}(m) = \emptyset`,
                    note: 'Rice’s Theorem states that any non-trivial semantic property of an arbitrary program—such as whether a function mutates global state—cannot be decided statically in general. Bundlers must retain top-level calls unless package.json sets "sideEffects": false or a call site is marked pure, e.g.: const X = /*#__PURE__*/ createStore();',
                  },
                  {
                    label: 'Browser Module-Map Cache-Busting Cascade',
                    tex: String.raw`\text{URL}(\texttt{"react"}) \xrightarrow{\text{importmap}} \texttt{/assets/react.a8f3c.js} \implies \Delta(\text{leaf}) \implies \Delta(\text{importmap in HTML})`,
                    note: 'Native browser ESM without an import map cascades hash changes upward through every parent importer. An inline <script type="importmap"> centralizes the hash mapping, making the HTML document itself the uncacheable (no-cache) atomic manifest!',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Barrel-File &amp; CJS Deopt Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Importing <code>import &#123; Button &#125; from &apos;@acme/ui&apos;</code> via a barrel{' '}
                      <code>index.ts</code> forces bundlers to parse all 120 re-exported files unless{' '}
                      <code>sideEffects: false</code> is set—and a single CommonJS (CJS) <code>require()</code>{' '}
                      dependency blocks static export pruning across that subtree. Call sites with factory functions need{' '}
                      <code>const X = /*#__PURE__*/ createStore();</code> so bundlers know dropping unused{' '}
                      <code>X</code> is safe.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Browser Module Map Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Per HTML spec, a document&apos;s resolved module map caches specifier → module record for the
                      lifetime of the Realm: importing the same URL twice never re-executes top-level code, and{' '}
                      <code>integrity</code> hashes inside <code>importmap</code> enforce Subresource Integrity (
                      <strong>SRI</strong>) cryptographic verification without polluting import specifiers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Reveal both steps of the <code>Derivation</code> widget above carefully. Step 1 writes down the exact
                logical condition for tree-shaking: a bundler can safely drop export <code>e</code> from module{' '}
                <code>m</code> only if <code>e</code> is unreachable in the static ESM graph <em>and</em> module{' '}
                <code>m</code> has zero top-level side effects. By <strong>Rice&apos;s Theorem</strong>, no static
                analyzer can prove in general whether an arbitrary function mutates <code>window</code> or registers a
                plugin—so without <code>&quot;sideEffects&quot;: false</code> in <code>package.json</code> (or{' '}
                <code>/*#__PURE__*/</code> right before a call like <code>const X = /*#__PURE__*/ createStore();</code>
                ), the bundler must play it safe and keep the code.
              </p>
              <p>
                Step 2 shows why native browser ESM without a bundler creates a cache-busting cascade: if a leaf file
                changes hash, every file importing it changes hash too unless an inline{' '}
                <code>&lt;script type=&quot;importmap&quot;&gt;</code> redirects bare specifiers to hashed URLs. Below,
                Panel 1 warns about barrel <code>index.ts</code> files (use <code>&quot;sideEffects&quot;: [&quot;*.css&quot;]</code>{' '}
                for UI kits so unused JS is dropped while CSS imports for used components stay!), and Panel 2 highlights
                how <code>importmap</code> also supports <code>integrity</code> hashes for Subresource Integrity (SRI).
              </p>
            </>
          ),
          terms: ['Tree-Shaking', 'sideEffects Flag', 'Import Maps'],
        },
        {
          id: 'check-esm-tree-shaking',
          title: 'Diagnostic Check: ESM Live Bindings & Tree-Shaking Soundness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Bundlers only elide unreferenced ESM modules when "sideEffects": false (or /*#__PURE__*/) guarantees no observable top-level global mutation.',
          visual: (
            <CheckQuestion
              scenario="A team switches a 400-icon library from CommonJS (CJS) to ECMAScript Modules (ESM: export { IconA, IconB, ... }), and imports only { IconA }. Yet their Rollup production bundle still includes initialization code from 150 unused icon files because each icon file runs registerIconMetadata(...) at module top level."
              prompt="Why did ESM static imports fail to tree-shake those 150 unused icon files, and what is the sound fix?"
              options={[
                {
                  id: 'a',
                  label: 'ESM bindings are mutable snapshots, so Rollup keeps all exports in case IconA mutates IconB',
                  detail: 'Live bindings prevent static reachability analysis.',
                },
                {
                  id: 'b',
                  label: 'Top-level registerIconMetadata() calls have potential side effects; mark the package "sideEffects": false (or annotate calls /*#__PURE__*/) only after removing or deferring global registration',
                  detail: 'Sound tree-shaking cannot discard observable top-level side effects without a purity guarantee.',
                },
                {
                  id: 'c',
                  label: 'Add an HTML <script type="importmap"> entry; browsers skip downloading files whose exports are unused',
                  detail: 'Import maps automatically tree-shake unused symbols over HTTP.',
                },
                {
                  id: 'd',
                  label: 'Convert the exports back to module.exports = { IconA, IconB } so V8 shakes them at runtime',
                  detail: 'CommonJS supports finer static dead-code elimination than ESM.',
                },
              ]}
              correctId="b"
              explanation='Even with static ESM syntax, a bundler must remain sound: top-level function calls like registerIconMetadata(...) could mutate global registries or DOM state. Unless the call is annotated /*#__PURE__*/ or the package removes side-effecting top-level registrations and sets "sideEffects": false, Rollup/Rspack must preserve those modules.'
            />
          ),
          notes: (
            <>
              <p>
                Read the scenario slowly and test your mental model from the previous slide before clicking an answer.
                Notice the trap: teams often assume that simply converting syntax from CommonJS <code>require()</code>{' '}
                to ESM <code>export</code> automatically eliminates unused files. In reality, static ESM syntax only
                solves <em>reachability</em>; it does not prove <em>purity</em>.
              </p>
              <p>
                Because every icon module invokes <code>registerIconMetadata(...)</code> at top level, Rollup must
                assume that importing from the package could rely on that global side effect (Rice&apos;s Theorem!).
                Option B gives the two-part sound fix: remove or lazily defer global side effects, and then declare{' '}
                <code>&quot;sideEffects&quot;: false</code> (or mark pure factory calls with{' '}
                <code>/*#__PURE__*/</code>). In production, inspect bundle analyzer output (such as{' '}
                <code>rollup-plugin-visualizer</code> or Rsdoctor) whenever unexpected modules remain—90% of the time it
                is either missing <code>sideEffects: false</code> or a transitive CommonJS dependency.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chunk-splitting-navigation-speculation',
      number: '5.1.2',
      title: 'Chunk Splitting, Navigation API, Speculation Rules & Waterfalls',
      depth: 'mechanism',
      summary:
        'Rollup/Vite/Rspack chunk splitting, preventing nested dynamic import() waterfalls, intercepting client routes cleanly with the Navigation API, and accelerating page transitions with <script type="speculationrules"> prefetch/prerender without auth or cache-state bugs.',
      prerequisites: ['Section 5.1.1 (ESM Live Bindings & Tree-Shaking)'],
      terms: [
        'Chunk Splitting',
        'modulepreload',
        'Navigation API',
        'Speculation Rules',
        'Sec-Purpose Header',
      ],
      slides: [
        {
          id: 'chunk-splitting-and-import-waterfalls',
          title: 'Bundler Chunk Splitting & The Nested Dynamic import() Waterfall',
          subtitle:
            'Balancing cache granularity across entry, shared vendor, and route chunks against serial discovery Round-Trip Times (RTTs)',
          tag: 'Mechanism · Chunk Graphs',
          fragments: 2,
          takeaway:
            'Over-splitting creates multi-hop dynamic import() waterfalls (1 Round-Trip Time per depth level); <link rel="modulepreload"> flattens known subtrees back to 1 RTT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ImportWaterfallVsPreloadSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Rollup / Vite / Rspack Split Strategy
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Bundlers partition the module graph into: (1) <strong>Entry chunk</strong> (boot + router), (2){' '}
                      <strong>Shared framework chunk</strong> (stable content hash via <code>manualChunks</code> /{' '}
                      <code>splitChunks</code> so app deploys don&apos;t bust React cache), and (3){' '}
                      <strong>Async route chunks</strong> loaded on demand via <code>import(&apos;./Route&apos;)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      HTTP/2 Multiplexing Still Waits on Serial Discovery
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>HTTP/2 multiplexing</strong> removes HTTP/1.1&apos;s 6-connection-per-origin cap by
                      sharing one TCP stream across many files—yet it still cannot fetch a nested <code>import()</code>{' '}
                      until the parent JS downloads and executes! Over-splitting into 80 tiny <code>2 KB</code> chunks
                      also hurts Brotli compression. Target <code>~30–100 KB</code> route chunks and emit{' '}
                      <code>&lt;link rel=&quot;modulepreload&quot;&gt;</code> so transitive chunks download in 1{' '}
                      <strong>Round-Trip Time (RTT)</strong>, cutting <strong>Largest Contentful Paint (LCP)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the top and bottom timelines in the waterfall diagram above. In the top{' '}
                <strong>Serial Cascade</strong> (~405 ms), <code>index.html</code> discovers <code>entry.js</code> (75
                ms), which only discovers <code>import(route.js)</code> (90 ms) after executing, which in turn discovers{' '}
                <code>import(chart.js)</code> (100 ms) before <code>fetch(/api)</code> (80 ms) even begins. Every level
                of nesting burns another full network Round-Trip Time (RTT) plus Main Thread parse/evaluation time!
              </p>
              <p>
                Now look at the bottom <strong>modulepreload</strong> lane (~240 ms): by placing{' '}
                <code>&lt;link rel=&quot;modulepreload&quot;&gt;</code> hints in the HTML (or letting Vite&apos;s{' '}
                <code>__vitePreload</code> helper inject them when a route starts loading), the browser downloads and
                pre-parses <code>entry.js</code>, <code>route.js</code>, and <code>chart.js</code> in parallel over
                HTTP/2 multiplexing—saving 165 ms directly on Largest Contentful Paint (LCP). Remember Panel 1 and Panel
                2&apos;s balance: keep stable vendor code in a shared chunk, aim for 30–100 KB route chunks so Brotli
                dictionaries stay effective, and never rely on HTTP/2 alone to cure discovery waterfalls.
              </p>
            </>
          ),
          terms: ['Chunk Splitting', 'modulepreload'],
        },
        {
          id: 'navigation-api-client-routing',
          title: 'Navigation API: Replacing Brittle History API Hacks',
          subtitle:
            'Unified interception of link clicks, form submissions, and browser Back/Forward via NavigateEvent.intercept() and AbortSignal',
          tag: 'Mechanism · Client Routing',
          fragments: 1,
          takeaway:
            'window.navigation unifies pushState, link clicks, and back/forward into one cancellable NavigateEvent with automatic focusReset and scroll restoration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Navigation API Intercept Pattern"
                filename="router.ts"
                language="c"
                code={NAVIGATION_API_CODE}
                steps={[
                  {
                    title: 'Single Unified Listener',
                    lines: [2, 3, 4],
                    tag: 'Navigation API',
                    explanation:
                      'Unlike history.pushState (which does not fire popstate) and window.popstate (which misses link clicks), the "navigate" event fires for EVERY same-document and cross-document navigation—filtering out downloads, hash jumps, and non-interceptable requests.',
                  },
                  {
                    title: 'Same-Origin Guard & Interception',
                    lines: [6, 7, 9, 10, 11],
                    tag: 'Focus & Scroll',
                    explanation:
                      'Calling event.intercept() converts a standard navigation into an SPA transition while letting the browser handle aria focusReset and scroll restoration automatically after the promise resolves.',
                  },
                  {
                    title: 'Parallel Route + Data + AbortSignal',
                    lines: [12, 13, 14, 15, 16, 17],
                    tag: 'No Waterfalls',
                    explanation:
                      'Code chunk import() and API fetch() launch in parallel, and event.signal automatically aborts stale in-flight fetches if the user rapidly clicks a different link or hits Back!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="History API vs. Navigation API">
                  <code>window.navigation.entries()</code> also exposes the full session history stack for the current
                  origin—allowing SPAs to inspect whether Back goes to a known route instead of guessing with fragile
                  global counters!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through all three highlighted steps in <code>router.ts</code> above to see why the{' '}
                <strong>Navigation API</strong> (<code>window.navigation</code>) replaces legacy{' '}
                <code>history.pushState</code> and <code>window.popstate</code> workarounds. In Step 1 (lines 2–4), a
                single <code>navigate</code> listener catches every link click, form submission, programmatic call, and
                Back/Forward button press, returning early for hash-only jumps, downloads, or non-interceptable requests.
              </p>
              <p>
                In Step 2 (lines 6–11), after verifying same-origin, <code>event.intercept(&#123; ... &#125;)</code>{' '}
                tells the browser to hand navigation over to your async handler while keeping native accessibility{' '}
                <code>focusReset</code> and scroll restoration intact once the transition finishes. In Step 3 (lines
                12–17), <code>Promise.all</code> starts downloading both the route JS chunk and the JSON API payload in
                parallel—avoiding a fetch-after-render waterfall—while passing <code>signal: event.signal</code>{' '}
                automatically cancels a slow 500 ms Route A request if the user immediately clicks fast Route B.
              </p>
            </>
          ),
          terms: ['Navigation API'],
          references: [
            {
              label: 'HTML Living Standard: Navigation API (window.navigation)',
              authors: 'WHATWG',
              venue: 'html.spec.whatwg.org/multipage/nav-history-apis.html',
              year: 2025,
            },
          ],
        },
        {
          id: 'speculation-rules-prefetch-prerender',
          title: '<script type="speculationrules">: Prefetch vs. Prerender & Cache-State Traps',
          subtitle:
            'Achieving near-instant MPA and hybrid navigations while guarding against side-effecting URLs and stale Service Worker / auth state',
          tag: 'Mechanism · Speculative Loading',
          fragments: 1,
          takeaway:
            'Speculation Rules prefetch downloads the response body while prerender executes the page in a hidden renderer; side-effecting URLs must be excluded and logout must clear the prefetch cache.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Speculation Rules ('moderate' eagerness) Lifecycle & Server Guard"
                actors={[
                  { id: 'user', label: 'User Pointer', sublabel: 'Hover / Pointerdown' },
                  { id: 'rules', label: 'Speculation Engine', sublabel: 'eagerness: moderate' },
                  { id: 'hidden', label: 'Hidden Renderer', sublabel: 'document.prerendering' },
                  { id: 'server', label: 'Origin / Edge', sublabel: 'Sec-Purpose Check' },
                ]}
                steps={[
                  {
                    from: 'user',
                    to: 'rules',
                    label: 'Hovers <a href="/product/42"> (>200ms)',
                    detail:
                      'Document rules match links via CSS selector and wait for hover/pointerdown under eagerness: "moderate" (saving bandwidth vs. "eager").',
                  },
                  {
                    from: 'rules',
                    to: 'server',
                    label: 'GET /product/42 (Sec-Purpose: prefetch;prerender)',
                    detail:
                      'Browser sends Sec-Purpose: prefetch;prerender so the server can reject non-idempotent routes (428/403) or skip analytics counters.',
                  },
                  {
                    from: 'server',
                    to: 'hidden',
                    label: '200 OK HTML -> Hidden DOM + JS eval',
                    detail:
                      'Prerender parses HTML/CSS, runs non-restricted JS, and defers camera/mic/autoplay until activation; document.prerendering === true.',
                    kind: 'return',
                  },
                  {
                    from: 'user',
                    to: 'hidden',
                    label: 'Click -> Instant Swap (~0–15 ms LCP)',
                    detail:
                      'Browser activates the hidden renderer into the foreground tab, fires prerenderingchange, and records activationStart in Navigation Timing.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Three Speculation & Cache-State Failure Modes">
                  <strong>(1) Side-Effecting GETs:</strong> Exclude <code>/logout</code>, cart mutations, or tracking
                  links via <code>where: &#123; not: &#123; href_matches: &quot;/logout*&quot; &#125; &#125;</code>.{' '}
                  <strong>(2) Stale Auth State:</strong> Prerendering before login/logout leaves stale personalized HTML;
                  emit <code>Clear-Site-Data: &quot;prefetchCache&quot;, &quot;prerenderCache&quot;</code> on auth
                  transitions! <strong>(3) Service Worker (SW) Skew:</strong> An older SW waiting to activate can serve
                  v1 chunks to newly prerendered v2 HTML unless the SW respects <code>Sec-Purpose</code> or caches
                  versioned manifests.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four message arrows in the <code>SequenceDiagram</code> from top to bottom. In Step 1, using{' '}
                <code>eagerness: &quot;moderate&quot;</code> tells the browser&apos;s Speculation Engine to wait until
                the user hovers over a link for ~200 ms (or presses <code>pointerdown</code>) rather than speculatively
                loading every link on page load. In Step 2, the browser fetches the target URL with header{' '}
                <code>Sec-Purpose: prefetch;prerender</code>, letting your origin server identify speculative traffic.
              </p>
              <p>
                In Step 3, <code>prerender</code> goes further than plain <code>prefetch</code>: it spins up a hidden
                background renderer, builds the DOM/CSS, and runs safe JavaScript while{' '}
                <code>document.prerendering === true</code> (pausing intrusive permissions like camera or autoplay). In
                Step 4, when the user actually clicks, the hidden page swaps in within ~0–15 ms LCP! Reveal the pitfall
                Callout below to lock in the three mandatory safety guards: exclude side-effecting URLs, emit{' '}
                <code>Clear-Site-Data</code> on login/logout, and wrap analytics in{' '}
                <code>document.addEventListener(&apos;prerenderingchange&apos;, ...)</code> so unclicked hovers never
                skew metrics.
              </p>
            </>
          ),
          terms: ['Speculation Rules', 'Sec-Purpose Header'],
          references: [
            {
              label: 'Prerender pages in Chrome for instant page navigations (Speculation Rules API)',
              authors: 'Tunnicliffe, B. & Chrome Developers',
              venue: 'developer.chrome.com/docs/web-platform/prerender-pages',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-speculation-and-waterfalls',
          title: 'Diagnostic Check: Nested Waterfalls & Speculation Cache Mismatch',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Flat modulepreload eliminates serial import() waterfalls, while where.not exclusions + Clear-Site-Data keep speculation caches safe across auth state changes.',
          visual: (
            <CheckQuestion
              scenario="An e-commerce Multi-Page Application (MPA) adds <script type='speculationrules'> with source: 'document', eagerness: 'moderate', and prerender across all links (/*). Two bugs hit production: (1) users hovering the Sign Out link (/logout) get signed out before clicking; (2) users logging in still see the cached logged-out /dashboard when clicking immediately."
              prompt="Which combination fixes BOTH speculation bugs cleanly while keeping fast navigations?"
              options={[
                {
                  id: 'a',
                  label: 'Set eagerness: "eager" so links prerender on page load before the user hovers Sign Out',
                  detail: 'Eager speculation avoids hover-triggered logout requests.',
                },
                {
                  id: 'b',
                  label: 'Switch from HTTP/2 multiplexing to HTTP/1.1 so browsers cap speculative connections at 6 per origin',
                  detail: 'Connection limits prevent speculation rules from running on auth endpoints.',
                },
                {
                  id: 'c',
                  label: 'Add <link rel="modulepreload" href="/logout"> to convert logout into an ESM module',
                  detail: 'modulepreload prevents GET requests from reaching the server.',
                },
                {
                  id: 'd',
                  label: 'Move logout to POST, exclude stateful paths via where.not.href_matches (and reject Sec-Purpose: prefetch/prerender on unsafe routes), and return Clear-Site-Data: "prefetchCache", "prerenderCache" on login/logout',
                  detail: 'Idempotent GET guarantees, URL exclusions, and explicit speculation cache clearing eliminate both side effects and stale auth state.',
                },
              ]}
              correctId="d"
              explanation='Speculative GETs must never trigger state mutations (move /logout to POST and exclude unsafe paths in where.not). In addition, auth state changes invalidate previously prefetched/prerendered documents, so login and logout responses should emit Clear-Site-Data: "prefetchCache", "prerenderCache".'
            />
          ),
          notes: (
            <>
              <p>
                Trace both production failures separately to rule out the distractors. Bug 1 happens because{' '}
                <code>/logout</code> was implemented as a state-mutating <code>GET</code> link—so hovering over it for
                200 ms fires a speculative <code>GET /logout</code> and signs the user out! Switching to{' '}
                <code>eager</code> (Option A) only makes the logout fire immediately on page load; HTTP/1.1&apos;s
                6-connection cap (Option B) merely queues requests rather than blocking unsafe routes; and{' '}
                <code>modulepreload</code> (Option C) still issues a GET request and expects JavaScript MIME types.
              </p>
              <p>
                Option D resolves both bugs cleanly: state mutations belong on <code>POST</code> (never speculative
                GETs), <code>where.not.href_matches</code> + server-side <code>Sec-Purpose</code> checks guard legacy
                routes, and <code>Clear-Site-Data: &quot;prefetchCache&quot;, &quot;prerenderCache&quot;</code> wipes
                stale pre-login pages. Also note that Chrome caps concurrent prerenders using a{' '}
                <strong>First-In, First-Out (FIFO)</strong> eviction queue (e.g., 10 eager or 2 moderate/conservative
                slots) to protect device RAM, so exclude low-value footer links to preserve slots for high-intent
                routes.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'rust-bundlers-and-view-transitions-sota',
      number: '5.1.3',
      title: '2024–2026 SOTA: Rolldown, Rspack & Speculative View Transitions',
      depth: 'sota',
      summary:
        'How Rust-native bundlers (Rolldown for Vite and Rspack for Webpack ecosystems) eliminate JS AST bottlenecks, and how Chrome Speculation Rules + Cross-Document View Transitions deliver SPA-grade transitions on Multi-Page Apps.',
      prerequisites: ['Section 5.1.2 (Chunk Splitting & Speculation Rules)'],
      terms: ['Rolldown', 'Rspack', 'Oxc Parser', 'Cross-Document View Transitions'],
      slides: [
        {
          id: 'rolldown-rspack-rust-bundlers',
          title: '2024–2026 Rust Bundlers: Rolldown (Vite) & Rspack (Webpack ABI)',
          subtitle:
            'Eliminating the dual esbuild + Rollup JS pipeline bottleneck with single-pass Rust AST parsing, parallel scope hoisting, and native plugin Application Binary Interface (ABI) hooks',
          tag: 'SOTA · Build Engines',
          fragments: 1,
          takeaway:
            'Rolldown and Rspack move AST parsing, symbol linking, and chunk codegen into parallel Rust (Oxc/SWC), cutting 10k-module cold builds by 5–12x while keeping Rollup/Webpack plugin ecosystems.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Illustrative Cold Production Build Time (10,000-Module Web App)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Legacy Webpack 5 (JS Terser/Babel)',
                    sublabel: 'Single-threaded JS AST + plugin overhead',
                    value: 42.0,
                    displayValue: '42.0 s',
                    tone: 'danger',
                  },
                  {
                    label: 'Vite 5 (esbuild dev + Rollup JS prod)',
                    sublabel: 'Two mismatched bundlers + JS Rollup AST',
                    value: 14.5,
                    displayValue: '14.5 s',
                    tone: 'warn',
                  },
                  {
                    label: 'Rspack 1.x (Rust + SWC compiler)',
                    sublabel: 'Webpack ABI + Module Federation 2.0 compatible',
                    value: 3.2,
                    displayValue: '3.2 s',
                    tone: 'accent',
                  },
                  {
                    label: 'Rolldown (Rust + Oxc for Vite)',
                    sublabel: 'Rollup-compatible unified dev/prod + scope hoisting',
                    value: 1.9,
                    displayValue: '1.9 s',
                    tone: 'ok',
                  },
                ]}
                footnote="Relative benchmark magnitudes illustrating Rust multi-threaded AST/codegen gains vs. JS bundlers; actual Continuous Integration (CI) timings depend on loader/plugin JS boundary crossings."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="Unifying Dev & Prod, Scope Hoisting & Avoiding FFI Bottlenecks">
                  Prior Vite versions used <strong>esbuild</strong> in dev and <strong>Rollup</strong> (JavaScript) in
                  prod—causing subtle dev/prod chunk differences. <strong>Rolldown</strong> (written in Rust on the{' '}
                  <strong>Oxc</strong> parser) and <strong>Rspack</strong> (built on <strong>SWC</strong>, the Speedy
                  Web Compiler) implement Rollup/Webpack&apos;s plugin <strong>Application Binary Interface (ABI)</strong>{' '}
                  and <strong>scope hoisting</strong> (concatenating modules into one scope to remove wrapper closures)
                  natively across threads. Rspack also natively supports <strong>Module Federation 2.0 (MF 2.0)</strong>,
                  a runtime sharing system letting independently deployed apps load shared libraries in the browser
                  (covered in Section 5.2.2). Both engines use native Rust hook filters so custom JS plugins avoid
                  expensive <strong>Foreign Function Interface (FFI)</strong> Rust↔V8 serialization on every file.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four bars in the <code>MetricChart</code> from top to bottom to see why JavaScript-based bundlers
                hit a ceiling on 10,000-module codebases. Legacy Webpack 5 runs single-threaded JavaScript parsing,
                Babel/Terser transforms, and plugin hooks, taking ~42 seconds. Vite 5 improved dev speed with esbuild,
                but still dropped back to single-threaded JavaScript Rollup for production builds (~14.5 seconds),
                creating a mismatch between dev and production bundling behavior.
              </p>
              <p>
                Rspack (3.2 s, built on the Rust <strong>SWC</strong> compiler) and Rolldown (1.9 s, built on Rust{' '}
                <strong>Oxc</strong>) move AST parsing, symbol linking, <strong>scope hoisting</strong>, and minification
                onto parallel CPU cores while preserving compatibility with Webpack loaders / Module Federation 2.0
                (Rspack) or Rollup plugins (Rolldown). Reveal the Callout to notice the crucial performance caveat: if a
                custom JavaScript plugin runs on all 10,000 files without an extension or regex filter, crossing the{' '}
                <strong>Foreign Function Interface (FFI)</strong> boundary between Rust and V8 on every module steals
                back most of the native speedup—which is why both engines run hook filters natively in Rust first.
              </p>
            </>
          ),
          terms: ['Rolldown', 'Rspack', 'Oxc Parser'],
          references: [
            {
              label: 'Rolldown: Fast Rust-based bundler for JavaScript (VoidZero / Vite)',
              venue: 'rolldown.rs',
              year: 2025,
            },
            {
              label: 'Rspack 1.0: High-performance JavaScript bundler written in Rust',
              venue: 'rspack.dev',
              year: 2024,
            },
          ],
        },
        {
          id: 'speculation-plus-view-transitions',
          title: 'Speculation Rules + Cross-Document View Transitions (MPA Renaissance)',
          subtitle:
            'Pairing moderate prerendering with CSS @view-transition { navigation: auto; } for zero-router ~0 ms visual transitions',
          tag: 'SOTA · Zero-JS Navigation UX',
          fragments: 2,
          takeaway:
            'Cross-Document View Transitions snapshot outgoing and incoming DOM elements by view-transition-name on the GPU compositor—giving prerendered MPAs SPA smoothness with zero client routing JS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Opt-In CSS (Both Documents)
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: '0.25rem 0 0',
                        fontSize: '0.75rem',
                        color: 'var(--text)',
                        whiteSpace: 'pre-wrap',
                      }}
                    >{`@view-transition {
  navigation: auto;
}
.hero-card-img {
  view-transition-name: product-42;
}`}</pre>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Same-origin Multi-Page Application (MPA) documents animate matched elements smoothly via{' '}
                      <strong>GPU compositor</strong> pseudo-elements (<code>::view-transition-group</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Prerender Makes It Instant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without speculation, Cross-Document View Transitions stall on{' '}
                      <strong>Time to First Byte (TTFB)</strong> while the browser waits for the incoming page&apos;s
                      render-blocking head (capped around a ~4 s timeout). Pairing with{' '}
                      <code>&lt;script type=&quot;speculationrules&quot;&gt;</code> means the destination page is{' '}
                      <strong>already prerendered</strong> when the user clicks—so the GPU morph begins in{' '}
                      <code>&lt; 16 ms</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="When You STILL Need an SPA / Client Router">
                MPAs + Speculation + View Transitions excel for content, commerce, and documentation sites. Complex
                stateful workspaces (Figma, linear-scale collaborative canvases, persistent{' '}
                <strong>Web Real-Time Communication (WebRTC)</strong> calls, or local-first{' '}
                <strong>SQLite-WASM (WebAssembly)</strong> sessions) still require a long-lived Single-Page Application
                (SPA) shell + Navigation API so in-memory threads and sockets are not torn down per route.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two side-by-side panels to see how two separate browser features combine into an
                SPA-smooth MPA experience. Panel 1 shows the declarative CSS opt-in required on both the outgoing and
                incoming same-origin HTML documents: <code>@view-transition &#123; navigation: auto; &#125;</code> tells
                the browser to snapshot matching <code>view-transition-name</code> elements and smoothly morph them on
                the GPU compositor via <code>::view-transition-group</code> pseudo-elements.
              </p>
              <p>
                Panel 2 explains why View Transitions alone are not enough: on a normal click, the browser still freezes
                the outgoing snapshot while waiting on network <strong>Time to First Byte (TTFB)</strong> for the new
                page. Pairing View Transitions with moderate <code>speculationrules</code> prerendering removes that
                TTFB stall completely—the incoming page is already rendered in memory, so the visual morph starts within
                one 16 ms frame! Finally, note the invariant Callout and accessibility rule: keep an SPA + Navigation API
                for apps holding live WebRTC calls or local Worker databases, and respect{' '}
                <code>@media (prefers-reduced-motion: reduce)</code> by disabling large spatial morphs in{' '}
                <code>::view-transition-group(*)</code>.
              </p>
            </>
          ),
          terms: ['Cross-Document View Transitions'],
          references: [
            {
              label: 'CSS View Transitions Module Level 2 (Cross-Document)',
              authors: 'W3C CSSWG',
              venue: 'drafts.csswg.org/css-view-transitions-2',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-rust-bundlers-sota',
          title: 'Diagnostic Check: Choosing Rust Bundlers & Navigation Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.3',
          fragments: 0,
          takeaway:
            'Rspack preserves Webpack/Module Federation ABI compatibility, Rolldown unifies Vite dev/prod via Rollup plugins, and Speculation + View Transitions fit content MPAs while stateful apps keep client Navigation API.',
          visual: (
            <CheckQuestion
              scenario="A large media storefront runs an MPA product catalog (95% read-heavy browsing) alongside a separate Webpack 5 micro-frontend checkout suite with 400 custom Webpack loaders and Module Federation remotes."
              prompt="Which 2024–2026 architectural migration yields the highest ROI with lowest rewrite risk?"
              options={[
                {
                  id: 'a',
                  label: 'Use Speculation Rules (moderate prerender) + @view-transition on the MPA catalog for instant navigation, and migrate the Webpack 5 checkout build to Rspack to preserve Webpack loaders and Module Federation',
                  detail: 'Matches MPA UX wins with zero-router overhead and keeps Webpack/MF compatibility via Rust Rspack.',
                },
                {
                  id: 'b',
                  label: 'Rewrite the entire storefront into a single monolithic 2 MB client SPA using CommonJS require()',
                  detail: 'Consolidates everything into one JS bundle so View Transitions work.',
                },
                {
                  id: 'c',
                  label: 'Force Rolldown to run Webpack 5 loaders natively without plugin migration, and disable Cross-Document View Transitions',
                  detail: 'Rolldown targets Webpack loader Application Binary Interface (ABI) rather than Rollup hooks.',
                },
                {
                  id: 'd',
                  label: 'Disable chunk splitting across checkout so all 400 modules ship in a single inline <script>',
                  detail: 'Eliminates bundler complexity entirely.',
                },
              ]}
              correctId="a"
              explanation="Rspack implements Webpack's loader/plugin Application Binary Interface (ABI) and Module Federation architecture in Rust, cutting Continuous Integration (CI) build times dramatically without rewriting 400 Webpack plugins (unlike Rolldown, which targets Vite/Rollup APIs). Meanwhile, pairing the MPA catalog with Speculation Rules + Cross-Document View Transitions achieves SPA-level instant transitions without shipping a heavy client router."
            />
          ),
          notes: (
            <>
              <p>
                Match each half of the storefront to its workload constraints before selecting an answer. First, the
                product catalog is 95% read-heavy browsing: converting it into a giant monolithic SPA (Option B) hurts
                TBT and INP, whereas adding moderate Speculation Rules + CSS <code>@view-transition</code> keeps the
                zero-router MPA footprint while delivering instant visual transitions.
              </p>
              <p>
                Second, the checkout suite relies on 400 Webpack loaders and Module Federation. Rolldown (Option C)
                targets Rollup/Vite&apos;s plugin API rather than Webpack&apos;s loader ABI, and disabling chunk
                splitting (Option D) recreates the monolithic bundle problem. Rspack (Option A) drops directly into
                Webpack + Module Federation ecosystems in Rust. With Topic 5.1 complete, Topic 5.2 moves from bundle
                delivery into <strong>Local-First Sync Engines (OPFS + SQLite-WASM + CRDTs)</strong>,{' '}
                <strong>Micro-Frontends / Module Federation</strong>, <strong>Design Systems at Scale</strong>, and the
                interactive <code>BundlerSpeculationLab</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
