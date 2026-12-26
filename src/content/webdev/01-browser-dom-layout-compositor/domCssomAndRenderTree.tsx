import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function BytesToDomSvg() {
  const stages = [
    {
      title: '1. Bytes',
      sub: '3C 68 74 6D 6C 3E',
      note: 'Network TCP stream',
      tone: 'accent' as const,
    },
    {
      title: '2. Characters',
      sub: '<html><body>...',
      note: 'UTF-8 decoding',
      tone: 'teal' as const,
    },
    {
      title: '3. Tokens',
      sub: 'StartTag: html',
      note: 'Spec state machine',
      tone: 'purple' as const,
    },
    {
      title: '4. Nodes',
      sub: 'HTMLHtmlElement',
      note: 'Heap object allocation',
      tone: 'warn' as const,
    },
    {
      title: '5. DOM Tree',
      sub: 'Parent–child links',
      note: 'Open-elements stack',
      tone: 'ok' as const,
    },
  ];

  const toneColors = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Five-stage conversion from raw HyperText Markup Language bytes through UTF-8 characters, tokens, and element nodes into the Document Object Model tree"
    >
      <defs>
        <marker id="dom-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="800"
        height="160"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="11.8" fontWeight="700" fill="var(--text)">
        HyperText Markup Language (HTML) Incremental Pipeline: Bytes → Document Object Model (DOM)
      </text>
      <text x="26" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        8-bit Unicode Transformation Format (UTF-8) stream · Transmission Control Protocol (TCP) chunks parsed incrementally
      </text>

      {stages.map((st, idx) => {
        const x = 24 + idx * 156;
        const y = 64;
        const w = 138;
        const h = 84;
        const c = toneColors[st.tone];
        return (
          <g key={st.title}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={8}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth="1.6"
            />
            <text
              x={x + w / 2}
              y={y + 24}
              textAnchor="middle"
              fontSize="11.2"
              fontWeight="700"
              fill="var(--text)"
            >
              {st.title}
            </text>
            <text
              x={x + w / 2}
              y={y + 46}
              textAnchor="middle"
              fontSize="9.6"
              fontFamily="var(--font-mono)"
              fontWeight="600"
              fill={c.stroke}
            >
              {st.sub}
            </text>
            <text
              x={x + w / 2}
              y={y + 68}
              textAnchor="middle"
              fontSize="9.1"
              fill="var(--text-secondary)"
            >
              {st.note}
            </text>
            {idx < stages.length - 1 && (
              <line
                x1={x + w + 2}
                y1={y + h / 2}
                x2={x + 154}
                y2={y + h / 2}
                stroke="var(--border-strong)"
                strokeWidth="1.6"
                markerEnd="url(#dom-arr)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function CssomCascadeAndRenderTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Document Object Model tree merged with Cascading Style Sheets Object Model to construct the Render Tree while omitting head and display-none nodes"
    >
      <defs>
        <marker id="rt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Column: DOM */}
      <rect x="14" y="10" width="236" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        DOM Tree (Content &amp; Structure)
      </text>

      <rect x="82" y="46" width="100" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="132" y="63" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;body&gt;
      </text>

      <rect x="28" y="88" width="92" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="74" y="106" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &lt;head&gt; (meta)
      </text>

      <rect x="136" y="88" width="100" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="186" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;div.card&gt;
      </text>

      <rect x="28" y="134" width="96" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="76" y="149" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        &lt;div.modal&gt;
      </text>
      <text x="76" y="161" textAnchor="middle" fontSize="8.5" fill="var(--danger)">
        display: none
      </text>

      <rect x="136" y="134" width="100" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="186" y="149" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        &lt;p.note&gt;
      </text>
      <text x="186" y="161" textAnchor="middle" fontSize="8.5" fill="var(--warn)">
        visibility: hidden
      </text>

      <rect x="28" y="180" width="208" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="132" y="198" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        ::before pseudo-element (from CSSOM)
      </text>

      {/* Middle Column: CSSOM */}
      <rect x="272" y="10" width="224" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="384" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        CSSOM (Computed Cascade)
      </text>

      <rect x="288" y="48" width="192" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="384" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Right-to-Left Matching
      </text>
      <text x="384" y="82" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        .card &gt; p.note ← check p.note first
      </text>

      <rect x="288" y="104" width="192" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="384" y="122" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Specificity Tuple (a, b, c)
      </text>
      <text x="384" y="138" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (#id, .class/:hover/[attr], tag)
      </text>
      <text x="384" y="149" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        @layer &amp; !important resolved first
      </text>

      <rect x="288" y="166" width="192" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="384" y="184" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Render-Blocking Invariant
      </text>
      <text x="384" y="199" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        No Render Tree until CSSOM parses
      </text>

      {/* Arrows into Render Tree */}
      <line x1="496" y1="116" x2="538" y2="116" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#rt-arr)" />

      {/* Right Column: Render / Layout Tree */}
      <rect x="546" y="10" width="260" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="676" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Render Tree (Visible Geometry)
      </text>

      <rect x="566" y="48" width="220" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="676" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        LayoutBlock: &lt;body&gt; → &lt;div.card&gt;
      </text>

      <rect x="566" y="92" width="220" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="676" y="109" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        KEPT: &lt;p.note&gt; (visibility: hidden)
      </text>
      <text x="676" y="123" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Occupies layout box; skips Paint!
      </text>

      <rect x="566" y="140" width="220" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="676" y="160" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ADDED: ::before Pseudo-Box
      </text>

      <rect x="566" y="182" width="220" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="3 2" />
      <text x="676" y="200" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        OMITTED: &lt;head&gt; &amp; display: none
      </text>
    </svg>
  );
}

export const domCssomAndRenderTreeTopic: Topic = {
  id: 'dom-cssom-render-tree',
  number: '2.1',
  title: 'HTML Tokenization, DOM, CSSOM Cascade & Render Tree',
  summary:
    'Trace how browser engines turn raw network byte streams into a parsed Document Object Model (DOM), block or decouple scripts with async/defer and the preload scanner, resolve Cascading Style Sheets Object Model (CSSOM) rules, and filter visible boxes into the Render Tree.',
  status: 'ready',
  sections: [
    {
      id: 'html-tokenization-and-dom',
      number: '2.1.1',
      title: 'HTML Tokenization, Parser Blocking & DOM Construction',
      depth: 'concept',
      summary:
        'Understand the WHATWG 5-stage Bytes-to-DOM pipeline, why classic <script> tags pause the main HTML parser, and how the speculative preload scanner keeps network fetches pipelined.',
      prerequisites: ['Chapter 1 (webdev-05-html-css-dom: HTML5, CSS Cascade & DOM Events)'],
      terms: [
        'Document Object Model (DOM)',
        'HTML Tokenizer',
        'Preload Scanner',
        'Parser-Blocking Script',
      ],
      slides: [
        {
          id: 'bytes-to-dom-pipeline',
          title: 'From Network Bytes to the Document Object Model (DOM)',
          subtitle: 'How browsers stream and incrementally construct the tree before the full page arrives',
          tag: 'Concept · Parsing',
          fragments: 3,
          takeaway:
            'The HTML parser streams TCP bytes through UTF-8 decoding, tokenization, and an open-elements stack to build DOM nodes incrementally—until a synchronous script interrupts it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BytesToDomSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Deterministic State-Machine Tokenizer</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike context-free parsers, the Web Hypertext Application Technology Working Group (WHATWG)
                      HTML tokenizer handles malformed markup deterministically using ~80 explicit states (Data, TagOpen,
                      AttributeName) emitting <code>StartTag</code>, <code>EndTag</code>, and character tokens.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Open-Elements Stack &amp; Incremental Paint</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Tree construction maintains a stack of open elements. As each closing tag arrives, nodes finalize
                      and attach to parents—allowing the browser to paint top-of-page content while the rest of the
                      HTML file is still downloading.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Why &lt;script&gt; Can Rewrite History
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because inline or synchronous scripts can call <code>document.write()</code> or query partial
                      DOM nodes, the parser must halt tree building when it hits a classic{' '}
                      <code>&lt;script src="..."&gt;</code> until that script downloads and executes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A key architectural difference between HTML and JavaScript/CSS is that <strong>HTML is parsed
                incrementally and fault-tolerantly</strong>:
              </p>
              <ul>
                <li>
                  <strong>Streaming decode:</strong> Bytes arriving in Transmission Control Protocol (TCP) packets are
                  decoded (usually UTF-8) as they arrive, without waiting for EOF.
                </li>
                <li>
                  <strong>Error recovery:</strong> Unclosed tags or misnested markup (e.g.,{' '}
                  <code>&lt;b&gt;&lt;i&gt;text&lt;/b&gt;&lt;/i&gt;</code>) trigger standardized adoption-agency rules in
                  the WHATWG spec rather than syntax errors.
                </li>
                <li>
                  <strong>Why DOM differs from raw source:</strong> If your HTML omits <code>&lt;tbody&gt;</code> inside
                  a <code>&lt;table&gt;</code>, tree construction automatically inserts <code>&lt;tbody&gt;</code> into
                  the DOM—which later affects CSS selectors like <code>table &gt; tr</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="Streaming Advantage vs. Re-entrant Mutation">
                Incremental DOM construction enables fast First Contentful Paint, but synchronous JavaScript execution
                can mutate the parser’s input stream—creating the parser-blocking bottleneck solved by{' '}
                <code>defer</code>, <code>async</code>, and the Speculative Preload Scanner.
              </Callout>
            </>
          ),
          terms: ['Document Object Model (DOM)', 'HTML Tokenizer'],
          references: [
            {
              label: 'HTML Living Standard — §13.2 Parsing HTML documents',
              authors: 'WHATWG',
              venue: 'html.spec.whatwg.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'script-blocking-and-preload-scanner',
          title: 'Parser-Blocking Scripts, defer, async & the Preload Scanner',
          subtitle: 'How browsers avoid network stalls when classic JavaScript (JS) blocks the Main Thread parser',
          tag: 'Concept · Scheduling',
          fragments: 0,
          takeaway:
            'Classic <script> blocks HTML parsing and waits on CSSOM; defer downloads in parallel and executes in order after DOM parsing; async executes immediately on download.',
          visual: (
            <SequenceDiagram
              title="HTML Parser vs. Speculative Preload Scanner vs. JavaScript (JS) Engine"
              actors={[
                { id: 'net', label: 'Network', sublabel: 'Chunked Byte Stream' },
                { id: 'scan', label: 'Preload Scanner', sublabel: 'Speculative Lookahead' },
                { id: 'parse', label: 'Main HTML Parser', sublabel: 'Main Thread' },
                { id: 'js', label: 'JS / CSSOM', sublabel: 'Main Thread' },
              ]}
              steps={[
                {
                  from: 'net',
                  to: 'parse',
                  label: 'Stream HTML chunks (bytes → DOM)',
                  detail:
                    'Main HTML Parser builds nodes until it encounters <link rel="stylesheet"> and <script src="app.js">.',
                },
                {
                  from: 'parse',
                  to: 'js',
                  label: 'Hit classic <script src="app.js"> → PAUSE parser',
                  detail:
                    'Main HTML Parser halts DOM construction. Even worse, if an earlier stylesheet is still downloading, JS execution waits for CSSOM first (since JS may read getComputedStyle!).',
                  kind: 'fault',
                },
                {
                  from: 'scan',
                  to: 'net',
                  label: 'Preload Scanner peeks ahead for <img/>, <link/>, <script/>',
                  detail:
                    'While the main parser is blocked, a lightweight background tokenizer scans upcoming buffered bytes and dispatches parallel HTTP requests so the network pipe stays full.',
                },
                {
                  from: 'net',
                  to: 'js',
                  label: 'app.js arrives → V8 parses & executes synchronously',
                  detail:
                    'With CSSOM ready, JS executes on the Main Thread, then returns control so the HTML parser can resume.',
                  kind: 'return',
                },
                {
                  from: 'parse',
                  to: 'parse',
                  label: 'With defer: parse continues uninterrupted → run in order before DOMContentLoaded',
                  detail:
                    'Adding <script defer> (or type="module") decouples download from parsing and guarantees document-order execution once DOM parsing completes.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Understanding the exact interaction between <strong>CSSOM</strong> and <strong>JavaScript</strong> is
                crucial for diagnosing slow page loads:
              </p>
              <ul>
                <li>
                  <strong>Classic <code>&lt;script&gt;</code>:</strong> Blocks HTML parsing, and if a prior{' '}
                  <code>&lt;link rel="stylesheet"&gt;</code> is still pending, JavaScript <em>also</em> blocks waiting
                  for CSSOM (because script might query computed styles or layout geometry).
                </li>
                <li>
                  <strong><code>&lt;script async&gt;</code>:</strong> Downloads in parallel without blocking HTML
                  parsing, then interrupts parsing the instant bytes arrive (execution order is non-deterministic). Ideal
                  for independent analytics.
                </li>
                <li>
                  <strong><code>&lt;script defer&gt;</code> &amp; ES Modules (<code>type="module"</code>):</strong>{' '}
                  Download in parallel, never block HTML parsing, and execute strictly in document order right before{' '}
                  <code>DOMContentLoaded</code>.
                </li>
              </ul>
              <Callout kind="production" title="Don’t Hide Critical Assets From the Preload Scanner">
                The Preload Scanner only recognizes declarative HTML markup (<code>&lt;img src&gt;</code>,{' '}
                <code>&lt;link rel="preload"&gt;</code>, <code>&lt;script src&gt;</code>). Dynamically injecting{' '}
                <code>&lt;link&gt;</code> or <code>&lt;img&gt;</code> from JavaScript hides those assets from lookahead
                and serializes network Round-Trip Times (RTTs).
              </Callout>
            </>
          ),
          terms: ['Preload Scanner', 'Parser-Blocking Script'],
          references: [
            {
              label: 'High Performance Browser Networking — Critical Rendering Path',
              authors: 'Grigorik, I.',
              venue: "O'Reilly Media / web.dev",
              year: 2013,
            },
          ],
        },
        {
          id: 'check-html-parser-blocking',
          title: 'Diagnostic Check: HTML Parser Blocking & Speculative Preload',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'A synchronous <script> blocks HTML parsing and must wait for pending CSSOM, whereas defer downloads in parallel and executes in order after parsing completes.',
          visual: (
            <CheckQuestion
              scenario='An HTML <head> places <link rel="stylesheet" href="slow.css"> (400 ms network latency) immediately before a synchronous <script src="app.js"> (50 ms latency).'
              prompt="Why does the HTML parser stay stalled on <body> for ~400 ms even though app.js finishes downloading in 50 ms?"
              options={[
                {
                  id: 'a',
                  label: 'The Preload Scanner refuses to fetch app.js until slow.css completes',
                  detail: 'Speculative scanning serializes all stylesheet and script network requests.',
                },
                {
                  id: 'b',
                  label: 'Synchronous JS blocks parsing and waits for pending CSSOM before executing',
                  detail: 'JS may query computed styles, so Blink/Gecko stall execution until slow.css builds CSSOM.',
                },
                {
                  id: 'c',
                  label: 'HTML tokenization cannot decode UTF-8 bytes inside <body> while a link tag exists',
                  detail: 'TCP byte streams pause at </head> until all declarative links are rasterized.',
                },
                {
                  id: 'd',
                  label: 'The Compositor Thread locks the DOM tree whenever a stylesheet exceeds 100 ms',
                  detail: 'Compositor layers take ownership of the open-elements stack during network fetches.',
                },
              ]}
              correctId="b"
              explanation="The Preload Scanner fetches both slow.css and app.js in parallel (so app.js arrives in 50 ms), but the browser cannot execute synchronous JavaScript while a stylesheet is pending because the script might read CSSOM state via getComputedStyle(). Thus JS waits the full 400 ms for slow.css, keeping the HTML parser paused the entire time. Marking the script defer (or moving non-critical CSS) eliminates the stall."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option A is false: the Preload Scanner exists specifically to fetch <code>slow.css</code> and{' '}
                <code>app.js</code> concurrently over the wire. The stall happens on the <strong>Main Thread</strong>{' '}
                between CSSOM completion and JavaScript execution!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cssom-cascade-and-render-tree',
      number: '2.1.2',
      title: 'CSSOM Construction, Specificity Cascade & Render Tree',
      depth: 'mechanism',
      summary:
        'See why Cascading Style Sheets (CSS) is render-blocking, how browsers match selectors right-to-left using Specificity tuples and @layer rules, and which DOM nodes survive into the Render Tree.',
      prerequisites: ['Section 2.1.1 (DOM Construction)'],
      terms: [
        'Cascading Style Sheets Object Model (CSSOM)',
        'CSS Specificity',
        'Render Tree',
        'Render-Blocking Resource',
      ],
      slides: [
        {
          id: 'cssom-cascade-and-specificity',
          title: 'Cascading Style Sheets Object Model (CSSOM) & Selector Matching',
          subtitle: 'Why CSS is render-blocking and how engines resolve winning declarations in microseconds',
          tag: 'Mechanism · Style Engine',
          fragments: 2,
          takeaway:
            'Browsers wait for the entire CSSOM before rendering to avoid Flash of Unstyled Content (FOUC), and match CSS selectors right-to-left against indexed buckets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CssomCascadeAndRenderTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Right-to-Left Selector Matching Wins</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <code>.sidebar ul li a.active</code>, matching left-to-right would inspect every{' '}
                      <code>.sidebar</code> subtree in the document only to dead-end. Matching{' '}
                      <strong>right-to-left</strong> checks the rightmost key selector (<code>a.active</code>) first via
                      hash buckets, rejecting 99% of elements in <code>O(1)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Cascade Order &amp; Render-Blocking CSSOM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike HTML, CSS rules later in the file can override earlier ones (via origin,{' '}
                      <code>!important</code>, <code>@layer</code>, Specificity tuple <code>(a, b, c)</code>, and source
                      order). Because partial CSSOM triggers wrong layouts and Flash of Unstyled Content (FOUC), CSS is
                      strictly <strong>render-blocking</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Inside Blink’s <code>StyleEngine</code> and Gecko’s Stylo (written in Rust and parallelized across CPU
                cores), rule lookup uses hash maps keyed on the rightmost selector’s ID, class, tag name, or universal
                bucket:
              </p>
              <ul>
                <li>
                  <strong>Cascade precedence (highest to lowest):</strong> Transitions → <code>!important</code> User
                  Agent / User / Author → Animations → Normal Author (ordered by <code>@layer</code>, then Specificity{' '}
                  <code>(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)</code>, then source order).
                </li>
                <li>
                  <strong>Media query optimization:</strong>{' '}
                  <code>&lt;link rel="stylesheet" media="print"&gt;</code> still downloads over the network at low
                  priority, but it is <em>not</em> render-blocking for screen rendering!
                </li>
                <li>
                  <strong>Modern Stylo parallelism:</strong> Servo/Firefox Stylo uses work-stealing across threads to
                  resolve <code>ComputedStyle</code> for disjoint DOM subtrees in parallel and caches shared styles via
                  a rule tree.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Cascading Style Sheets Object Model (CSSOM)',
            'CSS Specificity',
            'Render-Blocking Resource',
          ],
          references: [
            {
              label: 'CSS Cascading and Inheritance Level 5',
              authors: 'W3C CSS Working Group',
              venue: 'drafts.csswg.org/css-cascade-5',
              year: 2024,
            },
            {
              label: 'Inside a Super Fast CSS Engine: Quantum CSS (Stylo)',
              authors: 'Clark, L.',
              venue: 'Mozilla Hacks',
              year: 2017,
            },
          ],
        },
        {
          id: 'render-tree-assembly',
          title: 'Render Tree Assembly: Combining DOM & CSSOM',
          subtitle: 'Exact inclusion rules separating non-visual DOM nodes from Render/Layout objects',
          tag: 'Mechanism · Tree Filtering',
          fragments: 2,
          takeaway:
            'The Render Tree is NOT a 1:1 copy of the DOM: display: none and <head> are excluded, pseudo-elements are materialized, and visibility: hidden stays in the tree.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Included in Render Tree (Has Geometry)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Visible DOM elements:</strong> Every rendered element gets a <code>LayoutObject</code>{' '}
                      carrying its computed styles and box model dimensions.
                    </div>
                    <div>
                      <strong><code>visibility: hidden</code> &amp; <code>opacity: 0</code>:</strong> Kept in the Render
                      Tree! They still reserve geometric space during Layout, even if skipped during Paint (or drawn at
                      alpha 0).
                    </div>
                    <div>
                      <strong>Generated pseudo-elements:</strong> <code>::before</code> and <code>::after</code> with
                      non-<code>none</code> <code>content</code> exist only in CSSOM + Render Tree, never in the DOM!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Excluded from Render Tree (Zero Geometry)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Metadata elements:</strong> <code>&lt;head&gt;</code>, <code>&lt;meta&gt;</code>,{' '}
                      <code>&lt;script&gt;</code>, and <code>&lt;style&gt;</code> never produce Render Tree nodes.
                    </div>
                    <div>
                      <strong><code>display: none</code> subtrees:</strong> Completely omitted from the Render Tree—they
                      consume zero Layout and Paint work (and toggling <code>display: none ↔ block</code> triggers full
                      subtree Layout!).
                    </div>
                    <div>
                      <strong><code>display: contents</code>:</strong> Element itself generates no box, while its children
                      lift directly into the parent’s Render Tree node.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Interviewers and performance engineers frequently test the difference between{' '}
                <code>display: none</code>, <code>visibility: hidden</code>, and <code>opacity: 0</code>:
              </p>
              <ul>
                <li>
                  <strong><code>display: none</code>:</strong> Node stays in the DOM, but its <code>LayoutObject</code>{' '}
                  is destroyed/omitted from the Render Tree. Toggling it triggers <strong>Layout + Paint + Composite</strong>.
                </li>
                <li>
                  <strong><code>visibility: hidden</code>:</strong> Keeps its box in the Render Tree (occupies space in
                  Layout), suppresses painting of its foreground/background. Toggling triggers{' '}
                  <strong>Paint + Composite</strong> (no Layout!).
                </li>
                <li>
                  <strong><code>opacity: 0</code>:</strong> Kept in the Render Tree and can remain on a GPU compositor
                  layer—toggling/animating it can run on the <strong>Compositor Thread alone</strong>!
                </li>
              </ul>
            </>
          ),
          terms: ['Render Tree'],
          references: [
            {
              label: 'Render-Tree Construction, Layout, and Paint',
              authors: 'Grigorik, I.',
              venue: 'web.dev / Google Web Fundamentals',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-cssom-render-tree',
          title: 'Diagnostic Check: Render-Blocking CSSOM & display: none vs. visibility: hidden',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'display: none removes nodes from the Render Tree (requiring Layout when shown), whereas visibility: hidden retains geometry in the Render Tree.',
          visual: (
            <CheckQuestion
              scenario="A sidebar panel is initially styled with visibility: hidden while an alert banner is styled with display: none. Both elements are present in the HTML DOM."
              prompt="Which statement accurately describes their presence in the Render Tree and the pipeline cost of revealing each one?"
              options={[
                {
                  id: 'a',
                  label: 'Both are excluded from the Render Tree; revealing either skips Layout',
                  detail: 'Only opacity: 0 creates a Render Tree box during initial CSSOM merge.',
                },
                {
                  id: 'b',
                  label: 'Both stay in the Render Tree; display: none only suppresses layer compositing',
                  detail: 'DOM and Render Tree maintain a strict 1:1 node correspondence.',
                },
                {
                  id: 'c',
                  label: 'display: none stays in the Render Tree; visibility: hidden is omitted',
                  detail: 'display: none preserves geometric space while visibility: hidden collapses height.',
                },
                {
                  id: 'd',
                  label: 'visibility: hidden stays in the Render Tree (Layout reserved); display: none is omitted',
                  detail: 'Revealing display: none requires Layout + Paint, whereas visibility: hidden skips Layout.',
                },
              ]}
              correctId="d"
              explanation="visibility: hidden keeps the element's box inside the Render Tree so it occupies layout geometry (it simply skips painting), meaning revealing it only triggers Paint + Composite. By contrast, display: none omits the element and its entire subtree from the Render Tree, so toggling it to display: block requires constructing LayoutObjects and running Layout + Paint + Composite."
            />
          ),
          notes: (
            <>
              <p>
                Notice also how <code>opacity: 0</code> goes one step further than <code>visibility: hidden</code>: when
                promoted to a compositor layer, fading <code>opacity: 0 → 1</code> avoids both Layout and Paint!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
