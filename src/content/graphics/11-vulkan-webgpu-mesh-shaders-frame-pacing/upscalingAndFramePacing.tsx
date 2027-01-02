import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { RenderGraphFramePaceLab } from './labs/RenderGraphFramePaceLab';

function VsyncCliffSvg() {
  return (
    <svg
      viewBox="0 0 800 175"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Double-buffered VSync timeline showing how a 1.5 ms GPU spike drops frame rate straight from 60 FPS to 30 FPS"
    >
      <rect x="10" y="10" width="780" height="155" rx="10" fill="var(--bg-code)" stroke="var(--border)" />
      {/* VSync ticks every 180px */}
      {[120, 300, 480, 660].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={24} x2={x} y2={140} stroke="var(--text-faint)" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x={x} y={154} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            VSync {i} ({(i * 16.67).toFixed(1)} ms)
          </text>
        </g>
      ))}
      {/* Frame 1: fits in 16.67 */}
      <rect x="120" y="42" width="154" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="197" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Frame A (14.2 ms ✓)</text>

      {/* Frame 2: slightly misses deadline -> stalls to next VSync! */}
      <rect x="300" y="84" width="202" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="401" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Frame B (18.4 ms — MISSES!)</text>
      {/* Dead wasted wait */}
      <rect x="502" y="84" width="158" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="581" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Waits for VSync 3 (33.3 ms!)</text>

      <text x="26" y="60" fontSize="10" fontWeight="700" fill="var(--ok)">60 Hz</text>
      <text x="26" y="102" fontSize="10" fontWeight="700" fill="var(--danger)">30 Hz</text>
    </svg>
  );
}

