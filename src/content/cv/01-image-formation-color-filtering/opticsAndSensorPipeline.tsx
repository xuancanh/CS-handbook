import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function ThinLensPipelineSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Thin lens projection onto a CMOS photodiode array with Bayer RGGB color filter array and ISP pipeline"
    >
      <defs>
        <marker id="cvRay" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="cvFlow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Optical Axis */}
      <line x1="25" y1="115" x2="430" y2="115" stroke="var(--border-strong)" strokeDasharray="4 4" strokeWidth="1.2" />

      {/* 3D Object Arrow */}
      <line x1="65" y1="115" x2="65" y2="48" stroke="var(--ok)" strokeWidth="3" />
      <polygon points="65,40 59,52 71,52" fill="var(--ok)" />
      <text x="65" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Object (d_o)
      </text>

      {/* Thin Lens */}
      <ellipse cx="215" cy="115" rx="11" ry="68" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="215" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Lens (f, f/#)
      </text>

      {/* Light Rays */}
      <line x1="65" y1="45" x2="215" y2="115" stroke="var(--warn)" strokeWidth="1.6" />
      <line x1="215" y1="115" x2="355" y2="178" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#cvRay)" />
      <line x1="65" y1="45" x2="215" y2="45" stroke="var(--warn)" strokeWidth="1.6" />
      <line x1="215" y1="45" x2="355" y2="178" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#cvRay)" />

      {/* Focal point marker */}
      <circle cx="288" cy="115" r="3.5" fill="var(--accent)" />
      <text x="288" y="103" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        F (f)
      </text>

      {/* CMOS Sensor Plane */}
      <rect x="357" y="55" width="16" height="135" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="365" y="44" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        CMOS (d_i)
      </text>
      <text x="305" y="205" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        1/f = 1/d_o + 1/d_i
      </text>

      {/* Bayer CFA + ISP Stage Boxes */}
      <line x1="378" y1="120" x2="424" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cvFlow)" />

      <rect x="430" y="34" width="145" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="502" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Bayer RGGB CFA
      </text>
      <text x="502" y="74" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        1 photo-value / pixel
      </text>
      <text x="502" y="91" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        12–14 bit Linear RAW
      </text>

      <line x1="575" y1="70" x2="608" y2="70" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cvFlow)" />

      <rect x="614" y="34" width="146" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="687" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        ISP Pipeline
      </text>
      <text x="687" y="74" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Demosaic + AWB + CCM
      </text>
      <text x="687" y="91" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Tone Map + Gamma 2.2
      </text>

      <rect x="430" y="130" width="330" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="595" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Display-Referred sRGB Output (8-bit uint8)
      </text>
      <text x="595" y="171" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Non-linear perceptual encoding: shadow bits boosted, highlights compressed
      </text>
      <text x="595" y="188" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        I_sRGB ≈ (I_linear)^(1 / 2.2)
      </text>
    </svg>
  );
}

