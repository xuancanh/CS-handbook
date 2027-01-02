import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { ShadowCascadeDeferredLab } from './labs/ShadowCascadeDeferredLab';

function ShadowTwoPassSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Two-pass shadow mapping pipeline from light depth map to camera depth comparison"
    >
      <defs>
        <marker id="smArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Pass 1 */}
      <rect x="14" y="16" width="236" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="132" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Pass 1: Render From Light
      </text>
      <circle cx="58" cy="74" r="13" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="58" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Sun</text>
      <line x1="72" y1="80" x2="128" y2="122" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="72" y1="82" x2="188" y2="170" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="116" y="106" width="26" height="44" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="129" y="164" textAnchor="middle" fontSize="9" fill="var(--purple)">Blocker</text>
      <line x1="88" y1="186" x2="226" y2="186" stroke="var(--text)" strokeWidth="2.2" />
      <text x="132" y="210" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Store closest z_map in D32F
      </text>

      <line x1="256" y1="120" x2="294" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#smArr)" />

      {/* Stored depth texture */}
      <rect x="300" y="54" width="160" height="132" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="380" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Shadow Map (2D)
      </text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const val = r === 1 && c === 1 ? '0.32' : r === 1 && c === 2 ? '0.33' : '0.78';
          const isNear = val !== '0.78';
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={318 + c * 31}
                y={90 + r * 20}
                width="29"
                height="18"
                rx="3"
                fill={isNear ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
                stroke="var(--border-strong)"
              />
              <text x={332.5 + c * 31} y={102 + r * 20} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill={isNear ? 'var(--purple)' : 'var(--text-muted)'}>
                {val}
              </text>
            </g>
          );
        })
      )}

      <line x1="466" y1="120" x2="504" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#smArr)" />

      {/* Pass 2 */}
      <rect x="510" y="16" width="276" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="648" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Pass 2: Camera Depth Test
      </text>
      <rect x="530" y="54" width="236" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="648" y="74" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        p_light = LightVP * vec4(p_world, 1)
      </text>
      <text x="648" y="95" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Project world pixel P into light clip space
      </text>

      <rect x="530" y="126" width="236" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="648" y="145" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        if (z_frag - bias &gt; z_map) → SHADOW
      </text>
      <text x="648" y="161" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        e.g. 0.78 - 0.01 &gt; 0.32 → occluded by blocker
      </text>

      <rect x="530" y="180" width="236" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="648" y="200" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        else → LIT (direct diffuse + spec)
      </text>
    </svg>
  );
}

function PcssPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="PCSS three-step contact-hardening soft shadow pipeline"
    >
      <defs>
        <marker id="pcssArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>
      {[
        {
          x: 16,
          title: '1. Blocker Search',
          color: 'var(--warn)',
          soft: 'var(--warn-soft)',
          lines: ['Sample region around (u, v)', 'scaled by light width w_L.', 'Average depths where', 'z_sample < z_receiver → d_b.'],
        },
        {
          x: 278,
          title: '2. Penumbra Width',
          color: 'var(--purple)',
          soft: 'var(--purple-soft)',
          lines: ['Similar-triangles formula:', 'w_p = (d_r - d_b) / d_b * w_L', 'Near contact (d_r ≈ d_b):', 'sharp! Far away: soft!'],
        },
        {
          x: 540,
          title: '3. Variable PCF Filter',
          color: 'var(--teal)',
          soft: 'var(--teal-soft)',
          lines: ['Run Poisson-disk PCF', 'with radius proportional', 'to w_p (rotated per pixel', 'with blue noise).'],
        },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y={18} width={240} height={148} rx="10" fill={b.soft} stroke={b.color} strokeWidth="1.6" />
          <text x={b.x + 120} y={44} textAnchor="middle" fontSize="12" fontWeight="700" fill={b.color}>
            {b.title}
          </text>
          {b.lines.map((line, idx) => (
            <text
              key={line}
              x={b.x + 120}
              y={74 + idx * 21}
              textAnchor="middle"
              fontSize="10.2"
              fill="var(--text-secondary)"
            >
              {line}
            </text>
          ))}
          {i < 2 && (
            <line x1={b.x + 244} y1={92} x2={b.x + 260} y2={92} stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#pcssArr)" />
          )}
        </g>
      ))}
    </svg>
  );
}

function CsmFrustumSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Camera frustum divided into 4 cascaded shadow map slices with constant resolution each"
    >
      <rect x="10" y="10" width="780" height="200" rx="10" fill="var(--bg-code)" stroke="var(--border)" />
      {/* Camera eye */}
      <circle cx="46" cy="110" r="8" fill="var(--text)" />
      <text x="46" y="136" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Camera</text>

      {/* Cascade trapezoids */}
      <polygon points="62,102 140,86 140,134 62,118" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="101" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">C0</text>
      <text x="101" y="72" textAnchor="middle" fontSize="9.5" fill="var(--accent)">0.5–6 m</text>
      <text x="101" y="156" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">2048² (0.4 cm)</text>

      <polygon points="140,86 270,62 270,158 140,134" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="205" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">C1</text>
      <text x="205" y="50" textAnchor="middle" fontSize="9.5" fill="var(--teal)">6–22 m</text>
      <text x="205" y="176" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">2048² (1.4 cm)</text>

      <polygon points="270,62 470,38 470,182 270,158" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="370" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">C2</text>
      <text x="370" y="29" textAnchor="middle" fontSize="9.5" fill="var(--purple)">22–65 m</text>
      <text x="370" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">2048² (4.2 cm)</text>

      <polygon points="470,38 754,22 754,198 470,182" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="612" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">C3 (Distant)</text>
      <text x="612" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">2048² (12.8 cm) · 65–160 m</text>
    </svg>
  );
}

