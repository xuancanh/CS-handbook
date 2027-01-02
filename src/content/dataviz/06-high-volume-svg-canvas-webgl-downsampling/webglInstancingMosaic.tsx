import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment } from '@/primitives';

function WebglInstancedDiagramSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="WebGL and WebGPU instanced rendering combining one shared 4-vertex quad mesh with per-instance Float32Array attributes for 10 million marks in one draw call"
    >
      {/* Left: Shared Base Geometry */}
      <rect x="20" y="20" width="215" height="90" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="127" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        1. Shared Unit Quad (24 bytes)
      </text>
      <text x="127" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [-1,-1], [1,-1], [-1,1], [1,1]
      </text>
      <text x="127" y="88" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Uploaded ONCE; reused 10M times
      </text>

      {/* Bottom Left: Per-Instance Typed Buffers */}
      <rect x="20" y="128" width="215" height="98" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="127" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Per-Instance GPU VBO
      </text>
      <text x="127" y="172" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        x: Float32, y: Float32
      </text>
      <text x="127" y="190" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        rgba: Uint8x4, r: Float32
      </text>
      <text x="127" y="210" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        divisor = 1 (16 bytes / point)
      </text>

      {/* Arrows into Single Draw Call */}
      <line x1="238" y1="65" x2="292" y2="112" stroke="var(--teal)" strokeWidth="2" />
      <line x1="238" y1="177" x2="292" y2="132" stroke="var(--accent)" strokeWidth="2" />

      {/* Center: Single Instanced Draw Call */}
      <rect x="295" y="56" width="245" height="132" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="417" y="80" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        3. Single Instanced Draw Call
      </text>
      <text x="417" y="104" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        drawArraysInstanced(..., N=10M)
      </text>
      <text x="417" y="130" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Vertex shader projects (x,y) via
      </text>
      <text x="417" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        uniform zoom/pan matrix (0 CPU loop!)
      </text>
      <text x="417" y="170" textAnchor="middle" fontSize="9" fill="var(--ok)">
        Fragment shader draws SDF circle
      </text>

      {/* Arrow to Framebuffer */}
      <line x1="543" y1="122" x2="583" y2="122" stroke="var(--ok)" strokeWidth="2" />

      {/* Right: Output */}
      <rect x="586" y="42" width="214" height="160" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="693" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        4. 60 FPS Interactive Viewport
      </text>
      <text x="693" y="94" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Pan/zoom updates ONLY a 16-float
      </text>
      <text x="693" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        matrix uniform on the GPU!
      </text>
      <text x="693" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Zero JS buffer re-upload!
      </text>
      <text x="693" y="168" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Used by Deck.gl, Regl &amp; Vega-GPU
      </text>
    </svg>
  );
}

function MosaicDuckdbArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="UW Mosaic Coordinator compiling interactive chart selections into SQL queries over pre-aggregated DuckDB-WASM data cubes"
    >
      {/* Left: Views */}
      <rect x="20" y="18" width="215" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="127" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Browser Chart Clients
      </text>
      <rect x="38" y="54" width="179" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="127" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Scatter / Heatmap View
      </text>
      <text x="127" y="90" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Requests 200x200 pixel grid
      </text>

      <rect x="38" y="110" width="179" height="44" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="127" y="130" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Linked Bar Histogram
      </text>
      <text x="127" y="146" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Requests 30 binned counts
      </text>

      <text x="127" y="186" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Emits Selection Predicate (SQL)
      </text>

      {/* Arrow 1 */}
      <line x1="238" y1="116" x2="278" y2="116" stroke="var(--accent)" strokeWidth="2" />

      {/* Center: Mosaic Coordinator */}
      <rect x="281" y="28" width="250" height="176" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="406" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Mosaic Coordinator
      </text>
      <text x="406" y="78" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Consolidates overlapping queries
      </text>
      <rect x="301" y="92" width="210" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="406" y="112" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Pre-Aggregated Materialized Cube
      </text>
      <text x="406" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        (bin_x, bin_y, active_dim) -&gt; cnt
      </text>
      <text x="406" y="176" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1-time build; &lt;2 ms per brush drag!
      </text>

      {/* Arrow 2 */}
      <line x1="534" y1="116" x2="574" y2="116" stroke="var(--ok)" strokeWidth="2" />

      {/* Right: DuckDB-WASM + Arrow */}
      <rect x="577" y="18" width="223" height="196" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="688" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. DuckDB-WASM + Arrow IPC
      </text>
      <text x="688" y="72" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Columnar Parquet scan in WebWorker
      </text>
      <text x="688" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Zero-copy Apache Arrow buffers
      </text>
      <rect x="597" y="116" width="183" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="688" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Returns ONLY Aggregates!
      </text>
      <text x="688" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        10M rows &rarr; ~4,000 bin ints
      </text>
      <text x="688" y="194" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Never parses 10M JSON rows in JS
      </text>
    </svg>
  );
}

