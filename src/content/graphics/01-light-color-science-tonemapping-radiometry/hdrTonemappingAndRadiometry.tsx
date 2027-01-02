import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { SrgbLinearTonemapLab } from './labs/SrgbLinearTonemapLab';

function AgxPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 190"
      style={{ width: '100%', maxWidth: 800, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Modern AgX and ACES tone mapping pipeline from HDR scene linear radiance through inset matrix, log encoding, sigmoid contrast, outset, and display EOTF"
    >
      <defs>
        <marker id="agxArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {[
        { x: 14, w: 122, title: 'Scene Linear HDR', sub: '[0, 1000+]', note: 'Unbounded light', bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)' },
        { x: 158, w: 128, title: '1. Inset Matrix', sub: 'Rotate & shrink', note: 'Desaturates peaks', bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)' },
        { x: 308, w: 122, title: '2. Log2 Encode', sub: '-12.5 .. +4 EV', note: 'Perceptual stops', bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)' },
        { x: 452, w: 124, title: '3. Sigmoid LUT', sub: 'S-curve [0, 1]', note: 'Shoulder & toe', bg: 'var(--teal-soft)', bd: 'var(--teal-border)', fg: 'var(--teal)' },
        { x: 598, w: 122, title: '4. Outset / Look', sub: 'Restore chroma', note: 'Grade & clip-safe', bg: 'var(--ok-soft)', bd: 'var(--ok-border)', fg: 'var(--ok)' },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y="34" width={b.w} height="92" rx="10" fill={b.bg} stroke={b.bd} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={b.fg}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="82" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.sub}
          </text>
          <text x={b.x + b.w / 2} y="106" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
            {b.note}
          </text>
          {i < 4 && (
            <line x1={b.x + b.w + 2} y1="80" x2={b.x + b.w + 18} y2="80" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#agxArr)" />
          )}
        </g>
      ))}

      <rect x="742" y="48" width="46" height="64" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="765" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">sRGB</text>
      <text x="765" y="92" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">/ PQ</text>
      <line x1="722" y1="80" x2="739" y2="80" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#agxArr)" />

      {/* Bottom explanation bar */}
      <rect x="14" y="142" width="774" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="401" y="163" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Why AgX avoids &ldquo;notorious six&rdquo; hue skews: compressing RGB channels inside an inset gamut forces blinding reds/blues smoothly toward white instead of hard neon yellow/cyan!
      </text>
    </svg>
  );
}

function SolidAngleGeometrySvg() {
  return (
    <svg
      viewBox="0 0 780 245"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Differential solid angle cone on a unit sphere and foreshortened receiving surface area dA cos theta"
    >
      <defs>
        <marker id="radArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
        <marker id="normArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Unit Sphere Solid Angle */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="355" height="215" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
          Solid Angle &omega; = Area on Unit Sphere (sr)
        </text>
        <circle cx="155" cy="126" r="72" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        {/* Equator */}
        <ellipse cx="155" cy="126" rx="72" ry="18" fill="none" stroke="var(--border)" strokeDasharray="4 3" />
        {/* Cone rays */}
        <line x1="155" y1="126" x2="196" y2="68" stroke="var(--accent)" strokeWidth="1.8" />
        <line x1="155" y1="126" x2="218" y2="90" stroke="var(--accent)" strokeWidth="1.8" />
        <path d="M 196 68 Q 214 74 218 90 Q 204 94 196 68 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <circle cx="155" cy="126" r="3.5" fill="var(--text)" />
        <text x="230" y="76" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">d&omega;</text>
        <text x="230" y="92" fontSize="9.5" fill="var(--text-muted)">sin&theta; d&theta; d&phi;</text>
        <text x="177" y="207" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
          Full sphere = 4&pi; sr &middot; Hemisphere = 2&pi; sr
        </text>
      </g>

      {/* Right: Foreshortened Receiving Patch */}
      <g transform="translate(400, 14)">
        <rect x="0" y="0" width="360" height="215" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="180" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
          Lambert&rsquo;s Cosine Law (Projected Area)
        </text>
        {/* Surface */}
        <line x1="60" y1="168" x2="300" y2="168" stroke="var(--text)" strokeWidth="3" />
        <line x1="180" y1="168" x2="180" y2="62" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#normArr)" />
        <text x="188" y="68" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">n</text>

        {/* Incoming beam at theta */}
        <polygon points="90,54 146,54 218,168 142,168" fill="var(--warn-soft)" fillOpacity="0.65" stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="4 2" />
        <line x1="118" y1="54" x2="174" y2="160" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#radArr)" />
        <text x="114" y="48" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">&omega;_i</text>

        {/* Angle arc */}
        <path d="M 180 128 A 40 40 0 0 0 160 133" fill="none" stroke="var(--purple)" strokeWidth="1.8" />
        <text x="166" y="120" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">&theta;</text>

        {/* Highlighted patch */}
        <line x1="142" y1="168" x2="218" y2="168" stroke="var(--warn)" strokeWidth="5" />
        <text x="180" y="188" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">
          dA&perp; = dA &middot; cos(&theta;)
        </text>
        <text x="180" y="207" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
          Same beam spreads over 1/cos(&theta;) wider surface area
        </text>
      </g>
    </svg>
  );
}