export const shadowMapsAndCascadesTopic: Topic = {
  id: 'shadow-maps-and-cascades',
  number: '7.1',
  title: 'Shadow Maps, Filtering & Cascades',
  summary:
    'Two-pass light-space depth testing, shadow acne vs. Peter Panning, contact-hardening PCF/PCSS, Cascaded Shadow Maps, and Virtual Shadow Maps.',
  status: 'ready',
  sections: [
    {
      id: '7-1-1-shadow-map-bias',
      number: '7.1.1',
      title: 'Depth Shadow Mapping, Bias & Peter Panning',
      depth: 'concept',
      summary:
        'Why rasterization cannot trivially know what blocks a light ray, how a light-space depth buffer answers visibility in O(1), and how finite texel resolution causes acne vs. detached shadows.',
      terms: ['Shadow Map', 'Shadow Acne', 'Peter Panning', 'Slope-Scale Bias', 'Normal Offset Bias'],
      slides: [
        {
          id: 'gfx-7-1-1-s1',
          title: 'Why Shadows Are Hard — and the Vocabulary Primer',
          subtitle: 'Rasterization shades one triangle at a time with zero built-in awareness of blockers.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'A shadow map turns a global occlusion query into a single 2D texture lookup from the light’s point of view.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Core Problem</div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
                  When the GPU shades a floor pixel, it knows the floor’s position and the sun’s direction—but it does
                  not see the character standing 2 meters away. Rendering the scene from the light first records the
                  closest blocker distance in every direction.
                </p>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Shadow Map &amp; Texel</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      <strong>Shadow Map:</strong> a depth-only 2D texture (<code>D16</code>/<code>D32F</code>) rendered
                      from the light’s camera. Each pixel in that texture is a <strong>shadow texel</strong> covering a
                      flat patch of world space.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Acne vs. Peter Panning</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      <strong>Shadow Acne:</strong> noisy self-shadow stripes caused by depth quantization on sloped
                      surfaces. <strong>Peter Panning:</strong> shadows visually detaching from feet/walls when bias is
                      pushed too high.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Bias Terms You Will See in Shaders</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    <strong>Constant bias</strong> subtracts a fixed tiny number from fragment depth;{' '}
                    <strong>slope-scale bias</strong> scales with surface tilt relative to the light;{' '}
                    <strong>normal offset bias</strong> nudges the world-space lookup point along the surface normal
                    before projecting into light space.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Think of standing where the flashlight is. Anything your eyes can see directly is <strong>lit</strong>;
                anything hidden behind an object is in <strong>shadow</strong>. Shadow mapping simply runs a cheap
                depth-only render pass from the light’s viewpoint, saving only the distance to the nearest surface.
              </p>
              <p>
                Every classic shadow bug comes from the fact that the saved depth grid is discrete (finite pixels) while
                world surfaces are continuous and tilted. Read the two pairs of terms above carefully—we will calculate
                an exact failure by hand in two slides.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-1-s2',
          title: 'Two-Pass Shadow Mapping Pipeline',
          subtitle: 'One depth write pass from the light, one projection test per camera pixel.',
          tag: 'Diagram',
          visual: <ShadowTwoPassSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Walk left to right across the diagram:
              </p>
              <ol>
                <li>
                  <strong>Pass 1 (Light Depth):</strong> We bind no color buffer at all—just a depth texture
                  (<code>D32F</code> or <code>D16_UNORM</code>). For directional sunlight we use an{' '}
                  <em>orthographic</em> projection matrix; for spotlights a <em>perspective</em> matrix.
                </li>
                <li>
                  <strong>Shadow Map Grid:</strong> Each cell stores the normalized depth <code>z_map</code> of the
                  closest triangle overlapping that texel (here <code>0.32</code> for the purple blocker vs.{' '}
                  <code>0.78</code> for the floor).
                </li>
                <li>
                  <strong>Pass 2 (Camera Shading):</strong> Every visible pixel transforms its world position into light
                  clip space using <code>LightVP</code>. After perspective divide (<code>xyz / w</code>) and mapping
                  XY to <code>[0, 1]</code>, we compare the pixel’s distance <code>z_frag</code> against the stored{' '}
                  <code>z_map</code>.
                </li>
              </ol>
              <p>
                In modern graphics APIs, hardware shadow samplers perform this comparison natively via{' '}
                <code>sampler2DShadow</code> (Vulkan/GLSL) or <code>SampleCmpLevelZero</code> (HLSL), returning a
                filtered visibility value in <code>[0, 1]</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-1-s3',
          title: 'Worked Example: Quantization Acne vs. Peter Panning',
          subtitle: 'Tracing a single sloped floor with a 0.20 m wide shadow texel.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Tiny 1D Worked Numbers (Light Angle = 60° from Normal)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>Sample Point</th>
                    <th style={{ padding: 6 }}>True z_frag</th>
                    <th style={{ padding: 6 }}>Texel Center z_map</th>
                    <th style={{ padding: 6 }}>Bias = 0</th>
                    <th style={{ padding: 6 }}>Bias = 0.20 m</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>Left edge (x = -0.10)</td>
                    <td style={{ padding: 6 }}>5.00 m</td>
                    <td style={{ padding: 6 }}>5.17 m</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>5.00 ≤ 5.17 LIT</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>4.80 ≤ 5.17 LIT</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6 }}>Right edge (x = +0.10)</td>
                    <td style={{ padding: 6 }}>5.35 m</td>
                    <td style={{ padding: 6 }}>5.17 m</td>
                    <td style={{ padding: 6, color: 'var(--danger)' }}>5.35 &gt; 5.17 ACNE!</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>5.15 ≤ 5.17 LIT</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 6 }}>Shoe sole (blocker 5.05 m)</td>
                    <td style={{ padding: 6 }}>5.18 m</td>
                    <td style={{ padding: 6 }}>5.05 m</td>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>5.18 &gt; 5.05 SHADOW</td>
                    <td style={{ padding: 6, color: 'var(--warn)' }}>4.98 ≤ 5.05 GAP!</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Suppose a shadow texel spans <code>Δx = 0.20 m</code> along a flat floor, and the sun shines at a grazing{' '}
                <code>60°</code> angle (<code>tan 60° ≈ 1.73</code>). Across just one texel, the floor depth rises by{' '}
                <code>0.20 × 1.73 ≈ 0.35 m</code>!
              </p>
              <p>
                The shadow map stores only the center depth (<code>5.17 m</code>). With zero bias, the far half of every
                texel is at <code>5.35 m &gt; 5.17 m</code>, so the floor wrongly shadows <strong>itself</strong>—that
                is shadow acne. Adding <code>0.20 m</code> constant bias fixes the floor, but now a thin shoe resting
                0.13 m closer to the light slips past the test (<code>4.98 ≤ 5.05</code>), creating a glowing floating
                gap (Peter Panning).
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-1-s4',
          title: 'Slope-Scale Bias & Normal Offset Formula',
          subtitle: 'Scale bias with surface tilt—and use front-face culling only for watertight solids.',
          tag: 'Formal',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'\\text{bias} = \\max\\bigl(b_{\\min},\\; b_{\\text{slope}} \\cdot (1 - \\mathbf{n}\\cdot\\mathbf{l})\\bigr), \\qquad \\mathbf{p}_{\\text{lookup}} = \\mathbf{p} + \\mathbf{n} \\cdot s_{\\text{texel}} \\cdot \\sin\\theta'}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Variable Definitions</div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5 }}>
                    <li><code>b_min</code>: tiny floor bias for rounding error (e.g. 0.0005 NDC).</li>
                    <li><code>n · l</code>: cosine of angle between surface normal and light vector.</li>
                    <li><code>s_texel</code>: world-space width of one shadow texel.</li>
                    <li><code>sin θ = √(1 - (n·l)²)</code>: shifts steepest grazing surfaces most.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Hardware Rasterizer Support</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    Vulkan (<code>depthBiasConstantFactor</code>, <code>depthBiasSlopeFactor</code>) and D3D12 apply
                    bias during the <strong>light pass</strong> using <code>max(|dz/dx|, |dz/dy|)</code> so you avoid
                    extra ALU in the fragment shader.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Why Back-Face Culling Fails on Thin Geometry">
                Rendering only back faces into the shadow map eliminates acne on closed cubes, but fails catastrophically
                on single-sided walls, leaves, and paper-thin planes (missing shadows entirely or leaking light through
                corners). Normal-offset bias works reliably for both closed and open meshes.
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Normal-offset bias is strictly cleaner than constant depth bias on grazing angles because pushing the
                lookup point along <code>n</code> moves it slightly <em>outward</em> above the stair-stepped plane,
                even when the surface is nearly parallel to the light ray. At perpendicular incidence (<code>θ = 0</code>),{' '}
                <code>sin θ = 0</code>, so there is zero Peter Panning under feet!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-1-s5',
          title: 'Retrieval Check: Shadow Bias Tradeoffs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A thin closed character standing on a flat sun-lit courtyard shows shadows floating 8 cm away from its boots after you raised constant shadow bias to eliminate stripes on a steep distant roof. Which fix solves both issues cleanly?"
              options={[
                { id: 'a', label: 'Raise the constant bias further and double the roof tessellation' },
                { id: 'b', label: 'Drop constant bias near zero and apply slope-scale + normal-offset bias scaled by texel size' },
                { id: 'c', label: 'Disable depth testing during Pass 1 so the farthest triangle wins' },
                { id: 'd', label: 'Switch the shadow map from D32F to R8_UNORM to smooth out precision' },
              ]}
              correctId="b"
              explanation="Constant bias penalizes flat courtyard boots just as hard as steep roofs. Slope-scale or normal-offset bias scales strictly with (1 - n·l) or sin θ and local texel size, leaving perpendicular boot contact tight while clearing grazing-angle acne."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Remember: disabling depth testing or dropping precision to 8-bit makes shadowing worse everywhere.
                Always tie bias to surface slope and world-space texel size.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '7-1-2-pcf-pcss',
      number: '7.1.2',
      title: 'Soft Shadows: PCF, PCSS & Contact Hardening',
      depth: 'mechanism',
      summary:
        'Why real shadows blur smoothly with distance from the caster, Percentage-Closer Filtering (PCF), and Percentage-Closer Soft Shadows (PCSS) similar-triangles formula.',
      terms: ['PCF', 'PCSS', 'Umbra', 'Penumbra', 'Blocker Search', 'Poisson Disk'],
      slides: [
        {
          id: 'gfx-7-1-2-s1',
          title: 'Hard vs. Soft Shadows: Umbra & Penumbra',
          subtitle: 'Point lights cast razor-sharp edges; real area lights cast distance-dependent softness.',
          tag: 'Primer',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Why PCF Beats Blurring Depth</div>
                <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                  If you average <em>depth values</em> first and compare once, you get nonsense (the average of a
                  near wall and far floor is floating in mid-air). <strong>PCF (Percentage-Closer Filtering)</strong>{' '}
                  runs the binary depth comparison <em>first</em> per tap, then averages the resulting 0/1 visibility
                  answers!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Umbra vs. Penumbra</div>
                <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                  <strong>Umbra:</strong> fully blocked core of a shadow. <strong>Penumbra:</strong> soft transition
                  band where only <em>part</em> of the area light disk is visible. Real penumbras are sharp near the
                  contact point (like a shoe on asphalt) and wide far from the caster (like high tree leaves).
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                PCF gives uniform softness everywhere—great for cheap smoothing, but slightly artificial under tree
                canopies or chair legs. <strong>PCSS (Percentage-Closer Soft Shadows)</strong> fixes that by estimating
                the blocker-to-receiver gap per pixel.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-2-s2',
          title: 'PCSS Three-Stage Pipeline',
          subtitle: 'Blocker search → similar-triangles penumbra estimate → variable-radius PCF.',
          tag: 'Diagram',
          visual: <PcssPipelineSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Look at the three boxes above:
              </p>
              <ol>
                <li>
                  <strong>Blocker Search:</strong> Gather nearby texels closer to the light than the current pixel
                  (<code>z_sample &lt; z_receiver</code>) and compute their average depth <code>d_b</code>. If zero
                  blockers are found, early-out immediately with visibility <code>1.0</code> (huge speed win in open
                  sky!).
                </li>
                <li>
                  <strong>Penumbra Estimation:</strong> Apply similar triangles from the light width <code>w_L</code>{' '}
                  to compute the filter radius in shadow-map UV space.
                </li>
                <li>
                  <strong>Variable PCF:</strong> Sample a 16–32 tap Poisson disk scaled by <code>w_p</code>. Rotating
                  each pixel’s disk by a blue-noise angle trades ugly banding for imperceptible high-frequency grain
                  that TAA/denoising cleans effortlessly.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-2-s3',
          title: 'Worked Example: Computing PCSS Penumbra Width',
          subtitle: 'One light, two heights: a foot on the ground vs. a flagpole tip.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'w_{\\text{penumbra}} = \\frac{d_{\\text{receiver}} - d_{\\text{blocker}}}{d_{\\text{blocker}}} \\cdot w_{\\text{light}}'}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Case A: Boot Near Asphalt</div>
                  <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                    d_r = 10.05 m, d_b = 10.00 m, w_L = 0.80 m
                    <br />
                    w_p = (0.05 / 10.00) × 0.80 = <strong>0.004 m (4 mm)</strong>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Case B: Flagpole Top Shadow</div>
                  <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                    d_r = 10.00 m, d_b = 4.00 m, w_L = 0.80 m
                    <br />
                    w_p = (6.00 / 4.00) × 0.80 = <strong>1.20 m (300× wider!)</strong>
                  </p>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
                Variables: <code>d_receiver</code> = distance from light to shaded pixel, <code>d_blocker</code> = avg
                distance from light to occluders, <code>w_light</code> = effective physical width of the area light.
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                The exact same equation naturally handles contact hardening without special cases. A 4 mm penumbra at
                the boot stays razor-sharp, while the high flagpole casts a soft 1.2 m blur.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-2-s4',
          title: 'Retrieval Check: PCF Correctness',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why can a graphics engine NOT implement soft shadows by running a Gaussian blur directly on the raw depth shadow map before performing the depth comparison?"
              options={[
                { id: 'a', label: 'Gaussian blurs cannot run in hardware compute shaders on D32F textures' },
                { id: 'b', label: 'Blurry shadows require perspective projection, which invalidates linear filtering' },
                { id: 'c', label: 'Depth comparisons are nonlinear; averaging depths before comparing creates incorrect intermediate depths instead of partial visibility' },
                { id: 'd', label: 'Bilinear filtering is unsupported on orthographic depth buffers in Vulkan' },
              ]}
              correctId="c"
              explanation="PCF filters the binary result of the depth test (0 or 1), yielding true percentage-closer visibility. Averaging raw depth values produces a phantom surface halfway between blocker and background. (Note: VSM/ESM transform depth into moments/exponentials specifically to regain linear filterability.)"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Alternative filterable representations like <strong>Variance Shadow Maps (VSM)</strong> store{' '}
                <code>(E[z], E[z²])</code> and use Chebyshev’s inequality—allowing mipmaps and Gaussian blur—at the
                cost of light bleeding when multiple blockers overlap.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '7-1-3-csm-and-vsm',
      number: '7.1.3',
      title: 'Cascaded Shadow Maps (CSM) & Virtual Shadow Maps',
      depth: 'sota',
      summary:
        'Why a single shadow map aliases badly across 1–160 m view frustums, the Practical Split Scheme, texel snapping to stop shimmering, and UE5 Virtual Shadow Maps (VSM).',
      terms: ['CSM', 'Practical Split Scheme', 'Texel Snapping', 'Shadow Shimmer', 'VSM', 'Clipmap'],
      slides: [
        {
          id: 'gfx-7-1-3-s1',
          title: 'Perspective Aliasing & Cascade Slicing',
          subtitle: 'One 2048² map over 200 m wastes resolution on distant hills while starving foreground grass.',
          tag: 'Diagram',
          visual: <CsmFrustumSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Near the camera, 1 meter spans hundreds of screen pixels; 100 meters away, 1 meter spans a single screen
                pixel. A single shadow map gives the exact same texel width to both. <strong>Cascaded Shadow Maps
                (CSM)</strong> split the view frustum by depth into 3–4 slices and fit an independent 2048² (or 4096²)
                light frustum tightly around each slice.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-3-s2',
          title: 'Practical Split Scheme & Texel Snapping',
          subtitle: 'Blending logarithmic ideal spacing with uniform stability.',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Zhang et al. Practical Split Scheme"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Logarithmic ideal',
                  tex: 'C_i^{\\text{log}} = n \\left(\\frac{f}{n}\\right)^{i/k}',
                  note: 'Matches perspective projection density exactly (n = near, f = far, k = cascade count), but starves mid-distance cascades.',
                },
                {
                  label: 'Uniform spacing',
                  tex: 'C_i^{\\text{uni}} = n + (f - n)\\frac{i}{k}',
                  note: 'Even world-space slices, but wastes texels far away and leaves near blades blocky.',
                },
                {
                  label: 'Practical blend (λ ∈ [0, 1])',
                  tex: 'C_i = \\lambda\\, C_i^{\\text{log}} + (1 - \\lambda)\\, C_i^{\\text{uni}}',
                  note: 'Production games typically pick λ ≈ 0.65–0.85 to balance foreground crispness and smooth mid-range transitions.',
                },
                {
                  label: 'Texel snapping (anti-shimmer)',
                  tex: 'x_{\\text{origin}} \\leftarrow \\left\\lfloor \\frac{x_{\\text{origin}}}{s_{\\text{texel}}} \\right\\rfloor \\cdot s_{\\text{texel}}',
                  note: 'Rounding each cascade’s light-space origin to exact multiples of s_texel eliminates crawling edge shimmer when the camera translates.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Always combine texel snapping with a <strong>bounding sphere</strong> fitted around the cascade slice
                rather than a tight AABB. Why? When the camera rotates, an AABB changes width, constantly shifting texel
                world size and causing shimmering; a bounding sphere’s diameter is rotation-invariant!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-3-s3',
          title: '2024–2026 SOTA: Virtual Shadow Maps (VSM)',
          subtitle: 'UE5-style 16,384 × 16,384 paged clipmaps with demand-driven rasterization.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">How VSM Works</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
                  <li>Virtual resolution: <strong>16k × 16k</strong> per clipmap level (128×128 px pages).</li>
                  <li>Screen pass marks only <strong>actually visible</strong> shadow pages needed this frame.</li>
                  <li>Static pages stay cached across frames unless geometry or light moves (invalidation mask).</li>
                  <li>Nanite/meshlet culling skips unreferenced pages completely.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Staff Production Triage</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
                  <li><strong>Cascade seam pop:</strong> add 10% overlap + smooth cross-fade band.</li>
                  <li><strong>WPO cache thrash:</strong> wind-animated foliage invalidates VSM pages every frame—isolate to dynamic page flag or cap distance.</li>
                  <li><strong>4× GPU cost spike:</strong> verify distant shadows aren’t rasterizing dense LOD0 meshes.</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Virtual Shadow Maps solve the two biggest headaches of traditional CSM: visible cascade seams and wasted
                rendering of hidden surfaces. The main production trap is <strong>cache invalidation storms</strong>:
                a single global shader-driven vertex animation (World Position Offset) touching every tree can force
                full re-rasterization every frame.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-1-3-s4',
          title: 'Interactive Lab: Shadow Bias, PCSS & CSM Splits',
          subtitle: 'Slide bias to trigger acne vs. Peter Panning, adjust λ to inspect cascade texel density, or flip to Forward vs. Deferred.',
          tag: 'Lab',
          visual: <ShadowCascadeDeferredLab />,
          notes: (
            <div className="study-notes">
              <p>
                Try pushing <strong>Surface Slope Angle</strong> to 75° and watch the minimum required bias climb—then
                observe the floating gap warning appear if you leave constant bias too high for flat contacts. On the
                CSM bar, slide <code>λ</code> from <code>0.0</code> (uniform) to <code>1.0</code> (logarithmic) to see
                why engines settle around <code>0.75</code>.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
