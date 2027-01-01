import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function ColorSpacesDiagramSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of four color spaces: RGB cube, HSV cylinder, CIE Lab perceptual space, and YCbCr luma-chroma decomposition"
    >
      {/* RGB */}
      <rect x="16" y="18" width="175" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="103" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        RGB (Display Cube)
      </text>
      <rect x="48" y="56" width="110" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="103" y="81" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">
        R, G, B in [0, 255]
      </text>
      <text x="103" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Coupled luma + chroma
      </text>
      <text x="103" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        + Native GPU/sensor I/O
      </text>
      <text x="103" y="154" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        - Shadow shifts all 3 axes
      </text>
      <text x="103" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        - Non-uniform perception
      </text>

      {/* HSV */}
      <rect x="205" y="18" width="175" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="292" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        HSV (Cylindrical)
      </text>
      <ellipse cx="292" cy="84" rx="46" ry="24" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="292" y="81" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">
        H: angle, S: radius
      </text>
      <text x="292" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        V: brightness height
      </text>
      <text x="292" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        + Easy color thresholding
      </text>
      <text x="292" y="154" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        - Hue unstable near S=0
      </text>
      <text x="292" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        - Circular wrap at 0 / 360
      </text>

      {/* CIE Lab */}
      <rect x="394" y="18" width="182" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="485" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        CIE L*a*b* (Perceptual)
      </text>
      <rect x="424" y="56" width="122" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="485" y="79" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        L*: lightness [0..100]
      </text>
      <text x="485" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        a*: green-red, b*: blue-yel
      </text>
      <text x="485" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        + Delta E ~ human JND
      </text>
      <text x="485" y="154" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        + Device-independent (D65)
      </text>
      <text x="485" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        - Needs linear XYZ step
      </text>

      {/* YCbCr */}
      <rect x="590" y="18" width="174" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="677" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        YCbCr (Video / JPEG)
      </text>
      <rect x="616" y="56" width="122" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="677" y="79" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Y: Luma (full res)
      </text>
      <text x="677" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Cb, Cr: 4:2:0 subsampled
      </text>
      <text x="677" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        + 2x bandwidth savings
      </text>
      <text x="677" y="154" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        + Linear matrix from RGB
      </text>
      <text x="677" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        - BT.601 vs BT.709 mismatch
      </text>
    </svg>
  );
}

