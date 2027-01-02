import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, StateTrace } from '@/primitives';

function SvgVsCanvasPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Retained-mode SVG DOM explosion pipeline versus immediate-mode HTML5 2D Canvas path batching"
    >
      {/* Top: SVG Retained Mode */}
      <rect x="20" y="14" width="780" height="104" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="36" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Retained Mode: SVG (&lt;circle&gt; per datum &mdash; O(N) DOM Nodes)
      </text>

      <rect x="36" y="46" width="170" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="121" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        50,000 DOM Nodes
      </text>
      <text x="121" y="86" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        ~70 MB JS + C++ heap
      </text>

      <line x1="208" y1="75" x2="232" y2="75" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="235" y="46" width="170" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="320" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        CSS Style + Hit Tree
      </text>
      <text x="320" y="86" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Recalc + bounding boxes
      </text>

      <line x1="407" y1="75" x2="431" y2="75" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="434" y="46" width="170" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="519" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Rasterize Every Node
      </text>
      <text x="519" y="86" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Per-node paint overhead
      </text>

      <line x1="606" y1="75" x2="630" y2="75" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="633" y="46" width="153" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="709" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        ~180–450 ms / frame
      </text>
      <text x="709" y="86" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        2–5 FPS pan/zoom stall!
      </text>

      {/* Bottom: Canvas 2D Immediate Mode */}
      <rect x="20" y="134" width="780" height="104" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="36" y="154" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Immediate Mode: HTML5 2D Canvas (1 DOM Node + Path2D Color Batching)
      </text>

      <rect x="36" y="166" width="170" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="121" y="188" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        1 &lt;canvas&gt; + TypedArray
      </text>
      <text x="121" y="206" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        0.8 MB Float32Array (50k)
      </text>

      <line x1="208" y1="195" x2="232" y2="195" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="235" y="166" width="170" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="320" y="188" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Group by Fill Color
      </text>
      <text x="320" y="206" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        1 beginPath() per color
      </text>

      <line x1="407" y1="195" x2="431" y2="195" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="434" y="166" width="170" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="519" y="188" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Single fill() Flush
      </text>
      <text x="519" y="206" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Avoids 50k state switches
      </text>

      <line x1="606" y1="195" x2="630" y2="195" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="633" y="166" width="153" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="709" y="188" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        ~8–12 ms / frame
      </text>
      <text x="709" y="206" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        60 FPS up to ~100k marks
      </text>
    </svg>
  );
}

function ColorPickingCanvasSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dual-canvas offscreen color picking translating pointer coordinates into a 24-bit integer row ID in O(1) time"
    >
      {/* Left: Visible Display Canvas */}
      <rect x="20" y="16" width="245" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="142" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Visible Display Canvas
      </text>
      <rect x="40" y="52" width="205" height="122" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <circle cx="95" cy="118" r="14" fill="var(--accent)" opacity="0.85" />
      <circle cx="148" cy="100" r="14" fill="var(--warn)" opacity="0.85" />
      <circle cx="188" cy="132" r="14" fill="var(--accent)" opacity="0.85" />
      {/* Cursor crosshair */}
      <line x1="148" y1="80" x2="148" y2="120" stroke="var(--text)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="128" y1="100" x2="168" y2="100" stroke="var(--text)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="142" y="196" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Pointer hover at (x=148, y=100)
      </text>

      {/* Arrow 1 */}
      <line x1="268" y1="112" x2="306" y2="112" stroke="var(--accent)" strokeWidth="2" />
      <text x="287" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        same xy
      </text>

      {/* Center: Hidden Offscreen Picking Canvas */}
      <rect x="310" y="16" width="245" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="432" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Offscreen Picking Canvas
      </text>
      <rect x="330" y="52" width="205" height="122" rx="4" fill="#000000" stroke="var(--border)" />
      {/* Exact same shapes painted with unique solid RGB IDs, no anti-aliasing! */}
      <circle cx="385" cy="118" r="14" fill="rgb(0, 0, 1)" stroke="#475569" strokeWidth="1" />
      <circle cx="438" cy="100" r="14" fill="rgb(0, 1, 200)" stroke="#e2e8f0" strokeWidth="1.4" />
      <circle cx="478" cy="132" r="14" fill="rgb(0, 2, 14)" stroke="#475569" strokeWidth="1" />
      <text x="432" y="196" textAnchor="middle" fontSize="9.2" fill="var(--purple)">
        getImageData(148, 100, 1, 1) &rarr; (0, 1, 200)
      </text>

      {/* Arrow 2 */}
      <line x1="558" y1="112" x2="596" y2="112" stroke="var(--ok)" strokeWidth="2" />
      <text x="577" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        decode
      </text>

      {/* Right: O(1) Lookup Result */}
      <rect x="600" y="34" width="200" height="160" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="700" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. O(1) Row Lookup
      </text>
      <text x="700" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        id = (R&lt;&lt;16)|(G&lt;&lt;8)|B
      </text>
      <text x="700" y="112" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        id = (0)|(256)|200 = 456
      </text>
      <text x="700" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Returns rows[455] instantly!
      </text>
      <text x="700" y="166" textAnchor="middle" fontSize="8.8" fill="var(--warn)">
        Must disable alpha &amp; AA!
      </text>
    </svg>
  );
}

