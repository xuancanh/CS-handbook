import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function CieChromaticityGamutsSvg() {
  return (
    <svg
      viewBox="0 0 780 310"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="CIE 1931 xy chromaticity diagram comparing sRGB, Display P3, Rec.2020, and ACEScg gamut triangles around D65 white"
    >
      <defs>
        <linearGradient id="cieHorseshoeFill" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent-soft)" />
          <stop offset="45%" stopColor="var(--ok-soft)" />
          <stop offset="100%" stopColor="var(--danger-soft)" />
        </linearGradient>
      </defs>

      {/* Plot background */}
      <rect x="64" y="20" width="380" height="250" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {/* Grid ticks */}
      {[0, 0.2, 0.4, 0.6, 0.8].map((t) => {
        const px = 64 + (t / 0.85) * 380;
        const py = 270 - (t / 0.9) * 250;
        return (
          <g key={t}>
            <line x1={px} y1="20" x2={px} y2="270" stroke="var(--border)" strokeDasharray="3 3" />
            <text x={px} y="286" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.toFixed(1)}
            </text>
            <line x1="64" y1={py} x2="444" y2={py} stroke="var(--border)" strokeDasharray="3 3" />
            <text x="56" y={py + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.toFixed(1)}
            </text>
          </g>
        );
      })}
      <text x="254" y="303" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Chromaticity x = X / (X + Y + Z)
      </text>
      <text x="20" y="145" textAnchor="middle" fontSize="11" fill="var(--text-secondary)" transform="rotate(-90 20 145)">
        Chromaticity y = Y / (X + Y + Z)
      </text>

      {/* Spectral locus (horseshoe outline scaled: px = 64 + x/0.85*380, py = 270 - y/0.9*250) */}
      <path
        d="M 142 268 C 110 245, 76 195, 70 140 C 66 85, 86 42, 130 37 C 190 32, 265 70, 325 118 C 365 152, 385 182, 392 197 L 142 268 Z"
        fill="url(#cieHorseshoeFill)"
        stroke="var(--text-secondary)"
        strokeWidth="1.6"
      />

      {/* ACEScg AP1 (dashed purple — notice virtual red/blue slightly outside horseshoe!) */}
      <polygon
        points="382,190 140,39 116,267"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.8"
        strokeDasharray="6 3"
      />
      {/* Rec.2020 */}
      <polygon
        points="380,189 140,48 122,257"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.9"
      />
      {/* Display P3 */}
      <polygon
        points="368,178 182,78 131,253"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="1.9"
      />
      {/* sRGB / Rec.709 */}
      <polygon
        points="350,178 198,103 131,253"
        fill="var(--accent-soft)"
        fillOpacity="0.45"
        stroke="var(--accent)"
        strokeWidth="2.1"
      />

      {/* D65 White Point (0.3127, 0.3290) */}
      <circle cx="204" cy="179" r="5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
      <text x="213" y="182" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        D65
      </text>

      {/* Wavelength markers */}
      <text x="118" y="31" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">520 nm</text>
      <text x="394" y="206" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">700 nm</text>
      <text x="116" y="264" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">400</text>

      {/* Legend Cards */}
      <g transform="translate(470, 26)">
        <rect x="0" y="0" width="290" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
        <text x="14" y="21" fontSize="12" fontWeight="700" fill="var(--accent)">sRGB / Rec.709 (~35.9% CIE 1931)</text>
        <text x="14" y="39" fontSize="10.5" fill="var(--text-muted)">Baseline web, SDR TV, legacy textures.</text>

        <rect x="0" y="64" width="290" height="54" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
        <text x="14" y="85" fontSize="12" fontWeight="700" fill="var(--warn)">Display P3 (~45.5% CIE 1931)</text>
        <text x="14" y="103" fontSize="10.5" fill="var(--text-muted)">+25% area over sRGB; Apple, modern OLEDs.</text>

        <rect x="0" y="128" width="290" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
        <text x="14" y="149" fontSize="12" fontWeight="700" fill="var(--ok)">Rec.2020 (~75.8% CIE 1931)</text>
        <text x="14" y="167" fontSize="10.5" fill="var(--text-muted)">HDR10 / Dolby Vision container gamut.</text>

        <rect x="0" y="192" width="290" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
        <text x="14" y="213" fontSize="12" fontWeight="700" fill="var(--purple)">ACEScg / AP1 (Working Space)</text>
        <text x="14" y="231" fontSize="10.5" fill="var(--text-muted)">VFX &amp; AAA render math; primaries avoid clipping.</text>
      </g>
    </svg>
  );
}

