import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

const RENDER_GRAPH_CODE = `// Simplified Render Graph (Frame Graph) pass declaration & auto-barrier compile
void buildFrameGraph(RenderGraph* rg) {
    RGHandle gbuf   = rgCreateTexture(rg, "GBuffer",   RGBA16F, TRANSIENT);
    RGHandle shadow = rgCreateTexture(rg, "ShadowMap", D32F,    TRANSIENT);
    RGHandle hdr    = rgCreateTexture(rg, "HDRColor",  RGBA16F, TRANSIENT);

    rgAddPass(rg, "ShadowPass",   { .writes = {shadow} });
    rgAddPass(rg, "GBufferPass",  { .writes = {gbuf} });
    rgAddPass(rg, "LightingPass", { .reads  = {shadow, gbuf}, .writes = {hdr} });
    rgAddPass(rg, "UnusedDebug",  { .writes = {rgCreateTexture(rg, "Tmp", R8, TRANSIENT)} });

    // Compile phase:
    // 1. Dead-code cull passes whose outputs never reach Swapchain ("UnusedDebug" dropped!)
    // 2. Compute [firstPass, lastPass] lifetime for every TRANSIENT texture
    // 3. Alias non-overlapping textures onto the SAME VkDeviceMemory offset
    // 4. Emit minimal VkImageMemoryBarrier2 transitions between producer & consumer
    rgCompileAndExecute(rg);
}`;

function BarrierTransitionSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Vulkan synchronization2 pipeline barrier synchronizing G-Buffer write flush with Lighting shader read"
    >
      <defs>
        <marker id="vkArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="14" y="24" width="214" height="134" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="121" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Pass A: G-Buffer Write</text>
      <text x="121" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">srcStage: COLOR_ATTACH</text>
      <text x="121" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">srcAccess: COLOR_WRITE</text>
      <text x="121" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Dirty data still in L2 cache</text>

      <line x1="232" y1="91" x2="262" y2="91" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#vkArr)" />

      <rect x="270" y="18" width="260" height="146" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="400" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">VkImageMemoryBarrier2</text>
      <text x="400" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">1. Execution Barrier</text>
      <text x="400" y="88" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Wait for Pass A stage to finish</text>
      <text x="400" y="112" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">2. Memory Flush + Layout Swap</text>
      <text x="400" y="128" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">COLOR_OPT → SHADER_READ_OPT</text>
      <text x="400" y="148" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Decompress/retile for fast sampling</text>

      <line x1="534" y1="91" x2="564" y2="91" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#vkArr)" />

      <rect x="572" y="24" width="214" height="134" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="679" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Pass B: Lighting Read</text>
      <text x="679" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">dstStage: COMPUTE_SHADER</text>
      <text x="679" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">dstAccess: SHADER_READ</text>
      <text x="679" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Guaranteed fresh coherent texels</text>
    </svg>
  );
}