export const webglInstancingMosaicTopic: Topic = {
  id: 'webgl-instancing-mosaic',
  number: '6.2',
  title: 'WebGL/WebGPU Instancing & DuckDB-WASM / Mosaic Crossfiltering',
  summary:
    'Scale browser visualizations to 10M+ marks via GPU instanced draw calls (Deck.gl, Regl) and zero-copy columnar pre-aggregation (DuckDB-WASM, UW Mosaic).',
  status: 'ready',
  sections: [
    {
      id: 'webgl-webgpu-instancing',
      number: '6.2.1',
      title: 'WebGL/WebGPU Instanced Rendering for 10M+ Points',
      depth: 'internals',
      summary:
        'How instanced rendering draws millions of scatter points or bars in one GPU draw call using packed Float32Array attributes and SDF anti-aliasing.',
      terms: [
        'Instanced Rendering',
        'Vertex Buffer Object (VBO)',
        'Attribute Divisor',
        'Signed Distance Field (SDF)',
        'WebGPU Compute Shader',
      ],
      slides: [
        {
          id: 'instancing-vocab',
          title: 'How Do You Draw 10 Million Points at 60 FPS?',
          subtitle: 'Defining GPU instancing, typed arrays, attribute divisors, and SDFs on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Instanced rendering uploads one tiny quad mesh plus compact per-point Float32Arrays to VRAM, letting the GPU transform and shade millions of marks in parallel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>Beyond Canvas 2D:</strong> At 2,000,000 points, even batched HTML5 2D
                  Canvas stalls because a single CPU core rasterizes every circle sequentially (~350
                  ms/frame). Worse, panning forces JavaScript to re-transform all 2M coordinates.
                  How do <strong>Deck.gl</strong> and <strong>Regl</strong> stay at 60 FPS?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Instanced Rendering (divisor = 1)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of duplicating 6 vertices per circle in JS, store{' '}
                      <strong>one shared 4-vertex unit square</strong> and bind a flat{' '}
                      <code>Float32Array</code> of per-point attributes (<code>x, y, size, color</code>
                      ) with <code>vertexAttribDivisor(loc, 1)</code>—advancing once per point!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">SDF Circle Shading</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Signed Distance Field (SDF)</strong> in the fragment shader checks{' '}
                      <code>length(uv) &le; 1.0</code> on each unit square and uses{' '}
                      <code>smoothstep</code> for crisp anti-aliased circles at any zoom—no 32-gon
                      mesh needed!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Sibling Boundary Note</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    General GPU rasterization, PBR lighting, and BVH ray tracing live in{' '}
                    <strong>Computer Graphics</strong>. Here in <strong>Data Visualization</strong>,
                    we focus on how tabular marks pack into GPU attribute buffers and respond to
                    interactive scale/pan/brush uniforms.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at why instancing feels almost magical during pan and zoom: once the raw{' '}
                <code>(x, y)</code> data coordinates sit inside GPU VRAM, your JS pan/zoom handler
                does <strong>zero loops over the data</strong>. It updates one 4&times;4 projection
                matrix uniform (64 bytes!) and calls <code>drawArraysInstanced</code>.
              </p>
            </>
          ),
        },
        {
          id: 'instancing-diagram',
          title: 'Inside a Single Instanced Draw Call (Deck.gl / Regl)',
          subtitle: 'Shared unit geometry + per-instance VBO + GPU-side scale transformation',
          tag: 'Pipeline Diagram',
          takeaway:
            'Keep data in raw domain units inside VRAM and apply linear/log scale transforms inside the vertex shader.',
          visual: <WebglInstancedDiagramSvg />,
          notes: (
            <>
              <p>
                Trace the four blocks from left to right:
              </p>
              <ol>
                <li>
                  <strong>Shared Unit Quad:</strong> 4 corners <code>[-1, -1]</code> to{' '}
                  <code>[+1, +1]</code> uploaded once.
                </li>
                <li>
                  <strong>Per-Instance VBO:</strong> Interleaved or columnar{' '}
                  <code>Float32Array</code> / <code>Uint8Array</code> buffers containing{' '}
                  <code>x, y, radius, rgba</code> (~16 bytes per point).
                </li>
                <li>
                  <strong>Vertex + Fragment Shader:</strong> Vertex shader multiplies{' '}
                  <code>(x, y)</code> by the current zoom/pan matrix and expands corners by{' '}
                  <code>radius</code>; fragment shader clips each square into a razor-sharp SDF
                  circle.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'instancing-worked-math',
          title: 'Worked Math: VRAM Footprint & Float64 Precision Trap',
          subtitle: 'Budgeting 10 million points in GPU memory and avoiding jitter at deep zoom',
          tag: 'Worked Math',
          fragments: 1,
          takeaway:
            '10M points at 16 bytes/point fits in 160 MB VRAM, but zooming >10^5x on Float32 epoch timestamps causes severe quantization jitter without relative-to-center offsets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="GPU Memory Budget & Float32 Zoom Precision for N = 10,000,000 Points"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Per-Instance Stride (x, y, colorRGBA, radius)',
                    tex: 'S = 4 + 4 + 4 + 4 = 16\\text{ bytes/point}',
                    note: 'x (Float32), y (Float32), color (4x Uint8 normalized), radius (Float32).',
                  },
                  {
                    label: 'Total GPU VBO Memory for 10M Points',
                    tex: 'M_{\\text{VRAM}} = 10^7 \\times 16\\text{ B} = 160\\text{ MB}',
                    note: 'Fits easily in integrated/desktop GPU memory; 1 draw call renders all 10M points.',
                  },
                  {
                    label: 'The Float32 Precision Trap (24-bit Mantissa)',
                    tex: '\\text{ULP}(1.7 \\times 10^9\\text{ s}) \\approx 128\\text{ s}',
                    note: 'Unix epoch seconds (~1.7e9) in Float32 lose ~2-minute precision! Dots snap onto coarse vertical stripes.',
                  },
                  {
                    label: 'Fix: Relative-to-Origin / Double-Single Emulation',
                    tex: 'x_{\\text{gpu}} = \\texttt{Float32}(x_{\\text{raw}} - x_{\\text{origin}})',
                    note: 'Subtract a Float64 viewport origin in JS/CPU first so GPU inputs stay small near 0!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Overdraw & Alpha Saturation at 10M Points">
                  Drawing 10M opaque dots onto a 1920&times;1080 screen (2M pixels) hides all
                  density structure under a solid blob! Use <strong>low alpha</strong>,{' '}
                  <strong>additive blending</strong>, or <strong>GPU density binning</strong> (KDE /
                  datashading) so dense hotspots glow brighter than sparse outliers.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Step 3 of the derivation explains a classic bug in Deck.gl maps and WebGL time-series
              charts: if you pass raw Unix millisecond timestamps (~<code>1.76e12</code>) or raw
              longitude/latitude into a 32-bit GPU float, zooming in makes points jump onto jagged
              staircases! Subtracting a 64-bit origin (or splitting into high+low Float32 pairs, as
              Deck.gl&apos;s <code>LNGLAT_OFFSET</code> mode does) eliminates jitter completely.
            </p>
          ),
        },
        {
          id: 'instancing-sota-check',
          title: '2024–2026 SOTA (WebGPU) & Architecture Check',
          subtitle: 'Compute shaders for GPU aggregation plus verification checkpoint',
          tag: 'SOTA & Check',
          fragments: 1,
          takeaway:
            'WebGPU compute shaders perform histogram binning, KDE density, and LTTB directly inside VRAM without CPU readback.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="research" title="WebGPU & Datashading in the Browser (2024–2026)">
                Unlike WebGL2 (which lacks general compute shaders), <strong>WebGPU</strong> lets
                libraries like <em>Deck.gl v9</em> and <em>Regl/luma.gl</em> run parallel{' '}
                <strong>compute passes</strong> over 10M+ records inside GPU memory—computing
                2D density heatmaps, cross-filter counts, and dynamic colormaps before rendering one
                screen-aligned quad.
              </Callout>

              <Fragment index={1}>
                <CheckQuestion
                  scenario="A WebGL scatter plot renders 5,000,000 network events using Unix millisecond timestamps (around 1.76e12) directly as Float32 vertex attributes. At zoomed-out view it looks fine, but zooming into a 10-second window makes all points collapse into vertical columns separated by several seconds."
                  prompt="What caused the points to quantize into discrete vertical stripes upon zooming?"
                  options={[
                    {
                      id: 'a',
                      label: 'The fragment shader lacked smoothstep anti-aliasing',
                      detail: 'Fragment SDF smoothing affects pixel edges, not vertex X coordinates.',
                    },
                    {
                      id: 'b',
                      label: 'GPU instancing cannot draw more than 1 million instances per draw call',
                      detail: 'GPUs routinely handle 5M–10M instances; the bug is numerical precision.',
                    },
                    {
                      id: 'c',
                      label: 'IEEE-754 Float32 only has 24 bits of significand (~7 decimal digits), so 1.76e12 timestamps lose sub-minute precision unless shifted relative to a Float64 origin',
                      detail: 'Correct: Float32 ULP around 1.76e12 is ~131,072 ms (~2.2 minutes)!',
                    },
                    {
                      id: 'd',
                      label: 'The browser garbage collector truncated the Float32Array during zoom',
                      detail: 'TypedArrays do not get truncated by GC.',
                    },
                  ]}
                  correctId="c"
                  explanation="A 32-bit float has ~7 digits of precision. At magnitude 1.76e12, adjacent representable Float32 values are ~131 seconds apart! Always subtract a Float64 reference origin (t - t0) before uploading timestamps to GPU Float32 buffers."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Always keep that Float32 precision rule top of mind for both geospatial coordinates
              (deep street-level zoom) and Unix epoch timestamps!
            </p>
          ),
        },
      ],
    },
    {
      id: 'duckdb-wasm-mosaic',
      number: '6.2.2',
      title: 'Client-Side OLAP: DuckDB-WASM, Apache Arrow & UW Mosaic',
      depth: 'sota',
      summary:
        'Why shipping 10M raw rows to JavaScript fails, how DuckDB-WASM + Arrow IPC run columnar queries in-browser, and how Mosaic pre-aggregates cross-filters.',
      terms: [
        'DuckDB-WASM',
        'Apache Arrow IPC',
        'UW Mosaic',
        'Pre-Aggregated Data Cube',
        'Zero-Copy Transfer',
      ],
      slides: [
        {
          id: 'mosaic-vocab',
          title: 'Do You Even Need to Draw 10 Million Individual Dots?',
          subtitle: 'Defining DuckDB-WASM, Apache Arrow IPC, and Mosaic pre-aggregation on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'A 1000x800 chart only has 800,000 pixels—querying pre-aggregated bins via DuckDB-WASM + Mosaic beats shipping 10M raw objects to JS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Serialization Bottleneck:</strong> Fetching 5M rows as JSON takes ~1.2
                  GB over the network and 8 seconds of <code>JSON.parse()</code>—freezing the UI
                  before a single WebGL dot renders. Yet the histogram on screen only has 40 bars!
                  Why transfer 5M rows when the visual mark count is 40?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">DuckDB-WASM</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An in-process columnar analytical SQL engine compiled to WebAssembly. Runs
                      vectorized queries directly over Parquet/Arrow files inside a browser Web
                      Worker with zero backend round-trips.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Apache Arrow IPC</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A language-independent columnar binary memory layout. Transfers query results
                      from DuckDB-WASM to JS/WebGL via <code>postMessage</code> transferable
                      <code>ArrayBuffer</code>s with <strong>zero JSON parsing</strong>.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">UW Mosaic (Heer &amp; Mack)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An extensible architecture decoupling interactive charts from data engines: a
                      central <strong>Coordinator</strong> translates brushes into SQL and maintains{' '}
                      <strong>pre-aggregated data cubes</strong> for sub-5ms updates.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Pre-Aggregated Data Cube Intuition</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    While the user hovers/drags View A, all other filters stay fixed! Mosaic runs
                    one SQL query beforehand to materialize a tiny binned summary table (e.g., 200
                    buckets &times; 50 bins = 10,000 ints), so dragging the brush only scans 10,000
                    ints instead of 10,000,000 raw rows!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of Mosaic (developed by Jeffrey Heer&apos;s UW Interactive Data Lab) as the
              modern successor to Square&apos;s in-memory Crossfilter: instead of forcing all data
              into JS arrays on the main thread, views express their visual needs declaratively as
              SQL aggregations executed by DuckDB (either in-browser WASM or remote server).
            </p>
          ),
        },
        {
          id: 'mosaic-diagram',
          title: 'How UW Mosaic Coordinates Views Over DuckDB-WASM',
          subtitle: 'Interactive charts request pixel-resolution bins rather than raw tables',
          tag: 'Architecture Diagram',
          takeaway:
            'Decoupling views through SQL + materialized cubes keeps main-thread JS memory tiny even over 10M+ row Parquet datasets.',
          visual: <MosaicDuckdbArchitectureSvg />,
          notes: (
            <>
              <p>
                Follow the flow from left to right:
              </p>
              <ol>
                <li>
                  <strong>Chart Clients:</strong> A 200&times;200 binned heatmap and a 30-bar
                  histogram only ask for bin counts—not raw rows.
                </li>
                <li>
                  <strong>Mosaic Coordinator:</strong> Consolidates identical predicates and builds
                  a compact <strong>materialized data cube</strong> keyed by the active brushed
                  dimension so pointer drags re-query tiny cached aggregates in &lt;2 ms.
                </li>
                <li>
                  <strong>DuckDB-WASM + Arrow IPC:</strong> Scans columnar Parquet chunks inside a
                  Web Worker and hands back compact binary Arrow buffers directly into TypedArrays.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'mosaic-worked-sql',
          title: 'Worked Example: SQL Pixel-Binning & Cross-Filter Query',
          subtitle: 'Walk through the exact DuckDB SQL Mosaic generates for a 2D heatmap + brush',
          tag: 'Worked SQL',
          takeaway:
            'GROUP BY floor() pixel bins collapses 10,000,000 rows into <= 40,000 integer counts before touching the browser canvas.',
          visual: (
            <CodeWalkthrough
              title="Mosaic-Style Binned 2D Heatmap & Cross-Filter Query"
              filename="mosaic_heatmap_query.sql"
              language="sql"
              code={`-- 1. Pre-aggregate 10M rows into a 200x200 screen-pixel grid
SELECT
  CAST(FLOOR((rps - 0.0) / 0.5) AS INT)    AS bin_x,
  CAST(FLOOR((p99_ms - 0.0) / 2.0) AS INT) AS bin_y,
  COUNT(*)::INT                            AS cnt
FROM read_parquet('telemetry_10m.parquet')
WHERE region IN ('us-east', 'eu-west')     -- Predicate from linked Region bar
  AND ts BETWEEN TIMESTAMP '2026-01-01' AND TIMESTAMP '2026-01-02'
GROUP BY 1, 2;`}
              steps={[
                {
                  title: 'Columnar Projection Pushdown',
                  lines: [6],
                  tag: 'Parquet Scan',
                  explanation:
                    'DuckDB reads ONLY the 4 referenced columns (rps, p99_ms, region, ts) from Parquet row-groups—skipping 20+ unused columns.',
                },
                {
                  title: 'Linked Filter Predicate Injection',
                  lines: [7, 8],
                  tag: 'Cross-Filter',
                  explanation:
                    'Selections from other views (region bars, time slider) become standard SQL WHERE clauses pushed straight into Parquet min/max zone maps.',
                },
                {
                  title: 'Pixel-Grid Binning & Output Bound',
                  lines: [2, 3, 4, 9],
                  tag: 'Data Reduction',
                  explanation:
                    'Grouping into 200x200 bins bounds the output Arrow table to at most 40,000 rows regardless of whether the Parquet file has 100k or 100M events!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through the SQL lines: notice that even if the underlying Parquet dataset grows
              from 1 million to 50 million events, the output returned to the browser Canvas/WebGL
              renderer stays bounded at &le; 40,000 grid cells!
            </p>
          ),
        },
        {
          id: 'mosaic-check',
          title: 'System Design Check: Client-Side OLAP & Arrow',
          subtitle: 'Pick the right bottleneck fix for a multi-million-row exploratory dashboard',
          tag: 'Concept Check',
          takeaway:
            'Combine columnar Parquet/Arrow storage with SQL pre-aggregation so browser charts scale with screen pixel resolution, not raw table cardinality.',
          visual: (
            <CheckQuestion
              scenario="A browser dashboard lets analysts brush across 8 million telemetry rows stored in Parquet. Currently, the backend serializes all 8M rows to JSON and sends them to D3 in the browser, taking 14 seconds and crashing low-RAM laptops."
              prompt="Which architectural change eliminates both the JSON parse freeze and O(N) main-thread brush scans?"
              options={[
                {
                  id: 'a',
                  label: 'Keep sending 8M JSON rows, but parse them inside requestAnimationFrame chunks',
                  detail: 'Still transfers gigabytes of JSON and still keeps 8M JS objects in heap.',
                },
                {
                  id: 'b',
                  label: 'Run DuckDB-WASM + Mosaic over columnar Parquet/Arrow so charts query pixel-binned SQL aggregates and materialized cubes',
                  detail: 'Correct: Parquet projection + SQL binning reduces 8M rows to compact Arrow bin counts.',
                },
                {
                  id: 'c',
                  label: 'Compress the SVG <circle> elements with gzip on the server',
                  detail: 'Gzip shrinks network bytes, not the 8M DOM nodes created after decompression.',
                },
                {
                  id: 'd',
                  label: 'Disable linked brushing and show 8M rows inside an HTML <table>',
                  detail: '8M <tr> nodes will OOM the browser tab immediately.',
                },
              ]}
              correctId="b"
              explanation="Columnar Parquet + DuckDB-WASM + Mosaic keeps data out of JS object heaps, transfers compact aggregates via zero-copy Arrow buffers, and scales rendering cost to chart bin resolution."
            />
          ),
          notes: (
            <p>
              Try toggling <strong>Mosaic / DuckDB-WASM M4 Pre-Agg: ON</strong> inside the{' '}
              <code>LttbWebglBudgetLab</code> in the next topic to watch 10,000,000 raw points
              collapse cleanly to 4,800 drawn marks at 60 FPS!
            </p>
          ),
        },
      ],
    },
  ],
};