function EotfCurveComparisonSvg() {
  const pathSrgb = [];
  const pathLinear = [];
  const pathGamma22 = [];
  const x0 = 60, y0 = 205, w = 320, h = 170;
  for (let i = 0; i <= 50; i++) {
    const u = i / 50;
    const lin = u;
    const srgb = u <= 0.04045 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4);
    const g22 = Math.pow(u, 2.2);
    const px = x0 + u * w;
    pathLinear.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(y0 - lin * h).toFixed(1)}`);
    pathSrgb.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(y0 - srgb * h).toFixed(1)}`);
    pathGamma22.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(y0 - g22 * h).toFixed(1)}`);
  }
  return (
    <svg
      viewBox="0 0 760 245"
      style={{ width: '100%', maxWidth: 760, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="sRGB EOTF transfer curve compared to pure linear and gamma 2.2 curves showing 0.5 encoded equals 0.214 linear light"
    >
      <rect x={x0} y={y0 - h} width={w} height={h} rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {/* 0.5 guide lines */}
      <line x1={x0 + 0.5 * w} y1={y0} x2={x0 + 0.5 * w} y2={y0 - 0.5 * h} stroke="var(--border-strong)" strokeDasharray="4 3" />
      <line x1={x0} y1={y0 - 0.214 * h} x2={x0 + 0.5 * w} y2={y0 - 0.214 * h} stroke="var(--danger)" strokeDasharray="4 3" />
      <line x1={x0} y1={y0 - 0.5 * h} x2={x0 + 0.5 * w} y2={y0 - 0.5 * h} stroke="var(--ok)" strokeDasharray="4 3" />

      <path d={pathLinear.join(' ')} fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="6 4" />
      <path d={pathGamma22.join(' ')} fill="none" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="3 3" />
      <path d={pathSrgb.join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2.8" />

      {/* Highlight points at V = 0.5 */}
      <circle cx={x0 + 0.5 * w} cy={y0 - 0.214 * h} r="5" fill="var(--danger)" />
      <circle cx={x0 + 0.5 * w} cy={y0 - 0.5 * h} r="5" fill="var(--ok)" />

      {/* Labels */}
      <text x={x0 + 0.5 * w} y={y0 + 18} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">0.50</text>
      <text x={x0} y={y0 + 18} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>
      <text x={x0 + w} y={y0 + 18} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
      <text x={x0 + w / 2} y={y0 + 34} textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Encoded sRGB Signal Value (8-bit / 255)
      </text>
      <text x={x0 - 8} y={y0 - 0.214 * h + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">0.214</text>
      <text x={x0 - 8} y={y0 - 0.5 * h + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">0.500</text>
      <text x={x0 - 8} y={y0 - h + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.000</text>

      {/* Explanatory callout boxes */}
      <g transform="translate(415, 34)">
        <rect x="0" y="0" width="320" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
        <text x="14" y="21" fontSize="12" fontWeight="700" fill="var(--accent)">sRGB EOTF (Decode → Linear Light)</text>
        <text x="14" y="39" fontSize="10.5" fill="var(--text-muted)">Linear toe up to 0.04045; then pow((v+0.055)/1.055, 2.4).</text>

        <rect x="0" y="68" width="320" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
        <text x="14" y="89" fontSize="12" fontWeight="700" fill="var(--danger)">Why 128/255 Is NOT Half Brightness</text>
        <text x="14" y="107" fontSize="10.5" fill="var(--text-muted)">sRGB 0.50 emits only 21.4% of physical photons!</text>

        <rect x="0" y="136" width="320" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
        <text x="14" y="157" fontSize="12" fontWeight="700" fill="var(--ok)">Perceptual Compression Saves 8 Bits</text>
        <text x="14" y="175" fontSize="10.5" fill="var(--text-muted)">Allocates ~50% of byte codes to the darkest 21% of light.</text>
      </g>
    </svg>
  );
}

const SRGB_CODE = `// Exact piecewise IEC 61966-2-1 sRGB <-> Linear conversion
float srgb_to_linear(float v) {
  if (v <= 0.04045f) return v / 12.92f;
  return powf((v + 0.055f) / 1.055f, 2.4f);
}

float linear_to_srgb(float l) {
  if (l <= 0.0031308f) return 12.92f * l;
  return 1.055f * powf(l, 1.0f / 2.4f) - 0.055f;
}

