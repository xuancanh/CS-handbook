import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { BrowserRenderPipelineLab } from './labs/BrowserRenderPipelineLab';

function PipelineStagesAndTriggersSvg() {
  const cols = [
    { label: '1. Style', sub: 'Main Thread', x: 188, tone: 'purple' as const },
    { label: '2. Layout', sub: 'Main Thread', x: 312, tone: 'danger' as const },
    { label: '3. Paint', sub: 'Main Thread', x: 436, tone: 'teal' as const },
    { label: '4. Raster', sub: 'Worker Pool', x: 560, tone: 'warn' as const },
    { label: '5. Composite', sub: 'GPU Thread', x: 684, tone: 'ok' as const },
  ];

  const rows = [
    {
      prop: 'left, top, width',
      desc: 'Geometry change',
      y: 112,
      cells: ['RUN', 'RUN', 'RUN', 'RUN', 'RUN'],
      tone: 'danger' as const,
    },
    {
      prop: 'color, box-shadow',
      desc: 'Visual paint only',
      y: 146,
      cells: ['RUN', 'SKIP', 'RUN', 'RUN', 'RUN'],
      tone: 'warn' as const,
    },
    {
      prop: 'transform, opacity',
      desc: 'Compositor layer',
      y: 180,
      cells: ['FAST', 'SKIP', 'SKIP', 'SKIP', 'GPU'],
      tone: 'ok' as const,
    },
  ];

  const toneMap = {
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Cascading Style Sheets property triggers across Style, Layout, Paint, Raster, and Graphics Processing Unit Composite stages"
    >
      <defs>
        <marker id="pipe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="800"
        height="210"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="29" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Cascading Style Sheets (CSS) Trigger Matrix: Central Processing Unit (CPU) vs. Graphics Processing Unit (GPU)
      </text>

      {/* Left Column Header */}
      <rect x="24" y="46" width="150" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="99" y="67" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Mutated Property
      </text>
      <text x="99" y="83" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Document Object Model (DOM)
      </text>

      {/* 5 Stage Header Boxes */}
      {cols.map((c, idx) => {
        const tm = toneMap[c.tone];
        return (
          <g key={c.label}>
            <rect
              x={c.x}
              y={46}
              width="114"
              height="48"
              rx="7"
              fill={tm.fill}
              stroke={tm.stroke}
              strokeWidth="1.5"
            />
            <text
              x={c.x + 57}
              y={67}
              textAnchor="middle"
              fontSize="10.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {c.label}
            </text>
            <text x={c.x + 57} y={83} textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
              {c.sub}
            </text>
            {idx < cols.length - 1 && (
              <line
                x1={c.x + 115}
                y1={70}
                x2={c.x + 123}
                y2={70}
                stroke="var(--border-strong)"
                strokeWidth="1.5"
                markerEnd="url(#pipe-arr)"
              />
            )}
          </g>
        );
      })}

      {/* Trigger Rows */}
      {rows.map((row) => {
        const tm = toneMap[row.tone];
        return (
          <g key={row.prop}>
            <rect x="24" y={row.y} width="150" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text
              x="99"
              y={row.y + 13}
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {row.prop}
            </text>
            <text x="99" y={row.y + 24} textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
              {row.desc}
            </text>

            {row.cells.map((cell, cIdx) => {
              const colX = cols[cIdx].x;
              const isSkip = cell === 'SKIP';
              return (
                <g key={`${row.prop}-${cIdx}`}>
                  <rect
                    x={colX}
                    y={row.y}
                    width="114"
                    height="28"
                    rx="6"
                    fill={isSkip ? 'var(--bg-subtle)' : tm.fill}
                    stroke={isSkip ? 'var(--border)' : tm.stroke}
                    strokeWidth={isSkip ? 1 : 1.4}
                    opacity={isSkip ? 0.5 : 1}
                  />
                  <text
                    x={colX + 57}
                    y={row.y + 18}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isSkip ? 'var(--text-muted)' : tm.stroke}
                  >
                    {cell}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function ContainmentBoundarySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Uncontained Document Object Model dirty propagation across ancestors and siblings versus CSS contain: strict and content-visibility: auto isolating subtrees"
    >
      <defs>
        <marker id="cnt-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Uncontained Global Tree */}
      <rect x="14" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Uncontained Tree: O(N) Dirty Propagation
      </text>

      <rect x="122" y="46" width="170" height="26" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="207" y="63" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;body&gt; (Re-laid out!)
      </text>

      <rect x="44" y="92" width="126" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="107" y="110" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;main&gt; (Dirty)
      </text>

      <rect x="224" y="92" width="166" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="307" y="110" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;aside&gt; (Re-measured)
      </text>

      <rect x="36" y="138" width="142" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="107" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        .card text mutated
      </text>

      {/* Propagation arrows */}
      <line x1="107" y1="138" x2="107" y2="122" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cnt-err)" />
      <line x1="130" y1="92" x2="178" y2="74" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cnt-err)" />
      <line x1="236" y1="72" x2="284" y2="90" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#cnt-err)" />

      <text x="207" y="194" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Child box size can push parents &amp; siblings, forcing wide reflows
      </text>

      {/* Right: Contained Subtree & content-visibility */}
      <rect x="420" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. contain: strict &amp; content-visibility: auto
      </text>

      <rect x="538" y="46" width="150" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="613" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &lt;body&gt; (Clean ✓)
      </text>

      {/* Containment Boundary Box */}
      <rect
        x="436"
        y="86"
        width="172"
        height="88"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <text x="522" y="104" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        contain: strict
      </text>
      <text x="522" y="118" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        size + layout + style + paint
      </text>
      <rect x="444" y="128" width="156" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="522" y="149" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        .widget mutated (O(k))
      </text>

      {/* Off-screen content-visibility box */}
      <rect x="622" y="86" width="168" height="88" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="706" y="104" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        content-visibility: auto
      </text>
      <text x="706" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Off-screen Section
      </text>
      <text x="706" y="140" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Layout &amp; Paint SKIPPED!
      </text>
      <text x="706" y="156" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        contain-intrinsic-size
      </text>

      <text x="613" y="194" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Containment caps traversal at subtree root; off-screen subtrees cost 0 ms
      </text>
    </svg>
  );
}

export const layoutPaintCompositorAndSotaTopic: Topic = {
  id: 'layout-paint-compositor',
  number: '2.2',
  title: 'Layout / Reflow, Paint, GPU Compositing & CSS Containment',
  summary:
    'Distinguish Layout (Reflow) from Paint and Graphics Processing Unit (GPU) Compositing, eliminate Forced Synchronous Layout thrashing, and bound rendering cost with CSS Containment and content-visibility.',
  status: 'ready',
  sections: [
    {
      id: 'layout-paint-compositor-stages',
      number: '2.2.1',
      title: 'Layout (Reflow) vs. Paint vs. GPU Compositing & Thrashing',
      depth: 'mechanism',
      summary:
        'Map CSS properties to the pipeline stages they invalidate, understand compositor layer promotion and GPU tile rasterization, and diagnose Forced Synchronous Layout (offsetHeight) thrashing.',
      prerequisites: ['Section 2.1.2 (Render Tree)'],
      terms: [
        'Layout (Reflow)',
        'Paint & Rasterization',
        'GPU Compositing',
        'Forced Synchronous Layout',
        'Compositor Layer Promotion',
      ],
      slides: [
        {
          id: 'layout-paint-compositor-stages-overview',
          title: 'Layout (Reflow) vs. Paint vs. Graphics Processing Unit (GPU) Compositing',
          subtitle: 'Why mutating left drops frames while transform and opacity glide at 120 Hz',
          tag: 'Mechanism · Frame Pipeline',
          fragments: 3,
          takeaway:
            'Layout computes box geometry, Paint records and rasterizes pixel tiles, and GPU Compositing blends pre-rasterized textures—so compositor-only properties (transform, opacity) bypass Layout and Paint.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PipelineStagesAndTriggersSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Layout (Reflow) — Geometry Tree
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Computes exact <code>(x, y, width, height)</code> coordinates in viewport space (CSS Box Model,
                      Flexbox, Grid, line wrapping). Changing <code>width</code>, <code>left</code>, or{' '}
                      <code>font-size</code> can cascade down—and back up—the Render Tree.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Paint &amp; Tile Rasterization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Records vector draw commands (Display Lists: fill rect, border, text glyphs,{' '}
                      <code>box-shadow</code>), splits layers into 256×256 px tiles, and rasterizes pixels into GPU
                      textures via <strong>Skia</strong> (Chromium’s 2D graphics engine) using{' '}
                      <strong>Ganesh</strong> (its traditional OpenGL/Vulkan backend) or <strong>Graphite</strong> (its
                      modern Metal/Vulkan/Direct3D 12 GPU backend).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. GPU Compositor Thread
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Separate from the Main Thread! Takes already-rasterized layer textures and transforms/blends them
                      on the GPU. CSS animations on <code>transform</code> and <code>opacity</code> run smoothly even
                      while JavaScript blocks the Main Thread!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the trigger matrix diagram from top to bottom and left to right across its five columns:
              </p>
              <ol>
                <li>
                  <strong>Row 1 (<code>left, top, width</code> — Panel 1):</strong> Changing box geometry triggers all
                  five stages (<code>Style → Layout → Paint → Raster → Composite</code>) because shifting one box can
                  reposition siblings and ancestors across the Main Thread.
                </li>
                <li>
                  <strong>Row 2 (<code>color, box-shadow</code> — Panel 2):</strong> Geometry stays unchanged, so the
                  engine marks <code>Layout</code> as <code>SKIP</code>, re-records Paint display lists, and has worker
                  threads re-rasterize affected 256×256 px tiles via Skia (Ganesh or Graphite) before GPU compositing.
                </li>
                <li>
                  <strong>Row 3 (<code>transform, opacity</code> — Panel 3):</strong> On a promoted compositor layer,
                  both <code>Layout</code> and <code>Paint/Raster</code> stay <code>SKIP</code>—only a fast style
                  update and GPU matrix/alpha blend run!
                </li>
              </ol>
              <p>
                Notice how modern engines (Chromium Blink, Firefox WebRender, Safari WebKit) decouple display-list
                painting from rasterization and compositing:
              </p>
              <ul>
                <li>
                  <strong>Layer promotion triggers:</strong> Elements with 3D transforms (<code>translateZ(0)</code>),{' '}
                  <code>will-change: transform</code>, active transform/opacity animations, <code>&lt;video&gt;</code>,
                  or <code>position: fixed</code> get promoted to separate compositor layers.
                </li>
                <li>
                  <strong>The <code>will-change</code> / Layer Explosion pitfall:</strong> Promoting 500 cards with{' '}
                  <code>will-change: transform</code> allocates 500 separate GPU backing textures—consuming tens of
                  megabytes of <strong>Video RAM (VRAM)</strong> (dedicated GPU graphics memory) and creating
                  overlapping-layer sorting overhead. Apply <code>will-change</code> sparingly!
                </li>
              </ul>
              <Callout kind="pitfall" title="Invisible Layer Promotion Traps">
                Promoting an element to its own compositor layer does <em>not</em> help if you animate{' '}
                <code>background-color</code> or <code>border-radius</code> (except hardware-accelerated filter/opacity
                paths), and an un-promoted child overlapping an animated layer can force implicit squashing/layer
                recreation every frame.
              </Callout>
            </>
          ),
          terms: ['Layout (Reflow)', 'Paint & Rasterization', 'GPU Compositing', 'Compositor Layer Promotion'],
          references: [
            {
              label: 'RenderingNG: An Architecture That Makes Blink Fast, Reliable, and Extensible',
              authors: 'Haraken, C. & Birsan, V.',
              venue: 'developer.chrome.com / Chromium Blog',
              year: 2021,
            },
            {
              label: 'Stick to Compositor-Only Properties and Manage Layer Count',
              authors: 'Lewis, P.',
              venue: 'web.dev / Google Web Fundamentals',
              year: 2023,
            },
          ],
        },
        {
          id: 'compositor-layers-and-frame-budget',
          title: 'Frame Budget Reality: Main-Thread Reflow vs. Compositor-Only Speed',
          subtitle: 'Comparing pipeline execution costs against 60 Hz (16.67 ms) and 120 Hz (8.33 ms) deadlines',
          tag: 'Mechanism · Latency Profile',
          fragments: 0,
          takeaway:
            'A 120 Hz ProMotion (variable-refresh-rate) display leaves only 8.33 ms per frame—compositor-only transform/opacity updates stay under 1 ms, while Forced Synchronous Layout blows past 4× frame budgets.',
          visual: (
            <MetricChart
              title="Typical Frame Cost vs. Display Refresh Deadlines (1,200-Node Page)"
              defaultScale="linear"
              items={[
                {
                  label: 'Forced Sync Thrash (40× offsetHeight)',
                  sublabel: '40 synchronous Style + Layout flushes inside JS',
                  value: 67.5,
                  displayValue: '67.5 ms (Drops 4 frames)',
                  tone: 'danger',
                },
                {
                  label: 'Geometry Animation (left / width)',
                  sublabel: 'Full Style + Layout + Paint + Raster + Composite',
                  value: 21.9,
                  displayValue: '21.9 ms (Misses 60 Hz)',
                  tone: 'warn',
                },
                {
                  label: '60 Hz Frame Budget Ceiling',
                  sublabel: '1000 ms / 60 frames per second',
                  value: 16.67,
                  displayValue: '16.67 ms target',
                  tone: 'purple',
                },
                {
                  label: '120 Hz Frame Budget Ceiling',
                  sublabel: '1000 ms / 120 frames per second',
                  value: 8.33,
                  displayValue: '8.33 ms target',
                  tone: 'teal',
                },
                {
                  label: 'Paint-Only Update (background-color)',
                  sublabel: 'Skips Layout; re-paints & re-uploads layer tiles',
                  value: 7.4,
                  displayValue: '7.4 ms (Main Thread)',
                  tone: 'accent',
                },
                {
                  label: 'Compositor-Only (transform / opacity)',
                  sublabel: 'Skips Layout & Paint; GPU matrix/alpha blend only',
                  value: 0.8,
                  displayValue: '0.8 ms (120 Hz locked)',
                  tone: 'ok',
                },
              ]}
              footnote="Representative Blink Main Thread + GPU Compositor timings on a mid-tier laptop/mobile CPU. Switch between Linear and Log₁₀ scales to inspect the 80× gap between thrashing and compositor-only updates."
            />
          ),
          notes: (
            <>
              <p>
                Read the chart bars from top to bottom against the two purple/teal refresh-deadline reference bars:
              </p>
              <ul>
                <li>
                  <strong>Top two bars (Over Budget):</strong> A 40× <code>offsetHeight</code> thrash loop burns{' '}
                  <code>67.5 ms</code> (dropping 4 consecutive 60 Hz frames), and animating <code>left/width</code>{' '}
                  takes <code>21.9 ms</code>—missing the <code>16.67 ms</code> 60 Hz ceiling.
                </li>
                <li>
                  <strong>Middle ceiling bars (60 Hz &amp; 120 Hz):</strong> In practice, browser overhead (input
                  handling, compositor commit, and <strong>Inter-Process Communication (IPC)</strong>—message passing
                  between the sandboxed renderer process and the GPU process) leaves only ~<strong>10–12 ms</strong> of
                  usable Main Thread time inside a <code>16.67 ms</code> 60 Hz frame, and ~<strong>5–6 ms</strong> on
                  120 Hz ProMotion displays.
                </li>
                <li>
                  <strong>Bottom two bars (Under Budget):</strong> A paint-only update (<code>7.4 ms</code>) fits 60 Hz
                  but already threatens 120 Hz, whereas a compositor-only <code>transform/opacity</code> update takes{' '}
                  <code>0.8 ms</code>—an 80× speedup over thrashing (toggle the chart’s <code>Log₁₀</code> scale to
                  inspect the gap).
                </li>
              </ul>
              <p>
                That is why moving continuous animations (drawers, carousels, parallax, skeleton shimmers) from{' '}
                <code>left/top/height</code> to <code>transform</code> and <code>opacity</code> is the single
                highest-leverage rendering optimization on the web.
              </p>
            </>
          ),
          terms: ['GPU Compositing'],
        },
        {
          id: 'forced-synchronous-layout-thrashing',
          title: 'Forced Synchronous Layout (FSL): How offsetHeight Causes Thrashing',
          subtitle: 'Interleaving JavaScript (JS) DOM geometry writes and reads forces immediate main-thread reflows',
          tag: 'Mechanism · Thrashing Bug',
          fragments: 0,
          takeaway:
            'Writing style geometry sets a dirty bit lazily; reading a layout metric (offsetHeight, getBoundingClientRect) forces synchronous Style + Layout immediately inside JavaScript.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Bad: Write–Read Interleaving (Thrashing)
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '0.5rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.74rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`for (const card of cards) {
  card.style.width = newWidth + 'px'; // Dirty!
  const h = card.offsetHeight;        // FORCES SYNC LAYOUT!
  card.style.height = h * 1.2 + 'px'; // Dirty again!
}`}</code>
                  </pre>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Good: Batch Reads Before Writes (1 Layout)
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '0.5rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.74rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`// Phase 1: Batch all reads against clean layout
const heights = cards.map(c => c.offsetHeight);
// Phase 2: Batch all writes (deferred to frame end)
cards.forEach((c, i) => {
  c.style.width = newWidth + 'px';
  c.style.height = heights[i] * 1.2 + 'px';
});`}</code>
                  </pre>
                </div>
              </div>

              <StateTrace
                title="Blink Layout Dirty-Bit Trace During 2-Iteration Thrashing Loop"
                columns={['Engine State', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'Before Loop',
                    summary: 'Previous frame finished cleanly. Both Style and Layout trees are up-to-date.',
                    status: 'ok',
                    state: {
                      NeedsStyleAndLayout: 'false (clean)',
                      SyncLayoutFlushes: '0',
                      MainThreadAction: 'Ready to run JS callback',
                    },
                  },
                  {
                    label: 'cards[0].style.width = ...',
                    summary: 'Write sets dirty bit lazily! No layout runs yet—browser hopes to batch more writes.',
                    status: 'normal',
                    state: {
                      NeedsStyleAndLayout: 'true (cards[0] invalidated)',
                      SyncLayoutFlushes: '0',
                      MainThreadAction: 'Queued dirty bit only (~0.01 ms)',
                    },
                  },
                  {
                    label: 'cards[0].offsetHeight',
                    summary: 'Reading offsetHeight with NeedsLayout=true forces synchronous UpdateStyleAndLayout right inside JS!',
                    status: 'fault',
                    state: {
                      NeedsStyleAndLayout: 'false (flushed synchronously!)',
                      SyncLayoutFlushes: '1 (forced reflow #1)',
                      MainThreadAction: 'JS paused while Blink reflows DOM',
                    },
                  },
                  {
                    label: 'cards[1].style.width = ...',
                    summary: 'Second iteration immediately re-dirties the layout tree right after the synchronous flush.',
                    status: 'normal',
                    state: {
                      NeedsStyleAndLayout: 'true (cards[1] invalidated)',
                      SyncLayoutFlushes: '1',
                      MainThreadAction: 'Layout tree invalidated again',
                    },
                  },
                  {
                    label: 'cards[1].offsetHeight',
                    summary: 'Another synchronous flush! Over N cards, this triggers N (or 2N) full main-thread reflows.',
                    status: 'fault',
                    state: {
                      NeedsStyleAndLayout: 'false (flushed synchronously!)',
                      SyncLayoutFlushes: '2 (→ N× in loop!)',
                      MainThreadAction: 'Frame deadline blown (Long Task > 50 ms)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two code panels at the top with the five-step <code>StateTrace</code> directly beneath them:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (Lazy Dirty Bit):</strong> Normally, writing <code>card.style.width</code> simply
                  flips <code>NeedsStyleAndLayout = true</code> and defers Layout until frame end—so 100 consecutive
                  writes in the <strong>Good</strong> panel coalesce into <strong>1</strong> Layout pass.
                </li>
                <li>
                  <strong>Step 3 (First Forced Flush):</strong> In the <strong>Bad</strong> panel, reading{' '}
                  <code>card.offsetHeight</code> while <code>NeedsStyleAndLayout</code> is <code>true</code> forces
                  Blink to run Style + Layout <em>synchronously</em> inside JavaScript before returning the pixel integer.
                </li>
                <li>
                  <strong>Steps 4–5 (Repeating Thrash → Long Task):</strong> The next iteration writes{' '}
                  <code>style.width</code> again, re-dirtying the tree right after the flush, and the next read forces
                  a second reflow—repeating <code>N</code> times and creating a <strong>Long Task</strong> (any
                  continuous main-thread task exceeding <code>50 ms</code>, which stalls user input).
                </li>
              </ol>
              <p>
                <strong>Forced Synchronous Layout (FSL)</strong> breaks batching whenever JavaScript reads any live
                geometric property while the layout tree is dirty:
              </p>
              <ul>
                <li>
                  <strong>Common layout-forcing readers:</strong> <code>offsetWidth</code>, <code>offsetHeight</code>,{' '}
                  <code>offsetTop</code>, <code>clientHeight</code>, <code>scrollTop</code>,{' '}
                  <code>getBoundingClientRect()</code>, <code>getComputedStyle(el).width</code>, and{' '}
                  <code>window.scrollY</code>.
                </li>
                <li>
                  <strong>How libraries solve it:</strong> Schedule reads first and writes second (classic{' '}
                  <code>fastdom</code> pattern), or replace polling <code>getBoundingClientRect()</code> with{' '}
                  <code>ResizeObserver</code> and <code>IntersectionObserver</code>, which deliver measurements
                  asynchronously after layout without forcing synchronous reflows!
                </li>
              </ul>
              <Callout kind="production" title="Detecting Thrashing in Chrome DevTools">
                Record a Performance trace: Forced Synchronous Layout appears as a purple <strong>Layout</strong> block
                nested <em>inside</em> a yellow <strong>Evaluate Script / Function Call</strong> bar with a red corner
                triangle labeled <em>“Forced reflow is a likely performance bottleneck.”</em>
              </Callout>
            </>
          ),
          terms: ['Forced Synchronous Layout', 'Layout (Reflow)'],
          references: [
            {
              label: 'What forces layout / reflow',
              authors: 'Irish, P.',
              venue: 'GitHub Gist / Chromium Blink Reference',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-compositor-vs-layout',
          title: 'Diagnostic Check: Compositor-Only Animations vs. Layout Thrashing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Reading offsetHeight after a DOM style write triggers Forced Synchronous Layout; animating promoted transform/opacity skips both Layout and Paint.',
          visual: (
            <CheckQuestion
              scenario="A frontend developer writes a loop over 50 list items: item.style.marginTop = offset + 'px'; const rect = item.getBoundingClientRect(); item.dataset.y = rect.top;"
              prompt="Why does this loop stall the Main Thread, and which change both eliminates the thrashing AND keeps animation off the Main Thread?"
              options={[
                {
                  id: 'a',
                  label: 'It forces 50 synchronous layouts; batch reads before writes or animate transform via Compositor',
                  detail: 'Separating reads from writes collapses 50 reflows to 1; transform avoids Layout + Paint.',
                },
                {
                  id: 'b',
                  label: 'getBoundingClientRect() runs on the GPU Compositor and blocks waiting for Skia raster tiles',
                  detail: 'Switching from marginTop to background-color removes the GPU raster stall.',
                },
                {
                  id: 'c',
                  label: 'style.marginTop triggers CSSOM re-tokenization on every iteration of the JavaScript loop',
                  detail: 'Using visibility: hidden during the loop prevents HTML re-parsing.',
                },
                {
                  id: 'd',
                  label: 'dataset.y invalidates the Render Tree; moving writes to CSS animations forces synchronous layout',
                  detail: 'Only offsetHeight forces layout; getBoundingClientRect() reads cached coordinates.',
                },
              ]}
              correctId="a"
              explanation="Setting marginTop dirties the Layout tree, and calling getBoundingClientRect() immediately forces Blink/Gecko to run synchronous Style + Layout 50 times inside the JS loop (Forced Synchronous Layout). Batching all getBoundingClientRect() reads before writes collapses 50 reflows into 1—and animating position with CSS transform on a promoted layer bypasses Main-Thread Layout and Paint entirely."
            />
          ),
          notes: (
            <>
              <p>
                Watch out for Option D’s trap: <code>getBoundingClientRect()</code> is just as much a synchronous layout
                trigger as <code>offsetHeight</code>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'containment-renderingng-and-pipeline-lab',
      number: '2.2.2',
      title: 'Internals & SOTA: CSS Containment, content-visibility & Pipeline Lab',
      depth: 'sota',
      summary:
        'Use State of the Art (SOTA) CSS Containment (contain: strict) and content-visibility: auto to bound or skip off-screen Layout and Paint, derive exact frame-budget bounds, and test live scenarios in BrowserRenderPipelineLab.',
      prerequisites: ['Section 2.2.1 (Layout, Paint & Compositing)'],
      terms: [
        'CSS Containment',
        'content-visibility',
        'RenderingNG',
        'Cumulative Layout Shift (CLS)',
      ],
      slides: [
        {
          id: 'css-containment-and-content-visibility',
          title: 'State of the Art (SOTA): CSS Containment (contain: strict) & content-visibility: auto',
          subtitle: 'Bounding subtree invalidation and skipping off-screen Layout & Paint without manual virtualization',
          tag: 'SOTA · Containment',
          fragments: 3,
          takeaway:
            'contain: strict isolates size, layout, style, and paint to an O(k) subtree, while content-visibility: auto skips off-screen Layout and Paint entirely using contain-intrinsic-size.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ContainmentBoundarySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Four Containment Axes</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>contain: size</code> decouples box dimensions from children; <code>layout</code> traps float
                      and reflow propagation; <code>style</code> scopes CSS counters (automatic numbering variables like{' '}
                      <code>counter-increment</code>); <code>paint</code> clips pixels at the border. Together:{' '}
                      <code>contain: strict</code> (all four) or <code>content</code> (all except <code>size</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. content-visibility: auto
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Applies <code>layout</code>, <code>style</code>, and <code>paint</code> containment plus automatic
                      off-screen rendering skipping! When an element is outside the viewport margin, the engine omits
                      Layout and Paint while preserving DOM search (Ctrl+F) and accessibility tree semantics.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Stopping Cumulative Layout Shift (CLS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Skipping Layout makes an unsized off-screen box collapse to <code>0 px</code> height, causing
                      scrollbar jumps when scrolled into view. Pairing <code>contain-intrinsic-size: auto 500px</code>{' '}
                      reserves accurate height and remembers measured sizes once rendered!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">
                  Engine Context: RenderingNG (Chromium’s Modular Rendering Pipeline)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong>RenderingNG</strong> is Chromium’s modern multi-stage rendering architecture built around
                  immutable <strong>LayoutNG</strong> fragment trees and GPU-accelerated compositing. Because each
                  contained subtree produces a self-contained, immutable fragment, RenderingNG can cache and reuse
                  unchanged subtrees across frames—turning <code>contain: strict</code> and{' '}
                  <code>content-visibility: auto</code> into constant-time boundary stops.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the two halves of <code>ContainmentBoundarySvg</code> above and connect them to
                the three numbered cards:
              </p>
              <ol>
                <li>
                  <strong>Side A (Uncontained Tree):</strong> Mutating <code>.card</code> text walks upward through{' '}
                  <code>&lt;main&gt;</code> to <code>&lt;body&gt;</code> and sideways to <code>&lt;aside&gt;</code>,
                  triggering an <code>O(N)</code> document-wide reflow.
                </li>
                <li>
                  <strong>Side B Left (<code>contain: strict</code> — Panel 1):</strong> Equivalent to{' '}
                  <code>size layout style paint</code>. Dirty propagation stops at the dashed containment boundary in{' '}
                  <code>O(k)</code> time while <code>&lt;body&gt;</code> stays clean. It requires explicit width/height
                  (or aspect-ratio) because the box ignores child intrinsic sizing—ideal for dashboard widgets and
                  independent feed cards.
                </li>
                <li>
                  <strong>Side B Right (<code>content-visibility: auto</code> — Panels 2 &amp; 3):</strong> Skips
                  Layout and Paint for off-screen sections (often cutting initial rendering time 5×–10× on long
                  documents) while keeping DOM nodes searchable via <code>Ctrl+F</code> and screen readers. Pairing{' '}
                  <code>contain-intrinsic-size</code> avoids <code>0 px</code> collapse and Cumulative Layout Shift
                  (CLS).
                </li>
              </ol>
              <p>
                Before <code>contain</code> and <code>content-visibility</code>, rendering a 5,000-row chat transcript
                forced teams to build complex JavaScript DOM-recycling virtualizers that broke Find-in-Page. Today,
                Chromium <strong>RenderingNG</strong> and Firefox <strong>WebRender</strong> pair CSS containment with
                cached immutable fragments and GPU shader-driven display lists.
              </p>
              <Callout kind="research" title="Always Pair content-visibility: auto With contain-intrinsic-size">
                Use <code>contain-intrinsic-size: auto 480px;</code> so the engine uses <code>480px</code> before the
                section is ever visited, then caches the real measured height once scrolled on-screen—preventing
                scrollbar jitter and Cumulative Layout Shift (CLS).
              </Callout>
            </>
          ),
          terms: ['CSS Containment', 'content-visibility', 'RenderingNG', 'Cumulative Layout Shift (CLS)'],
          references: [
            {
              label: 'CSS Containment Module Level 2',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/css-contain-2',
              year: 2022,
            },
            {
              label: 'content-visibility: the new CSS property that boosts your rendering performance',
              authors: 'Kravets, U. & Levin, V.',
              venue: 'web.dev',
              year: 2023,
            },
          ],
        },
        {
          id: 'frame-budget-and-containment-derivation',
          title: 'Quantitative Frame Budget & Subtree Containment Bounds',
          subtitle: 'Deriving why write–read thrashing scales superlinearly and how containment restores O(1) frame time',
          tag: 'Internals · Cost Model',
          fragments: 0,
          takeaway:
            'Unbatched write–read loops pay N× layout cost inside one frame, whereas batching drops it to 1× and content-visibility bounds initial layout to viewport-visible nodes.',
          visual: (
            <Derivation
              title="Frame Budget & Layout Complexity Model"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Display Refresh Frame Budget',
                  tex: 'B_{\\text{frame}} = \\frac{1000\\text{ ms}}{f_{\\text{refresh}}} \\implies B_{60\\text{Hz}} = 16.67\\text{ ms}, \\quad B_{120\\text{Hz}} = 8.33\\text{ ms}',
                  note: 'All Main-Thread JavaScript, Style, Layout, Paint, and Compositor commit work must finish within B_frame to avoid dropping a frame.',
                },
                {
                  label: 'Forced Synchronous Layout Thrashing Cost',
                  tex: 'T_{\\text{thrash}}(N) = \\sum_{i=1}^{N} \\left(T_{\\text{write}} + T_{\\text{style}}(N) + T_{\\text{layout}}(N)\\right) = \\Theta(N^2)',
                  note: 'When each iteration mutates geometry and reads offsetHeight, an uncontained N-node tree pays linear layout work N times inside a single task.',
                },
                {
                  label: 'Batched Reads/Writes + contain: strict',
                  tex: 'T_{\\text{contained}}(k) = T_{\\text{style}}(k) + T_{\\text{layout}}(k) + T_{\\text{paint}}(k), \\quad k \\ll N',
                  note: 'Batching collapses N flushes to 1, and contain: strict caps dirty traversal at the k-node widget subtree instead of all N document nodes.',
                },
                {
                  label: 'content-visibility: auto Off-Screen Skipping',
                  tex: 'T_{\\text{initial}} \\approx \\alpha \\cdot N_{\\text{viewport}} \\quad \\text{with } \\text{VRAM}_{\\text{layer}} = W \\times H \\times 4\\text{ B}',
                  note: 'Initial render scales only with visible viewport blocks N_viewport. Promoted GPU layers consume VRAM_layer (Video RAM per layer) = W × H × 4 B (layer width × height × 4 bytes per Red/Green/Blue/Alpha pixel) in exchange for ~0 ms Main-Thread transform/opacity updates.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Reveal each step of the <code>Derivation</code> above and match it directly to the chapter’s core levers:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (<code>B_frame</code> — Refresh Deadline):</strong> Dividing <code>1000 ms</code> by
                  display refresh rate <code>f_refresh</code> sets the hard ceiling: <code>16.67 ms</code> at 60 Hz and{' '}
                  <code>8.33 ms</code> at 120 Hz.
                </li>
                <li>
                  <strong>Step 2 (<code>T_thrash(N) = Θ(N²)</code> — Cut the factor of <code>N</code>):</strong> Inside
                  an unbatched loop over <code>N</code> nodes, each write-then-read pair pays linear{' '}
                  <code>T_style(N) + T_layout(N)</code> work. Batching all reads before writes eliminates the outer sum
                  over <code>i = 1..N</code>, collapsing <code>N</code> flushes down to <code>1</code>.
                </li>
                <li>
                  <strong>Step 3 (<code>T_contained(k)</code> — Shrink subtree size <code>k</code>):</strong> Adding{' '}
                  <code>contain: strict</code> (or <code>contain: layout paint</code>) caps dirty traversal at the{' '}
                  <code>k</code>-node widget subtree (<code>k ≪ N</code>) instead of re-measuring the full document.
                </li>
                <li>
                  <strong>Step 4 (<code>T_initial</code> &amp; <code>VRAM_layer</code> — Skip off-screen &amp; bound textures):</strong>{' '}
                  <code>content-visibility: auto</code> restricts initial layout to <code>N_viewport</code> visible
                  blocks, while animating <code>transform</code>/<code>opacity</code> keeps Main-Thread work near zero
                  as long as promoted layer memory{' '}
                  <code>VRAM_layer = W × H × 4 B</code> (width × height × 4 bytes per Red/Green/Blue/Alpha pixel) stays
                  bounded.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'LayoutNG: Blink Next-Generation Layout Engine',
              authors: 'Chromium Layout Team',
              venue: 'chromium.org/blink/layoutng',
              year: 2021,
            },
          ],
        },
        {
          id: 'browser-render-pipeline-lab',
          title: 'Interactive Lab: Browser Rendering Pipeline & Frame Budget Simulator',
          subtitle: 'Predict at Step 1 before inspecting dirty bits, Main vs. GPU threads, and 60/120 Hz deadlines',
          tag: 'Interactive Lab · Pipeline',
          fragments: 0,
          takeaway:
            'Animating left/width triggers full Main-Thread Layout + Paint; offsetHeight loops cause N× synchronous flushes; transform/opacity and contain: strict keep frames under budget.',
          visual: <BrowserRenderPipelineLab />,
          notes: (
            <>
              <p>
                Run all four presets from <strong>Step 1 (Inspect &amp; Predict)</strong> through{' '}
                <strong>Step 4 (Frame Budget &amp; Verdict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Animate left / width:</strong> Observe how geometric mutations propagate{' '}
                  <code>NeedsLayout + NeedsPaint</code> on the Main Thread and miss the <code>16.67 ms</code> 60 Hz
                  deadline.
                </li>
                <li>
                  <strong>Animate transform / opacity:</strong> Observe zero Layout and zero Paint work—leaving only GPU
                  Compositor matrix/alpha blending at <code>0.8 ms</code>.
                </li>
                <li>
                  <strong>offsetHeight Thrash Loop:</strong> See 40 interleaved writes and reads force 40 synchronous
                  Style + Layout flushes inside JavaScript (<code>67.5 ms</code>).
                </li>
                <li>
                  <strong>contain: strict / content-visibility:</strong> See dirty propagation terminate at the
                  containment boundary (<code>1.9 ms</code> total).
                </li>
              </ol>
            </>
          ),
          terms: ['Layout (Reflow)', 'GPU Compositing', 'Forced Synchronous Layout', 'CSS Containment'],
        },
        {
          id: 'check-containment-and-pipeline',
          title: 'Diagnostic Check: contain: strict, content-visibility & RenderingNG',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'content-visibility: auto skips off-screen Layout and Paint while keeping DOM nodes searchable, and contain-intrinsic-size prevents 0 px collapse and CLS.',
          visual: (
            <CheckQuestion
              scenario="A long documentation page renders 200 heavy code-example sections. Wrapping each section in content-visibility: auto cuts initial render from 340 ms to 28 ms, but scrolling causes the scrollbar thumb to jump erratically."
              prompt="Why did content-visibility: auto speed up initial load, and what CSS property fixes the jumping scrollbar / Cumulative Layout Shift (CLS)?"
              options={[
                {
                  id: 'a',
                  label: 'It deferred HTML tokenization until scroll; adding defer to <script> fixes the scrollbar',
                  detail: 'Off-screen sections are not added to the DOM until IntersectionObserver fires.',
                },
                {
                  id: 'b',
                  label: 'It promoted all 200 sections to GPU layers; adding will-change: transform stabilizes heights',
                  detail: 'GPU textures hold fixed bounding boxes before CSSOM finishes parsing.',
                },
                {
                  id: 'c',
                  label: 'It skipped Layout & Paint for off-screen sections; adding contain-intrinsic-size reserves height',
                  detail: 'Without an intrinsic size placeholder, skipped off-screen sections collapse to 0 px height.',
                },
                {
                  id: 'd',
                  label: 'It changed display: block to display: none; adding visibility: hidden keeps Find-in-Page working',
                  detail: 'Skipped sections are removed from the DOM until brought within 50 px of the viewport.',
                },
              ]}
              correctId="c"
              explanation="content-visibility: auto applies size/layout/style/paint skipping when an element is off-screen, omitting Layout and Paint (dropping initial load from 340 ms to 28 ms) while preserving DOM nodes for Ctrl+F and accessibility. Because off-screen sections skip Layout, they default to 0 px height until scrolled on-screen—causing scrollbar jumps and CLS—which contain-intrinsic-size (e.g., auto 500px) solves by providing a realistic placeholder height."
            />
          ),
          notes: (
            <>
              <p>
                Next, Chapter 3 examines JavaScript Execution Contexts, Closures, Promises, and UI Reactivity (Virtual DOM vs. Fine-Grained Signals), and Chapter 4 expands directly from the Main Thread frame budget into the{' '}
                <strong>Browser Event Loop</strong> (Macrotasks vs. Microtasks vs. <code>requestAnimationFrame</code>)
                and <strong>Core Web Vitals</strong>: <strong>Largest Contentful Paint (LCP)</strong>,{' '}
                <strong>Interaction to Next Paint (INP)</strong>, and <strong>Cumulative Layout Shift (CLS)</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
