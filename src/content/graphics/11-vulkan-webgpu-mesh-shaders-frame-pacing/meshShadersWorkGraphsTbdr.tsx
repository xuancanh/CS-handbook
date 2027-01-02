import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MetricChart } from '@/primitives';

function MeshShaderPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Traditional fixed-function vertex pipeline compared with Task/Amplification and Mesh Shader compute-like pipeline"
    >
      <defs>
        <marker id="msArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>
      {/* Legacy */}
      <text x="20" y="30" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">LEGACY FIXED-FUNCTION PIPELINE</text>
      {['Input Assembler', 'Vertex Shader', 'Tess / Geom', 'Rasterizer', 'Pixel Shader'].map((lbl, i) => (
        <g key={lbl}>
          <rect x={20 + i * 154} y={42} width={136} height={38} rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={88 + i * 154} y={65} textAnchor="middle" fontSize="10" fill="var(--text-secondary)">{lbl}</text>
        </g>
      ))}
      {/* Mesh Shader */}
      <text x="20" y="114" fontSize="10.5" fontWeight="700" fill="var(--teal)">MESH SHADER PIPELINE (COMPUTE-LIKE)</text>
      {[
        { lbl: 'Task / Amp Shader', sub: 'Culls whole meshlets!', c: 'var(--warn)', s: 'var(--warn-soft)' },
        { lbl: 'Mesh Shader', sub: '64 vtx / 124 tri output', c: 'var(--teal)', s: 'var(--teal-soft)' },
        { lbl: 'Rasterizer', sub: 'Skips IA completely', c: 'var(--accent)', s: 'var(--accent-soft)' },
        { lbl: 'Pixel Shader', sub: 'Same shading stage', c: 'var(--ok)', s: 'var(--ok-soft)' },
      ].map((b, i) => (
        <g key={b.lbl}>
          <rect x={20 + i * 194} y={124} width={170} height={46} rx="8" fill={b.s} stroke={b.c} strokeWidth="1.6" />
          <text x={105 + i * 194} y={145} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={b.c}>{b.lbl}</text>
          <text x={105 + i * 194} y={160} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">{b.sub}</text>
          {i < 3 && (
            <line x1={194 + i * 194} y1={147} x2={208 + i * 194} y2={147} stroke="var(--teal)" strokeWidth="2" markerEnd="url(#msArr)" />
          )}
        </g>
      ))}
    </svg>
  );
}