function BayerPatternSvg() {
  const cells = [
    { r: 0, c: 0, ch: 'R', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
    { r: 0, c: 1, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 0, c: 2, ch: 'R', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
    { r: 0, c: 3, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 1, c: 0, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 1, c: 1, ch: 'B', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
    { r: 1, c: 2, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 1, c: 3, ch: 'B', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
    { r: 2, c: 0, ch: 'R', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
    { r: 2, c: 1, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 2, c: 2, ch: 'R', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
    { r: 2, c: 3, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 3, c: 0, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 3, c: 1, ch: 'B', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
    { r: 3, c: 2, ch: 'G', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    { r: 3, c: 3, ch: 'B', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
  ];

  return (
    <svg
      viewBox="0 0 720 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 720, margin: '0 auto' }}
      role="img"
      aria-label="4x4 Bayer RGGB Color Filter Array mosaic showing 50 percent Green, 25 percent Red, and 25 percent Blue pixels"
    >
      <text x="115" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        4x4 Bayer RGGB Sensor Mosaic
      </text>
      {cells.map((cell) => {
        const x = 35 + cell.c * 40;
        const y = 30 + cell.r * 36;
        return (
          <g key={`${cell.r}-${cell.c}`}>
            <rect
              x={x}
              y={y}
              width="38"
              height="34"
              rx="4"
              fill={cell.bg}
              stroke={cell.r === 1 && cell.c === 1 ? 'var(--text)' : 'var(--border-strong)'}
              strokeWidth={cell.r === 1 && cell.c === 1 ? 2.2 : 1}
            />
            <text x={x + 19} y={y + 21} textAnchor="middle" fontSize="12" fontWeight="700" fill={cell.fg}>
              {cell.ch}({cell.r},{cell.c})
            </text>
          </g>
        );
      })}

      {/* Demosaic Explanation Box */}
      <rect x="235" y="30" width="455" height="142" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="253" y="54" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Reconstructing Missing Channels at Center Pixel B(1,1)
      </text>
      <text x="253" y="76" fontSize="10.5" fill="var(--text-secondary)">
        1. Measured directly: B(1,1) from the blue photodiode at (1,1).
      </text>
      <text x="253" y="97" fontSize="10.5" fill="var(--ok)">
        2. Bilinear Green: G_hat(1,1) = (G(0,1) + G(2,1) + G(1,0) + G(1,2)) / 4
      </text>
      <text x="253" y="118" fontSize="10.5" fill="var(--danger)">
        3. Bilinear Red: R_hat(1,1) = (R(0,0) + R(0,2) + R(2,0) + R(2,2)) / 4
      </text>
      <text x="253" y="143" fontSize="10" fill="var(--text-muted)">
        Bilinear interpolation blurs sharp edges (&rarr; color zippering). Edge-directed methods
      </text>
      <text x="253" y="159" fontSize="10" fill="var(--text-muted)">
        (Malvar-He-Cutler) check horizontal vs vertical gradients before interpolating.
      </text>
    </svg>
  );
}

export const opticsAndSensorPipelineTopic: Topic = {
  id: 'optics-and-sensor-pipeline',
  number: '1.1',
  title: 'Light, Lenses, CMOS Bayer & Gamma',
  summary:
    'Trace how 3D scene radiance passes through a thin lens onto a CMOS photodiode array, why Bayer RGGB demosaicing is needed, and how HDR fusion and gamma encoding shape pixel intensities.',
  status: 'ready',
  sections: [
    {
      id: 'light-lenses-cmos-formation',
      number: '1.1.1',
      title: 'From Photons to Pixels: Optics & CMOS Sensors',
      depth: 'concept',
      summary:
        'Understand thin-lens focusing, aperture f-number trade-offs, and how CMOS photosites convert photons into linear digital RAW counts.',
      terms: [
        'irradiance',
        'thin-lens equation',
        'focal length',
        'f-number',
        'depth of field',
        'CMOS photodiode',
        'ADC',
      ],
      slides: [
        {
          id: 'cv-ch1-motivating-vocab',
          title: 'Why Cameras Are Physical Sensors, Not Pixel Arrays (Vocabulary)',
          subtitle: 'Computer vision begins with optics and silicon physics: every pixel number reflects scene radiance, lens geometry, and sensor noise.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'A digital pixel is not a pure color sample; it is an integrated photon count shaped by aperture, exposure time, lens focus, and silicon analog-to-digital gain.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Why Did the Nighttime Autonomous Camera Miss a Dark Curb?
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Two cameras look at the same poorly lit crosswalk. Camera A captures crisp curb edges at 30 fps;
                  Camera B produces motion-blurred, noisy mush. Both output a <span className="mono">1920x1080</span>{' '}
                  matrix of integers, yet their downstream detectors behave completely differently because image quality
                  is governed by physical optics and CMOS photon statistics before any algorithm runs.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Optics Vocabulary (Plain English)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Radiance (<span className="mono">L</span>):</strong> Light power traveling along a 3D ray from a surface point toward the lens.</li>
                      <li><strong>Focal Length (<span className="mono">f</span>):</strong> Distance (mm) from lens optical center to where parallel rays converge.</li>
                      <li><strong>Aperture &amp; f-number (<span className="mono">N = f/D</span>):</strong> Opening diameter <span className="mono">D</span>; smaller <span className="mono">N</span> lets in more light (<span className="mono">1/N^2</span>) but narrows depth of field.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Sensor Silicon Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>CMOS Photodiode:</strong> Microscopic silicon bucket collecting photoelectrons during exposure time <span className="mono">t_exp</span>.</li>
                      <li><strong>Full-Well Capacity:</strong> Max electrons a pixel holds before saturating (clipping highlights to 255).</li>
                      <li><strong>Shot Noise &amp; Read Noise:</strong> Photon arrival follows Poisson variance (<span className="mono">sqrt(K)</span>); readout electronics add Gaussian floor noise.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every computer vision textbook eventually simplifies a camera to a geometric matrix, yet real-world CV
                failures almost always start in <strong>radiometry and silicon</strong>. Why? Because a pixel value is
                proportional to the number of photons captured during the shutter window <span className="mono">t_exp</span>{' '}
                through aperture area <span className="mono">pi (D/2)^2</span>.
              </p>
              <p>
                Open the aperture wide (low f-number like <span className="mono">f/1.4</span>) and you capture 4x more
                photons than <span className="mono">f/2.8</span>, boosting low-light signal-to-noise ratio—but objects
                away from the focal plane blur into a wide <strong>circle of confusion</strong>. Stop the aperture down
                to <span className="mono">f/11</span> for deep focus and photon counts plunge, forcing higher sensor gain
                (ISO) that amplifies electronic read noise.
              </p>
              <Callout kind="invariant" title="Zero-Prior Mental Model">
                No prior optics course is assumed here: remember only that a lens bends rays from a 3D point onto one
                sensor point, and each CMOS pixel simply counts electrons linearly until an analog-to-digital converter
                (ADC) turns charge into a 12-to-14-bit integer.
              </Callout>
            </>
          ),
        },
        {
          id: 'cv-ch1-lens-diagram',
          title: 'Thin-Lens Focusing & The End-to-End Camera Pipeline',
          subtitle: 'Tracing photons from 3D object distance through the thin lens, Bayer filter mosaic, and ISP stages.',
          tag: 'Visual Model',
          fragments: 2,
          takeaway: 'Only points satisfying 1/f = 1/d_o + 1/d_i focus sharply on the CMOS plane; the ISP converts linear RAW mosaics into display sRGB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ThinLensPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Optical Stage (Analog Light)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Rays from object distance <span className="mono">d_o</span> refract through the lens of focal length{' '}
                      <span className="mono">f</span> and converge at image plane distance <span className="mono">d_i</span>.
                      When <span className="mono">d_o &gt;&gt; f</span>, <span className="mono">d_i</span> approaches{' '}
                      <span className="mono">f</span> (the pinhole approximation used in Chapter 3).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Silicon &amp; ISP Stage (Digital Pixels)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Each CMOS photodiode sits beneath a single color filter (R, G, or B). The Image Signal Processor
                      (ISP) demosaics missing colors, applies white balance and color matrixing, and compresses linear
                      12-bit light into 8-bit non-linear sRGB.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram left-to-right: light leaving the green arrow at distance{' '}
                <span className="mono">d_o</span> passes through the lens (blue) and converges inverted onto the purple
                CMOS sensor plane at distance <span className="mono">d_i</span>.
              </p>
              <p>
                Notice the sharp divide at the CMOS plane. To the left of the sensor, physics is continuous and linear:
                doubling scene light doubles photon arrivals. To the right, the camera&rsquo;s{' '}
                <strong>ISP (Image Signal Processor)</strong> turns raw mosaicked counts into human-pleasing sRGB
                images—a heavily nonlinear pipeline that changes brightness, contrast, and color saturation.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-lens-worked-example',
          title: 'Worked Numerical Example: Thin Lens, Magnification & Exposure',
          subtitle: 'Hand-calculating focus distance, object pixel height, and photon count scaling across f-stops.',
          tag: 'Worked Example',
          takeaway: 'Doubling the f-number (e.g., f/2 to f/4) halves aperture diameter and cuts light per pixel by 4x.',
          visual: (
            <div className="panel-box">
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.55rem' }}>
                Problem: A 50 mm lens images a 1.8 m tall pedestrian standing 10 m away on a 36 mm × 24 mm (6000 × 4000 px) sensor.
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Step 1 &amp; 2: Image Distance &amp; Pixel Height
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\frac{1}{d_i} = \frac{1}{50\text{ mm}} - \frac{1}{10{,}000\text{ mm}} = 0.0199 \implies d_i = 50.25\text{ mm}`}
                  />
                  <MathFormula
                    display
                    tex={String.raw`h_i = h_o \cdot \frac{d_i}{d_o} = 1800 \cdot \frac{50.25}{10{,}000} = 9.045\text{ mm}`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Pixel pitch = <span className="mono">24 mm / 4000 px = 6 um/px</span>, so pedestrian height ={' '}
                    <strong className="mono">9.045 / 0.006 = 1508 px</strong>.
                  </p>
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Step 3: Exposure Scaling (f/2.0 vs. f/4.0)
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`D = \frac{f}{N},\quad \text{Irradiance } E \propto \left(\frac{D}{f}\right)^2 = \frac{1}{N^2}`}
                  />
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    At <span className="mono">f/2.0</span>, <span className="mono">D = 25 mm</span>. Stepping to{' '}
                    <span className="mono">f/4.0</span> shrinks <span className="mono">D</span> to <span className="mono">12.5 mm</span>{' '}
                    (area drops by <span className="mono">4x</span>). To keep identical photon counts, shutter speed must
                    slow down by <span className="mono">4x</span> (e.g., <span className="mono">1/400 s</span> to{' '}
                    <span className="mono">1/100 s</span>).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through those three numbers: at 10 meters away, a <span className="mono">50 mm</span> lens focuses
                at <span className="mono">50.25 mm</span>—only <span className="mono">0.25 mm</span> past its infinity
                focal length! That explains why distant street scenes can safely use the fixed focal-length pinhole model
                in later chapters.
              </p>
              <p>
                Also note the inverse-square aperture rule: <span className="mono">1/N^2</span> means each full photographic
                &ldquo;f-stop&rdquo; multiplies f-number by <span className="mono">sqrt(2) ≈ 1.414</span>{' '}
                (1.4, 2, 2.8, 4, 5.6, 8) to halve or double the collected photon area.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bayer-demosaicing-hdr-gamma',
      number: '1.1.2',
      title: 'Bayer RGGB Demosaicing, HDR & Gamma Non-Linearity',
      depth: 'mechanism',
      summary:
        'Interpolate missing color channels from a Bayer CFA mosaic, fuse multi-exposure HDR radiance maps, and undo sRGB gamma encoding before linear processing.',
      terms: ['Bayer filter', 'demosaicing', 'color moire', 'HDR', 'tone mapping', 'gamma encoding', 'sRGB'],
      slides: [
        {
          id: 'cv-ch1-bayer-demosaic',
          title: 'Bayer RGGB Color Filter Array & Demosaicing Math',
          subtitle: 'Standard CMOS sensors measure only one color per pixel; 2/3 of the RGB cube must be interpolated.',
          tag: 'Mechanism',
          takeaway: 'Human luminance sensitivity peaks in green, so RGGB dedicates 50% of photosites to G and 25% each to R and B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BayerPatternSvg />
              <div className="panel-box">
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Worked Bilinear vs. Edge-Directed Demosaicing Example
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose <span className="mono">G(0,1)=180, G(2,1)=180</span> (bright vertical bar) and{' '}
                  <span className="mono">G(1,0)=20, G(1,2)=20</span> (dark left/right walls). Blind bilinear averaging
                  predicts <span className="mono">G_hat(1,1) = (180+180+20+20)/4 = 100</span>—destroying the vertical line!
                  Edge-directed demosaicing compares <span className="mono">|G(0,1)-G(2,1)| = 0</span> vs.{' '}
                  <span className="mono">|G(1,0)-G(1,2)|</span> or second-order color gradients (Malvar–He–Cutler),
                  interpolating along the smooth vertical axis to recover <span className="mono">180</span>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why don&rsquo;t standard cameras stack three RGB photodiodes on every pixel? Because filtering and
                separating wavelengths vertically (like Foveon sensors or 3-CCD broadcast prisms) is expensive and cuts
                photon efficiency. Bryce Bayer&rsquo;s 1976 mosaic matches human vision: our rod/cone luminance system
                relies heavily on green wavelengths (~555 nm), so sampling Green on a checkerboard (50% of pixels)
                maximizes perceived spatial sharpness.
              </p>
              <Callout kind="pitfall" title="Color Moire & Zipper Artifacts">
                When a scene contains fine high-frequency stripes (like a brick wall or pinstripe shirt) near the sensor
                Nyquist limit, the R, G, and B sub-lattices alias differently, creating rainbow bands called{' '}
                <strong>color moire</strong>. Optical low-pass (anti-aliasing) filters blur slightly above Nyquist to
                suppress it.
              </Callout>
            </>
          ),
        },
        {
          id: 'cv-ch1-hdr-gamma',
          title: 'HDR Radiance Fusion & sRGB Gamma Non-Linearity',
          subtitle: 'Why displays apply a ~2.2 power law and why linear computer vision math breaks on gamma-compressed pixels.',
          tag: 'Formalism',
          takeaway: 'Gamma encoding allocates more 8-bit codewords to dark shadows where human vision is Weber-Fechner sensitive, but breaks linear blending and radiometry.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Linear Radiance -> HDR Merging -> sRGB Gamma Transfer"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Camera Response & Saturation',
                    tex: String.raw`Z_{i,j} = f_{\text{CRF}}\!\left(E_i \cdot \Delta t_j\right) \in [0, 255]`,
                    note: 'Scene irradiance E_i multiplied by shutter time Delta t_j maps through Camera Response Function f_CRF; short exposures preserve bright highlights while long exposures lift dark shadows.',
                  },
                  {
                    label: '2. Debevec–Malik Weighted HDR Fusion',
                    tex: String.raw`\ln E_i = \frac{\sum_{j=1}^{P} w(Z_{i,j})\left(\ln f_{\text{CRF}}^{-1}(Z_{i,j}) - \ln \Delta t_j\right)}{\sum_{j=1}^{P} w(Z_{i,j})}`,
                    note: 'Hat-shaped weight w(Z) downweights near-0 read noise and near-255 clipped pixels, fusing bracketed frames into floating-point linear radiance.',
                  },
                  {
                    label: '3. IEC 61966-2-1 sRGB Gamma Encoding',
                    tex: String.raw`V_{\text{sRGB}} = \begin{cases} 12.92\, L & L \le 0.0031308 \\ 1.055\, L^{1/2.4} - 0.055 & L > 0.0031308 \end{cases}`,
                    note: 'Compresses linear light L in [0,1] into perceptual sRGB (effective gamma ~ 2.2). Notice L=0.18 (18% middle gray) maps to V_sRGB ~ 0.46 (codeword 118/255)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Human brightness perception follows a compressive power/log curve (Weber&rsquo;s law): we easily spot a
                jump from 1% to 2% light, whereas 90% to 91% looks identical. If you stored linear light directly in 8
                bits (0–255), shadows would show ugly contour banding while bright regions wasted codewords.
              </p>
              <p>
                Encoding with <span className="mono">gamma ≈ 1/2.2</span> solves bit efficiency for JPEG/PNG display,
                but creates a notorious CV bug: <strong>alpha-blending, blur, or optical-flow brightness constancy
                applied directly to gamma-encoded uint8 images produces dark halos and biased gradients</strong> unless
                linearized first!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-check-gamma',
          title: 'Predict -> Observe -> Explain: Linear Blending vs. Gamma Space',
          subtitle: 'Check what happens when averaging pure black and pure white in sRGB vs. linear radiance.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You alpha-blend (50% / 50%) a linear black pixel (0.0) and a linear white pixel (1.0) in gamma-encoded 8-bit sRGB (0 and 255 -> 128), then display it on a standard gamma=2.2 monitor. Roughly how much physical light does the monitor emit?"
              scenario="V_avg = (0 + 255) / 2 = 128 -> normalized V = 0.502; Monitor emits L = V^2.2"
              options={[
                { id: 'a', label: 'About 22% physical light (too dark!)', detail: '0.502^2.2 ≈ 0.219 instead of 0.50' },
                { id: 'b', label: 'Exactly 50% physical light', detail: 'Linearity commutes with gamma power' },
                { id: 'c', label: 'About 73% physical light (too bright!)', detail: '0.502^(1/2.2) ≈ 0.731' },
                { id: 'd', label: '0% physical light due to clipping', detail: 'Integer division truncates to zero' },
              ]}
              correctId="a"
              explanation="Because the display applies L = V^2.2, averaging V = 0.5 in gamma space emits 0.5^2.2 ≈ 0.22 (only 22% of white radiance instead of 50%). To get true 50% light, linearize first (0.5 -> V = 0.5^(1/2.2) ≈ 0.73, or 186/255)."
            />
          ),
          notes: (
            <>
              <p>
                This exact bug plagued early image pyramids, mipmap generation, and neural data-augmentation pipelines:
                downsampling high-contrast black-and-white checkerboards in sRGB shifts their apparent brightness toward
                dark gray.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'isp-internals-and-production',
      number: '1.1.3',
      title: 'ISP State Trace & RAW vs. sRGB in Production CV',
      depth: 'internals',
      summary:
        'Trace a sensor frame through the hardware ISP pipeline and recognize when autonomous perception pipelines must bypass tone-mapping for 12-bit RAW.',
      terms: ['ISP', 'black level subtraction', 'AWB', 'color correction matrix', 'tone mapping'],
      slides: [
        {
          id: 'cv-ch1-isp-trace',
          title: 'Inside the Hardware ISP: RAW Bayer to YUV/sRGB Frame',
          subtitle: 'Step through how an automotive or smartphone ISP transforms raw 12-bit ADC integers into an 8-bit frame.',
          tag: 'Internals',
          visual: (
            <StateTrace
              title="Hardware ISP Pipeline Trace (Single RGGB Frame)"
              columns={['ISP Stage', 'Signal Domain / Bit Depth', 'Transition']}
              steps={[
                {
                  label: 'Sensor ADC',
                  summary: 'CMOS photodiode voltages quantized to 12-bit linear RGGB mosaic (0..4095) with dark current offset.',
                  status: 'normal',
                  state: {
                    Format: '12-bit RGGB Bayer',
                    'Sample R(0,0)': '564 (includes 64 black offset)',
                    Domain: 'Linear photon counts + dark bias',
                  },
                },
                {
                  label: 'BLC + Lens Shading',
                  summary: 'Subtract dark black level (64) and boost corner pixels to undo lens cos^4(theta) vignetting.',
                  status: 'normal',
                  state: {
                    Format: '12-bit Linear RGGB',
                    'Sample R(0,0)': '500 * 1.12 (corner gain) = 560',
                    Domain: 'Zero-referenced linear irradiance',
                  },
                },
                {
                  label: 'Demosaic + AWB',
                  summary: 'Reconstruct full (R,G,B) per pixel and scale R, B gains so neutral gray cards satisfy R = G = B.',
                  status: 'normal',
                  state: {
                    Format: '16-bit Linear RGB',
                    'Sample (R,G,B)': '(560*1.45, 720, 410*1.80) = (812, 720, 738)',
                    Domain: 'White-balanced sensor RGB',
                  },
                },
                {
                  label: 'CCM + Tone Map + Gamma',
                  summary: '3x3 Color Correction Matrix converts sensor RGB to CIE/sRGB primaries; S-curve + gamma 2.2 quantizes to 8 bits.',
                  status: 'ok',
                  state: {
                    Format: '8-bit sRGB / NV12 YUV',
                    'Sample (R,G,B)': '(162, 148, 151) uint8',
                    Domain: 'Non-linear display-referred',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how much happens before <span className="mono">cv2.imread</span> ever sees a frame. Each stage
                is tuned for human aesthetics unless configured for machine vision.
              </p>
              <Callout kind="production" title="Staff Engineering Triage: RAW-to-Model vs. ISP-to-Model">
                In autonomous driving and industrial inspection, consumer ISP auto-exposure and local tone mapping can
                suddenly brighten dark tunnels or clip brake lights differently between frames—causing temporal flicker
                in object detectors. Production perception stacks lock exposure/AWB or feed linear 12-bit/16-bit RAW
                (or learned RAW-ISP modules) directly into the backbone, reserving sRGB only for human debugging.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
