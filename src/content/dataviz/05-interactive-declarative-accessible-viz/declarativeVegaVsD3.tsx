import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, StateTrace } from '@/primitives';

function DeclarativeVsImperativeSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Vega-Lite declarative compilation into a reactive dataflow graph versus D3 imperative data join lifecycle"
    >
      {/* Top Lane: Declarative Vega-Lite */}
      <rect x="20" y="14" width="780" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="36" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Declarative Pipeline (Vega-Lite &rarr; Vega Reactive Dataflow)
      </text>

      <rect x="36" y="46" width="165" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="118" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        1. JSON Spec + Params
      </text>
      <text x="118" y="86" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        What to encode &amp; select
      </text>

      <line x1="203" y1="75" x2="229" y2="75" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="232" y="46" width="175" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="319" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        2. Vega Compiler
      </text>
      <text x="319" y="86" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Resolves scales, axes, legends
      </text>

      <line x1="409" y1="75" x2="435" y2="75" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="438" y="46" width="175" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="525" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        3. Signal DAG (Pulse)
      </text>
      <text x="525" y="86" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Propagates brush diffs only
      </text>

      <line x1="615" y1="75" x2="641" y2="75" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="644" y="46" width="142" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="715" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        4. Scenegraph
      </text>
      <text x="715" y="86" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        SVG or Canvas backend
      </text>

      {/* Bottom Lane: Imperative D3 */}
      <rect x="20" y="138" width="780" height="108" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="36" y="158" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Imperative Pipeline (D3 Data-Join: Explicit DOM Lifecycle Control)
      </text>

      <rect x="36" y="170" width="175" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="123" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        1. d3.scale*() &amp; Key Fn
      </text>
      <text x="123" y="210" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        selectAll().data(rows, key)
      </text>

      <line x1="213" y1="200" x2="239" y2="200" stroke="var(--purple)" strokeWidth="1.8" />
      <rect x="242" y="170" width="175" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="329" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Enter (New Keys)
      </text>
      <text x="329" y="210" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        append(&apos;rect&apos;) + fade in
      </text>

      <line x1="419" y1="200" x2="445" y2="200" stroke="var(--purple)" strokeWidth="1.8" />
      <rect x="448" y="170" width="175" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="535" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Update (Matched Keys)
      </text>
      <text x="535" y="210" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        transition() x, y, width
      </text>

      <line x1="625" y1="200" x2="651" y2="200" stroke="var(--purple)" strokeWidth="1.8" />
      <rect x="654" y="170" width="132" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="720" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Exit (Removed)
      </text>
      <text x="720" y="210" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        fade out + remove()
      </text>
    </svg>
  );
}

function ObjectConstancyKeySvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Object constancy comparison showing how index-based joins scramble identity on sort while key-based joins smoothly animate the same bars"
    >
      {/* Left: Index Join Bug */}
      <rect x="20" y="12" width="380" height="210" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="210" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Index Join (No Key Fn): Breaks Object Constancy
      </text>
      {/* Before */}
      <text x="85" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        Before Sort
      </text>
      <rect x="42" y="66" width="90" height="26" rx="4" fill="var(--accent)" />
      <text x="87" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        Slot 0: API (30)
      </text>
      <rect x="42" y="102" width="132" height="26" rx="4" fill="var(--warn)" />
      <text x="108" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        Slot 1: Auth (90)
      </text>
      {/* After */}
      <text x="295" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        After Descending Sort
      </text>
      <rect x="235" y="66" width="132" height="26" rx="4" fill="var(--accent)" />
      <text x="301" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        Slot 0: Auth (90)!
      </text>
      <rect x="235" y="102" width="90" height="26" rx="4" fill="var(--warn)" />
      <text x="280" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        Slot 1: API (30)!
      </text>
      {/* Straight morph arrows */}
      <line x1="136" y1="79" x2="230" y2="79" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="178" y1="115" x2="230" y2="115" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="210" y="162" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        API&apos;s DOM node morphs into Auth&apos;s value!
      </text>
      <text x="210" y="180" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Reader thinks API tripled and Auth shrank.
      </text>

      {/* Right: Keyed Join */}
      <rect x="420" y="12" width="380" height="210" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="610" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Keyed Join (d =&gt; d.service): Preserves Identity
      </text>
      {/* Before */}
      <text x="485" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        Before Sort
      </text>
      <rect x="442" y="66" width="90" height="26" rx="4" fill="var(--accent)" />
      <text x="487" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        key=API (30)
      </text>
      <rect x="442" y="102" width="132" height="26" rx="4" fill="var(--warn)" />
      <text x="508" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        key=Auth (90)
      </text>
      {/* After */}
      <text x="695" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        After Descending Sort
      </text>
      <rect x="635" y="66" width="132" height="26" rx="4" fill="var(--warn)" />
      <text x="701" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        key=Auth (90)
      </text>
      <rect x="635" y="102" width="90" height="26" rx="4" fill="var(--accent)" />
      <text x="680" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        key=API (30)
      </text>
      {/* Crossing swap arrows */}
      <line x1="536" y1="79" x2="630" y2="115" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="578" y1="115" x2="630" y2="79" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="610" y="162" textAnchor="middle" fontSize="9.5" fill="var(--ok)">
        Each service slides cleanly to its new rank!
      </text>
      <text x="610" y="180" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Eye tracks the swap accurately (Heer &amp; Robertson, 2007).
      </text>
    </svg>
  );
}