export const meshShadersWorkGraphsTbdrTopic: Topic = {
  id: 'mesh-shaders-work-graphs-tbdr',
  number: '11.2',
  title: 'Task/Mesh Shaders, Work Graphs & Mobile TBDR',
  summary:
    'Replacing rigid Input Assemblers with meshlet culling and GPU Work Graphs (2024–2026), and optimizing DRAM bandwidth on mobile Tile-Based Deferred Rendering (TBDR) GPUs.',
  status: 'ready',
  sections: [
    {
      id: '11-2-1-mesh-shaders-work-graphs',
      number: '11.2.1',
      title: 'Task/Mesh Shaders & GPU Work Graphs',
      depth: 'sota',
      summary:
        'Packing meshes into 64-vertex/124-triangle meshlets, Task-shader frustum & normal-cone culling, and dynamic GPU Work Graphs launching child nodes without CPU roundtrips.',
      terms: ['Meshlet', 'Task Shader', 'Mesh Shader', 'Normal Cone Culling', 'GPU Work Graphs'],
      slides: [
        {
          id: 'gfx-11-2-1-s1',
          title: 'Task & Mesh Shaders Replace the Input Assembler',
          subtitle: 'One cooperative threadgroup fetches, culls, and emits an entire mini-mesh.',
          tag: 'Diagram',
          visual: <MeshShaderPipelineSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Traditional vertex pipelines pull one vertex at a time through rigid fixed-function hardware—making it
                impossible to reject an occluded cluster before shading its vertices. A{' '}
                <strong>Meshlet</strong> groups ~64 vertices and ~124 triangles (matching hardware shared-memory sweet
                spots) with a bounding sphere and normal cone.
              </p>
              <p>
                The optional <strong>Task (Amplification) Shader</strong> tests 32 meshlets in parallel against the
                frustum, Hi-Z depth pyramid, and normal cone—spawning Mesh Shader groups <em>only</em> for surviving
                visible clusters!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-2-1-s2',
          title: 'Worked Example: Back-Face Normal Cone Culling',
          subtitle: 'Rejecting 124 rear-facing triangles in a single dot product.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Test: dot(normalize(coneCenter - camPos), coneAxis) ≥ coneCutoff</div>
              <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                Meshlet cone axis points away from camera: dot = +0.72
                <br />
                Cone half-angle = 45° → sin(45°) = <strong>0.707</strong> (coneCutoff)
                <br />
                Since <strong>0.72 ≥ 0.707</strong>, EVERY triangle in this meshlet is guaranteed back-facing!
                <br />
                Result: <strong style={{ color: 'var(--ok)' }}>Skip entire 124-triangle meshlet in 4 ALU ops!</strong>
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                On top of back-face rejection, Mesh Shaders unlock <strong>per-primitive culling</strong> (degenerate
                sub-pixel triangles dropped before rasterization) and procedural LOD/hair/foliage expansion directly
                on-chip with zero VRAM intermediate buffers!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-2-1-s3',
          title: '2024–2026 SOTA: GPU Work Graphs',
          subtitle: 'Shaders directly launching arbitrary downstream shaders without CPU barriers.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Callout kind="research" title="Why Work Graphs Matter (D3D12 2024 / Vulkan 2025)">
                <code>MultiDrawIndirect</code> forces fixed worst-case memory allocations and compute→barrier→draw
                ping-pong passes. <strong>GPU Work Graphs</strong> turn the GPU into a self-scheduling dataflow
                machine: a culling shader emits variable-size records straight into Material A, Material B, or Shadow
                shader queues—with hardware managing scratch buffers and zero CPU roundtrips! (Supported in AMD
                RDNA3/4, NVIDIA Ada/Blackwell, and 2025–2026 cross-vendor extensions.)
              </Callout>
              <CheckQuestion
                prompt="Which advantage do Task (Amplification) + Mesh Shaders provide over traditional Vertex Shaders when rendering a 50-million-triangle statue?"
                options={[
                  { id: 'a', label: 'They let the GPU reject entire occluded or back-facing 64-vertex/124-triangle meshlets BEFORE transforming individual vertices' },
                  { id: 'b', label: 'They bypass the fragment shader and rasterize pixels inside the L1 texture cache' },
                  { id: 'c', label: 'They automatically bake global illumination probes into VRAM during compilation' },
                  { id: 'd', label: 'They double the precision of IEEE-754 floats inside the depth buffer' },
                ]}
                correctId="a"
                explanation="Traditional pipelines must pull and transform vertices individually via the fixed Input Assembler. Task shaders cooperatively frustum/Hi-Z/normal-cone cull whole meshlets first, skipping hidden clusters completely."
              />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how UE5’s Nanite pioneered this philosophy in software compute rasterization for tiny 1-pixel
                triangles; Task/Mesh + Work Graphs bring that exact architecture to unified hardware scheduling!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '11-2-2-mobile-tbdr',
      number: '11.2.2',
      title: 'Mobile Tile-Based Deferred Rendering (TBDR)',
      depth: 'internals',
      summary:
        'How Apple Silicon, Qualcomm Adreno, and ARM Mali keep entire G-Buffers inside ultra-fast on-chip SRAM tiles—and the accidental mid-frame store/load bugs that destroy battery life.',
      terms: ['IMR', 'TBDR', 'Tile SRAM', 'Memoryless Attachment', 'Subpass', 'Load/Store Op'],
      slides: [
        {
          id: 'gfx-11-2-2-s1',
          title: 'Desktop IMR vs. Mobile TBDR Architecture',
          subtitle: 'DRAM transfers burn 100× more energy per bit than on-chip SRAM ALU math.',
          tag: 'Primer',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Desktop IMR (Immediate Mode)</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Streams triangles one-by-one straight to raster/shading, reading and writing full-screen color +
                  depth targets to giant external HBM/GDDR6X VRAM (500–1,000+ GB/s).
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Mobile TBDR (Mali / Adreno / Apple)</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Phase 1 bins triangles into tiny screen tiles (e.g. <strong>32×32 px</strong>). Phase 2 shades each
                  tile <em>completely</em> inside fast on-chip SRAM—writing ONLY the final lit color to DRAM once!
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                On a phone or Apple Silicon GPU, keeping a G-Buffer and Depth buffer inside tile SRAM via{' '}
                <strong>Vulkan Subpasses</strong> (<code>inputAttachment</code>) or Metal{' '}
                <strong>Memoryless Render Targets</strong> eliminates <strong>80–90%</strong> of DRAM traffic and keeps
                4K games running cool without thermal throttling!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-2-2-s2',
          title: 'DRAM Traffic Saved & Staff TBDR Triage',
          subtitle: 'One careless STORE_OP_STORE or mid-pass barrier flushes the entire chip to RAM.',
          tag: 'Benchmark',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MetricChart
                title="1440p Deferred Frame DRAM Traffic: Naive vs. Memoryless TBDR (MB/frame)"
                defaultScale="linear"
                items={[
                  { label: 'Desktop-Style Flush (Store G-Buf + Depth)', sublabel: 'Kills mobile battery & frame rate', value: 265, displayValue: '265 MB/frame', tone: 'danger' },
                  { label: 'Discard Depth Only (DONT_CARE)', sublabel: 'G-Buffer still spills to DRAM', value: 195, displayValue: '195 MB/frame', tone: 'warn' },
                  { label: 'Fused Subpass / Memoryless Tile SRAM', sublabel: 'G-Buf + Depth never leave chip!', value: 28, displayValue: '28 MB/frame (9.5× less!)', tone: 'ok' },
                ]}
              />
              <Callout kind="pitfall" title="Silent TBDR Killers">
                Always set transient Depth &amp; MSAA buffers to <code>STORE_OP_DONT_CARE</code> and{' '}
                <code>LOAD_OP_CLEAR</code>. Leaving <code>LOAD_OP_LOAD</code> forces the GPU to drag the previous
                frame’s garbage back from DRAM into SRAM before clearing it anyway!
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Also remember <strong>Hidden Surface Removal (HSR)</strong> on Apple/PowerVR TBDR GPUs: opaque
                triangles are sorted front-to-back automatically per tile before shading—meaning an expensive CPU
                Z-prepass can actually <em>hurt</em> performance on Apple Silicon!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
