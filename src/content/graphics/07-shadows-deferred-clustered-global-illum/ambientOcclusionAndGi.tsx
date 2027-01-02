import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function SsaoVsGtaoSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="SSAO random hemisphere taps compared with GTAO horizon-based slice integration"
    >
      {/* SSAO */}
      <rect x="14" y="14" width="372" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="200" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        SSAO: Random Hemisphere Samples
      </text>
      <path d="M 100 148 A 100 100 0 0 1 300 148" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1="60" y1="148" x2="340" y2="148" stroke="var(--text)" strokeWidth="2" />
      <circle cx="200" cy="148" r="4" fill="var(--accent)" />
      {/* Wall */}
      <rect x="260" y="76" width="28" height="72" fill="var(--purple-soft)" stroke="var(--purple)" />
      {/* Sample dots */}
      {[
        { x: 155, y: 120, occ: false },
        { x: 185, y: 92, occ: false },
        { x: 222, y: 112, occ: false },
        { x: 274, y: 122, occ: true },
        { x: 270, y: 98, occ: true },
      ].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r="4.5" fill={pt.occ ? 'var(--danger)' : 'var(--ok)'} />
      ))}
      <text x="200" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Noisy point checks · ignores cos(θ) weighting
      </text>

      {/* GTAO */}
      <rect x="414" y="14" width="372" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="600" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        GTAO: Horizon Angle Slice Integral
      </text>
      <path d="M 500 148 A 100 100 0 0 1 700 148" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
      {/* Visible wedge */}
      <path d="M 600 148 L 510 148 A 90 90 0 0 1 654 76 Z" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
      <line x1="460" y1="148" x2="740" y2="148" stroke="var(--text)" strokeWidth="2" />
      <rect x="654" y="76" width="28" height="72" fill="var(--purple-soft)" stroke="var(--purple)" />
      <line x1="600" y1="148" x2="654" y2="76" stroke="var(--danger)" strokeWidth="2" />
      <text x="635" y="102" fontSize="10" fontWeight="700" fill="var(--danger)">h₂</text>
      <text x="530" y="138" fontSize="10" fontWeight="700" fill="var(--teal)">h₁</text>
      <text x="600" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Analytic cos-weighted integral over open wedge [h₁, h₂]
      </text>
    </svg>
  );
}

function DdgiAndRcSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of DDGI 3D irradiance probe grid versus Radiance Cascades multi-scale rings"
    >
      {/* DDGI */}
      <rect x="14" y="14" width="372" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="200" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        DDGI: 3D Probe Grid + Visibility
      </text>
      {[0, 1, 2, 3].map((c) =>
        [0, 1, 2].map((r) => (
          <circle key={`${r}-${c}`} cx={95 + c * 70} cy={70 + r * 38} r="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
        ))
      )}
      <rect x="192" y="64" width="16" height="88" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="200" y="176" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Octahedral irradiance + Chebyshev depth blocks leaks
      </text>

      {/* Radiance Cascades */}
      <rect x="414" y="14" width="372" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="600" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Radiance Cascades: Scale-Matched Angular Res
      </text>
      {/* Cascade 0 dense probes, few angles */}
      {[0, 1, 2, 3, 4, 5].map((c) =>
        [0, 1, 2].map((r) => (
          <circle key={`rc0-${r}-${c}`} cx={475 + c * 50} cy={74 + r * 34} r="3" fill="var(--purple)" />
        ))
      )}
      {/* Cascade 1 sparse probes, more angles (rings) */}
      <circle cx="550" cy="108" r="24" fill="none" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="650" cy="108" r="24" fill="none" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="550" cy="108" r="5" fill="var(--teal)" />
      <circle cx="650" cy="108" r="5" fill="var(--teal)" />
      <text x="600" y="176" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Near = high spatial, low angular · Far = low spatial, high angular
      </text>
    </svg>
  );
}

