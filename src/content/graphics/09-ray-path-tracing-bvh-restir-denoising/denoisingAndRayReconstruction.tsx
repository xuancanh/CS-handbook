import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MathFormula, MetricChart } from '@/primitives';

function SvgfPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="SVGF four-stage spatiotemporal variance-guided denoising pipeline"
    >
      <defs>
        <marker id="svArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      {[
        { x: 14, t: '1. Demodulate', l1: 'Divide by albedo ρ', l2: 'Keep sharp textures', c: 'var(--warn)', s: 'var(--warn-soft)' },
        { x: 208, t: '2. Reproject', l1: 'Motion-vector warp', l2: 'Reject disocclusions', c: 'var(--accent)', s: 'var(--accent-soft)' },
        { x: 402, t: '3. Variance Est.', l1: 'Track μ₁ and μ₂', l2: 'Var = μ₂ - μ₁²', c: 'var(--purple)', s: 'var(--purple-soft)' },
        { x: 596, t: '4. À-Trous (5×)', l1: 'Step = 1,2,4,8,16', l2: 'Remodulate albedo!', c: 'var(--ok)', s: 'var(--ok-soft)' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y={24} width={174} height={128} rx="10" fill={b.s} stroke={b.c} strokeWidth="1.6" />
          <text x={b.x + 87} y={54} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={b.c}>{b.t}</text>
          <text x={b.x + 87} y={88} textAnchor="middle" fontSize="10" fill="var(--text-secondary)">{b.l1}</text>
          <text x={b.x + 87} y={110} textAnchor="middle" fontSize="10" fill="var(--text-secondary)">{b.l2}</text>
          {i < 3 && (
            <line x1={b.x + 178} y1={88} x2={b.x + 190} y2={88} stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#svArr)" />
          )}
        </g>
      ))}
    </svg>
  );
}

