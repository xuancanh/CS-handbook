import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, StateTrace } from '@/primitives';
import { BarycentricRasterMsaaLab } from './labs/BarycentricRasterMsaaLab';

function EarlyZAndTaaSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Early-Z hardware rejection pipeline versus TAA temporal feedback loop with jitter, motion vectors, and neighborhood clamp"
    >
      <defs>
        <marker id="taaArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Top row: Early-Z */}
      <text x="20" y="22" fontSize="11.5" fontWeight="700" fill="var(--ok)">Early-Z / Hi-Z Fast Path (Disabled by discard / gl_FragDepth!)</text>
      {[
        { x: 20, w: 120, t: 'Rasterize 2x2', s: 'Depth z_frag', c: 'var(--accent)' },
        { x: 168, w: 136, t: 'Hi-Z Tile Test', s: '8x8 max/min', c: 'var(--teal)' },
        { x: 332, w: 136, t: 'Early-Z Test', s: 'Kill occluded', c: 'var(--ok)' },
        { x: 496, w: 136, t: 'Fragment Shader', s: 'Expensive PBR', c: 'var(--purple)' },
        { x: 660, w: 100, t: 'ROP Blend', s: 'Write Color', c: 'var(--warn)' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y="32" width={b.w} height="52" rx="8" fill="var(--bg-subtle)" stroke={b.c} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={b.c}>{b.t}</text>
          <text x={b.x + b.w / 2} y="71" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{b.s}</text>
          {i < 4 && <line x1={b.x + b.w + 2} y1="58" x2={b.x + b.w + 24} y2="58" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#taaArr)" />}
        </g>
      ))}

      {/* Bottom row: TAA Loop */}
      <text x="20" y="114" fontSize="11.5" fontWeight="700" fill="var(--accent)">TAA Temporal Accumulation Loop (Sub-Pixel Halton Jitter + Motion Vectors)</text>
      {[
        { x: 20, w: 132, t: 'Current Frame', s: 'Jittered color', c: 'var(--accent)' },
        { x: 180, w: 140, t: 'Reproject History', s: 'uv - motionVec', c: 'var(--purple)' },
        { x: 348, w: 146, t: 'Variance Clamp', s: 'YCoCg 3x3 AABB', c: 'var(--warn)' },
        { x: 522, w: 120, t: 'EMA Blend', s: 'a=0.05..0.1', c: 'var(--ok)' },
        { x: 670, w: 90, t: 'Display', s: '+ History', c: 'var(--teal)' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y="124" width={b.w} height="52" rx="8" fill="var(--bg-subtle)" stroke={b.c} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill={b.c}>{b.t}</text>
          <text x={b.x + b.w / 2} y="163" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{b.s}</text>
          {i < 4 && <line x1={b.x + b.w + 2} y1="150" x2={b.x + b.w + 24} y2="150" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#taaArr)" />}
        </g>
      ))}
      <path d="M 715 178 L 715 202 L 250 202 L 250 179" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#taaArr)" />
      <text x="482" y="198" textAnchor="middle" fontSize="9.5" fill="var(--danger)">Prev Frame Buffer (Stale history causes ghosting if clamp fails!)</text>
    </svg>
  );
}