export const ambientOcclusionAndGiTopic: Topic = {
  id: 'ambient-occlusion-and-gi',
  number: '7.3',
  title: 'SSAO, GTAO, DDGI & Radiance Cascades GI',
  summary:
    'Cheap crevice contact darkening via horizon integrals (GTAO), multi-bounce dynamic global illumination with probe visibility moments (DDGI), and Radiance Cascades (2024–2025).',
  status: 'ready',
  sections: [
    {
      id: '7-3-1-ssao-gtao',
      number: '7.3.1',
      title: 'Screen-Space AO: From SSAO to GTAO',
      depth: 'mechanism',
      summary:
        'Approximating local ambient occlusion from the depth buffer alone, why GTAO matches offline ray-traced AO much better than SSAO, and multi-bounce albedo tinting.',
      terms: ['Ambient Occlusion', 'SSAO', 'GTAO', 'Horizon Angle', 'Multi-Bounce AO', 'Screen-Space Halos'],
      slides: [
        {
          id: 'gfx-7-3-1-s1',
          title: 'Hemisphere Taps vs. Horizon Integration',
          subtitle: 'Moving from binary point tests to exact analytic cosine-weighted slices.',
          tag: 'Diagram',
          visual: <SsaoVsGtaoSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Real ambient sky light reaches corners less easily than flat open ground. <strong>SSAO</strong> throws
                16–32 random points inside a hemisphere around each pixel and checks if they lie behind the depth
                buffer—fast, but blotchy and slightly over-darkened on flat walls.
              </p>
              <p>
                <strong>GTAO (Ground-Truth Ambient Occlusion)</strong> slices the hemisphere into just 2–4 vertical
                planes around the view vector, marches out to find the highest blocking horizon angles{' '}
                <code>h₁, h₂</code>, and evaluates the exact cosine-weighted integral analytically!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-3-1-s2',
          title: 'GTAO Analytic Integral & Worked Example',
          subtitle: 'Exact visibility over an open sky wedge between horizon angles h₁ and h₂.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MathFormula
                display
                tex={'A(\\mathbf{p}) \\approx \\frac{1}{N} \\sum_{i=1}^{N} \\frac{1}{2}\\bigl(\\cos\\gamma_i + 1\\bigr) \\quad\\text{(per slice, exact integral over } [h_1, h_2]\\text{)}'}
              />
              <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
                Quick intuition for a vertical slice orthogonal to the surface (<code>n = 0°</code>): if a wall blocks
                one side up to <code>60°</code> from vertical (<code>h₂ = π/3</code>) and the other side is open (
                <code>h₁ = -π/2</code>), the cosine-weighted open fraction is:
              </p>
              <div className="panel-box">
                <div className="panel-box-title">Hand Calculation (1 Slice, Open Sky = 1.0)</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  Full open hemisphere: ½ ∫ cos(θ) dθ from -π/2 to +π/2 = ½ [1 - (-1)] = <strong>1.00</strong>
                  <br />
                  With wall blocking [60°, 90°]: ½ [sin(60°) - sin(-90°)] = ½ (0.866 + 1) = <strong>0.933</strong>
                  <br />
                  With wall flush overhead [0°, 90°]: ½ (0 + 1) = <strong>0.500</strong> (half sky blocked!)
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly a tall vertical wall right beside a flat floor cuts sky light to{' '}
                <strong>exactly 50%</strong> (<code>0.500</code>). Classic SSAO often misses that geometry curve
                completely without heavy tuning.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-3-1-s3',
          title: 'Multi-Bounce AO & Screen-Space Failure Modes',
          subtitle: 'Preventing muddy black corners and dark halos around foreground guns.',
          tag: 'Production',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Multi-Bounce AO Correction</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  Single-bounce AO turns red brick crevices lifeless grey. Jiménez et al. fit a cheap cubic polynomial
                  using local albedo <code>ρ</code> and single-bounce visibility <code>AO</code> to simulate colored
                  secondary bounces at near-zero GPU cost.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Depth-Threshold Halo Fix</div>
                <p style={{ margin: 0, fontSize: 12.5 }}>
                  When a foreground pillar sits 50 m in front of a distant wall, naive GTAO darkens the wall behind it
                  (dark silhouette halo). Multiply horizon contribution by a smooth falloff{' '}
                  <code>saturate(1 - d² / R²)</code> when depth jumps past radius <code>R</code>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                All screen-space techniques share one fundamental limit: they cannot see surfaces occluded behind other
                objects or off the edges of the monitor. That is why full <strong>Global Illumination (GI)</strong>{' '}
                solutions operate in world space.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '7-3-2-ddgi-radiance-cascades',
      number: '7.3.2',
      title: 'Real-Time GI: DDGI & Radiance Cascades',
      depth: 'sota',
      summary:
        'Dynamic Diffuse Global Illumination (DDGI) with ray-traced irradiance probes and Chebyshev visibility tests, plus Radiance Cascades (2024–2025) scale-matched angular-spatial fields.',
      terms: ['DDGI', 'Irradiance Probe', 'Octahedral Atlas', 'Light Leaking', 'Radiance Cascades', 'Hysteresis'],
      slides: [
        {
          id: 'gfx-7-3-2-s1',
          title: 'Two Breakthroughs in Probe-Based Global Illumination',
          subtitle: 'Eliminating light leaking (DDGI) and penumbra ringing (Radiance Cascades).',
          tag: 'Diagram',
          visual: <DdgiAndRcSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Light bouncing off a sunlit red floor paints the ceiling faintly pink. Early static lightmaps baked
                that bounce offline—breaking the moment doors opened or the sun moved.
              </p>
              <p>
                <strong>DDGI (Dynamic Diffuse GI)</strong> keeps a 3D grid of probes updated dynamically every frame by
                shooting ~128–256 hardware rays per probe and blending into an octahedral texture atlas.{' '}
                <strong>Radiance Cascades (Alexander Sannikov, 2024)</strong> observes a deep geometric law: near an
                occluder you need <em>high spatial resolution</em> and few angles; far away you need{' '}
                <em>high angular resolution</em> and few spatial probes!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-3-2-s2',
          title: 'How DDGI Stops Light Leaking Through Walls',
          subtitle: 'Storing mean distance + variance per probe direction with Chebyshev weighting.',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Dual Octahedral Atlases</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      Every probe stores two tiny tiles: <strong>Irradiance</strong> (8×8 px, RGB11F/RGB16F) and{' '}
                      <strong>Visibility Moments</strong> (16×16 px, storing <code>mean z</code> and{' '}
                      <code>mean z²</code>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Chebyshev Leak Guard</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      When shading point <code>p</code> inside a dark room queries a bright probe across the wall,{' '}
                      <code>dist(p, probe) &gt; mean z</code> drops that probe’s blend weight smoothly toward zero!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Temporal Hysteresis (Stability vs. Lag)</div>
                  <p style={{ margin: 0, fontSize: 12.5 }}>
                    Blends <code>new = α · prev + (1 - α) · current</code> with <code>α ≈ 0.95–0.98</code>. High{' '}
                    <code>α</code> kills noise from 128 rays/frame, but makes lights feel sluggish during rapid explosions
                    or toggling lamps (mitigated by adaptive hysteresis drops on large luminance deltas).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          fragments: 2,
          notes: (
            <div className="study-notes">
              <p>
                DDGI’s breakthrough is its tiny ray budget and zero-flicker output: even on modest RT hardware, 32×32×16
                probes updating 128 rays per frame in a rolling budget run smoothly under 1–2 ms with zero screen-space
                ghosting.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-3-2-s3',
          title: 'Radiance Cascades (2024–2026) & Real-Time GI Comparison',
          subtitle: 'Exact angular-spatial tradeoff for noise-free dynamic indirect lighting.',
          tag: 'SOTA',
          visual: (
            <MetricChart
              title="Typical Real-Time GI Approaches (GPU Cost & Dynamic Response)"
              defaultScale="linear"
              items={[
                { label: 'Baked Lightmaps', sublabel: 'Static lights & geometry only', value: 0.2, displayValue: '0.2 ms (Static)', tone: 'teal' },
                { label: 'DDGI Probes', sublabel: 'Dynamic diffuse, zero denoiser noise', value: 1.4, displayValue: '1.4 ms (Diffuse)', tone: 'ok' },
                { label: 'Radiance Cascades (2D/3D)', sublabel: 'Penumbra-exact, zero temporal lag', value: 1.8, displayValue: '1.8 ms (Noisy-free)', tone: 'purple' },
                { label: 'UE5 Lumen (SW+HW RT)', sublabel: 'Surface cache + screen probes + SDF', value: 4.5, displayValue: '4.5 ms (Full GI)', tone: 'accent' },
                { label: '1-SPP Path Tracing + ReSTIR', sublabel: 'Ground-truth reflections + diffuse', value: 6.2, displayValue: '6.2 ms (RT-heavy)', tone: 'warn' },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                <strong>Radiance Cascades</strong> merge from far cascade <code>N</code> down to near cascade{' '}
                <code>0</code> every frame—producing rock-solid, noise-free indirect shadows and glowing emissive
                bounces with <em>zero temporal lag</em> and zero TAA ghosting. It revolutionized 2D GI in 2024 and is
                rapidly maturing into 3D voxel/hardware-accelerated variants.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-7-3-2-s4',
          title: 'Retrieval Check: GI Light Leaking',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An indoor dark bunker sits directly beneath a bright outdoor meadow. Using a naive 3D irradiance probe grid, the bunker ceiling glows faint green. What information stored inside each DDGI probe prevents this leak?"
              options={[
                { id: 'a', label: 'A second mip level of the shadow map compressed to BC7' },
                { id: 'b', label: 'Higher temporal hysteresis α = 0.999 so rays update less often' },
                { id: 'c', label: 'Exponential depth offsets written into the screen-space GTAO buffer' },
                { id: 'd', label: 'Per-direction radial distance moments (mean distance and variance) evaluated with Chebyshev’s inequality' },
              ]}
              correctId="d"
              explanation="Storing directional mean distance and variance lets DDGI compute the probability that a wall lies between the shaded pixel and an outside probe, down-weighting bright outdoor probes across solid walls."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Bonus Staff tip: always enable <strong>probe relocation</strong> (nudging probes slightly out of solid
                wall interiors) and <strong>inactive probe classification</strong> so you never waste rays inside
                unplayable rock geometry.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
