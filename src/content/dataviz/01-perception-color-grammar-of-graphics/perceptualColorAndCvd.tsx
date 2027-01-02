import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { PerceptualChannelOklchLab } from './labs/PerceptualChannelOklchLab';

function HslVsOklchSvg() {
  const hslColors = [
    { h: 0, label: 'Red', rgb: 'rgb(235, 30, 30)', lum: '0.21' },
    { h: 60, label: 'Yellow', rgb: 'rgb(235, 235, 30)', lum: '0.84' },
    { h: 120, label: 'Green', rgb: 'rgb(30, 235, 30)', lum: '0.62' },
    { h: 240, label: 'Blue', rgb: 'rgb(30, 30, 235)', lum: '0.09' },
  ];
  // Uniform OKLCH L=0.68, C=0.14 across hues
  const oklchColors = [
    { label: 'Coral', rgb: 'rgb(218, 118, 108)', lum: '0.36' },
    { label: 'Ochre', rgb: 'rgb(176, 154, 62)', lum: '0.38' },
    { label: 'Sage', rgb: 'rgb(88, 174, 122)', lum: '0.37' },
    { label: 'Cobalt', rgb: 'rgb(98, 146, 224)', lum: '0.36' },
  ];

  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="HSL constant lightness L equals 52 percent producing wildly uneven relative luminance Y from 0.09 to 0.84 versus OKLCH constant L equals 0.68 holding luminance near 0.37"
    >
      {/* Left: HSL trap */}
      <rect x="12" y="10" width="380" height="205" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="202" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        HSL (S=85%, L=52% Constant): Broken Luminance!
      </text>
      {hslColors.map((c, i) => {
        const x = 30 + i * 90;
        return (
          <g key={c.label}>
            <rect x={x} y="48" width="76" height="68" rx="7" fill={c.rgb} stroke="var(--border-strong)" />
            <text x={x + 38} y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">{c.label}</text>
            <text x={x + 38} y="151" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
              Y = {c.lum}
            </text>
          </g>
        );
      })}
      <text x="202" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Yellow (Y=0.84) is 9× brighter than Blue (Y=0.09) at the exact same HSL L!
      </text>
      <text x="202" y="198" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Rainbow/Jet palettes create fake visual bands around yellow &amp; cyan.
      </text>

      {/* Right: OKLCH */}
      <rect x="408" y="10" width="380" height="205" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="598" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        OKLCH (L=0.68, C=0.14): Perceptually Uniform!
      </text>
      {oklchColors.map((c, i) => {
        const x = 426 + i * 90;
        return (
          <g key={c.label}>
            <rect x={x} y="48" width="76" height="68" rx="7" fill={c.rgb} stroke="var(--border-strong)" />
            <text x={x + 38} y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">{c.label}</text>
            <text x={x + 38} y="151" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
              Y ≈ {c.lum}
            </text>
          </g>
        );
      })}
      <text x="598" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Equal OKLCH L gives matched visual weight across every category hue.
      </text>
      <text x="598" y="198" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        No category accidentally shouts louder or fails WCAG background contrast.
      </text>
    </svg>
  );
}

function PaletteTypesSvg() {
  const seq = ['#eff6ff', '#bfdbfe', '#60a5fa', '#2563eb', '#1e3a8a'];
  const div = ['#b91c1c', '#f87171', '#f4f4f5', '#60a5fa', '#1d4ed8'];
  const cat = ['#e69f00', '#56b4e9', '#009e73', '#0072b2', '#d55e00'];

  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Three color palette classes: Sequential monotonic luminance for ordered values, Diverging anchored at a meaningful zero or midpoint, and Categorical distinct hues for nominal groups"
    >
      <rect x="10" y="8" width="780" height="189" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Sequential */}
      <text x="28" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">1. Sequential (0 → Max)</text>
      <text x="28" y="49" fontSize="9.2" fill="var(--text-muted)">Monotonic OKLCH L* ramp (e.g., Viridis, Blues)</text>
      {seq.map((c, i) => (
        <rect key={`s-${i}`} x={28 + i * 44} y="60" width="40" height="32" rx="4" fill={c} stroke="var(--border)" />
      ))}
      <text x="28" y="109" fontSize="8.8" fill="var(--text-secondary)">Use for: Counts, latency, density</text>

      {/* Diverging */}
      <text x="282" y="34" fontSize="11" fontWeight="700" fill="var(--purple)">2. Diverging (−Max ← 0 → +Max)</text>
      <text x="282" y="49" fontSize="9.2" fill="var(--text-muted)">Neutral midpoint, symmetric L* drop both ways</text>
      {div.map((c, i) => (
        <rect key={`d-${i}`} x={282 + i * 44} y="60" width="40" height="32" rx="4" fill={c} stroke="var(--border)" />
      ))}
      <text x="282" y="109" fontSize="8.8" fill="var(--text-secondary)">Use for: Residuals, % delta, election margin</text>

      {/* Categorical */}
      <text x="536" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">3. Categorical (Nominal, ≤7)</text>
      <text x="536" y="49" fontSize="9.2" fill="var(--text-muted)">Okabe–Ito CVD-safe distinct hues, equal weight</text>
      {cat.map((c, i) => (
        <rect key={`c-${i}`} x={536 + i * 44} y="60" width="40" height="32" rx="4" fill={c} stroke="var(--border)" />
      ))}
      <text x="536" y="109" fontSize="8.8" fill="var(--text-secondary)">Use for: Services, regions, model families</text>

      {/* Pitfall banner */}
      <rect x="28" y="128" width="744" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="400" y="149" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Never Use Rainbow / Jet (Red → Yellow → Green → Cyan → Blue) for Quantitative Data!
      </text>
      <text x="400" y="168" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Human eyes see sharp false boundaries at bright yellow/cyan transitions, hiding real gradients and failing colorblind readers.
      </text>
    </svg>
  );
}