export const browserRenderingCliffsTopic: Topic = {
  id: 'browser-rendering-cliffs',
  number: '6.1',
  title: 'SVG DOM Explosion Cliffs & HTML5 2D Canvas Batching',
  summary:
    'Understand why SVG stalls past ~10,000 marks, how HTML5 2D Canvas path batching restores 60 FPS, and how offscreen color-picking recovers O(1) hover hit-testing.',
  status: 'ready',
  sections: [
    {
      id: 'svg-dom-explosion-cliff',
      number: '6.1.1',
      title: 'Why SVG Dies at 10k+ Nodes: Retained DOM vs. Canvas',
      depth: 'concept',
      summary:
        'Contrast retained-mode SVG scenegraphs against immediate-mode Canvas 2D and compute memory and frame-time budgets across 1k–100k marks.',
      terms: [
        'Retained Mode (SVG)',
        'Immediate Mode (Canvas)',
        'DOM Node Explosion',
        'Frame Budget (16.6 ms)',
        'Path Batching',
      ],
      slides: [
        {
          id: 'svg-cliff-vocab',
          title: 'The 50,000-Circle Freeze: Why SVG Hits a Wall',
          subtitle: 'Defining retained mode, immediate mode, and browser frame budgets on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Every SVG mark is a persistent browser DOM node with CSS, layout, and event baggage; Canvas marks are stateless ink on a single bitmap.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Production Freeze:</strong> A scatter plot works smoothly in QA with
                  400 rows. In production, a user loads 45,000 telemetry events into the same D3 SVG
                  chart. Panning or brushing drops to <strong>2 FPS</strong> and memory spikes by
                  hundreds of megabytes. Why did a simple scatter plot melt the tab?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Retained Mode (SVG)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every <code>&lt;circle&gt;</code> or <code>&lt;rect&gt;</code> stays alive in
                      the browser&apos;s DOM tree (plus C++ layout/render tree). You get free CSS
                      hover, crisp vector zoom, and native DOM events—at ~1–2 KB of memory and
                      per-node style/hit-test overhead per mark.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Immediate Mode (2D Canvas)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The DOM holds only <strong>one</strong> <code>&lt;canvas&gt;</code> element.
                      Your JS loop paints pixels onto a bitmap and immediately forgets the geometry.
                      Zero DOM tree overhead—though you must implement hover hit-testing and DPI
                      scaling yourself.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">The 60 FPS Frame Budget (16.67 ms)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    At 60 Hz refresh, JS + browser style + layout + paint + composite must finish
                    within <strong>16.67 ms</strong>. Note: deep V8/Blink layout engine internals
                    belong to <em>webdev</em>; here we budget <strong>visualization mark counts</strong>{' '}
                    against backend choice.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The fundamental rule of browser visualization architecture is{' '}
                <strong>mark count dictates rendering tier</strong>:
              </p>
              <ul>
                <li>
                  <strong>&lt; 2,000–5,000 marks:</strong> SVG is unbeatable—sharp at any zoom,
                  effortless CSS styling, and native keyboard/ARIA accessibility.
                </li>
                <li>
                  <strong>5,000 – 100,000 marks:</strong> HTML5 2D Canvas drops DOM nodes from{' '}
                  <em>N</em> to <em>1</em>, buying a 10x–30x speedup when draws are batched.
                </li>
                <li>
                  <strong>100,000 – 10M+ marks:</strong> Even Canvas 2D CPU rasterization saturates
                  one thread; you must move to WebGL/WebGPU instancing or server/WASM pre-aggregation.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'svg-canvas-pipeline-diagram',
          title: 'Visualizing the SVG Cliff vs. Canvas Path Batching',
          subtitle: 'Why grouping Canvas fill() calls matters just as much as leaving the DOM',
          tag: 'Pipeline Diagram',
          takeaway:
            'Calling ctx.fill() 50,000 times inside a Canvas loop is still slow—batch marks sharing a color into one Path2D before flushing.',
          visual: <SvgVsCanvasPipelineSvg />,
          notes: (
            <>
              <p>
                Walk through the two rows carefully:
              </p>
              <ul>
                <li>
                  <strong>Top (SVG):</strong> Every mark enters the retained DOM tree, forcing
                  style matching, bounding-box tracking, and per-node paint calls. Past ~10k–15k
                  nodes, GC pauses and style recalculation blow past 16.67 ms.
                </li>
                <li>
                  <strong>Bottom (Canvas Batching):</strong> Even on Canvas, calling{' '}
                  <code>ctx.beginPath(); ctx.arc(...); ctx.fill();</code> 50,000 times triggers
                  50,000 GPU/Skia state flushes! Instead, sort or bucket points by{' '}
                  <code>fillStyle</code>, append all circles of one color into a single{' '}
                  <code>Path2D</code> (or <code>moveTo</code> subpaths), and call{' '}
                  <code>ctx.fill(path)</code> once per category.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'svg-cliff-worked-math',
          title: 'Worked Budget: Comparing 50,000 Points Across Backends',
          subtitle: 'Back-of-the-envelope memory and frame-time comparison',
          tag: 'Worked Example',
          fragments: 1,
          takeaway:
            'Replacing 50,000 SVG DOM nodes (~70 MB) with a Float32Array + Canvas path batch cuts memory ~80x and restores 60 FPS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Estimated Frame Render Time for N = 50,000 Scatter Points"
                defaultScale="log"
                items={[
                  {
                    label: 'SVG DOM (<circle> x 50k)',
                    sublabel: '50,000 DOM nodes, ~70 MB heap',
                    value: 260,
                    displayValue: '260 ms (3.8 FPS)',
                    tone: 'danger',
                  },
                  {
                    label: 'Unbatched Canvas 2D',
                    sublabel: '50,000 separate fill() flushes',
                    value: 42,
                    displayValue: '42 ms (24 FPS)',
                    tone: 'warn',
                  },
                  {
                    label: 'Batched Canvas 2D (4 color paths)',
                    sublabel: '4 Path2D flushes + Float32Array',
                    value: 9.5,
                    displayValue: '9.5 ms (60 FPS)',
                    tone: 'ok',
                  },
                  {
                    label: 'WebGL Instanced (1 draw call)',
                    sublabel: 'GPU parallel vertex + fragment',
                    value: 1.1,
                    displayValue: '1.1 ms (60 FPS)',
                    tone: 'accent',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="DevicePixelRatio (Retina) Trap on Canvas">
                  Always scale the backing canvas buffer by <code>window.devicePixelRatio</code>{' '}
                  (e.g., 2x on Retina screens) via <code>canvas.width = cssW * dpr</code> and{' '}
                  <code>ctx.scale(dpr, dpr)</code>; otherwise Canvas text and hairlines look blurry
                  compared to SVG.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice the middle bar in the chart! Leaving SVG for Canvas is only half the win—if
              you keep calling <code>ctx.fillStyle = ...</code> and <code>ctx.fill()</code> inside
              the per-point loop, Skia/CoreGraphics flushes 50,000 tiny draw commands (42 ms).
              Batching into 4 <code>Path2D</code> objects drops frame time under 10 ms.
            </p>
          ),
        },
        {
          id: 'svg-cliff-check',
          title: 'Architecture Check: Diagnosing Canvas & SVG Bottlenecks',
          subtitle: 'Identify why a newly ported Canvas chart still stutters at 22 FPS',
          tag: 'Concept Check',
          takeaway:
            'Always batch Canvas 2D marks by shared style state and avoid per-mark beginPath/fill flushes.',
          visual: (
            <CheckQuestion
              scenario="An engineer migrates a 40,000-point scatter plot from SVG to HTML5 2D Canvas, yet panning still runs at 20 FPS because their draw loop sets ctx.fillStyle, ctx.beginPath(), ctx.arc(), and ctx.fill() inside the 40,000-iteration loop."
              prompt="What is the highest-leverage fix within 2D Canvas before rewriting the chart in WebGL?"
              options={[
                {
                  id: 'a',
                  label: 'Move each point into its own separate <canvas> element so Chrome parallelizes them',
                  detail: '40,000 <canvas> elements re-creates the exact DOM explosion and exhausts GPU backing surfaces.',
                },
                {
                  id: 'b',
                  label: 'Set window.devicePixelRatio = 1 globally in JavaScript',
                  detail: 'devicePixelRatio is read-only and blurring the display does not eliminate 40,000 draw-call flushes.',
                },
                {
                  id: 'c',
                  label: 'Group points by fill color and accumulate arcs into one Path2D (calling moveTo before each arc) with a single ctx.fill() per color group',
                  detail: 'Correct: reducing 40,000 state flushes down to ~4–8 batched Path2D fills cuts CPU overhead dramatically.',
                },
                {
                  id: 'd',
                  label: 'Switch from Float32Array to an array of nested JSON objects',
                  detail: 'Nested objects increase GC pressure and hurt cache locality.',
                },
              ]}
              correctId="c"
              explanation="Canvas 2D state changes and individual fill() flushes dominate per-point cost. Batching geometry by color into Path2D objects (using moveTo to avoid connecting stray chords between arcs) drops 40,000 flushes down to a handful."
            />
          ),
          notes: (
            <p>
              Watch out for that small Canvas detail mentioned in option (c): if you call{' '}
              <code>path.arc(x, y, r, 0, Math.PI * 2)</code> repeatedly on one <code>Path2D</code>{' '}
              without <code>path.moveTo(x + r, y)</code> before each circle, Canvas draws straight
              connecting lines between consecutive dots!
            </p>
          ),
        },
      ],
    },
    {
      id: 'canvas-color-picking',
      number: '6.1.2',
      title: 'Canvas Hit-Testing: Offscreen Color Picking & Spatial Indices',
      depth: 'mechanism',
      summary:
        'Recover instant hover tooltips on HTML5 2D Canvas using 24-bit offscreen RGB ID encoding, and weigh color-picking buffers against spatial quadtrees.',
      terms: [
        'Color Picking',
        'Offscreen Hit Buffer',
        '24-bit RGB ID Encoding',
        'Quadtree Hit-Testing',
        'Anti-Aliasing Artifacts',
      ],
      slides: [
        {
          id: 'picking-vocab',
          title: 'How Do You Hover a Dot That Doesn’t Exist in the DOM?',
          subtitle: 'Introducing offscreen color picking and spatial index hit-testing',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Immediate-mode Canvas forgets every dot’s coordinates; recover hover targets in O(1) via color picking or O(log N) via a spatial quadtree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Lost Tooltip Problem:</strong> Moving 30,000 bars or polygons to
                  HTML5 Canvas made panning 60 FPS—but now <code>onMouseMove</code> only gives you
                  pixel coordinates <code>(x, y)</code>! Looping over 30,000 complex polygons on
                  every mouse move is too slow. How do Canvas/WebGL libraries know what you hovered?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Offscreen Color Picking</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Maintain a hidden second canvas of the same pixel size. Paint every mark{' '}
                      <code>i</code> using its <strong>integer index encoded as an RGB color</strong>{' '}
                      (e.g., <code>i=1 &rarr; #000001</code>). On hover, read 1 pixel at{' '}
                      <code>(x, y)</code> and decode the ID in <strong>O(1)</strong> time!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Spatial Quadtree / R-Tree</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Index point/box coordinates in a hierarchical 2D tree (e.g.,{' '}
                      <code>d3-quadtree</code> or <code>flatbush</code>). Supports nearest-neighbor
                      snap within a radius (Voronoi feel) without maintaining a second pixel buffer.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Color Picking Needs Exact Pixel IDs</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Danger: Anti-Aliasing &amp; Alpha Blending!</strong> If a mark edge blends
                    50% of <code>rgb(0,0,1)</code> with black background <code>rgb(0,0,0)</code>,
                    the blended color decodes to a fake ID! Picking buffers must use solid alpha{' '}
                    <code>1.0</code> and disable smoothing/anti-aliasing (or round/WebGL{' '}
                    <code>NEAREST</code> filtering).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Offscreen color picking shines for irregular shapes (choropleth county polygons,
                treemaps, curved Sankey ribbons, rotated bars) where geometric point-in-polygon math
                is tricky or slow. By letting the rasterizer solve geometry into an ID bitmap, any
                shape complexity reduces to a single <code>getImageData(x, y, 1, 1)</code> lookup!
              </p>
            </>
          ),
        },
        {
          id: 'picking-diagram',
          title: 'Inside Dual-Canvas Offscreen Color Picking',
          subtitle: 'Encoding row IDs into 24-bit RGB channels and decoding on pointer move',
          tag: 'Mechanism Diagram',
          takeaway:
            '24-bit RGB supports 16,777,215 unique selectable marks (reserve RGB (0,0,0) for empty background).',
          visual: <ColorPickingCanvasSvg />,
          notes: (
            <>
              <p>
                Trace the three steps across the diagram:
              </p>
              <ol>
                <li>
                  <strong>Visible Canvas:</strong> Draws pretty semi-transparent circles colored by
                  service category.
                </li>
                <li>
                  <strong>Offscreen Picking Canvas:</strong> Draws the exact same circles at the
                  exact same <code>(x, y)</code> coordinates, except fill color is{' '}
                  <code>idToRgb(rowIndex + 1)</code> (adding <code>+1</code> reserves{' '}
                  <code>(0,0,0)</code> for empty canvas background!).
                </li>
                <li>
                  <strong>Decode on Hover:</strong> Reading 1 pixel returns <code>[0, 1, 200, 255]</code>.
                  Bitwise shifting reconstructs ID <code>456</code> &rarr; <code>rows[455]</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'picking-state-trace',
          title: 'Worked Trace: 24-Bit RGB Encoding & Anti-Aliasing Edge Case',
          subtitle: 'Step through encoding, hovering, and catching a blended edge pixel',
          tag: 'Worked Trace',
          takeaway:
            'In 2D Canvas where anti-aliasing cannot be fully disabled on arcs, either use a WebGL picking framebuffer or check a 3x3 mode / quadtree fallback.',
          visual: (
            <StateTrace
              title="Color-Picking Encode / Decode Trace (Row Index 455 -> Encoded ID 456)"
              columns={['Stage / Register', 'Value', 'Mechanism']}
              steps={[
                {
                  label: '1. Encode Row 455 (+1 Background Offset)',
                  summary: 'Reserve ID 0 = (0,0,0) for empty space; encode id = 455 + 1 = 456.',
                  status: 'normal',
                  state: {
                    'rowIdx -> id': '455 -> 456 (0x0001C8)',
                    'R = (id >> 16) & 0xFF': '0',
                    'G = (id >> 8) & 0xFF': '1',
                    'B = id & 0xFF': '200 (0xC8)',
                  },
                },
                {
                  label: '2. Interior Pixel Hit',
                  summary: 'Cursor lands squarely inside circle; getImageData returns exact RGB.',
                  status: 'ok',
                  state: {
                    'getImageData(x,y,1,1)': 'rgba(0, 1, 200, 255)',
                    'Decoded id': '(0 << 16) | (1 << 8) | 200 = 456',
                    'Lookup rows[id - 1]': 'rows[455] (Exact hit!)',
                    'Alpha check (A === 255)': 'Valid solid pixel',
                  },
                },
                {
                  label: '3. Anti-Aliased Edge Pixel Trap',
                  summary: 'On HTML5 2D Canvas, edge pixel blends 50% with black background!',
                  status: 'fault',
                  state: {
                    'getImageData(edge)': 'rgba(0, 0, 100, 255)',
                    'Decoded id': '100 (WRONG! Points to rows[99]!)',
                    'Root cause': 'Canvas 2D always anti-aliases arc() edges',
                    'Mitigation': 'Use WebGL un-antialiased FBO OR paint 2x ID halo / quadtree',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step 3 exposes a notorious real-world bug: on HTML5 2D Canvas, browsers anti-alias{' '}
              <code>arc()</code> edges automatically! If you rely on 2D Canvas color picking, either
              verify neighbors match or switch to a <strong>Quadtree</strong> for points and reserve{' '}
              <strong>WebGL offscreen Framebuffer Objects (FBO)</strong> with{' '}
              <code>antialias: false</code> for pixel-exact picking!
            </p>
          ),
        },
        {
          id: 'picking-tradeoffs-check',
          title: 'Trade-Off Check: Color Picking vs. Quadtree Hit-Testing',
          subtitle: 'Compare memory, fuzziness, and shape generality across the two strategies',
          tag: 'Trade-Off Check',
          takeaway:
            'Use a Quadtree for scatter dots with snap radius; use WebGL FBO color picking for complex polygons, ribbons, or GPU-projected geometry.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Spatial Quadtree (d3-quadtree / flatbush)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Best for:</strong> Points &amp; axis-aligned rectangles. Gives free{' '}
                    <em>snap-to-nearest</em> within 12 px even when dots are tiny (2 px), zero GPU
                    readback stall, and negligible extra memory.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Offscreen Color Picking (Deck.gl FBO)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Best for:</strong> Arbitrary polygons, arcs, 3D/projected choropleths,
                    and custom GPU shaders where the CPU does not even hold final screen polygons.
                    Note: GPU <code>readPixels</code> can stall if called unthrottled every frame.
                  </p>
                </div>
              </div>

              <CheckQuestion
                scenario="You build a scatter plot of 60,000 tiny 2-pixel dots on 2D Canvas. Users complain that hovering a 2-pixel dot requires surgical mouse precision, and when they graze the edge of a dot, the wrong tooltip flashes briefly."
                prompt="Which hit-testing upgrade solves BOTH the 2-pixel precision frustration and the anti-aliased edge misidentification?"
                options={[
                  {
                    id: 'a',
                    label: 'Replace the offscreen picking buffer with a 2D spatial Quadtree using quadtree.find(x, y, 10) snap radius',
                    detail: 'Correct: a Quadtree finds the nearest point within 10 px in O(log N) time with zero anti-aliasing color corruption.',
                  },
                  {
                    id: 'b',
                    label: 'Encode row IDs using opacity (alpha) instead of RGB channels',
                    detail: 'Alpha only gives 256 values and still suffers from edge blending.',
                  },
                  {
                    id: 'c',
                    label: 'Encode row IDs in 8-bit grayscale on the visible canvas',
                    detail: 'Only supports 255 marks and ruins the visible chart colors.',
                  },
                  {
                    id: 'd',
                    label: 'Run a linear O(N) distance scan across all 60,000 points inside React state on every mousemove',
                    detail: 'O(N) plus React re-renders can exceed frame budget on complex interactions.',
                  },
                ]}
                correctId="a"
                explanation="For small scatter points, a spatial Quadtree (d3-quadtree or flatbush) provides O(log N) nearest-neighbor search within a comfortable 10px cursor radius and completely avoids anti-aliased RGB edge decoding bugs."
              />
            </div>
          ),
          notes: (
            <p>
              Deck.gl actually combines the best of WebGL color picking with ergonomics: it renders
              a small <code>(2r+1) &times; (2r+1)</code> picking patch around the mouse cursor into
              an un-antialiased offscreen WebGL framebuffer and spirals outward from center to find
              the closest picked object ID within radius <code>r</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