export const declarativeVegaVsD3Topic: Topic = {
  id: 'declarative-vega-vs-d3',
  number: '5.2',
  title: 'Declarative Vega-Lite vs. Imperative D3 & Object Constancy',
  summary:
    'Contrast declarative grammar-of-graphics specifications (Vega-Lite, Observable Plot) against imperative D3 data-joins, reactive signal DAGs, and object-constancy transitions.',
  status: 'ready',
  sections: [
    {
      id: 'declarative-vs-imperative',
      number: '5.2.1',
      title: 'Declarative Vega-Lite Specs vs. Imperative D3 Data-Join',
      depth: 'mechanism',
      summary:
        'How Vega-Lite compiles concise specs into reactive Vega signal graphs, compared against D3’s low-level DOM binding and scale primitives.',
      terms: [
        'Declarative Visualization',
        'Vega-Lite',
        'Reactive Signal DAG',
        'D3 Data-Join',
        'Observable Plot',
      ],
      slides: [
        {
          id: 'vega-d3-vocab',
          title: 'What Should You Write: A JSON Spec or DOM Code?',
          subtitle: 'Defining declarative grammars, reactive signals, and imperative data-joins',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Declarative grammars specify WHAT mapping you want; imperative libraries specify HOW each DOM element is created, updated, and removed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Engineering Choice:</strong> Building a multi-view scatter+bar
                  dashboard in raw D3 takes ~220 lines of manual axis ticks, resize observers, and
                  DOM updates. Writing it in <strong>Vega-Lite</strong> takes ~25 lines of JSON—yet
                  teams still reach for <strong>D3</strong> for bespoke layouts. Why?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Declarative Grammar (Vega-Lite)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      You declare <code>data</code>, <code>mark</code>, <code>encoding</code>, and
                      interaction <code>params</code> (like an interval brush). A compiler generates
                      scales, legends, layout, and a <strong>reactive signal DAG</strong>{' '}
                      automatically.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Imperative Library (D3.js)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      D3 provides math helpers (<code>scaleLinear</code>, <code>forceSimulation</code>
                      ) and a <strong>data-join</strong> (<code>selection.data(rows, key).join()</code>
                      ) that binds array items directly to SVG/HTML elements under your full control.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Reactive Signals (Vega Runtime)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A <strong>signal</strong> is a named reactive variable (e.g.,{' '}
                    <code>brush = &#123; x: [20, 75] &#125;</code>). Whenever a mouse event updates
                    a signal, Vega&apos;s dataflow scheduler propagates a <em>pulse</em> only to
                    downstream transforms and marks that depend on it—avoiding full chart redraws.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a common misconception: <strong>D3 is not a charting library</strong>; it is
                a low-level visualization kernel (scales, layouts, geo projections, DOM joins). That
                is why D3 requires boilerplate for simple bar charts—and why the D3 authors created{' '}
                <strong>Observable Plot</strong>, a concise JS grammar inspired by Wilkinson and
                Vega-Lite.
              </p>
              <p>
                Meanwhile, <strong>Vega-Lite</strong> compiles high-level JSON down to{' '}
                <strong>Vega</strong> (a lower-level reactive scenegraph + signal dataflow runtime)
                which can target either SVG or 2D Canvas without rewriting chart code.
              </p>
            </>
          ),
        },
        {
          id: 'vega-d3-diagram',
          title: 'Compilation Pipeline vs. Explicit Lifecycle Control',
          subtitle: 'Tracing how Vega-Lite’s Pulse DAG differs from D3’s Enter-Update-Exit',
          tag: 'Architecture Diagram',
          takeaway:
            'Vega-Lite trades low-level custom geometry control for concise composition, automatic axes, and portable SVG/Canvas rendering.',
          visual: <DeclarativeVsImperativeSvg />,
          notes: (
            <>
              <p>
                Compare the two pipelines row by row:
              </p>
              <ul>
                <li>
                  <strong>Top (Vega-Lite):</strong> You write a pure data structure (JSON). Because
                  specs are serializable data, tools can automatically lint them (Draco), synthesize
                  them from natural language/LLMs, or compile them server-side into SQL queries
                  (Mosaic).
                </li>
                <li>
                  <strong>Bottom (D3):</strong> You explicitly run <code>selectAll().data().join()</code>{' '}
                  and separate new elements (<em>Enter</em>), surviving elements (<em>Update</em>),
                  and removed elements (<em>Exit</em>). That gives you pixel-perfect control over
                  custom physics transitions, curved edge bundles, or Canvas hit-testing.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'vega-d3-worked-comparison',
          title: 'Worked Example: Same Interactive Brush in Vega-Lite vs. D3',
          subtitle: 'Comparing concrete spec lines against imperative join steps',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Adding an interactive cross-filter brush takes 4 lines of declarative params in Vega-Lite versus manual brush handlers and re-joins in D3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Vega-Lite Spec (~18 lines)</div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      fontSize: '0.73rem',
                      lineHeight: 1.45,
                      whiteSpace: 'pre-wrap',
                      background: 'var(--bg-code)',
                      padding: '0.6rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                    }}
                  >
{`{
  "hconcat": [
    {
      "params": [{ "name": "brush",
                   "select": "interval" }],
      "mark": "point",
      "encoding": {
        "x": { "field": "rps", "type": "quantitative" },
        "y": { "field": "p99", "type": "quantitative" },
        "color": { "condition": { "param": "brush",
                   "field": "svc" }, "value": "gray" }
      }
    },
    {
      "transform": [{ "filter": { "param": "brush" } }],
      "mark": "bar",
      "encoding": {
        "y": { "field": "svc" },
        "x": { "aggregate": "count" }
      }
    }
  ]
}`}
                  </pre>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">D3 Imperative Steps (~80-150 lines)</div>
                  <ol
                    style={{
                      margin: 0,
                      paddingLeft: '1.1rem',
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                    }}
                  >
                    <li>Create <code>xScale</code>, <code>yScale</code>, <code>barScale</code> and render two SVG axis groups manually.</li>
                    <li>Attach <code>d3.brush().on(&quot;brush&quot;, onBrush)</code> to scatter layer.</li>
                    <li>Inside <code>onBrush</code>, invert pixel box <code>[[x0,y0],[x1,y1]]</code> to data domain.</li>
                    <li>Re-color circles via <code>circles.attr(&quot;fill&quot;, ...)</code>.</li>
                    <li>Recompute service counts with <code>d3.rollup</code>.</li>
                    <li>Run <code>bars.data(counts, d =&gt; d[0]).join(...)</code> and animate widths.</li>
                  </ol>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 SOTA: Observable Plot, Mosaic & React+D3">
                  Modern React apps rarely let D3 own the DOM directly; instead, they use D3 as a{' '}
                  <strong>pure math/layout library</strong> (scales, paths, shapes) while React
                  renders the JSX/SVG, or embed <strong>Vega-Lite / Observable Plot / Mosaic</strong>{' '}
                  for rapid multi-view analytics and SQL-backed cross-filtering.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Decision Matrix</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Standard multi-view BI / LLM-generated charts</span>
                      <strong>Vega-Lite / Observable Plot (JSON/Grammar)</strong>
                    </div>
                    <div className="kv-row">
                      <span>Custom force graphs, flame graphs, bespoke choreography</span>
                      <strong>D3 math/scales + React or Canvas/WebGL</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how Vega-Lite&apos;s <code>&quot;params&quot;: [&quot;brush&quot;]</code>{' '}
              compiles automatically into scale inversions, drag overlays, and reactive filter
              propagations across <code>hconcat</code> views. Use D3 when you hit a layout or
              transition ceiling that a grammar cannot express cleanly.
            </p>
          ),
        },
        {
          id: 'vega-d3-check',
          title: 'Architecture Check: Choosing Vega-Lite vs. D3',
          subtitle: 'Match the abstraction layer to the engineering constraint',
          tag: 'Concept Check',
          takeaway:
            'Reach for declarative specs for composability and serializability; reach for D3 primitives for bespoke geometry or custom physics.',
          visual: (
            <CheckQuestion
              scenario="An AI analytics assistant generates chart specifications on the server from user questions, validates them against a schema, and renders linked scatter+histogram pairs in either SVG or Canvas."
              prompt="Which visualization stack is the strongest architectural fit for this requirement?"
              options={[
                {
                  id: 'a',
                  label: 'Hand-written imperative D3 DOM manipulation strings eval’d in the browser',
                  detail: 'Arbitrary JS execution is unsafe to validate/lint and couples logic to SVG DOM calls.',
                },
                {
                  id: 'b',
                  label: 'Direct raw WebGL fragment shaders per chart type',
                  detail: 'Over-engineered for standard linked statistical charts and lacks automatic axes/legends.',
                },
                {
                  id: 'c',
                  label: 'Declarative Vega-Lite JSON specifications compiled to Vega scenegraphs',
                  detail: 'JSON specs are schema-validatable, concise, support linked params, and switch SVG/Canvas cleanly.',
                },
                {
                  id: 'd',
                  label: 'Static PNGs generated via Matplotlib on every hover event',
                  detail: 'Round-trip image generation breaks the 100ms interactive brushing budget.',
                },
              ]}
              correctId="c"
              explanation="Vega-Lite specifications are pure JSON data structures—making them schema-validatable, easy for LLMs/servers to emit safely, and natively capable of linked brushing across SVG or Canvas."
            />
          ),
          notes: (
            <p>
              Declarative JSON specs also unlock formal static analysis (e.g., Draco&apos;s Answer
              Set Programming rules that reject encodings violating Cleveland–McGill or contrast
              constraints before rendering).
            </p>
          ),
        },
      ],
    },
    {
      id: 'object-constancy-signals',
      number: '5.2.2',
      title: 'Object Constancy, Key Functions & Animated Transitions',
      depth: 'internals',
      summary:
        'Why index-based updates corrupt identity during sorting/filtering, how keyed joins maintain object constancy, and Heer–Robertson transition timing bounds.',
      terms: [
        'Object Constancy',
        'Key Function',
        'Enter-Update-Exit',
        'Staged Transition',
        'Change Blindness',
      ],
      slides: [
        {
          id: 'constancy-vocab',
          title: 'Why Transitions Lie When DOM Nodes Lose Identity',
          subtitle: 'Defining object constancy, key functions, and staged animations',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Object constancy ensures each graphical mark stays bound to the same logical entity across sorts, filters, and updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Silent Animation Bug:</strong> You sort a bar chart of 4 cloud
                  services from Alphabetical to Descending Latency. Instead of bars swapping rows,
                  the top bar stretches from 30 ms to 90 ms and re-labels itself from{' '}
                  <code>API</code> to <code>Auth</code>! Why did the eye follow the wrong bar?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Object Constancy</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A perceptual principle: if a bar represents <code>API</code> before a sort or
                      time step, that <strong>exact visual object</strong> must move to{' '}
                      <code>API</code>&apos;s new position—never morph into <code>Auth</code>.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Key Function (d =&gt; d.id)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The identity function passed to <code>.data(rows, d =&gt; d.id)</code> (or
                      React&apos;s <code>key=&#123;row.id&#125;</code>). Without it, frameworks match
                      elements by array index <code>0, 1, 2...</code>!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Staged Transitions &amp; Change Blindness</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Jumping instantly between states causes <strong>change blindness</strong>{' '}
                    (viewers miss which items moved). Conversely, animating scale + position + color
                    simultaneously overwhelms tracking—<strong>staging</strong> them (exit &rarr;
                    move/rescale &rarr; enter) cuts tracking errors sharply.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This is one of the most common subtle bugs in React and D3 dashboards alike: using{' '}
                <code>key=&#123;index&#125;</code> in React or omitting the second argument of{' '}
                <code>selection.data(data)</code> in D3.
              </p>
              <p>
                Whenever data is re-ordered or filtered, index matching binds row <code>0</code> of
                the new array to DOM element <code>0</code> of the old array. Visually, bar #0
                appears to grow or shrink while its text label snaps silently—actively misleading the
                viewer about which entity changed.
              </p>
            </>
          ),
        },
        {
          id: 'constancy-diagram',
          title: 'Index Join vs. Keyed Join on Re-Sort',
          subtitle: 'How one missing key parameter turns a rank swap into a fake value spike',
          tag: 'Visual Comparison',
          takeaway:
            'Always key data marks by immutable domain ID (service, country, nodeId)—never by array index.',
          visual: <ObjectConstancyKeySvg />,
          notes: (
            <>
              <p>
                Compare the left and right panels carefully:
              </p>
              <ul>
                <li>
                  <strong>Left (Index Join):</strong> Slot 0 keeps the blue <code>API</code> box and
                  stretches it horizontally from width 30 to width 90 while changing the text inside
                  to <code>Auth</code>. A viewer tracking the blue bar concludes &ldquo;API tripled!&rdquo;
                </li>
                <li>
                  <strong>Right (Keyed Join):</strong> Passing <code>d =&gt; d.service</code>{' '}
                  matches <code>key=API</code> to <code>key=API</code> in slot 1 and{' '}
                  <code>key=Auth</code> to <code>key=Auth</code> in slot 0. The two bars cross paths
                  vertically while keeping their exact color and width.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'constancy-state-trace',
          title: 'Worked Trace: Keyed Enter-Update-Exit Diff Step-by-Step',
          subtitle: 'Tracing DOM nodes when API stays, Billing exits, and Cache enters',
          tag: 'Worked Trace',
          takeaway:
            'A keyed join computes a set diff in O(N) using a hash map from key string to existing DOM node.',
          visual: (
            <StateTrace
              title="Keyed Data-Join Reconciliation (Old: [API, Auth, Billing] -> New: [Auth, API, Cache])"
              columns={['Key / Node', 'Bucket & Action', 'Visual State']}
              steps={[
                {
                  label: '1. Build Old Key Map',
                  summary: 'Index existing DOM elements by d.service before touching the DOM.',
                  status: 'normal',
                  state: {
                    'key=API': 'DOM#1 (y=0, w=30)',
                    'key=Auth': 'DOM#2 (y=36, w=90)',
                    'key=Billing': 'DOM#3 (y=72, w=60)',
                    'key=Cache': '(not in DOM yet)',
                  },
                },
                {
                  label: '2. Partition into Enter / Update / Exit',
                  summary: 'Match new array [Auth, API, Cache] against the Old Key Map.',
                  status: 'normal',
                  state: {
                    'key=API': 'UPDATE (reuse DOM#1)',
                    'key=Auth': 'UPDATE (reuse DOM#2)',
                    'key=Billing': 'EXIT (unmatched old node DOM#3)',
                    'key=Cache': 'ENTER (new key -> create DOM#4)',
                  },
                },
                {
                  label: '3. Stage 1 — Exit & Update Position',
                  summary: 'Fade out Billing (DOM#3) first, then slide Auth up and API down.',
                  status: 'ok',
                  state: {
                    'key=API': 'DOM#1 slides y: 0 -> 36 (w=30)',
                    'key=Auth': 'DOM#2 slides y: 36 -> 0 (w=90)',
                    'key=Billing': 'DOM#3 opacity -> 0, then .remove()',
                    'key=Cache': 'DOM#4 awaits stage 2 at y=72',
                  },
                },
                {
                  label: '4. Stage 2 — Enter New Mark',
                  summary: 'Reveal Cache (DOM#4) cleanly after existing bars settle.',
                  status: 'ok',
                  state: {
                    'key=API': 'Settled at y=36 (blue identity intact)',
                    'key=Auth': 'Settled at y=0 (amber identity intact)',
                    'key=Billing': 'Removed cleanly from DOM',
                    'key=Cache': 'DOM#4 fades in at y=72 (w=45)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through the trace to see why <strong>staging</strong> (Exit &rarr; Move/Update
              &rarr; Enter) matters: removing <code>Billing</code> first clears visual clutter before{' '}
              <code>Auth</code> and <code>API</code> swap slots, and fading <code>Cache</code> in
              last prevents viewers from confusing the newly entered bar with a moved bar.
            </p>
          ),
        },
        {
          id: 'constancy-bounds-check',
          title: 'Animation Timing Bounds, Reduced Motion & Check',
          subtitle: 'Formal timing invariants from Heer & Robertson (2007) plus accessibility gates',
          tag: 'Theory & Check',
          fragments: 1,
          takeaway:
            'Keep chart transitions between 300 ms and 1,000 ms, and collapse to 0 ms whenever prefers-reduced-motion is active.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Animated Transition Duration & Tracking Bounds (Heer & Robertson, 2007)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Minimum Duration for Eye Tracking',
                    tex: 'T_{\\text{min}} \\approx 300\\text{ ms}',
                    note: 'Below ~200–300 ms, abrupt jumps behave like cut-scenes and trigger change blindness.',
                  },
                  {
                    label: 'Maximum Duration Before Impatience',
                    tex: 'T_{\\text{max}} \\approx 1{,}000\\text{ ms}',
                    note: 'Above ~1.0–1.2 s, analysts feel sluggish lag during rapid exploratory sorting/filtering.',
                  },
                  {
                    label: 'Staged Budget Split',
                    tex: 'T_{\\text{total}} = T_{\\text{exit}} + T_{\\text{move/scale}} + T_{\\text{enter}} \\in [450,\\, 900]\\text{ ms}',
                    note: 'Example: 150 ms exit + 400 ms eased move/rescale + 150 ms enter = 700 ms.',
                  },
                  {
                    label: 'Accessibility Gate (WCAG 2.3.3)',
                    tex: 'T_{\\text{eff}} = \\begin{cases} 0\\text{ ms} & \\text{if } \\texttt{prefers-reduced-motion: reduce} \\\\ T_{\\text{total}} & \\text{otherwise} \\end{cases}',
                    note: 'Always honor reduced-motion settings to prevent vestibular discomfort.',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  scenario="In the Linked Brushing lab earlier, you toggled the Join mode from 'd => d.service' to 'index i' and clicked 'Sorted Asc'."
                  prompt="Why does an index-based join violate object constancy during sorting?"
                  options={[
                    {
                      id: 'a',
                      label: 'It forces the GPU to recompile the shader on every sort',
                      detail: 'SVG/HTML DOM joins do not compile shaders.',
                    },
                    {
                      id: 'b',
                      label: 'It runs slower than O(N) because index lookup is quadratic',
                      detail: 'Index lookup is O(1); the bug is semantic identity loss, not speed.',
                    },
                    {
                      id: 'c',
                      label: 'It disables prefers-reduced-motion in CSS transitions',
                      detail: 'Reduced motion is controlled by media queries/context, not the key function.',
                    },
                    {
                      id: 'd',
                      label: 'It matches old DOM marks to new rows by array slot instead of domain ID, causing marks to morph across distinct entities',
                      detail: 'Correct: slot 0 changes entity identity instead of the original entity moving to its new rank.',
                    },
                  ]}
                  correctId="d"
                  explanation="Matching by array index binds DOM element i to whichever item happens to sit at index i after sorting, causing marks to change entity identity instead of preserving object constancy."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how the <code>Derivation</code> balances human perception (too fast = change
              blindness; too slow = explorer frustration) with WCAG 2.3.3 (motion from interactions
              must yield to <code>prefers-reduced-motion</code>).
            </p>
          ),
        },
      ],
    },
  ],
};