export const depthCullingAndAntialiasingTopic: Topic = {
  id: 'depth-culling-and-antialiasing',
  number: '3.2',
  title: 'Early-Z / Hi-Z Culling & Anti-Aliasing (MSAA vs. TAA)',
  summary:
    'Killing overdraw before expensive PBR fragment shaders run via Hi-Z pyramids, then contrasting MSAA coverage vs. TAA temporal accumulation, motion vectors, and ghosting.',
  status: 'ready',
  sections: [
    {
      id: 'early-z-hiz',
      number: '3.2.1',
      title: 'Early-Z, Hi-Z Depth Pyramids & Overdraw Culling',
      depth: 'internals',
      summary:
        'How GPUs avoid shading occluded walls 10 times per pixel, what silently kills Early-Z, and how hierarchical Z pyramids reject entire draw calls.',
      terms: ['Overdraw', 'Early-Z', 'Hi-Z Pyramid', 'Z-Prepass', 'discard / Alpha-Test', 'Conservative Depth'],
      slides: [
        {
          id: 'gfx-c3-hiz-primer',
          title: 'Early-Z & Hi-Z: Never Shade a Pixel You Cannot See',
          subtitle: 'Modern PBR shaders cost 100+ instructions — depth tests cost ~1 cycle.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Writing to depth (gl_FragDepth), calling discard, or enabling UAV side-effects disables hardware Early-Z unless you use explicit early_fragment_tests or conservative depth.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Front-to-Back Sorting &amp; Z-Prepass</div>
                  <div style={{ fontSize: 12.5 }}>Drawing opaque geometry nearest-first fills the Z-buffer immediately; a lightweight depth-only <strong>Z-Prepass</strong> drops opaque overdraw to exactly <strong>1.0&times;</strong>!</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Hi-Z (Hierarchical Z Pyramid)</div>
                  <div style={{ fontSize: 12.5 }}>Stores the farthest depth per 8&times;8 tile (<code>min</code> in Reverse-Z!). If an incoming object&rsquo;s <em>closest</em> depth fails against the tile&rsquo;s <em>farthest</em> depth, reject the entire tile/mesh!</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Reverse-Z check!</strong> Remember to flip min/max when building a Hi-Z pyramid under Reverse-Z: because nearer is <em>larger</em> (toward 1.0), the &ldquo;farthest occluder&rdquo; in a tile is the <strong>minimum</strong> depth in that tile!
            </p>
          ),
        },
        {
          id: 'gfx-c3-hiz-trace',
          title: 'Hi-Z Tile Occlusion Trace (Reverse-Z Convention)',
          subtitle: 'Step through a 4-stage occlusion test for a wall behind a foreground pillar.',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="Hi-Z Rejection of Occluded Draw Call (Reverse-Z: 1.0 = Near, 0.0 = Far)"
              steps={[
                {
                  label: '1. Pillar writes Z-buffer',
                  summary: 'Foreground pillar covers 8×8 tile with depths between 0.42 and 0.55.',
                  status: 'normal',
                  state: { 'Tile Z min (farthest)': '0.42', 'Tile Z max (nearest)': '0.55', 'Hi-Z Decision': 'Build pyramid' },
                },
                {
                  label: '2. Test distant wall AABB',
                  summary: 'Distant wall bounding box has closest corner depth z_box_max = 0.18.',
                  status: 'normal',
                  state: { 'Tile Z min (farthest)': '0.42', 'Wall Z max (nearest)': '0.18', 'Compare': '0.18 < 0.42' },
                },
                {
                  label: '3. Entire tile / mesh culled!',
                  summary: 'Even the closest point of the wall is strictly behind every pixel of the pillar.',
                  status: 'ok',
                  state: { 'Wall Z max': '0.18', 'Tile Z min': '0.42', 'Pixels Shaded': '0 (100% saved!)' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Modern GPU-driven pipelines (UE5 Nanite, Frostbite, Cyberpunk 2077) run a <strong>two-phase Hi-Z occlusion pass</strong> in Compute Shaders using <code>vkCmdDrawIndexedIndirectCount</code> — culling millions of invisible meshes and meshlets entirely on the GPU with zero CPU readback!
            </p>
          ),
        },
      ],
    },
    {
      id: 'msaa-vs-taa',
      number: '3.2.2',
      title: 'MSAA vs. TAA Ghosting, Motion Vectors & Lab',
      depth: 'sota',
      summary:
        'Why geometric MSAA fails on specular/alpha aliasing, how TAA averages sub-pixel samples across frames, how YCoCg variance clamping stops ghosting, and the interactive lab.',
      terms: ['Nyquist Theorem', 'MSAA', 'RGSS', 'TAA', 'Motion Vector', 'Disocclusion', 'YCoCg Variance Clamp'],
      slides: [
        {
          id: 'gfx-c3-earlyz-taa-svg',
          title: 'Early-Z Fast Path & TAA Temporal Feedback Loop',
          subtitle: 'Every modern deferred engine relies on TAA (or DLSS/FSR/XeSS) to suppress sub-pixel shimmering.',
          tag: 'Diagram',
          visual: <EarlyZAndTaaSvg />,
          notes: (
            <ol>
              <li><strong>Top row:</strong> Early-Z runs before expensive fragment math. Beware alpha-tested foliage (<code>discard</code>) and depth writes!</li>
              <li><strong>Bottom row:</strong> TAA shifts the camera projection by a tiny sub-pixel Halton(2,3) jitter each frame, reprojects last frame&rsquo;s color using per-pixel <strong>motion vectors</strong>, clamps stale history against the current 3&times;3 neighborhood box (in YCoCg color space), and blends ~5–10% new sample with ~90–95% history.</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c3-aa-metrics',
          title: 'Anti-Aliasing Cost & Quality Trade-Offs (2024–2026)',
          subtitle: 'Relative bandwidth/compute overhead and which aliasing types each method solves.',
          tag: 'Benchmarks',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MetricChart
                title="Approximate Frame-Time / Memory Overhead at 1440p (Lower = Faster)"
                defaultScale="linear"
                items={[
                  { label: 'FXAA (Post-Process Edge Blur)', sublabel: 'No temporal stability', value: 0.4, displayValue: '0.4 ms', tone: 'ok' },
                  { label: 'TAA (1 spp + History Buffer)', sublabel: 'Geometry + shader + alpha AA', value: 0.8, displayValue: '0.8 ms', tone: 'ok' },
                  { label: 'DLSS / FSR / XeSS (Upscale+AA)', sublabel: 'Render lower res + ML/temporal', value: 1.1, displayValue: '1.1 ms (net faster!)', tone: 'accent' },
                  { label: '4× MSAA (Deferred G-Buffer)', sublabel: '4× VRAM & resolve cost', value: 4.2, displayValue: '4.2 ms', tone: 'warn' },
                  { label: '4× SSAA (Full Super-Sampling)', sublabel: '4× fragment shading', value: 9.0, displayValue: '9.0 ms', tone: 'danger' },
                ]}
                footnote="MSAA only anti-aliases geometric triangle edges — it does NOTHING for specular shimmer, normal-map aliasing, or alpha-cutout leaves."
              />
              <Callout kind="pitfall" title="Staff TAA Triage: Why Moving Characters Leave Ghost Trails">
                Ghosting happens when: (1) Dynamic objects forget to output <strong>per-object velocity</strong> (camera-only motion vectors smear running characters!), (2) Disoccluded pixels behind a moving object sample stale background history, or (3) Particles/water/UI write no motion vectors — always apply a <strong>reactive mask</strong> or render post-TAA!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>2024–2026 SOTA:</strong> Temporal supersampling (<strong>DLSS 3.5/4, FSR 3.1/4, XeSS 2, MetalFX</strong>) replaces hand-tuned TAA heuristics with learned disocclusion weights, often rendering internally at 50–67% resolution while looking <em>sharper</em> than native 1&times; rendering!
            </p>
          ),
        },
        {
          id: 'gfx-c3-lab-slide',
          title: 'Interactive Lab: Edge Functions, Top-Left Rule & MSAA',
          subtitle: 'Toggle top-left tie-breaking to catch overlapping seams, switch 1× vs. 4× RGSS MSAA, and compare affine vs. 1/w UVs.',
          tag: 'Lab',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <BarycentricRasterMsaaLab />
              <CheckQuestion
                prompt="You notice bright specular highlights on thin power-lines shimmer violently as the camera moves, even with 8× MSAA enabled. Why didn't MSAA fix it?"
                options={[
                  { id: 'a', label: 'MSAA runs the fragment shader only ONCE per pixel center (unless sample-rate shading is forced), so sub-pixel shading/specular aliasing passes straight through.' },
                  { id: 'b', label: 'MSAA disables the depth buffer on thin meshes.' },
                  { id: 'c', label: 'RGSS offsets only cover horizontal edges.' },
                  { id: 'd', label: '8× MSAA only works in OpenGL, not Vulkan.' },
                ]}
                correctId="a"
                explanation="Standard MSAA stores multiple depth/coverage samples per pixel but executes the fragment shader once per covered pixel. It smooths triangle silhouettes beautifully, yet specular/texture/shader aliasing still requires TAA, mipmapping, or super-sampling."
              />
            </div>
          ),
          notes: (
            <p>
              Notice in the lab how turning <strong>Top-Left Rule OFF</strong> lights up red overlapping pixels right along the diagonal seam — that exact bug creates twinkling white flashes whenever semi-transparent triangles meet!
            </p>
          ),
        },
      ],
    },
  ],
};
