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

function RoutingArchitecturesSvg() {
  const cols = [
    {
      title: '1. Classic MPA',
      sub: 'Full HTML Document / Nav',
      pros: 'Zero JS router; bfcache friendly',
      cons: 'Full CSS/JS re-eval unless prerendered',
      tone: 'accent',
      x: 20,
    },
    {
      title: '2. Monolithic SPA',
      sub: 'History API + 1.8 MB JS',
      pros: 'In-memory state preserved',
      cons: 'High TBT/INP; long-lived memory leaks',
      tone: 'danger',
      x: 282,
    },
    {
      title: '3. Split ESM + Local-First',
      sub: 'Navigation API + OPFS/SW',
      pros: 'Small critical JS + offline-ready',
      cons: 'Must guard chunk skew & waterfalls',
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
            <text x={c.x + 124} y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={p.text}>
              {c.title}
            </text>
            <text x={c.x + 124} y="78" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {c.sub}
            </text>
            <rect x={c.x + 12} y="88" width="224" height="26" rx="4" fill="var(--bg-elevated)" stroke={p.stroke} />
            <text x={c.x + 124} y="105" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
              + {c.pros}
            </text>
            <rect x={c.x + 12} y="120" width="224" height="26" rx="4" fill="var(--bg-elevated)" stroke={p.stroke} />
            <text x={c.x + 124} y="137" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
    'Why monolithic bundles break TBT and INP, SPA vs. MPA vs. offline PWAs, ECMAScript Module (ESM) live immutable bindings vs. CommonJS, static tree-shaking soundness, Rollup/Vite/Rspack chunk splitting, Navigation API, Speculation Rules prefetch/prerender, and 2024–2026 Rust bundlers + View Transitions.',
  status: 'ready',
  sections: [
    {
      id: 'monolithic-bundles-esm-and-routing',
      number: '5.1.1',
      title: 'Monolithic Bundles vs. ESM Live Bindings & Client Routing',
      depth: 'concept',
      summary:
        'Quantifying why monolithic JavaScript bundles blow up Total Blocking Time (TBT) and Interaction to Next Paint (INP), comparing SPA, MPA, and offline-capable apps, and contrasting ESM live bindings with CommonJS and tree-shaking soundness.',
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
                      Even gzipped to <code>520 KB</code>, V8 still parses and compiles the full{' '}
                      <code>1.8 MB</code> UTF-16 AST (~<code>640 ms</code>) plus executes top-level module
                      initialization (~<code>460 ms</code>) = <code>1,100 ms</code> single Long Task! Total Blocking
                      Time (<strong>TBT</strong>) jumps to <code>1,050 ms</code> and early taps stall{' '}
                      <strong>INP &gt; 500 ms</strong>. Splitting to a <code>140 KB</code> critical chunk keeps initial
                      JS under <code>95 ms</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SPA vs. MPA vs. Offline-Capable PWAs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>SPAs</strong> preserve in-memory audio/canvas/scroll state across routes but must manually
                      manage focus, scroll, abort signals, and memory leaks. <strong>MPAs</strong> reset the JS heap
                      every navigation (zero leak accumulation, native Back/Forward Cache).{' '}
                      <strong>Offline-capable PWAs</strong> combine Service Workers + local storage so both SPA shells
                      and MPAs survive airplane mode.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why gzip/Brotli compression only helps network transfer time—never Main Thread CPU parse/compile
                time! Once the browser decompresses bytes, V8&apos;s Ignition bytecode compiler and top-level module
                evaluation still pay for every unused chart library or admin modal bundled in the main chunk.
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
          fragments: 1,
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
                <Callout kind="invariant" title="3-Phase ESM Loader Lifecycle (ECMA-262 §16.2)">
                  <ol style={{ margin: '0.25rem 0 0', paddingLeft: '1.2rem', fontSize: '0.82rem' }}>
                    <li>
                      <strong>Parse &amp; Fetch Graph:</strong> Static <code>import</code> / <code>export</code>{' '}
                      declarations are parsed <em>before execution</em>—allowing parallel discovery of the full module
                      DAG.
                    </li>
                    <li>
                      <strong>Instantiate:</strong> Engine allocates Lexical Environment slots in memory and wires every{' '}
                      <code>import</code> binding directly to its exporter&apos;s slot (enabling deterministic hoisted
                      function circular imports).
                    </li>
                    <li>
                      <strong>Evaluate:</strong> Post-order depth-first execution populates values; uninitialized{' '}
                      <code>let</code>/<code>const</code> accessed across cycles throw a Temporal Dead Zone{' '}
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
                In CommonJS (Node&apos;s legacy <code>require()</code>), module resolution is dynamic and synchronous: a
                module can call <code>require(computeName())</code> inside an <code>if</code> branch, and{' '}
                <code>module.exports</code> properties are copied by value when destructured. That dynamism defeats
                static dead-code elimination.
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
                    note: 'Because deciding whether arbitrary top-level JS mutates global state (window.x = 1, polyfills, CSS imports) is undecidable in general, bundlers must retain module execution unless package.json declares "sideEffects": false or calls carry /*#__PURE__*/.',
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
                      <code>sideEffects: false</code> is set—and a single CommonJS <code>require()</code> dependency
                      blocks static export pruning across that subtree.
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
                      <code>integrity</code> hashes inside <code>importmap</code> verify subresource integrity without
                      polluting import specifiers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>sideEffects: [&quot;*.css&quot;]</code> in a UI library&apos;s <code>package.json</code>{' '}
                tells Rollup/Rspack: &ldquo;JavaScript modules with unused exports can be dropped safely, but keep CSS
                side-effect imports for components that <em>are</em> used!&rdquo;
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
              scenario="A team switches a 400-icon library from CommonJS to ESM (`export { IconA, IconB, ... }`), and imports only `{ IconA }`. Yet their Rollup production bundle still includes initialization code from 150 unused icon files because each icon file runs `registerIconMetadata(...)` at module top level."
              prompt="Why did ESM static imports fail to tree-shake those 150 unused icon files, and what is the sound fix?"
              options={[
                {
                  id: 'a',
                  label: 'ESM bindings are mutable snapshots, so Rollup keeps all exports in case IconA mutates IconB',
                  detail: 'Live bindings prevent static reachability analysis.',
                },
                {
                  id: 'b',
                  label: 'Top-level registerIconMetadata() calls have potential side effects; mark the package "sideEffects": false (or annotate calls /*#__PURE__*/) only after removing/deferring global registration',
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
              explanation='Even with static ESM syntax, a bundler must remain sound: top-level function calls like `registerIconMetadata(...)` could mutate global registries or DOM state. Unless the call is annotated `/*#__PURE__*/` or the package removes side-effecting top-level registrations and sets `"sideEffects": false`, Rollup/Rspack must preserve those modules.'
            />
          ),
          notes: (
            <p>
              Always inspect bundle analyzer output (<code>rollup-plugin-visualizer</code> or Rsdoctor) for unexpected
              retained modules—90% of the time it is either a missing <code>sideEffects: false</code> or a transitive
              CJS package.
            </p>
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
            'Over-splitting creates multi-hop dynamic import() waterfalls (1 RTT per depth level); <link rel="modulepreload"> flattens known subtrees back to 1 RTT.',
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
                      <strong>Shared framework chunk</strong> (stable hash via <code>manualChunks</code> /{' '}
                      <code>splitChunks</code> so deploys don&apos;t bust React cache), and (3){' '}
                      <strong>Async route chunks</strong> triggered by <code>import(&apos;./Route&apos;)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Tiny Chunks Hurt Compression &amp; RTT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Splitting into 80 tiny <code>2 KB</code> chunks wrecks Brotli dictionary efficiency and triggers
                      deep serial waterfalls if Component A lazily imports B which lazily imports C. Aim for{' '}
                      <code>~30–100 KB</code> route chunks and emit <code>&lt;link rel=&quot;modulepreload&quot;&gt;</code>{' '}
                      for transitive imports!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Vite automatically rewrites dynamic <code>import()</code> calls with its{' '}
                <code>__vitePreload</code> helper so that when a route chunk is requested, its static CSS and shared
                chunk dependencies are injected as <code>rel=&quot;modulepreload&quot;</code> tags in parallel—avoiding
                the naive 2nd-hop waterfall!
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
                Notice how <code>event.signal</code> solves the classic race condition where clicking Route A (slow
                500 ms API) and immediately clicking Route B (fast 50 ms API) causes Route A&apos;s stale response to
                overwrite Route B.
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
                  transitions! <strong>(3) Service Worker Skew:</strong> An older SW waiting to activate can serve v1
                  chunks to a newly prerendered v2 HTML unless SW respects <code>Sec-Purpose</code> or caches versioned
                  manifests.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Always verify <code>document.prerendering</code> before firing page-view analytics or WebSocket
                connections: wrap telemetry calls in a listener on <code>document.addEventListener(&apos;prerenderingchange&apos;, ...)</code>{' '}
                so unclicked hover speculations never inflate conversion denominators!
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
              scenario="An e-commerce MPA adds `<script type='speculationrules'>` with `source: 'document'`, `eagerness: 'moderate'`, and `prerender` across all links (`/*`). Two bugs hit production: (1) users hovering the 'Sign Out' link (`/logout`) get signed out before clicking; (2) users logging in still see the cached logged-out `/dashboard` when clicking immediately."
              prompt="Which combination fixes BOTH speculation bugs cleanly while keeping fast navigations?"
              options={[
                {
                  id: 'a',
                  label: 'Set eagerness: "eager" so links prerender on page load before the user hovers Sign Out',
                  detail: 'Eager speculation avoids hover-triggered logout requests.',
                },
                {
                  id: 'b',
                  label: 'Switch from HTTP/2 to HTTP/1.1 so browsers cap speculative connections at 6',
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
              explanation='Speculative GETs must never trigger state mutations (move `/logout` to `POST` and exclude unsafe paths in `where.not`). In addition, auth state changes invalidate previously prefetched/prerendered documents, so login/logout responses should emit `Clear-Site-Data: "prefetchCache", "prerenderCache"`.'
            />
          ),
          notes: (
            <p>
              Note also: Chrome caps concurrent prerenders (e.g., 10 eager or 2 moderate/conservative FIFO) to protect
              device RAM—never waste slots on low-probability footer links!
            </p>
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
            'Eliminating the dual esbuild + Rollup JS pipeline bottleneck with single-pass Rust AST parsing, parallel scope hoisting, and native plugin hooks',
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
                    label: 'Rspack 1.x (Rust + SWC)',
                    sublabel: 'Webpack config/MF 2.0 compatible',
                    value: 3.2,
                    displayValue: '3.2 s',
                    tone: 'accent',
                  },
                  {
                    label: 'Rolldown (Rust + Oxc for Vite)',
                    sublabel: 'Rollup-compatible unified dev/prod',
                    value: 1.9,
                    displayValue: '1.9 s',
                    tone: 'ok',
                  },
                ]}
                footnote="Relative benchmark magnitudes illustrating Rust multi-threaded AST/codegen gains vs. JS bundlers; actual CI timings depend on loader/plugin JS boundary crossings."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="Why Unifying Dev & Prod Matters (Rolldown in Vite)">
                  Prior Vite versions used <strong>esbuild</strong> in dev and <strong>Rollup</strong> (JavaScript) in
                  prod—causing subtle dev/prod chunk differences and forcing dual plugin configs. <strong>Rolldown</strong>{' '}
                  (written in Rust on the <strong>Oxc</strong> parser/resolver/minifier) implements Rollup&apos;s plugin
                  API and advanced chunk splitting natively in one unified engine—and minimizes JS↔Rust serialization
                  overhead via batched hook filters.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle Staff lesson: if a Rust bundler calls a custom JavaScript plugin on every single file
                without a regex/extension filter, FFI marshaling between Rust and V8 becomes the new bottleneck. Both
                Rspack and Rolldown optimize hook filtering in native Rust before crossing to JS.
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
                      Same-origin documents animate matched elements smoothly via compositor pseudo-elements (
                      <code>::view-transition-group</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Prerender Makes It Instant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without speculation, Cross-Document View Transitions stall on TTFB while the browser waits for the
                      incoming page&apos;s render-blocking head (capped around ~4 s timeout). Pairing with{' '}
                      <code>&lt;script type=&quot;speculationrules&quot;&gt;</code> means the destination page is{' '}
                      <strong>already prerendered</strong> when the user clicks—so the GPU morph begins in{' '}
                      <code>&lt; 16 ms</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="When You STILL Need an SPA / Client Router">
                MPAs + Speculation + View Transitions excel for content, commerce, and documentation sites. Complex
                stateful workspaces (Figma, linear-scale collaborative canvases, persistent WebRTC calls, or local-first
                SQLite-WASM sessions) still require a long-lived client shell + Navigation API so in-memory threads and
                sockets are not torn down per route.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Respect <code>@media (prefers-reduced-motion: reduce)</code> by disabling large spatial morphs in
                <code>::view-transition-group(*)</code> (falling back to subtle opacity or instant swap).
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
                  detail: 'Rolldown targets Webpack loader ABI rather than Rollup hooks.',
                },
                {
                  id: 'd',
                  label: 'Disable chunk splitting across checkout so all 400 modules ship in a single inline <script>',
                  detail: 'Eliminates bundler complexity entirely.',
                },
              ]}
              correctId="a"
              explanation="Rspack implements Webpack's loader/plugin and Module Federation architecture in Rust, cutting CI build times dramatically without rewriting 400 Webpack plugins (unlike Rolldown, which targets Vite/Rollup APIs). Meanwhile, pairing the MPA catalog with Speculation Rules + Cross-Document View Transitions achieves SPA-level instant transitions without shipping a heavy client router."
            />
          ),
          notes: (
            <p>
              With Topic 5.1 complete, Topic 5.2 moves from network &amp; bundle delivery into{' '}
              <strong>Local-First Sync Engines (OPFS + SQLite-WASM + CRDTs)</strong>,{' '}
              <strong>Micro-Frontends / Module Federation</strong>, <strong>Design Systems at Scale</strong>, and the
              interactive <code>BundlerSpeculationLab</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
