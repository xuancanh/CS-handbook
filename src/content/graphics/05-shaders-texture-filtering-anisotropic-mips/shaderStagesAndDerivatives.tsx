import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';

function ShaderPipelineSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Classic VS-RS-FS graphics pipeline compared to modern Task-Mesh-RS-FS pipeline and general-purpose Compute shaders"
    >
      <defs>
        <marker id="pipeArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Row 1: Classic */}
      <text x="20" y="22" fontSize="11.5" fontWeight="700" fill="var(--text-secondary)">Classic Raster Pipeline</text>
      {[
        { x: 20, w: 120, t: 'Vertex Shader', s: 'MVP transform', c: 'var(--accent)' },
        { x: 168, w: 120, t: 'Clip / Cull', s: 'Fixed-func', c: 'var(--text-muted)' },
        { x: 316, w: 120, t: 'Rasterizer', s: '2×2 Quads', c: 'var(--teal)' },
        { x: 464, w: 136, t: 'Fragment Shader', s: 'ddx/ddy + PBR', c: 'var(--purple)' },
        { x: 628, w: 132, t: 'ROP / Blend', s: 'Z + Color write', c: 'var(--ok)' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y="32" width={b.w} height="52" rx="8" fill="var(--bg-subtle)" stroke={b.c} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={b.c}>{b.t}</text>
          <text x={b.x + b.w / 2} y="71" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{b.s}</text>
          {i < 4 && <line x1={b.x + b.w + 2} y1="58" x2={b.x + b.w + 24} y2="58" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pipeArr)" />}
        </g>
      ))}

      {/* Row 2: Modern Mesh Shader + Compute */}
      <text x="20" y="116" fontSize="11.5" fontWeight="700" fill="var(--accent)">Modern GPU-Driven Mesh Pipeline (DX12 / Vulkan / Metal 3)</text>
      {[
        { x: 20, w: 148, t: 'Task / Amp Shader', s: 'Cull 128-tri meshlet', c: 'var(--warn)' },
        { x: 196, w: 148, t: 'Mesh Shader', s: 'Emit verts & tris', c: 'var(--accent)' },
        { x: 372, w: 112, t: 'Rasterizer', s: 'Hi-Z + Early-Z', c: 'var(--teal)' },
        { x: 512, w: 248, t: 'Compute / Async Queues', s: 'Particles, Hi-Z, Skinning, GI, Bindless', c: 'var(--ok)' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y="126" width={b.w} height="54" rx="8" fill="var(--bg-subtle)" stroke={b.c} strokeWidth="1.8" />
          <text x={b.x + b.w / 2} y="149" textAnchor="middle" fontSize="11" fontWeight="700" fill={b.c}>{b.t}</text>
          <text x={b.x + b.w / 2} y="167" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{b.s}</text>
          {i < 2 && <line x1={b.x + b.w + 2} y1="153" x2={b.x + b.w + 24} y2="153" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pipeArr)" />}
        </g>
      ))}
    </svg>
  );
}

const DERIV_CODE = `// BUG: Implicit texture() inside non-uniform branch triggers Undefined Behavior!
// Helper/inactive lanes may hold garbage UV -> wrong ddx/ddy -> black/blurry mip blocks!
if (hit_rough_material) {
  color = texture(albedo_tex, uv);              // <-- UNDEFINED BEHAVIOR in GLSL/HLSL!
}

// FIX 1: Compute gradients outside the branch (uniform control flow)
vec2 dx = dFdx(uv);
vec2 dy = dFdy(uv);
if (hit_rough_material) {
  color = textureGrad(albedo_tex, uv, dx, dy);  // <-- Exact & 100% well-defined!
}`;