export const perceptualColorAndCvdTopic: Topic = {
  id: 'perceptual-color-and-cvd',
  number: '1.3',
  title: 'Perceptual Color Spaces (CIELAB / OKLCH) & CVD-Safe Palettes',
  summary:
    'Learn why HSL and sRGB lie about brightness, how CIELAB and OKLCH model human cone opponency, and how to design palettes that survive Deuteranopia, Protanopia, and grayscale printing.',
  status: 'ready',
  sections: [
    {
      id: 'perceptual-color-spaces',
      number: '1.3.1',
      title: 'Why HSL Lies: CIELAB & OKLCH Perceptual Uniformity',
      depth: 'mechanism',
      summary:
        'Replace mathematically naive sRGB/HSL color interpolation with perceptually uniform CIELAB and OKLCH coordinates.',
      terms: ['sRGB', 'HSL', 'CIELAB', 'OKLCH', 'relative luminance', 'Delta E', 'rainbow colormap'],
      slides: [
        {
          id: 'hsl-trap-vocab',
          title: 'The HSL Lightness Trap & Perceptual Color Vocabulary',
          subtitle: 'Why HSL L = 50% yellow blinds your reader while HSL L = 50% blue disappears.',
          tag: 'Color Science',
          fragments: 1,
          takeaway: 'HSL treats R, G, and B channels equally, ignoring that human M-cones see green/yellow 6× brighter than blue.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--danger)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--danger)' }}>The Classic Rainbow Chart Failure:</strong> You assign 4
                categories in CSS using <code>hsl(0, 85%, 52%)</code>, <code>hsl(60, 85%, 52%)</code>,{' '}
                <code>hsl(120, 85%, 52%)</code>, and <code>hsl(240, 85%, 52%)</code>. All four have{' '}
                <strong>identical 52% Lightness</strong> in HSL — yet Yellow glows like a highlighter (WCAG contrast
                1.2:1 against white text!) while Blue looks almost black!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Device Spaces (Never Use for Palettes)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>sRGB (Red, Green, Blue):</strong> Hardware LED voltages, non-linear gamma (~2.2). Linear interpolation muddies gradients through gray.</li>
                      <li><strong>HSL / HSV:</strong> Simple cylindrical reshuffling of sRGB. Its “L” is just <code>(max + min)/2</code> — completely blind to human cone sensitivity!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Perceptual Spaces (CIELAB &amp; OKLCH)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>CIELAB (L*, a*, b*):</strong> 1976 perceptual space where <code>L*</code> (0–100) approximates perceived lightness, <code>a*</code> = green–red, <code>b*</code> = blue–yellow.</li>
                      <li><strong>OKLCH (L, C, h):</strong> Björn Ottosson’s 2020 fix to CIELAB’s blue→purple hue drift. <code>L</code> = Lightness (0–1), <code>C</code> = Chroma (vividness), <code>h</code> = Hue (0–360°). Native in CSS Color 4!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['sRGB', 'HSL', 'CIELAB', 'OKLCH'],
          notes: (
            <>
              <p>
                Human retinas are roughly <strong>3× more sensitive to green photons</strong> than red, and{' '}
                <strong>~10× more sensitive to green than blue</strong>. That is why relative luminance in sRGB is
                weighted:
              </p>
              <MathFormula
                tex="Y = 0.2126 \, R_{\text{lin}} + 0.7152 \, G_{\text{lin}} + 0.0722 \, B_{\text{lin}}"
                display
              />
              <p>
                Here <MathFormula tex="R_{\text{lin}}, G_{\text{lin}}, B_{\text{lin}} \in [0, 1]" /> are gamma-decoded
                linear RGB intensities, and <MathFormula tex="Y \in [0, 1]" /> is physical photopic luminance. Because
                HSL ignores those weights, “constant L” in HSL creates wild jumps in <code>Y</code>.
              </p>
            </>
          ),
        },
        {
          id: 'hsl-vs-oklch-diagram',
          title: 'Visual Proof: Luminance Collapse in HSL vs. Balance in OKLCH',
          subtitle: 'Comparing relative luminance Y across hues at fixed HSL L vs. fixed OKLCH L.',
          tag: 'Visual Comparison',
          takeaway: 'In OKLCH, changing hue h at fixed L keeps perceived brightness and WCAG text contrast consistent across every series.',
          visual: <HslVsOklchSvg />,
          terms: ['relative luminance', 'WCAG contrast', 'hue invariance'],
          notes: (
            <>
              <p>
                Look at the measured relative luminance <code>Y</code> beneath each swatch:
              </p>
              <ul>
                <li>
                  <strong>HSL (Left):</strong> Yellow hits <code>Y = 0.84</code> while Blue drops to{' '}
                  <code>Y = 0.09</code> — nearly a <strong>10× luminance gap</strong>! If you use a rainbow colormap
                  (<code>jet</code>) on a heatmap, your eyes interpret the bright yellow band as a dramatic spike even if
                  the underlying data is completely smooth!
                </li>
                <li>
                  <strong>OKLCH (Right):</strong> Every hue at <code>L = 0.68, C = 0.14</code> holds{' '}
                  <code>Y ≈ 0.36–0.38</code>. All four categories carry identical visual weight, and none steals
                  preattentive pop-out from the others.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'palette-classes-worked',
          title: 'Choosing the Right Palette Class: Sequential, Diverging, Categorical',
          subtitle: 'Map data semantics to monotonic OKLCH ramps before picking hex codes.',
          tag: 'Design Rules',
          takeaway: 'Sequential ramps must vary monotonically in OKLCH L; Diverging ramps anchor a neutral midpoint; Categorical ramps hold constant L and vary hue h.',
          visual: <PaletteTypesSvg />,
          terms: ['Sequential palette', 'Diverging palette', 'Categorical palette', 'Viridis'],
          notes: (
            <>
              <p>
                Every data visualization uses one of three palette architectures:
              </p>
              <ol>
                <li>
                  <strong>Sequential (0 → Max):</strong> Vary <strong>OKLCH Lightness <code>L</code></strong> smoothly
                  from light (<code>0.95</code>) to dark (<code>0.25</code>) — optionally sweeping hue slightly through
                  cool tones (like <em>Viridis</em> or <em>Blues</em>). Even printed in black-and-white, readers still
                  decode order accurately!
                </li>
                <li>
                  <strong>Diverging (Negative ← Pivot → Positive):</strong> Place a light neutral tint (<code>L ≈ 0.94, C ≈ 0.01</code>)
                  at the meaningful pivot (e.g., <code>0%</code> budget delta or <code>50%</code> vote share) and drop{' '}
                  <code>L</code> symmetrically toward two contrasting hues.
                </li>
                <li>
                  <strong>Categorical (Nominal groups):</strong> Keep <strong>OKLCH <code>L</code> nearly uniform</strong>{' '}
                  and separate <strong>hue <code>h</code></strong> (≤ 5–7 classes; group the tail into “Other”).
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'color-vision-deficiency',
      number: '1.3.2',
      title: 'Color Vision Deficiency (CVD) & Accessible Palette Engineering',
      depth: 'internals',
      summary:
        'Understand L/M/S cone photoreceptor opponency, test palettes under Deuteranopia and Protanopia confusion lines, and interactively explore OKLCH + CVD in Lab 1.',
      terms: ['Deuteranopia', 'Protanopia', 'Tritanopia', 'Okabe-Ito', 'Cividis', 'double encoding'],
      slides: [
        {
          id: 'cvd-cone-mechanics',
          title: 'Cone Photoreceptors & Why ~8% of Men Cannot Separate Red and Green',
          subtitle: 'Deuteranopia, Protanopia, and Tritanopia collapse specific confusion lines in color space.',
          tag: 'Biological Internals',
          fragments: 1,
          takeaway: 'Human color vision is 3-dimensional (L, M, S cones); losing M or L collapses red-green differences onto the blue-yellow axis.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Three Retinal Cone Types
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>S-cones (~420 nm):</strong> Short-wavelength (blue).</li>
                      <li><strong>M-cones (~534 nm):</strong> Medium-wavelength (green).</li>
                      <li><strong>L-cones (~564 nm):</strong> Long-wavelength (red-yellow).</li>
                      <li><strong>Opponent Channels:</strong> Brain computes <code>L − M</code> (red vs. green) and <code>(L + M) − S</code> (yellow vs. blue), plus <code>L + M</code> (luminance).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Major CVD Conditions
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Deuteranopia / Deuteranomaly (~6% males):</strong> M-cone missing or shifted toward L; red, green, orange, and brown collapse.</li>
                      <li><strong>Protanopia / Protanomaly (~2% males):</strong> L-cone missing or shifted; deep red also looks dramatically darker!</li>
                      <li><strong>Tritanopia (&lt;0.01%):</strong> S-cone missing; blue and green confuse.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Two Rules That Guarantee CVD Safety">
                <strong>1. Never rely on hue alone</strong> — pair status colors with shape/icon/text labels (double
                encoding) or luminance contrast.<br />
                <strong>2. Separate hues along Blue ↔ Orange/Yellow + Lightness</strong> (Okabe–Ito for categories;{' '}
                <em>Viridis</em> or <em>Cividis</em> for continuous scales).
              </Callout>
            </div>
          ),
          terms: ['Deuteranopia', 'Protanopia', 'Tritanopia', 'opponent channels'],
          notes: (
            <>
              <p>
                Notice why <em>red-green traffic-light</em> charts fail so catastrophically: the <code>L</code> and{' '}
                <code>M</code> cone sensitivity curves already overlap heavily in normal vision. When a genetic shift on
                the X chromosome disables or shifts either opsin, the <code>L − M</code> axis collapses, leaving only{' '}
                <strong>blue-vs-yellow</strong> and <strong>dark-vs-light</strong>!
              </p>
              <p>
                That is why <strong>Cividis</strong> (Nuñez et al., 2018) was explicitly optimized in perceptual space so
                its gradient looks virtually identical to trichromats, deuteranopes, and protanopes alike — running purely
                from deep navy-blue through slate to bright yellow.
              </p>
            </>
          ),
        },
        {
          id: 'lab-1-perception-oklch',
          title: 'Interactive Lab: Channel Accuracy & OKLCH / CVD Simulator',
          subtitle: 'Test Cleveland–McGill ratios and inspect HSL vs. OKLCH and Okabe–Ito under live CVD matrices.',
          tag: 'Hands-On Lab',
          visual: <PerceptualChannelOklchLab />,
          terms: ['Okabe-Ito', 'OKLCH', 'Machado CVD matrix'],
          notes: (
            <>
              <p>
                Spend 60 seconds exploring both tabs in the lab above:
              </p>
              <ol>
                <li>
                  In <strong>Channel Accuracy</strong>, switch between <em>Position</em>, <em>Angle</em>,{' '}
                  <em>Area (True)</em>, and <em>Area Bug (r ∝ v)</em> and drag the ratio estimator before revealing
                  ground truth. Notice how easily <em>Area Bug</em> fools the eye into thinking 64/18 is 10×+!
                </li>
                <li>
                  In <strong>OKLCH &amp; CVD</strong>, toggle <strong>Deuteranopia</strong> and{' '}
                  <strong>Protanopia</strong>. Watch how Naive Red/Green/Amber collapse into nearly identical olive
                  browns while <strong>Okabe–Ito</strong> remains completely distinguishable.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cvd-check',
          title: 'Color & CVD Engineering Check',
          subtitle: 'Verify palette selection and perceptual color-space guarantees.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You are designing a heatmap showing CPU utilization (0% to 100%) across 200 servers, and a separate categorical badge for 4 region names."
              prompt="Which color choice satisfies perceptual uniformity, CVD accessibility, and grayscale print legibility for BOTH encodings?"
              options={[
                { id: 'a', label: 'Rainbow (Jet) for CPU % and Red/Green/Lime/Amber for the 4 regions', detail: 'Tests rainbow false edges + CVD collapse' },
                { id: 'b', label: 'HSL L=50% hue sweep for CPU % and 4 grayscale shades for the regions', detail: 'Tests HSL non-uniform luminance + Nominal/Luminance mismatch' },
                { id: 'c', label: 'Diverging Red-Green for CPU % and 4 random CSS hex colors for regions', detail: 'Tests midpoint assumption + CVD collapse' },
                { id: 'd', label: 'Sequential OKLCH luminance ramp (e.g., Viridis/Cividis) for CPU % and Okabe–Ito hues + direct labels for regions', detail: 'Tests monotonic L* + CVD-safe categorical hues' },
              ]}
              correctId="d"
              explanation="Continuous CPU % (0–100%) has a monotonic 0-to-Max scale without a neutral midpoint, so it needs a sequential ramp with strictly monotonic lightness (Viridis/Cividis/Blues). Categorical regions need distinct CVD-safe hues (Okabe–Ito) with balanced OKLCH lightness and text/shape redundancy."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Option B fails in reverse: it puts Nominal regions on a Grayscale luminance ramp (violating
                Expressiveness by implying regions are ordered!) and puts Quantitative CPU % on an un-ordered HSL hue
                wheel.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