export const hdrTonemappingAndRadiometryTopic: Topic = {
  id: 'hdr-tonemapping-and-radiometry',
  number: '1.2',
  title: 'HDR Tone Mapping & Radiometry Fundamentals',
  summary:
    'PQ (ST.2084) & HLG HDR curves, ACES vs. AgX filmic tone mapping, and the radiometric units (flux, irradiance, radiance, solid angle) that anchor physically based rendering.',
  status: 'ready',
  sections: [
    {
      id: 'hdr-and-tonemapping',
      number: '1.2.1',
      title: 'HDR PQ/HLG & Tone Mapping (Reinhard, ACES, AgX)',
      depth: 'internals',
      summary:
        'Mapping unbounded scene radiance (0.001 to 100,000+ cd/m²) cleanly into SDR [0,1] or HDR10/HLG displays without neon hue skews.',
      terms: ['EV (Stop)', 'PQ ST.2084', 'HLG', 'Tone Mapping', 'ACES RRT/ODT', 'AgX', 'Inset Matrix'],
      slides: [
        {
          id: 'gfx-c1-tm-primer',
          title: 'HDR & Tone Mapping: Compressing the Sun Onto a Screen',
          subtitle: 'Real sunlight is ~100,000× brighter than a dimly lit wall; displays only emit 100–2,000 nits.',
          tag: 'Primer',
          fragments: 3,
          takeaway: 'Tone mapping is not just compression — it is perceptual highlight desaturation that mimics how film and eyes react to blinding light.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Nit (cd/m&sup2;) &amp; EV Stops</div>
                  <div style={{ fontSize: 12.5 }}>1 nit = 1 candela/m&sup2;. SDR monitors peak at ~100–250 nits; HDR OLEDs hit 1,000–4,000 nits. <strong>+1 EV</strong> means exactly 2&times; the photons.</div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">PQ (Perceptual Quantizer, ST.2084)</div>
                  <div style={{ fontSize: 12.5 }}>Absolute HDR10 curve: maps 10-bit code values directly to physical luminance <strong>0.0001–10,000 nits</strong>. Requires display tone-mapping metadata.</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">HLG (Hybrid Log-Gamma)</div>
                  <div style={{ fontSize: 12.5 }}>Relative broadcast HDR curve (BBC/NHK): gamma curve below 0.5, log curve above — backward-compatible with SDR TVs and zero metadata needed.</div>
                </div>
              </Fragment>
              <Fragment index={3}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Tone Mapping Operator (TMO)</div>
                  <div style={{ fontSize: 12.5 }}>Compresses unbounded linear HDR radiance into display-referred range while preserving mid-tone contrast and rolling highlights naturally to white.</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>SDR vs. HDR encoding:</strong> sRGB is <em>scene-relative</em> (0 to 100% of whatever your monitor brightness knob is set to). PQ (ST.2084) is <em>absolute</em>: code value 508 literally means ~100 nits whether you sit in a dark cinema or a sunny beach.
            </p>
          ),
        },
        {
          id: 'gfx-c1-agx-pipeline',
          title: 'Inside Modern Tone Mapping: The AgX Pipeline',
          subtitle: 'Why per-channel curves distort bright reds into plastic orange — and how AgX fixes it.',
          tag: 'Diagram',
          visual: <AgxPipelineSvg />,
          notes: (
            <ol>
              <li><strong>The &ldquo;Notorious Six&rdquo; problem:</strong> Applying a tone-mapping S-curve independently to R, G, and B forces saturated lights like red <code>(10, 0.2, 0.1)</code> to compress R heavily while G and B rise fast—turning fiery red explosions into neon yellow!</li>
              <li><strong>AgX Inset Matrix:</strong> Before the curve, AgX gently rotates and shrinks primaries inward, mixing a bit of each channel into the others so intense highlights naturally lose saturation (path-to-white).</li>
              <li><strong>Log2 + Sigmoid + Outset:</strong> Taking <code>log2</code> gives uniform perceptual spacing across ~16.5 EV stops of dynamic range. After the S-curve, the outset matrix restores rich midtone saturation.</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c1-tm-worked',
          title: 'Worked Example: Mapping Scene Radiance Through Reinhard',
          subtitle: 'Evaluating L = {0.18, 1.0, 4.0, 16.0} by hand to see roll-off behavior.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MathFormula display tex={'f_{\\text{Reinhard}}(L) = \\frac{L}{1 + L} \\qquad f_{\\text{ext}}(L) = \\frac{L\\,(1 + L/L_{\\text{white}}^2)}{1 + L}'} />
              <div className="panel-box">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '6px 8px' }}>Scene L</th>
                      <th style={{ padding: '6px 8px' }}>Hard Clamp</th>
                      <th style={{ padding: '6px 8px' }}>Reinhard L/(1+L)</th>
                      <th style={{ padding: '6px 8px' }}>Extended (L_w = 4)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { l: '0.18 (mid gray)', c: '0.180', r: '0.153', e: '0.154' },
                      { l: '1.00 (white)', c: '1.000', r: '0.500', e: '0.531' },
                      { l: '4.00 (+2 EV)', c: '1.000 (CLIP)', r: '0.800', e: '1.000' },
                      { l: '16.0 (+4 EV)', c: '1.000 (CLIP)', r: '0.941', e: '1.000' },
                    ].map((row) => (
                      <tr key={row.l} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px 8px' }}>{row.l}</td>
                        <td style={{ padding: '6px 8px', color: row.c.includes('CLIP') ? 'var(--danger)' : 'inherit' }}>{row.c}</td>
                        <td style={{ padding: '6px 8px', color: 'var(--warn)' }}>{row.r}</td>
                        <td style={{ padding: '6px 8px', color: 'var(--ok)' }}>{row.e}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Notice the tradeoff: classic Reinhard never reaches pure <code>1.0</code> and looks washed-out (&ldquo;muddy&rdquo;) at <code>L = 1.0 → 0.50</code>. Extended Reinhard pins <code>L_white</code> to pure white, while ACES/AgX add an S-curve toe so darks remain crisp and punchy.
              </div>
            </div>
          ),
          notes: (
            <p>
              Note also: apply bloom, lens flare, motion blur, and exposure <em>before</em> tone mapping (in linear HDR). Apply FXAA/SMAA, film grain, dithering (to prevent 8-bit sky banding!), and UI compositing <em>after</em> tone mapping.
            </p>
          ),
        },
        {
          id: 'gfx-c1-sota-drt',
          title: '2024–2026 SOTA: Dynamic Range Benchmarks & OpenDRT',
          subtitle: 'Real-world luminance span across displays and modern gamut-aware view transforms.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MetricChart
                title="Peak Physical Luminance Across Imaging Targets (nits, log scale)"
                defaultScale="log"
                items={[
                  { label: 'Starlight / Night Sky', value: 0.01, displayValue: '0.01 nit', tone: 'purple' },
                  { label: 'Reference SDR Monitor', value: 100, displayValue: '100 nits', tone: 'accent' },
                  { label: 'DisplayHDR 1000 OLED', value: 1000, displayValue: '1,000 nits', tone: 'teal' },
                  { label: 'PQ ST.2084 Spec Ceiling', value: 10000, displayValue: '10,000 nits', tone: 'warn' },
                  { label: 'Direct Noon Sun', value: 1600000000, displayValue: '1.6×10⁹ nits', tone: 'danger' },
                ]}
                footnote="Note that HDR10 outputs use Rec.2020 primaries + PQ curve, requiring a separate ACES/AgX ODT targeting 1000–4000 nits."
              />
              <Callout kind="research" title="2024–2026 Shift: From ACES 1.x to AgX &amp; ACES 2.0 (JMh / Hellwig)">
                Blender 4.0+ replaced Filmic with <strong>AgX</strong> as its default view transform, Unreal Engine 5 added optional AgX/OpenDRT plugins, and <strong>ACES 2.0</strong> moved away from per-channel RGB curves toward a perceptual luminance/chroma model (Hellwig 2022 JMh) so saturated blue LEDs and neon signs stop clipping into cyan/purple halos.
              </Callout>
              <CheckQuestion
                prompt="You add a bright red neon sign (linear RGB = 12, 0.3, 0.1) in your game. With a per-channel filmic curve, the center turns harsh yellow instead of warm white. Why does AgX fix this?"
                options={[
                  { id: 'a', label: 'AgX clamps all channels to 1.0 before applying the S-curve.' },
                  { id: 'b', label: 'AgX applies a 1D gamma 2.2 curve only to the green channel.' },
                  { id: 'c', label: 'AgX rotates & insets primaries before the S-curve so high-intensity values desaturate smoothly toward white.' },
                  { id: 'd', label: 'AgX switches the scene from linear space to sRGB before lighting.' },
                ]}
                correctId="c"
                explanation="The inset matrix intentionally mixes a small fraction of R, G, and B before the nonlinear sigmoid, pulling extreme spectral colors toward the achromatic white axis before they distort hue."
              />
            </div>
          ),
          notes: (
            <p>
              Always keep a calibrated mid-gray exposure anchor (typically <code>0.18</code> reflectance) and test every tone mapper with an extreme RGB emissive stress chart (pure red, green, blue, yellow, cyan, magenta ramping from 0.25 to 64.0).
            </p>
          ),
        },
      ],
    },
    {
      id: 'radiometry-fundamentals',
      number: '1.2.2',
      title: 'Radiometry: Flux, Irradiance, Radiance & Solid Angle',
      depth: 'sota',
      summary:
        'The four exact SI units behind PBR rendering equations, proving why radiance stays constant along a ray in vacuum, plus an interactive tone-mapping lab.',
      terms: ['Radiant Flux (Φ)', 'Solid Angle (ω)', 'Intensity (I)', 'Irradiance (E)', 'Radiance (L)', 'Candela / Nit / Lux'],
      slides: [
        {
          id: 'gfx-c1-rad-primer',
          title: 'Radiometry Primer: Counting Photons Honestly',
          subtitle: 'Every physically based shader manipulates just four SI quantities plus solid angle.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Radiance L is what a camera pixel measures and what every ray tracer returns — it is power per unit projected area per unit solid angle.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Radiant Flux &Phi; (Watts, W)</div>
                  <div style={{ fontSize: 12.5 }}>Total energy emitted per second by a bulb across <em>all</em> directions (photometric twin: <strong>lumen, lm</strong>).</div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Radiant Intensity I (W / sr)</div>
                  <div style={{ fontSize: 12.5 }}>Flux per unit solid angle &omega; leaving a point source (photometric twin: <strong>candela, cd</strong>).</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Irradiance E (W / m&sup2;)</div>
                  <div style={{ fontSize: 12.5 }}>Total power arriving per unit surface area from the entire hemisphere (photometric twin: <strong>lux, lm/m&sup2;</strong>).</div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Radiance L (W / (sr &middot; m&sup2;))</div>
                  <div style={{ fontSize: 12.5 }}>Flux per unit <em>projected</em> area per unit solid angle along one ray (photometric twin: <strong>nit, cd/m&sup2;</strong>).</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of a camera sensor pixel: it sees photons arriving from a tiny cone (solid angle <code>d&omega;</code>) hitting a tiny patch of pixel area (<code>dA</code>). Therefore, a shader always outputs <strong>Radiance L</strong>.
            </p>
          ),
        },
        {
          id: 'gfx-c1-solid-angle-svg',
          title: 'Solid Angle & Lambert’s Cosine Law',
          subtitle: 'Why tilting a solar panel or triangle away from the sun dims its received power.',
          tag: 'Diagram',
          visual: <SolidAngleGeometrySvg />,
          notes: (
            <ol>
              <li><strong>Left panel (Solid Angle &omega;):</strong> A 2D angle measures arc length on a unit circle (total = <code>2&pi;</code> radians). A 3D solid angle measures surface patch area on a unit sphere (total = <code>4&pi;</code> steradians, hemisphere = <code>2&pi;</code> sr).</li>
              <li><strong>Right panel (Cosine Foreshortening):</strong> A beam of fixed width hits a wider area when tilted by angle &theta;. Power per square meter drops strictly by <code>cos(&theta;) = max(0, dot(n, l))</code>.</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c1-rad-worked',
          title: 'Worked Example: Inverse-Square Irradiance From a Point Light',
          subtitle: 'Computing irradiance E on a tilted table 2 m below a 100 W isotropic bulb.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box">
                <div className="panel-box-title">Given: &Phi; = 100 W isotropic bulb, distance r = 2 m, surface tilt &theta; = 60&deg;</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 8 }}>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula display tex={'I = \\frac{\\Phi}{4\\pi} = \\frac{100}{12.566} \\approx 7.96\\text{ W/sr}'} />
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Flux distributes uniformly over 4&pi; steradians.</div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula display tex={'E = \\frac{I \\cos\\theta}{r^2} = \\frac{7.96 \\times 0.5}{4} \\approx 0.995\\text{ W/m}^2'} />
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Inverse-square (1/r&sup2;) times cos(60&deg;) = 0.5.</div>
                  </div>
                </div>
              </div>
              <Callout kind="invariant" title="Radiometric Check: Why Cameras Don’t Darken Walls As You Step Back">
                Even though irradiance from a small emitter falls off as <code>1/r&sup2;</code>, a <strong>wall&rsquo;s observed Radiance L stays constant</strong> along a ray in vacuum! Stepping back 2&times; reduces incoming photons by 4&times;, <em>but</em> your pixel now sees 4&times; more square meters of wall — the two <code>r&sup2;</code> factors cancel out identically!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This exact cancellation is why path tracers and rasterizers can evaluate <code>L_o = f_r * L_i * cos(&theta;)</code> without multiplying camera rays by <code>1/distance²</code> (except when explicitly integrating point-light intensity into irradiance!).
            </p>
          ),
        },
        {
          id: 'gfx-c1-radiance-derivation',
          title: 'Formal Proof: Radiance Invariance Along a Ray',
          subtitle: 'Deriving why L₁ = L₂ between two differential patches in vacuum.',
          tag: 'Proof',
          visual: (
            <Derivation
              title="Conservation of Radiance (Etendue) in Vacuum"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Differential flux leaving patch dA₁ toward dA₂',
                  tex: 'd^2\\Phi = L_1\\,(dA_1\\cos\\theta_1)\\,d\\omega_{1\\to 2}',
                  note: 'Here dA₁ cosθ₁ is the projected area facing patch 2, and dω₁→₂ is the solid angle subtended by dA₂.',
                },
                {
                  label: 'Substitute solid angle subtended at distance r',
                  tex: 'd\\omega_{1\\to 2} = \\frac{dA_2\\cos\\theta_2}{r^2} \\implies d^2\\Phi = L_1\\frac{(dA_1\\cos\\theta_1)(dA_2\\cos\\theta_2)}{r^2}',
                  note: 'The geometric coupling factor G(1↔2) is completely symmetric between patch 1 and patch 2.',
                },
                {
                  label: 'Equate with flux received at patch 2 (no absorption)',
                  tex: 'd^2\\Phi = L_2\\frac{(dA_2\\cos\\theta_2)(dA_1\\cos\\theta_1)}{r^2} \\implies L_1 = L_2',
                  note: 'Divide both sides by the identical symmetric factor: radiance is strictly invariant along unobstructed rays!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Note the exception: inside refractive media (glass, water with index of refraction &eta;), the invariant becomes <code>L / &eta;²</code> (basic radiance). That matters in bidirectional path tracers and caustic shaders!
            </p>
          ),
        },
        {
          id: 'gfx-c1-lab-and-triage',
          title: 'Interactive Lab: Linear Blending & Tone-Mapping Sandbox',
          subtitle: 'Experiment with gamma bugs, EV exposure stops, ACES vs. AgX hue roll-off, and Staff production checks.',
          tag: 'Lab',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <SrgbLinearTonemapLab />
              <CheckQuestion
                prompt="You step twice as far away from a sunlit matte brick wall in clear vacuum (ignore atmosphere/fog). How does the pixel radiance L recorded by a pinhole camera change?"
                options={[
                  { id: 'a', label: 'Drops to 1/4 due to inverse-square falloff.' },
                  { id: 'b', label: 'Drops to 1/2 due to foreshortening.' },
                  { id: 'c', label: 'Doubles because more surface area fits inside the pixel.' },
                  { id: 'd', label: 'Stays constant — the 1/r² photon drop exactly cancels the r² area growth per pixel.' },
                ]}
                correctId="d"
                explanation="Radiance is conserved along a ray in vacuum (L₁ = L₂). A single pixel's solid angle encompasses 4× more surface area when distance doubles, exactly offsetting the 1/4 flux per square meter."
              />
            </div>
          ),
          notes: (
            <p>
              <strong>Staff Production Triage:</strong> When an artist says &ldquo;my PBR scene looks washed out or neon,&rdquo; check in order: (1) Albedo texture marked <code>_SRGB</code>? (2) Data maps marked <em>linear</em>? (3) Swapchain output double-gamma-encoded (both manual <code>pow(1/2.2)</code> and <code>_SRGB</code> framebuffer)? (4) Tone mapper applied before bloom? (5) Exposure anchored to 18% middle gray?
            </p>
          ),
        },
      ],
    },
  ],
};