export const shaderStagesAndDerivativesTopic: Topic = {
  id: 'shader-stages-and-derivatives',
  number: '5.1',
  title: 'Shader Stages & Screen-Space UV Derivatives (ddx/ddy)',
  summary:
    'Vertex/Fragment/Compute/Mesh stages, SIMD warps & occupancy, finite-difference UV derivatives inside 2×2 quads, and avoiding divergent-branch textureGrad bugs.',
  status: 'ready',
  sections: [
    {
      id: 'shader-stages-occupancy',
      number: '5.1.1',
      title: 'Vertex, Fragment, Compute & Mesh Shaders',
      depth: 'concept',
      summary:
        'How GPUs trade deep out-of-order caches for massive SIMD warps (32/64 threads) hiding memory latency via occupancy.',
      terms: ['Warp / Wavefront', 'SIMD Lane', 'VGPR', 'Occupancy', 'Task/Mesh Shader', 'Bindless'],
      slides: [
        {
          id: 'gfx-c5-stages-primer',
          title: 'How a GPU Actually Runs Your Shader',
          subtitle: 'Every pixel runs as one lane inside a 32-thread warp (NVIDIA) or 32/64-thread wave (AMD).',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'High VGPR register usage lowers occupancy — fewer warps resident per SM means the GPU cannot hide 400-cycle texture/VRAM stalls!',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Warp / Wavefront (SIMT)</div>
                  <div style={{ fontSize: 12.5 }}>32 threads share ONE program counter. If 1 lane takes an <code>if</code> branch and 31 take <code>else</code>, the warp executes <strong>both</strong> paths sequentially with masked writes!</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Occupancy &amp; VGPR Pressure</div>
                  <div style={{ fontSize: 12.5 }}>Each SM has a fixed register file (e.g. 64K 32-bit regs). Keeping fragment shaders lean lets more warps swap in instantly while waiting on VRAM.</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              CPUs dedicate silicon to branch prediction and giant caches to make <em>one</em> thread fast. GPUs dedicate silicon to ALUs and run <em>thousands</em> of threads simultaneously — switching between warps in zero cycles whenever one waits on a texture read!
            </p>
          ),
        },
        {
          id: 'gfx-c5-pipe-svg',
          title: 'Classic VS→FS vs. Modern Task→Mesh & Compute Pipelines',
          subtitle: 'Modern engines replace rigid vertex assembly with flexible workgroup-level meshlets.',
          tag: 'Diagram',
          visual: <ShaderPipelineSvg />,
          notes: (
            <ol>
              <li><strong>Classic pipeline:</strong> Fixed-function input assembler feeds one vertex at a time into VS.</li>
              <li><strong>Task + Mesh shaders:</strong> Cooperative workgroups cull entire 128-triangle meshlets (frustum, backface cone, Hi-Z!) before any vertices are ever transformed or rasterized.</li>
              <li><strong>Async Compute:</strong> Runs particle physics, Hi-Z downsampling, and ray-traced denoising simultaneously alongside graphics passes to fill idle ALU bubbles.</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c5-occ-metrics',
          title: 'VGPR Register Usage vs. Hardware Occupancy',
          subtitle: 'Illustrative SM with 65,536 32-bit VGPRs and max 2,048 threads (64 warps).',
          tag: 'Metrics',
          visual: (
            <MetricChart
              title="Resident Warps Per SM as Fragment Shader Register Count Grows"
              defaultScale="linear"
              items={[
                { label: '32 VGPRs (lean shader)', value: 64, displayValue: '64 warps (100%)', tone: 'ok' },
                { label: '64 VGPRs (typical PBR)', value: 32, displayValue: '32 warps (50%)', tone: 'accent' },
                { label: '128 VGPRs (heavy mega-shader)', value: 16, displayValue: '16 warps (25%)', tone: 'warn' },
                { label: '256 VGPRs (register spilling!)', value: 8, displayValue: '8 warps (12.5%)', tone: 'danger' },
              ]}
              footnote="Exceeding 255 VGPRs spills registers to slow local DRAM — often causing sudden 3× frame-time spikes!"
            />
          ),
          notes: (
            <p>
              Note: 100% occupancy isn&rsquo;t strictly required for max speed — 40–60% occupancy often saturates memory bandwidth if each shader has good instruction-level parallelism (ILP). The real cliff is <strong>register spilling</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ddx-ddy-derivatives',
      number: '5.1.2',
      title: 'Screen-Space Derivatives (ddx/ddy) & Divergent Branch UB',
      depth: 'mechanism',
      summary:
        'How finite differences across 2×2 pixel quads compute the UV footprint ρ and mip level λ, and why implicit texture() inside a dynamic branch breaks horribly.',
      terms: ['dFdx / dFdy', 'Fine vs Coarse Derivatives', 'LOD λ', 'textureGrad', 'Helper Invocation'],
      slides: [
        {
          id: 'gfx-c5-ddx-worked',
          title: 'Worked Example: Computing Mipmap LOD λ From ddx/ddy',
          subtitle: 'Exact formula used inside every GPU texture mapping unit (TMU).',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.8 }}>
                Texture size: <strong>1024 &times; 1024</strong> texels<br />
                2&times;2 quad UV steps: &Delta;u/&Delta;x = 0.008, &Delta;v/&Delta;x = 0.000; &Delta;u/&Delta;y = 0.000, &Delta;v/&Delta;y = 0.002<br />
                Texel-space lengths:<br />
                &nbsp; |ddx(uv_tx)| = 0.008 &times; 1024 = <strong>8.192 texels/px</strong><br />
                &nbsp; |ddy(uv_tx)| = 0.002 &times; 1024 = <strong>2.048 texels/px</strong><br />
                Isotropic footprint: &rho; = max(8.192, 2.048) = 8.192 &rArr; <strong>LOD &lambda; = log₂(8.192) = 3.03</strong>!
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Notice the problem right there! Along Y, one pixel only covers <strong>2 texels</strong> (LOD 1), yet isotropic trilinear jumps all the way to <strong>LOD 3</strong> (8&times;8 texels averaged) — throwing away 4&times; crisp detail! That is exactly why we need <strong>Anisotropic Filtering</strong> (next section!).
              </div>
            </div>
          ),
          notes: (
            <p>
              Note also: hardware computes <code>dFdxCoarse</code> once per 2&times;2 quad (sharing the difference across top/bottom rows) or <code>dFdxFine</code> per row separately. Both rely on all 4 lanes executing in lockstep!
            </p>
          ),
        },
        {
          id: 'gfx-c5-deriv-code',
          title: 'Fixing Divergent-Branch Undefined Behavior With textureGrad',
          subtitle: 'The classic black-2×2-block artifact along material boundaries and ray-marched edges.',
          tag: 'Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Implicit vs. Explicit Gradient Texture Sampling"
                filename="deriv_fix.c"
                language="c"
                code={DERIV_CODE}
                steps={[
                  { title: 'Non-uniform branch UB', lines: [3, 5], explanation: 'If only 1 lane in a 2×2 quad enters the branch, the other 3 lanes never compute UV — hardware subtracts stale/garbage values!', tag: 'Bug' },
                  { title: 'Hoist dFdx/dFdy outside branch', lines: [8, 12], explanation: 'Explicit textureGrad() reads clean quad derivatives computed in uniform control flow.', tag: 'Fix' },
                ]}
              />
              <CheckQuestion
                prompt="You write a shader with if (mask > 0.5) color = texture(tex, uv); and spot random shimmering 2×2-pixel blurry blocks along mask edges. What caused it?"
                options={[
                  { id: 'a', label: 'Implicit mip selection requires dFdx/dFdy across a 2×2 quad; divergent branches leave sibling lanes inactive or holding garbage.' },
                  { id: 'b', label: 'Texture wrap mode was set to REPEAT instead of CLAMP.' },
                  { id: 'c', label: 'Mipmaps cannot be used with RGB textures.' },
                  { id: 'd', label: 'The vertex shader omitted normal normalization.' },
                ]}
                correctId="a"
                explanation="Always compute dFdx/dFdy (or use textureLod/textureGrad) in uniform control flow whenever sampling textures inside divergent branches or loops."
              />
            </div>
          ),
          notes: (
            <p>
              <strong>Bonus tip:</strong> Compute shaders have NO rasterized 2&times;2 quads, so implicit <code>texture()</code> is illegal in compute shaders — always use <code>textureLod</code> or <code>textureGrad</code> there!
            </p>
          ),
        },
      ],
    },
  ],
};