// GPU rule: hardware sRGB sampler decodes albedo BEFORE bilinear filtering!
// Texture format: VK_FORMAT_R8G8B8A8_SRGB (albedo only!)
// NEVER mark normal, roughness, metallic, or AO maps as _SRGB.`;

export const colorScienceAndGamutsTopic: Topic = {
  id: 'color-science-and-gamuts',
  number: '1.1',
  title: 'Color Science, Gamuts & Linear-Light Blending',
  summary:
    'From physical light spectra and human cone cells to CIE XYZ, sRGB vs. Display P3 vs. Rec.2020/ACEScg, and why gamma-encoded blending breaks every shader.',
  status: 'ready',
  sections: [
    {
      id: 'cie-xyz-and-gamuts',
      number: '1.1.1',
      title: 'Spectra, Cone Cells, CIE XYZ & Wide Gamuts',
      depth: 'concept',
      summary:
        'Why RGB is a coordinate system for human perception rather than physics, how CIE 1931 XYZ standardizes color, and why ACEScg beats sRGB for rendering.',
      terms: ['SPD', 'CIE XYZ', 'Tristimulus', 'Chromaticity (x, y)', 'D65 White Point', 'Gamut', 'ACEScg'],
      slides: [
        {
          id: 'gfx-c1-vocab-primer',
          title: 'Why RGB Is Not Physics: A Vocabulary Primer',
          subtitle: 'Every pixel color starts as a continuous spectrum collapsed into three human cone responses.',
          tag: 'Primer',
          fragments: 3,
          takeaway: 'Two completely different wavelengths mixtures can look identical to human eyes — this phenomenon (metamerism) is why RGB displays work at all.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>
                  The Motivating Problem
                </div>
                <div style={{ fontSize: 13, color: 'var(--text)' }}>
                  Sunlight contains infinitely many wavelengths (380–700 nm), yet your monitor only emits 3 LEDs (Red, Green, Blue). How can three numbers fool your eye into seeing yellow, purple, or white — and why does &ldquo;pure red&rdquo; look wildly different on an sRGB monitor vs. an Apple Display P3 laptop?
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">SPD (Spectral Power Distribution)</div>
                    <div style={{ fontSize: 12.5 }}>A curve L(&lambda;) telling you how much physical light energy arrives at each wavelength &lambda; (380–700 nm).</div>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">LMS Cones &amp; Metamerism</div>
                    <div style={{ fontSize: 12.5 }}>Human eyes have 3 cone types (Long, Medium, Short). Different SPDs that produce the same (L, M, S) trio are called <strong>metamers</strong>.</div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">CIE XYZ (1931 Standard Observer)</div>
                    <div style={{ fontSize: 12.5 }}>A device-independent 3-number coordinate space where <strong>Y</strong> is exact human luminance (perceived brightness).</div>
                  </div>
                </Fragment>
                <Fragment index={3}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Color Gamut &amp; White Point (D65)</div>
                    <div style={{ fontSize: 12.5 }}>The triangle of colors a display&rsquo;s 3 primaries can mix, anchored around a standard &ldquo;neutral white&rdquo; (D65 &asymp; 6504 K daylight).</div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Real-time rendering engines constantly confuse <strong>physics</strong> with <strong>encoding</strong>.
              Start here with zero guesswork: light in the real world is a spectrum, your retina projects that spectrum onto just three numbers (LMS), and every RGB space (sRGB, Display P3, Rec.2020, ACEScg) is merely a <em>different 3×3 linear basis</em> chosen to represent part of CIE XYZ.
            </p>
          ),
        },
        {
          id: 'gfx-c1-cie-diagram',
          title: 'The CIE 1931 Chromaticity Horseshoe & Gamut Triangles',
          subtitle: 'Projecting 3D XYZ onto 2D (x, y) separates hue/saturation from brightness Y.',
          tag: 'Diagram',
          takeaway: 'Any RGB triangle can only mix positive combinations of colors strictly inside its corners — ACEScg pushes primaries out so rendering math rarely clips negative.',
          visual: <CieChromaticityGamutsSvg />,
          notes: (
            <div>
              <p>Walk through the diagram in four steps:</p>
              <ol>
                <li><strong>Curved Horseshoe Edge (Spectral Locus):</strong> Pure single-wavelength laser lights from 400 nm (violet) up to 520 nm (green) and down to 700 nm (red). The flat bottom line is the &ldquo;line of purples&rdquo; (mixtures of red + blue, no single wavelength exists).</li>
                <li><strong>Nested Triangles:</strong> sRGB (blue) is tiny—only 35.9% of human color vision. Display P3 (amber) extends mostly toward pure green and red. Rec.2020 (green) spans 75.8% for HDR10/Dolby Vision TVs.</li>
                <li><strong>Why ACEScg (dashed purple) sits slightly outside:</strong> ACEScg uses <em>imaginary</em> primaries so that every real-world surface reflectance stays strictly positive inside the render pipeline while keeping matrix math numerically stable.</li>
                <li><strong>D65 Anchor:</strong> All four spaces share the D65 white point (x=0.3127, y=0.3290), so neutral grays have R = G = B in all four spaces.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'gfx-c1-xyz-worked',
          title: 'Worked Example: Converting XYZ to Chromaticity & Converting Gamuts',
          subtitle: 'Hand-computing (x, y) from a tristimulus reading and mapping a pixel from sRGB to Rec.2020.',
          tag: 'Worked Example',
          takeaway: 'Always multiply RGB by the gamut-conversion 3×3 matrix in LINEAR space — never copy raw sRGB bytes into a P3 or Rec.2020 buffer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box">
                <div className="panel-box-title">Step 1: Project a Tristimulus Sample to (x, y, Y)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 6 }}>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula display tex={'(X, Y, Z) = (0.4124,\\; 0.2126,\\; 0.0193)'} />
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      This is linear sRGB pure Red (1, 0, 0) measured in CIE XYZ.
                    </div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula display tex={'S = X+Y+Z = 0.6443 \\implies x = \\frac{0.4124}{0.6443} = 0.640'} />
                    <MathFormula display tex={'y = \\frac{0.2126}{0.6443} = 0.330,\\quad Y = 0.2126'} />
                  </div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Step 2: Relative Luminance Weights Come Straight From XYZ Row Y!</div>
                <MathFormula display tex={'Y = 0.2126\\,R_{\\text{lin}} + 0.7152\\,G_{\\text{lin}} + 0.0722\\,B_{\\text{lin}}'} />
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Check the sum: 0.2126 + 0.7152 + 0.0722 = <strong>1.0000</strong>. Human eyes are ~10× more sensitive to green than blue! That is why naive <code>(R + G + B) / 3</code> grayscale shaders look catastrophically wrong.
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title">Step 3: Linear sRGB Pure Red Expressed Inside Display P3</div>
                <div style={{ fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  sRGB (1.000, 0.000, 0.000) &rarr; Display P3 (<strong>0.8225</strong>, 0.0332, 0.0171)
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                  Notice why untagged sRGB textures look oversaturated / &ldquo;radioactive&rdquo; on a P3 monitor: sending raw 1.0 to the wider P3 red LED shifts x from 0.640 to 0.680!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Every 3×3 matrix you see in graphics textbooks (<code>M_sRGB_to_XYZ</code>, <code>M_sRGB_to_ACEScg</code>) is built from the (x, y) corners of those triangles plus the D65 white point. Memorize the luminance trio <strong>(0.2126, 0.7152, 0.0722)</strong>—it works for linear Rec.709/sRGB, whereas Display P3 and Rec.2020 have different coefficients (Rec.2020: <code>0.2627, 0.6780, 0.0593</code>).
            </p>
          ),
        },
        {
          id: 'gfx-c1-gamuts-check',
          title: 'Concept Check: Working Color Spaces & Luminance',
          subtitle: 'Verify your intuition before moving to transfer functions.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You accidentally display an sRGB-encoded red UI button (R=255, G=0, B=0) directly on a Display P3 panel with NO color-space conversion. What happens visually?"
              options={[
                { id: 'a', label: 'It looks desaturated and slightly brownish.' },
                { id: 'b', label: 'It looks noticeably more saturated / neon red than intended.' },
                { id: 'c', label: 'It stays identical because both spaces share the D65 white point.' },
                { id: 'd', label: 'It shifts toward bright cyan due to negative matrix entries.' },
              ]}
              correctId="b"
              explanation="Sharing D65 only preserves neutral grays (R=G=B). Display P3's red primary (x=0.68, y=0.32) is much closer to the spectral edge than sRGB's red primary (x=0.64, y=0.33), so feeding raw (1,0,0) drives a wider, neon-like red."
            />
          ),
          notes: (
            <p>
              This is the #1 bug when porting desktop games or web canvases to MacBooks, iPhones, and OLED HDR displays. Always tag swapchain surfaces and asset spaces explicitly (e.g. <code>ColorSpace::sRGB</code> vs <code>DisplayP3</code>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'gamma-eotf-linear-blending',
      number: '1.1.2',
      title: 'Gamma / EOTF vs. Linear-Light Blending Bugs',
      depth: 'mechanism',
      summary:
        'Why 8-bit textures store perceptually curved values, how the piecewise sRGB EOTF works, and how skipping linearization ruins lighting, alpha edges, and mipmaps.',
      terms: ['EOTF', 'OETF', 'Gamma 2.2', 'sRGB Piecewise', 'Linear Workflow', 'Premultiplied Alpha'],
      slides: [
        {
          id: 'gfx-c1-eotf-primer',
          title: 'The Gamma Trap: Why 128 + 128 Looks Dark',
          subtitle: 'Human vision sees light logarithmically, so image files bend brightness before saving 8-bit bytes.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Never add, multiply, blur, or interpolate gamma-encoded pixel values — always decode with EOTF first, compute in linear space, and encode with OETF at the very end.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box" style={{ background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--danger)' }}>
                  The Everyday Bug
                </div>
                <div style={{ fontSize: 12.5, marginTop: 4 }}>
                  You blur a checkerboard of pure black (0) and pure white (255) pixels, expecting mid-gray. You average <code>(0 + 255) / 2 = 128</code> and write it to screen. On screen, the result is <strong>less than half as bright</strong> as the original checkerboard!
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">OETF (Opto-Electronic Transfer)</div>
                    <div style={{ fontSize: 12.5 }}>Camera/encoder curve: takes <strong>linear light</strong> and applies <code>~x^(1/2.2)</code> so dark shadows get extra 8-bit precision (fewer banding stripes).</div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">EOTF (Electro-Optical Transfer)</div>
                    <div style={{ fontSize: 12.5 }}>Display/decoder curve: takes the <strong>stored byte</strong> and applies <code>~v^2.2</code> to recover physical photons emitted by the monitor.</div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Historical accident turned genius compression:</strong> old CRT monitors naturally emitted light proportional to voltage<sup>2.2</sup>. Conveniently, human vision follows a roughly inverse power law (Weber–Fechner / Stevens). Encoding images with ~<code>1/2.2</code> cancels the CRT while dedicating half of our 256 byte codes to the darkest 21% of physical brightness.
            </p>
          ),
        },
        {
          id: 'gfx-c1-eotf-curve',
          title: 'Inside the Piecewise sRGB Curve',
          subtitle: 'Why sRGB has a tiny linear toe near black instead of a pure x^2.4 power function.',
          tag: 'Diagram',
          visual: <EotfCurveComparisonSvg />,
          notes: (
            <ol>
              <li><strong>Follow the blue curve at x = 0.50:</strong> halfway along the byte range produces only <strong>0.214</strong> linear photons. True half-brightness (0.500 linear) is actually stored around byte <strong>188/255</strong> (0.735 sRGB)!</li>
              <li><strong>The linear toe (v &le; 0.04045):</strong> A pure power curve <code>x^2.4</code> has infinite slope at 0, which explodes numerical precision when inverting. IEC 61966-2-1 splices a linear segment <code>v / 12.92</code> near zero so both EOTF and OETF stay bounded.</li>
              <li><strong>Rule of thumb:</strong> <code>pow(v, 2.2)</code> (amber dashed line) is close in the midrange, but deviates up to ~12% in deep shadows compared to exact sRGB.</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c1-blend-worked',
          title: 'Worked Example: 50/50 Blend of Pure Red & Pure Green',
          subtitle: 'Proving by hand why gamma-space compositing creates muddy brown fringes on fonts and UI.',
          tag: 'Worked Example',
          takeaway: 'Blending in sRGB space loses over 57% of physical luminance on pure red + green — turning bright yellow into dark olive brown.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Buggy: Blend in Gamma (sRGB)</div>
                <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                  R_enc = 0.5*1.0 + 0.5*0.0 = 0.50<br />
                  G_enc = 0.5*0.0 + 0.5*1.0 = 0.50<br />
                  Monitor emits (EOTF):<br />
                  R_lin = 0.214, G_lin = 0.214<br />
                  Luminance Y = 0.9278 * 0.214 = <strong>0.199</strong>
                </div>
                <div style={{ marginTop: 8, height: 28, borderRadius: 6, background: '#808000' }} />
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Result: #808000 (dark olive brown!)</div>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Correct: Blend in Linear Light</div>
                <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                  R_lin = 0.5*1.0 + 0.5*0.0 = 0.500<br />
                  G_lin = 0.5*0.0 + 0.5*1.0 = 0.500<br />
                  Luminance Y = 0.9278 * 0.500 = <strong>0.464</strong><br />
                  Encode back (OETF):<br />
                  R_enc = 0.735, G_enc = 0.735
                </div>
                <div style={{ marginTop: 8, height: 28, borderRadius: 6, background: '#bcbc00' }} />
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Result: #bcbc00 (vibrant physical yellow!)</div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look at the ratio: <code>0.199 / 0.464 = 0.429</code>. Blending in gamma space threw away <strong>57% of the photons</strong>! That exact dark dip also ruins anti-aliased thin text, alpha-tested foliage mipmaps (trees turn dark and disappear in the distance), and Gaussian bloom blurs.
            </p>
          ),
        },
        {
          id: 'gfx-c1-srgb-code',
          title: 'GPU Implementation: Hardware sRGB Samplers & Data Textures',
          subtitle: 'Zero-cost linear decoding via texture view formats — and the fatal mistake of tagging normal maps as sRGB.',
          tag: 'Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <CodeWalkthrough
                title="Exact sRGB Transfer & GPU Texture Rules"
                filename="color_transfer.c"
                language="c"
                code={SRGB_CODE}
                steps={[
                  {
                    title: 'Linear toe threshold 0.04045',
                    lines: [2, 5],
                    explanation: 'Decodes sRGB to linear light. The tiny linear branch guarantees a finite derivative at zero.',
                    tag: 'EOTF',
                  },
                  {
                    title: 'Inverse threshold 0.0031308',
                    lines: [7, 10],
                    explanation: 'Note that 0.04045 / 12.92 = 0.0031308, so both branches meet cleanly with zero discontinuity.',
                    tag: 'OETF',
                  },
                  {
                    title: 'Hardware _SRGB sampler ordering',
                    lines: [12, 15],
                    explanation: 'Using an _SRGB format tells the texture unit to decode BEFORE bilinear filtering — impossible to replicate correctly with manual pow() in the shader!',
                    tag: 'GPU',
                  },
                ]}
              />
              <Callout kind="pitfall" title="Classic Pipeline Bug: Normal & Roughness Maps Marked _SRGB">
                Non-color data textures (normal maps, roughness, metallic, AO, heightfields) are already linear math. Accidentally marking a flat normal map <code>(0.5, 0.5, 1.0)</code> as <code>_SRGB</code> bends it to <code>(0.214, 0.214, 1.0)</code>, violently tilting every normal on the mesh toward the bottom-left!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Always verify the texture format flag in asset pipelines (glTF mandates sRGB only for <code>baseColorTexture</code> and <code>emissiveTexture</code>; <code>metallicRoughness</code>, <code>normal</code>, and <code>occlusion</code> are strictly linear). Similarly, enable hardware <code>GL_FRAMEBUFFER_SRGB</code> / <code>_SRGB</code> swapchain views so hardware blends in linear space and encodes on write.
            </p>
          ),
        },
        {
          id: 'gfx-c1-gamma-check',
          title: 'Concept Check: Filtering Order',
          subtitle: 'Why manual shader pow(2.2) cannot fully replace hardware _SRGB textures.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your texture unit samples a non-sRGB RGBA8 albedo texture with bilinear filtering, and then your fragment shader runs pow(tex.rgb, 2.2). Why is this still subtly wrong?"
              options={[
                { id: 'a', label: 'The texture unit bilinearly averaged gamma-encoded texels before the shader linearized them.' },
                { id: 'b', label: 'pow(x, 2.2) overflows FP16 registers on desktop GPUs.' },
                { id: 'c', label: 'Hardware samplers only decode alpha channels, not RGB.' },
                { id: 'd', label: 'Mipmaps are always stored in linear float32 anyway.' },
              ]}
              correctId="a"
              explanation="Bilinear filtering happens inside the fixed-function TMU BEFORE your fragment shader sees the value. Hardware _SRGB format decodes each of the 4 texels individually to linear light first, then performs exact linear interpolation."
            />
          ),
          notes: (
            <p>
              The same rule holds for mipmap generation: if you generate mips in gamma space, every high-contrast texture darkens progressively as you move away from the camera.
            </p>
          ),
        },
      ],
    },
  ],
};