export const upscalingAndFramePacingTopic: Topic = {
  id: 'upscaling-and-frame-pacing',
  number: '11.3',
  title: 'DLSS / FSR Upscaling & Frame-Pacing Debugging',
  summary:
    'Temporal super-resolution (Halton jitter, motion-vector warping, neural kernels, frame generation latency), VSync stutter cliffs, and RenderDoc / Nsight profiling workflows.',
  status: 'ready',
  sections: [
    {
      id: '11-3-1-dlss-fsr-upscaling',
      number: '11.3.1',
      title: 'Temporal Upscaling: DLSS, FSR & XeSS',
      depth: 'sota',
      summary:
        'Reconstructing crisp 4K frames from 1080p–1440p internal renders using sub-pixel Halton jitter, history warping, disocclusion clamping, and latency tradeoffs of Frame Generation.',
      terms: ['DLSS', 'FSR', 'XeSS', 'Sub-Pixel Jitter', 'Motion Vectors', 'Frame Generation'],
      slides: [
        {
          id: 'gfx-11-3-1-s1',
          title: 'How Temporal Upscaling Recovers 4K From 25% of Pixels',
          subtitle: 'Borrowing sub-pixel detail across 8–16 consecutive frames.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Temporal upscalers trade one noisy 1080p frame for an effective multi-sample 4K render at a fraction of the pixel cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Four-Step Temporal Super-Resolution Loop</div>
                <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12.6, lineHeight: 1.6 }}>
                  <li><strong>Jitter:</strong> shift camera projection matrix by a tiny Halton(2, 3) sub-pixel offset each frame.</li>
                  <li><strong>Reproject:</strong> warp last frame’s 4K history buffer onto this frame via 2D screen-space motion vectors.</li>
                  <li><strong>Reject / Clamp:</strong> suppress ghost trails where depth or neighborhood colors jump sharply (disocclusions).</li>
                  <li><strong>Reconstruct:</strong> blend with learned weights (DLSS Transformer / XeSS XMX) or analytic Lanczos/RCAS (FSR 2/3).</li>
                </ol>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Worked 4K Performance Math</div>
                    <p style={{ margin: 0, fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                      Native 4K: 3840×2160 = <strong>8.29 MP</strong>
                      <br />
                      Quality (1.5×): 2560×1440 = <strong>3.69 MP (44%)</strong>
                      <br />
                      Performance (2.0×): 1920×1080 = <strong>2.07 MP (25%)</strong>
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Frame Generation Latency Rule</div>
                    <p style={{ margin: 0, fontSize: 12.2 }}>
                      Optical-flow / AI frame interpolation boosts visual smoothness—but requires holding real frame{' '}
                      <code>N+1</code> to synthesize frame <code>N.5</code>, <strong>adding input latency</strong>!
                      Pair with <strong>Reflex / Anti-Lag 2</strong> and start from ≥60 base FPS.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Common Upscaler Integration Bug: Mip Bias">
                  Rendering at 1080p for 4K output makes hardware pick blurrier texture mip levels (+1.0 mip). Always
                  apply <code>mipLodBias = log2(renderWidth / outputWidth)</code> (e.g. <code>-1.0</code> for 2×
                  Performance mode) so floor tiles and signage stay razor-sharp!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly the entire stack connects: negative mip bias keeps texture sharpness intact,
                accurate <strong>per-object motion vectors</strong> (including skeletal skinning and wind!) prevent
                ghosting, and reactive masks tell the upscaler not to smear translucent sparks or glass.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-3-1-s2',
          title: 'Retrieval Check: Upscaler Motion Vectors',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A game integrating FSR/DLSS renders crisp static walls, but moving animated characters leave smeared translucent ghost trails behind them when running across the screen. What is the root cause?"
              options={[
                { id: 'a', label: 'The negative texture mipLodBias is missing from the shadow sampler' },
                { id: 'b', label: 'Halton jitter was applied to the UI pass instead of the main camera' },
                { id: 'c', label: 'Skinned characters are writing camera-only motion vectors instead of previous-frame vs. current-frame skinned vertex positions' },
                { id: 'd', label: 'VSync is disabled on a 60 Hz monitor' },
              ]}
              correctId="c"
              explanation="Camera-only motion vectors assume every pixel is static in world space. Moving/skinned limbs need true per-pixel velocity (currClipPos - prevSkinnedClipPos) so the upscaler warps history from the character’s previous pose instead of smearing background pixels."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Always include a <strong>motion-vector debug overlay</strong> in your engine! Walking characters
                should glow vividly while stationary walls remain flat grey/camera-motion.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '11-3-2-frame-pacing-renderdoc-nsight',
      number: '11.3.2',
      title: 'Frame Pacing, RenderDoc & Nsight Debugging',
      depth: 'internals',
      summary:
        'Why 60 average FPS can still feel choppy (1% lows & VSync halving cliffs), step-by-step RenderDoc vs. Nsight Graphics triage, and interactive Frame-Pacing Budget Lab.',
      terms: ['Frame Pacing', '1% Low', 'VSync Cliff', 'VRR', 'RenderDoc', 'Nsight Graphics'],
      slides: [
        {
          id: 'gfx-11-3-2-s1',
          title: 'The VSync Double-Drop Cliff (60 → 30 FPS)',
          subtitle: 'Why missing a 16.67 ms deadline by just 1.7 ms causes an immediate 100% stutter spike.',
          tag: 'Diagram',
          visual: <VsyncCliffSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Average FPS hides awful stutter! A game alternating <code>14 ms</code> and <code>33.3 ms</code> frames
                averages <strong>~42 FPS</strong> yet feels far worse than a rock-solid locked 30 FPS. Modern engines
                track <strong>99th-percentile (1% low) frame time</strong>, use <strong>VRR (G-Sync/FreeSync)</strong>{' '}
                when available, and pre-warm PSOs (Pipeline State Objects) to eliminate shader-compilation hitches!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-3-2-s2',
          title: 'Staff Profiling Workflow: RenderDoc vs. Nsight Graphics',
          subtitle: 'Pick the right capture tool for correctness bugs vs. microsecond GPU bottlenecks.',
          tag: 'Production',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">RenderDoc (Correctness &amp; State)</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.2, lineHeight: 1.55 }}>
                  <li><strong>Black screen / missing mesh?</strong> Check Draw Call Event Browser + Mesh Viewer (post-VS NDC).</li>
                  <li><strong>Wrong pixel color?</strong> Click Pixel History + Shader Debugger (step HLSL/SPIR-V line by line!).</li>
                  <li><strong>Cross-vendor:</strong> works identically on Vulkan, D3D12, OpenGL, AMD, NVIDIA, Intel.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Nsight / RGP (Performance &amp; Barriers)</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.2, lineHeight: 1.55 }}>
                  <li><strong>Frame over 16.67 ms?</strong> Open GPU Trace / Wave Occupancy timeline.</li>
                  <li><strong>Empty vertical gaps?</strong> Oversized pipeline barrier draining the GPU!</li>
                  <li><strong>Low warp occupancy?</strong> Register pressure or local stack spill in RT/compute kernel.</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Always follow the golden profiling rule: <strong>check CPU-bound vs. GPU-bound FIRST</strong> (via
                PresentMon / GPU timestamps) before optimizing shaders. Making a 6 ms pixel shader 2× faster saves
                literally <strong>0.00 ms</strong> if the CPU thread takes 22 ms preparing draw calls!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-11-3-2-s3',
          title: 'Interactive Lab: Render Graph & Frame-Pacing Budget',
          subtitle: 'Toggle passes to measure aliased VRAM savings, then inject a +2 ms spike to trigger the VSync halving cliff.',
          tag: 'Lab',
          visual: <RenderGraphFramePaceLab />,
          notes: (
            <div className="study-notes">
              <p>
                Switch to <strong>Frame Pacing</strong>, pick <strong>Quality (1440p)</strong> at 60 Hz (11.4 ms GPU vs.
                16.67 ms deadline), then drag the <strong>Shader Spike</strong> slider past <code>+5.5 ms</code> to
                watch the frame rate snap straight from <strong>60 FPS to 30 FPS</strong>!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