export const colorSpacesAndPerceptualDistanceTopic: Topic = {
  id: 'color-spaces-and-perceptual-distance',
  number: '1.2',
  title: 'Color Spaces & Perceptual Distance',
  summary:
    'Understand why RGB Euclidean distance fails perception, and compare HSV cylindrical separation, CIE Lab perceptual uniformity (Delta E), and YCbCr video compression.',
  status: 'ready',
  sections: [
    {
      id: 'why-rgb-fails-color-models',
      number: '1.2.1',
      title: 'Why RGB Fails & Four Core Color Models',
      depth: 'concept',
      summary:
        'Separate brightness from chromaticity so tracking, thresholding, compression, and color matching survive shadows and lighting shifts.',
      terms: ['RGB', 'HSV', 'CIE Lab', 'YCbCr', 'luminance', 'chromaticity', 'chroma subsampling'],
      slides: [
        {
          id: 'cv-ch1-color-vocab',
          title: 'The Illumination Coupling Trap in RGB (Vocabulary Primer)',
          subtitle: 'Why changing color representation solves half of classical tracking and segmentation bugs.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'RGB mixes brightness and hue in all three coordinates; HSV, CIE Lab, and YCbCr decouple intensity from color.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Tracking an Orange Cone Across Sun and Shadow
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In bright sun, a traffic cone measures <span className="mono">RGB = (240, 120, 40)</span>. As a cloud
                  passes overhead, intensity drops by 60%: the cone now reads <span className="mono">RGB = (96, 48, 16)</span>.
                  A naive RGB threshold box rejects the shaded cone—yet to human eyes, both pixels are unmistakably the
                  same orange!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Luma vs. Chroma Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Luminance / Luma (<span className="mono">Y</span> or <span className="mono">L*</span>):</strong> Perceived brightness from black to white.</li>
                      <li><strong>Chrominance / Chroma:</strong> Pure color information (hue &amp; vividness) independent of brightness.</li>
                      <li><strong>Perceptual Uniformity:</strong> Equal Euclidean steps in coordinate space produce equal human-perceived color differences.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Choosing the Right Space
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>HSV:</strong> Intuitive hue-angle thresholding for robotics markers.</li>
                      <li><strong>CIE L*a*b*:</strong> Measuring perceptual color distance <span className="mono">Delta E</span> in quality inspection.</li>
                      <li><strong>YCbCr:</strong> Decoders (JPEG, H.264/HEVC) exploit lower human spatial acuity for chroma.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In the cone example, scaling <span className="mono">(240, 120, 40)</span> by <span className="mono">0.4</span>{' '}
                preserves the ratios <span className="mono">R:G:B = 6:3:1</span>, so its <strong>Hue</strong> remains
                identical while only Value/Lightness drops.
              </p>
              <p>
                Crucially, RGB is <em>also</em> perceptually non-uniform (MacAdam ellipses): moving 15 units in green
                RGB looks subtle, while moving 15 units in blue-violet looks dramatic. That is why medical imaging, paint
                matching, and bilateral/superpixel segmentation convert to <strong>CIE L*a*b*</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-color-spaces-diagram',
          title: 'Comparing RGB, HSV, CIE L*a*b*, and YCbCr',
          subtitle: 'Geometric layout, strengths, and numerical hazards of the four foundational color representations.',
          tag: 'Visual Model',
          visual: <ColorSpacesDiagramSvg />,
          notes: (
            <>
              <p>
                Study the four cards above as a decision matrix:
              </p>
              <ul>
                <li><strong>RGB</strong> is hardware-native for cameras and GPUs, so keep tensors in RGB/normalized float for CNNs and ViTs unless doing color-invariant heuristics.</li>
                <li><strong>HSV</strong> isolates Hue on a 0–360° circle (0–179 in OpenCV uint8), but watch out for singularities: when <span className="mono">S = 0</span> or <span className="mono">V = 0</span>, Hue is arbitrary noise!</li>
                <li><strong>CIE L*a*b*</strong> orthogonalizes lightness <span className="mono">L*</span> from opponent axes <span className="mono">a*</span> (green–red) and <span className="mono">b*</span> (blue–yellow), matching human cone-opponent wiring.</li>
                <li><strong>YCbCr</strong> separates full-res luma <span className="mono">Y</span> from quarter-res <span className="mono">Cb, Cr</span> (4:2:0), cutting memory and video bitrate by 50%.</li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'color-transforms-and-delta-e',
      number: '1.2.2',
      title: 'Worked Color Conversions & CIE Lab Perceptual Distance',
      depth: 'mechanism',
      summary:
        'Compute HSV, YCbCr BT.601, and CIE Lab Delta E by hand, and spot YUV matrix mismatch bugs in video ingestion.',
      terms: ['Delta E', 'CIE XYZ', 'BT.601', 'BT.709', 'hue wrap-around'],
      slides: [
        {
          id: 'cv-ch1-worked-hsv-ycbcr',
          title: 'Worked Conversion: RGB (240, 120, 40) -> HSV & YCbCr',
          subtitle: 'Hand-calculating Hue, Saturation, Value and BT.601 Luma/Chroma on our sunlit traffic cone.',
          tag: 'Worked Example',
          takeaway: 'Scaling RGB uniformly scales V and Y proportionally while keeping H and normalized chroma invariant.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  RGB (240, 120, 40) -&gt; HSV
                </div>
                <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Normalize to [0, 1]: <span className="mono">r = 0.941, g = 0.471, b = 0.157</span>.
                  Let <span className="mono">C_max = r = 0.941</span>, <span className="mono">C_min = b = 0.157</span>,{' '}
                  <span className="mono">Delta = 0.784</span>.
                </p>
                <MathFormula
                  display
                  tex={String.raw`V = C_{\max} = 0.941,\quad S = \frac{\Delta}{C_{\max}} = \frac{0.784}{0.941} = 0.833`}
                />
                <MathFormula
                  display
                  tex={String.raw`H = 60^\circ \cdot \left(\frac{g - b}{\Delta} \bmod 6\right) = 60^\circ \cdot \frac{0.314}{0.784} = 24.0^\circ`}
                />
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.78rem', color: 'var(--ok)' }}>
                  Shaded cone (96, 48, 16): <span className="mono">V = 0.376</span>, yet <span className="mono">S = 0.833</span> and{' '}
                  <span className="mono">H = 24.0°</span> stay identical!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  RGB (240, 120, 40) -&gt; YCbCr (BT.601 Full)
                </div>
                <MathFormula
                  display
                  tex={String.raw`Y = 0.299 R + 0.587 G + 0.114 B`}
                />
                <MathFormula
                  display
                  tex={String.raw`Y = 0.299(240) + 0.587(120) + 0.114(40) = 146.8`}
                />
                <MathFormula
                  display
                  tex={String.raw`C_b = 128 + 0.564(B - Y) = 67.7,\quad C_r = 128 + 0.713(R - Y) = 194.5`}
                />
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Notice green carries 58.7% of human perceived luminance <span className="mono">Y</span>, while blue carries only 11.4%.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the algebra confirms our intuition: in HSV, a uniform shadow scales{' '}
                <span className="mono">C_max</span> and <span className="mono">Delta</span> by the exact same factor,
                so both ratios <span className="mono">S = Delta / C_max</span> and{' '}
                <span className="mono">H = 60° * (g - b) / Delta</span> cancel illumination completely!
              </p>
              <Callout kind="pitfall" title="BT.601 vs. BT.709 Matrix Mismatch in Video Pipelines">
                Standard-definition video (BT.601) uses weights <span className="mono">(0.299, 0.587, 0.114)</span>,
                while HD/4K video (BT.709) uses <span className="mono">(0.2126, 0.7152, 0.0722)</span>, plus TV-range
                [16..235] vs full-range [0..255]. Decoding HD YUV with BT.601 coefficients shifts skin tones and model
                calibration curves silently—a classic NVDEC/FFmpeg ingestion bug.
              </Callout>
            </>
          ),
        },
        {
          id: 'cv-ch1-cielab-delta-e',
          title: 'CIE L*a*b* Transform & Perceptual Distance (Delta E)',
          subtitle: 'Mapping device-independent CIE XYZ through a cube-root nonlinearity so Euclidean distance matches human Just-Noticeable Differences.',
          tag: 'Formalism',
          takeaway: 'Delta E_76 < 1.0 is imperceptible to the human eye; Delta E_2000 refines chroma/hue weighting in saturated blues and grays.',
          visual: (
            <Derivation
              title="Linear sRGB -> CIE XYZ -> CIE L*a*b* & Delta E"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Linearize sRGB -> CIE XYZ (D65 White Point)',
                  tex: String.raw`\begin{bmatrix} X \\ Y \\ Z \end{bmatrix} = M_{\text{sRGB}\to\text{XYZ}} \begin{bmatrix} R_{\text{lin}} \\ G_{\text{lin}} \\ B_{\text{lin}} \end{bmatrix},\quad (X_n, Y_n, Z_n) = (0.9505, 1.0000, 1.0890)`,
                  note: 'Must undo sRGB gamma first! (X_n, Y_n, Z_n) is the reference D65 daylight white point.',
                },
                {
                  label: '2. Cube-Root Compressive Nonlinearity',
                  tex: String.raw`f(t) = \begin{cases} t^{1/3} & t > (6/29)^3 \\ \frac{1}{3}(29/6)^2 t + \frac{4}{29} & \text{otherwise} \end{cases}`,
                  note: 'Approximates human cone-response compression while staying C^1 smooth near black (t -> 0).',
                },
                {
                  label: '3. Opponent Coordinates L*, a*, b*',
                  tex: String.raw`L^* = 116 f(Y/Y_n) - 16,\quad a^* = 500\big(f(X/X_n) - f(Y/Y_n)\big),\quad b^* = 200\big(f(Y/Y_n) - f(Z/Z_n)\big)`,
                  note: 'L* in [0,100] encodes lightness; a* opposes red (+a*) vs green (-a*); b* opposes yellow (+b*) vs blue (-b*).',
                },
                {
                  label: '4. Perceptual Color Distance (Delta E_76)',
                  tex: String.raw`\Delta E_{ab}^* = \sqrt{(\Delta L^*)^2 + (\Delta a^*)^2 + (\Delta b^*)^2}`,
                  note: 'Delta E < 1.0: imperceptible. Delta E in [2, 10]: noticeable at a glance. Delta E_2000 adds rotation/scaling terms for saturated hues.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why step 1 requires <strong>linear sRGB</strong> before multiplying by{' '}
                <span className="mono">M_sRGB-&gt;XYZ</span>: CIE XYZ is a physically additive tristimulus space matching
                human cone spectral sensitivities. Once in <span className="mono">L*a*b*</span>, algorithms like SLIC
                superpixels and industrial defect color-matching can safely use 3D Euclidean distance{' '}
                <span className="mono">Delta E</span>.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-check-colorspace',
          title: 'Predict -> Observe -> Explain: Selecting a Color Space',
          subtitle: 'Identify why Hue thresholding breaks on white/black pixels and why Lab solves perceptual clustering.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You are thresholding red stop signs in HSV under overcast daylight, and suddenly white clouds and black asphalt shadows leak into your mask despite strict Hue bounds. What caused this?"
              scenario="OpenCV HSV: H in [0, 10] union [170, 179], but S_min and V_min were left at 0"
              options={[
                { id: 'a', label: 'Chroma subsampling blurred red pixels into white', detail: '4:2:0 JPEG compression' },
                { id: 'b', label: 'When S or V is near zero, sensor noise makes Hue H jump wildly across [0, 360°)', detail: 'Hue singularity along the gray axis' },
                { id: 'c', label: 'BT.709 uses different Hue angles than BT.601', detail: 'Matrix mismatch' },
                { id: 'd', label: 'Red wraps around at 180° in CIE Lab', detail: 'Lab opponent confusion' },
              ]}
              correctId="b"
              explanation="Along the achromatic gray axis (R ≈ G ≈ B), C_max - C_min is near zero. Tiny 1-bit sensor noise in R, G, or B causes (g - b)/Delta to swing randomly across every Hue angle—including red! Always threshold minimum S and V alongside Hue."
            />
          ),
          notes: (
            <>
              <p>
                Every engineer who implements HSV color tracking hits this singularity within the first hour. Adding{' '}
                <span className="mono">S &gt; 60</span> and <span className="mono">V &gt; 40</span> filters out
                achromatic grays and shadows immediately.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