export const explicitApisAndRenderGraphsTopic: Topic = {
  id: 'explicit-apis-and-render-graphs',
  number: '11.1',
  title: 'Explicit Vulkan/WebGPU Barriers, Render Graphs & Bindless',
  summary:
    'Why OpenGL/DX11 drivers burned CPU overhead tracking state, Vulkan synchronization2 image barriers vs. WebGPU auto-tracking, declarative Render Graphs with VRAM aliasing, and bindless descriptors.',
  status: 'ready',
  sections: [
    {
      id: '11-1-1-vulkan-webgpu-barriers',
      number: '11.1.1',
      title: 'Explicit APIs: Vulkan & WebGPU Barriers',
      depth: 'internals',
      summary:
        'Execution vs. memory dependencies, image layout transitions, RAW/WAR/WAW hazards, and how WebGPU offers modern safety with lower verbosity.',
      terms: ['Pipeline Barrier', 'Image Layout', 'RAW Hazard', 'WAR Hazard', 'Synchronization2', 'WebGPU'],
      slides: [
        {
          id: 'gfx-11-1-1-s1',
          title: 'Why Explicit APIs Exist — Vocabulary Primer',
          subtitle: 'Moving resource synchronization out of hidden driver guesswork and into app code.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Every Vulkan barrier answers two distinct questions: WHEN to wait (stages) and WHAT caches to flush/invalidate (access + layout).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">The Hidden Cost of OpenGL / DX11</div>
                <p style={{ margin: 0, fontSize: 13 }}>
                  Old drivers secretly inspected every draw call to guess whether texture <code>T</code> was still
                  being written by the previous pass—injecting heavy hidden mutexes and conservative GPU stalls!
                  <strong> Vulkan &amp; D3D12</strong> hand you direct control: zero hidden tracking, near-zero CPU
                  overhead, multi-threaded command recording.
                </p>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Three Data Hazards</div>
                    <p style={{ margin: 0, fontSize: 12.2 }}>
                      <strong>RAW (Read-After-Write):</strong> consumer reads stale texels before producer finishes
                      (needs flush + invalidate!). <strong>WAW:</strong> overlapping writes race.{' '}
                      <strong>WAR:</strong> writer overwrites buffer while prior draw still reads (execution wait
                      only!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">WebGPU Sweet Spot</div>
                    <p style={{ margin: 0, fontSize: 12.2 }}>
                      <strong>WebGPU</strong> keeps modern explicit pass boundaries and compute/bind-group speed while
                      automatically validating and inserting internal Vulkan/Metal/D3D12 barriers for portable web
                      safety!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Validation Layers Save Your Sanity</div>
                  <p style={{ margin: 0, fontSize: 12.2 }}>
                    Always run Vulkan <strong>Synchronization Validation</strong> in debug builds—missing one barrier
                    can look totally fine on NVIDIA desktop and render rainbow garbage on AMD or mobile Adreno!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Beginners frequently confuse <strong>execution barriers</strong> (ordering time) with{' '}
                <strong>memory barriers</strong> (making dirty L2 caches visible). A pipeline barrier without{' '}
                <code>srcAccess</code>/<code>dstAccess</code> waits for the old shader to exit—yet the new shader can
                still read stale bytes sitting in its own cache!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-1-1-s2',
          title: 'Anatomy of a VkImageMemoryBarrier2',
          subtitle: 'Stage mask, access mask, and hardware image layout transition.',
          tag: 'Diagram',
          visual: <BarrierTransitionSvg />,
          notes: (
            <div className="study-notes">
              <p>
                On AMD/NVIDIA GPUs, <code>COLOR_ATTACHMENT_OPTIMAL</code> uses compressed delta-color metadata (DCC)
                tuned for fast raster writes; transitioning to <code>SHADER_READ_ONLY_OPTIMAL</code> decompresses or
                retiles the buffer for coherent texture-unit fetches.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-1-1-s3',
          title: 'Retrieval Check: Over-Conservative Barriers',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A junior Vulkan programmer puts srcStage = ALL_COMMANDS and dstStage = ALL_COMMANDS on every barrier in a renderer. What is the main runtime consequence?"
              options={[
                { id: 'a', label: 'It corrupts depth textures whenever MSAA is enabled' },
                { id: 'b', label: 'It forces full GPU pipeline bubbles — draining every overlapping vertex, fragment, and compute wave to idle between passes' },
                { id: 'c', label: 'It prevents bindless textures from loading beyond slot 16' },
                { id: 'd', label: 'It disables descriptor indexing permanently' },
              ]}
              correctId="b"
              explanation="ALL_COMMANDS serializes the entire GPU like a giant full-stop fence, killing latency hiding and async overlap between passes (e.g., running shadow-map vertex shading while lighting fragment shading finishes)."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Always narrow <code>srcStage</code> and <code>dstStage</code> as tightly as possible, and batch
                multiple transitions into a single <code>vkCmdPipelineBarrier2</code> call instead of scattering dozens
                of tiny barriers!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '11-1-2-render-graphs',
      number: '11.1.2',
      title: 'Render Graphs (Frame Graphs) & Memory Aliasing',
      depth: 'internals',
      summary:
        'Declaring pass reads/writes as a DAG so the engine automatically culls unused passes, synthesizes optimal Vulkan barriers, and aliases transient VRAM targets.',
      terms: ['Render Graph', 'Frame Graph', 'DAG', 'Memory Aliasing', 'Transient Resource'],
      slides: [
        {
          id: 'gfx-11-1-2-s1',
          title: 'Declarative Render Graph Compiler Walkthrough',
          subtitle: 'Used in Frostbite, UE5 RDG, Bevy, and virtually every modern AAA engine.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Declarative Render Graph API"
              filename="render_graph.c"
              language="c"
              code={RENDER_GRAPH_CODE}
              steps={[
                {
                  title: 'Declare transient virtual handles',
                  lines: [3, 4, 5],
                  explanation:
                    'No VRAM is allocated yet! Virtual handles let the graph reorder passes and measure exact lifetimes.',
                },
                {
                  title: 'Declare pass read/write dependencies',
                  lines: [7, 8, 9, 10],
                  explanation:
                    'Because passes only declare inputs & outputs, UnusedDebug is trivially proven unreachable from the swapchain and skipped completely!',
                },
                {
                  title: 'Compile → Cull → Alias → Barrier',
                  lines: [12, 13, 14, 15, 16, 17],
                  explanation:
                    'The compiler runs topological sort, packs non-overlapping targets onto the same VkDeviceMemory heap (often cutting peak VRAM 40–60%), and inserts minimal barriers automatically.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Without a Render Graph, adding one new post-process pass (like film grain or depth-of-field) forces
                you to manually audit 15 hand-written barriers across three files. With a Render Graph, you simply
                declare <code>reads: [HDRColor]</code> and the compiler handles barriers, aliasing, and async compute
                scheduling cleanly!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-1-2-s2',
          title: 'Production Note: Aliasing Barriers & Uninitialized Garbage',
          subtitle: 'Reusing VRAM safely requires an aliasing barrier on the first write.',
          tag: 'Production',
          visual: (
            <Callout kind="invariant" title="First-Use Rule for Aliased Targets">
              When Bloom reuses G-Buffer’s VRAM pages after Lighting completes, Vulkan treats the previous contents as
              <strong> undefined</strong>. You MUST issue an execution/aliasing barrier with{' '}
              <code>oldLayout = UNDEFINED</code> and initialize via <code>LOAD_OP_CLEAR</code> or{' '}
              <code>LOAD_OP_DONT_CARE</code>—never <code>LOAD_OP_LOAD</code>, or random G-Buffer garbage bleeds into
              your Bloom pass!
            </Callout>
          ),
          notes: (
            <div className="study-notes">
              <p>
                On top of saving 40–60% of transient render-target VRAM, aliasing keeps working sets hot inside the
                GPU’s L2 cache / Infinity Cache!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '11-1-3-bindless-descriptors',
      number: '11.1.3',
      title: 'Bindless Descriptors & Descriptor Indexing',
      depth: 'mechanism',
      summary:
        'Ending per-draw descriptor rebinding by putting every texture in one giant global array indexed directly by integer material IDs in GPU-driven shaders.',
      terms: ['Bindless', 'Descriptor Indexing', 'GPU-Driven Rendering', 'MultiDrawIndirect'],
      slides: [
        {
          id: 'gfx-11-1-3-s1',
          title: 'Traditional Binding vs. Bindless Texture Heap',
          subtitle: 'Prerequisite for MultiDrawIndirect and true GPU-driven rendering.',
          tag: 'Comparison',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Legacy Per-Draw Binding</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  for each mesh:
                  <br />  bindDescriptorSet(mat.tex)
                  <br />  drawIndexed(mesh)
                </p>
                <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--danger)' }}>
                  Breaks batching! CPU submits 10,000 separate draw + bind calls every frame.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Bindless Global Array</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  uniform sampler2D textures[];
                  <br />
                  uint idx = materials[matId].albedoIdx;
                  <br />
                  vec4 c = texture(textures[idx], uv);
                </p>
                <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--ok)' }}>
                  ONE bind at frame start → entire scene drawn in a single <strong>MultiDrawIndirectCount</strong>!
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Remember the Vulkan/GLSL wave-uniformity rule: if adjacent threads inside a single 32-lane warp index
                <strong>different</strong> textures in <code>textures[idx]</code>, you MUST wrap the index in{' '}
                <code>nonuniformEXT(idx)</code> (GLSL) or <code>NonUniformResourceIndex(idx)</code> (HLSL)—otherwise
                the hardware reads the wrong lane’s texture header and scrambles pixels silently!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-1-3-s2',
          title: '2024–2026 Descriptor Buffer Evolution',
          subtitle: 'Vulkan VK_EXT_descriptor_buffer and WebGPU binding_array.',
          tag: 'SOTA',
          visual: (
            <Callout kind="production" title="Update-After-Bind & Descriptor Buffers">
              With <code>DESCRIPTOR_BINDING_UPDATE_AFTER_BIND_BIT</code> and <code>PARTIALLY_BOUND_BIT</code>, engines
              stream new textures into free integer slots on background threads without waiting for GPU fences. Modern
              <code>VK_EXT_descriptor_buffer</code> (and D3D12 descriptor heaps) treat descriptors as plain raw byte
              slices inside GPU memory—removing <code>VkDescriptorPool</code> driver overhead altogether!
            </Callout>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Pair bindless textures with <strong>64-bit Buffer Device Addresses (BDA)</strong> so vertex/index data
                and material structs become plain C-like GPU pointers!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