export const denoisingAndRayReconstructionTopic: Topic = {
  id: 'denoising-and-ray-reconstruction',
  number: '9.3',
  title: 'SVGF & Neural Ray Reconstruction',
  summary:
    'Turning 1-spp Monte Carlo snow into film-grade images: demodulated SVGF à-trous edge-stopping filters, temporal disocclusion guards, and 2024–2026 neural denoisers (DLSS RR / OIDN 2).',
  status: 'ready',
  sections: [
    {
      id: '9-3-1-svgf',
      number: '9.3.1',
      title: 'SVGF: Spatiotemporal Variance-Guided Filtering',
      depth: 'mechanism',
      summary:
        'Why 1-spp real-time path tracing needs demodulation + temporal moments + dilated à-trous wavelets to blur noise without smearing brick edges.',
      terms: ['SVGF', 'Demodulation', 'À-Trous Wavelet', 'Edge-Stopping Function', 'Disocclusion', 'Boiling'],
      slides: [
        {
          id: 'gfx-9-3-1-s1',
          title: 'Four-Stage SVGF Pipeline',
          subtitle: 'Separating crisp material textures from noisy lighting before filtering.',
          tag: 'Diagram',
          visual: <SvgfPipelineSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Rule #1 of real-time denoising: <strong>never blur raw pixel colors!</strong> Dividing lighting by
                surface albedo first (<em>demodulation</em>) isolates smooth irradiance noise; multiplying albedo back
                afterward keeps text, brick seams, and wood grain razor-sharp!
              </p>
              <p>
                Stage 4 runs a <strong>5-iteration à-trous (“with holes”) wavelet</strong>: a tiny 5×5 kernel whose tap
                spacing doubles every pass (<code>1, 2, 4, 8, 16 px</code>)—reaching an effective{' '}
                <strong>65×65 blur</strong> in just <code>5 × 25 = 125</code> texture taps instead of{' '}
                <code>4,225</code>!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-3-1-s2',
          title: 'Edge-Stopping Weights & Worked Example',
          subtitle: 'How SVGF refuses to blur across a wall corner or shadow boundary.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'w(p, q) = \\exp\\!\\left(-\\frac{|z_p - z_q|}{\\sigma_z |\\nabla z|}\\right) \\cdot \\max(0,\\, \\mathbf{n}_p \\cdot \\mathbf{n}_q)^{\\sigma_n} \\cdot \\exp\\!\\left(-\\frac{|l_p - l_q|}{\\sigma_l \\sqrt{\\text{Var}_p} + \\epsilon}\\right)'}
              />
              <div className="panel-box">
                <div className="panel-box-title">Two Neighbor Pixels Comparing Against Center p (n = (0,1,0), z = 5.0 m)</div>
                <p style={{ margin: 0, fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                  • <strong>Same flat wall</strong> (z = 5.0 m, n = (0,1,0), σ_n = 128): w_z = 1.0, w_n = 1.0 →{' '}
                  <strong style={{ color: 'var(--ok)' }}>Full blur allowed!</strong>
                  <br />• <strong>90° corner wall</strong> (z = 5.0 m, n = (1,0,0)): n·n = 0 → w_n = 0.0 →{' '}
                  <strong style={{ color: 'var(--danger)' }}>Blocked — crisp corner kept!</strong>
                </p>
              </div>
              <p style={{ margin: 0, fontSize: 11.8, color: 'var(--text-muted)' }}>
                Variables: <code>z</code> = linear depth, <code>n</code> = world normal, <code>l</code> = luminance,{' '}
                <code>Var_p</code> = temporal variance estimate (big variance relaxes luminance blur automatically!).
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the adaptive luminance term: freshly disoccluded pixels (where history length = 1) have{' '}
                <strong>high variance</strong>, so SVGF blurs them aggressively for a few frames until temporal
                accumulation settles, then tightens the filter to preserve fine shadow detail.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-3-1-s3',
          title: 'Where Hand-Tuned SVGF Breaks Down',
          subtitle: 'Thin foliage, moving shadows, and curved glossy reflections.',
          tag: 'Pitfall',
          visual: (
            <Callout kind="pitfall" title="Classic SVGF Failure Modes">
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
                <li>
                  <strong>Ghost trails:</strong> moving cars cast shadows whose motion vectors point along the{' '}
                  <em>floor</em> (static = 0!), smearing old shadows across dry asphalt.
                </li>
                <li>
                  <strong>Glossy smearing:</strong> curved chrome reflects a moving world—surface motion vectors fail
                  to match <em>reflection</em> motion vectors (requires hit-distance parallax reprojection).
                </li>
                <li>
                  <strong>Boiling fireflies:</strong> one bright 1-spp outlier inflates variance across a 65×65 block
                  into a pulsing blotchy circle.
                </li>
              </ul>
            </Callout>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Fixing those hand-tuned heuristics spawned entire separate denoisers (NVIDIA NRD: ReBLUR for diffuse,
                ReLAX for specular, SIGMA for shadows)—until neural networks unified them all in 2023–2025!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '9-3-2-neural-ray-reconstruction',
      number: '9.3.2',
      title: 'Neural Denoising & Ray Reconstruction (2024–2026)',
      depth: 'sota',
      summary:
        'Replacing stacked hand-crafted denoisers and separate upscalers with unified transformer/CNN models (DLSS 3.5/4 Ray Reconstruction, Intel OIDN 2) guided by G-Buffer features.',
      terms: ['Ray Reconstruction', 'OIDN 2', 'NRD', 'Transformer Denoiser', 'Temporal Stability'],
      slides: [
        {
          id: 'gfx-9-3-2-s1',
          title: 'Why Unified Neural Denoisers Replaced Stacked Filters',
          subtitle: 'Eliminating compounding blur between denoise + super-resolution passes.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Legacy Split Pipeline</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    Noisy 1-spp → <em>ReBLUR/ReLAX/SIGMA</em> (throws away raw ray-hit info!) →{' '}
                    <em>DLSS/FSR Upscaler</em> guesses missing details from already-blurred history.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Unified Neural (DLSS 3.5/4 RR)</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    Feeds raw 1-spp diffuse + specular + hit distance + albedo + normals + roughness + motion vectors
                    directly into ONE learned spatiotemporal network that denoises <strong>and</strong> upscales
                    jointly!
                  </p>
                </div>
              </div>
              <MetricChart
                title="Typical Denoiser + Upscaler GPU Budget (1080p → 4K Output, ms)"
                defaultScale="linear"
                items={[
                  { label: 'SVGF (1 pass, diffuse only)', sublabel: 'Blurs reflections / thin fences', value: 0.7, displayValue: '0.7 ms', tone: 'teal' },
                  { label: 'NRD (Diffuse + Spec + Shadow)', sublabel: '3 separate hand-tuned passes', value: 2.1, displayValue: '2.1 ms', tone: 'warn' },
                  { label: 'DLSS Ray Reconstruction (Tensor)', sublabel: 'Joint denoise + 4K upscale', value: 1.9, displayValue: '1.9 ms (Tensor)', tone: 'ok' },
                  { label: 'Intel OIDN 2 (Offline/Viewport)', sublabel: 'Heavy U-Net, film-grade output', value: 14.0, displayValue: '14 ms', tone: 'accent' },
                ]}
              />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                The biggest architectural win of 2024–2025 neural reconstruction (like DLSS 4’s transformer-based RR) is{' '}
                <strong>preserving raw hit-distance and BRDF context all the way to the final 4K pixels</strong>.
                Reflections on puddles, chain-link fences, and neon signage stay crisp without flickering!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-9-3-2-s2',
          title: 'Retrieval Check: Demodulation & Edge Preservation',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do both SVGF and neural denoisers like DLSS Ray Reconstruction require the renderer to split raw pixel color into demodulated lighting plus a separate albedo guide buffer?"
              options={[
                { id: 'a', label: 'So texture detail (bricks, text, fabric) is never smeared by spatial filtering and can be multiplied cleanly back onto denoised illumination' },
                { id: 'b', label: 'Because GPU tensor cores cannot multiply floating-point RGB colors above 1.0' },
                { id: 'c', label: 'To eliminate the need for BVH ray tracing on primary surfaces' },
                { id: 'd', label: 'Because albedo textures are always stored in logarithmic depth coordinates' },
              ]}
              correctId="a"
              explanation="Monte Carlo variance lives primarily in the lighting signal, not in the high-frequency surface albedo. Filtering demodulated irradiance separately and remodulating albedo afterwards preserves razor-sharp texture detail."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Staff tip: verify your engine handles <strong>specular F0 / metallic surfaces</strong> properly when
                demodulating! Pure metals have <code>albedo ≈ 0</code> for diffuse—dividing total radiance by zero
                creates NaNs unless you demodulate diffuse and specular lobes independently.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
