import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { ConvKernelBilateralLab } from './labs/ConvKernelBilateralLab';

function PyramidsDiagramSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian Pyramid downsampling and Laplacian Pyramid band-pass residual reconstruction"
    >
      <defs>
        <marker id="pyrArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pyrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Gaussian Pyramid Column */}
      <text x="150" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Gaussian Pyramid (Low-Pass)
      </text>

      <rect x="40" y="36" width="220" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="150" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        G0: W x H (Full Resolution)
      </text>

      <line x1="150" y1="76" x2="150" y2="96" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#pyrArrow)" />
      <text x="220" y="90" fontSize="9.5" fill="var(--text-muted)">Blur + Downsample 2x</text>

      <rect x="75" y="100" width="150" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="150" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        G1: W/2 x H/2
      </text>

      <line x1="150" y1="136" x2="150" y2="154" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#pyrArrow)" />

      <rect x="102" y="158" width="96" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="150" y="179" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        G2: W/4 x H/4
      </text>

      {/* Subtraction Arrows to Laplacian */}
      <path d="M 260 56 L 385 56" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pyrOk)" />
      <path d="M 225 118 L 315 118 L 315 72 L 385 72" fill="none" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#pyrOk)" />
      <text x="322" y="47" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-secondary)">
        G0 - Expand(G1)
      </text>

      <path d="M 225 124 L 415 124" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pyrOk)" />
      <path d="M 198 175 L 330 175 L 330 136 L 415 136" fill="none" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#pyrOk)" />
      <text x="345" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-secondary)">
        G1 - Expand(G2)
      </text>

      {/* Laplacian Pyramid Column */}
      <text x="560" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Laplacian Pyramid (Band-Pass Residuals)
      </text>

      <rect x="392" y="38" width="335" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="560" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        L0 = G0 - Expand(G1) : Fine Edges
      </text>
      <text x="560" y="73" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Total storage across all levels &lt;= 4/3 * W * H
      </text>

      <rect x="422" y="102" width="275" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="560" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        L1 = G1 - Expand(G2) : Medium Band
      </text>

      <rect x="455" y="158" width="210" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="560" y="179" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        L2 = G2 (Base Residual)
      </text>
    </svg>
  );
}

const PYRAMID_CODE = `import numpy as np

def convolve_separable(img: np.ndarray, k1d: np.ndarray) -> np.ndarray:
    pad = len(k1d) // 2
    padded = np.pad(img, ((0, 0), (pad, pad)), mode="reflect")
    horiz = sum(k1d[i] * padded[:, i : i + img.shape[1]] for i in range(len(k1d)))
    padded_v = np.pad(horiz, ((pad, pad), (0, 0)), mode="reflect")
    return sum(k1d[i] * padded_v[i : i + img.shape[0], :] for i in range(len(k1d)))

def laplacian_blend(img_a: np.ndarray, img_b: np.ndarray, mask: np.ndarray, levels: int = 4):
    k = np.array([1, 4, 6, 4, 1], dtype=np.float32) / 16.0
    gp_a, gp_b, gp_m = [img_a], [img_b], [mask]
    for _ in range(levels):
        gp_a.append(convolve_separable(gp_a[-1], k)[::2, ::2])
        gp_b.append(convolve_separable(gp_b[-1], k)[::2, ::2])
        gp_m.append(convolve_separable(gp_m[-1], k)[::2, ::2])
    out = gp_a[-1] * gp_m[-1] + gp_b[-1] * (1.0 - gp_m[-1])
    for lvl in range(levels - 1, -1, -1):
        up_a = upsample_2x(gp_a[lvl + 1], k, gp_a[lvl].shape)
        up_b = upsample_2x(gp_b[lvl + 1], k, gp_b[lvl].shape)
        lap_a, lap_b = gp_a[lvl] - up_a, gp_b[lvl] - up_b
        out = upsample_2x(out, k, gp_a[lvl].shape) + (lap_a * gp_m[lvl] + lap_b * (1.0 - gp_m[lvl]))
    return out`;

export const convolutionPyramidsBilateralTopic: Topic = {
  id: 'convolution-pyramids-bilateral',
  number: '1.3',
  title: 'Convolution, Pyramids & Bilateral Filtering',
  summary:
    'Compute 2D discrete convolution and Sobel/Laplacian/Gaussian kernels by hand, factor 2D filters into separable 1D passes, build Gaussian/Laplacian pyramids, and preserve edges with Bilateral Filtering.',
  status: 'ready',
  sections: [
    {
      id: 'discrete-2d-convolution-worked',
      number: '1.3.1',
      title: '2D Discrete Convolution & Worked 3x3 Matrix Calculation',
      depth: 'concept',
      summary:
        'Distinguish cross-correlation from convolution, handle boundaries cleanly, and compute a 3x3 Gaussian and Sobel output on a step edge by hand.',
      terms: ['2D convolution', 'cross-correlation', 'kernel', 'Gaussian filter', 'Sobel operator', 'Laplacian'],
      slides: [
        {
          id: 'cv-ch1-conv-vocab',
          title: 'Neighborhood Filtering: Smoothing vs. Derivative Kernels',
          subtitle: 'Every pixel becomes a weighted linear combination of its local window—turning raw intensities into noise-free blurs or sharp edge maps.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Correlation slides a kernel directly; convolution flips it 180 degrees. Symmetric kernels (Gaussian, Box, Laplacian) give identical results for both.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Isolating Object Boundaries Without Amplifying Sensor Noise
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Raw pixel differences like <span className="mono">I(x+1) - I(x)</span> turn tiny sensor noise into false
                  edges everywhere. Yet blurring too aggressively smears away the real boundary. How do we express both
                  smoothing and differentiation cleanly using small local matrices?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Correlation vs. Convolution
                    </div>
                    <MathFormula
                      display
                      tex={String.raw`(I \star K)(y,x) = \sum_{u=-k}^{k}\sum_{v=-k}^{k} I(y+u,\, x+v)\, K(u,v)`}
                    />
                    <MathFormula
                      display
                      tex={String.raw`(I * K)(y,x) = \sum_{u=-k}^{k}\sum_{v=-k}^{k} I(y-u,\, x-v)\, K(u,v)`}
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Top: cross-correlation (what deep-learning Conv2d computes!). Bottom: true mathematical convolution (flips kernel 180°, associative).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Core Filter Families
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Low-Pass (Gaussian):</strong> Weights sum to <span className="mono">1</span>; preserves flat brightness, attenuates high-frequency noise.</li>
                      <li><strong>1st Derivative (Sobel):</strong> Weights sum to <span className="mono">0</span>; smooths perpendicular to gradient while differentiating across it.</li>
                      <li><strong>2nd Derivative (Laplacian):</strong> Zero sum; measures curvature <span className="mono">I_xx + I_yy</span> cleanly around edges and blobs.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an essential invariance property: <strong>weights summing to 1</strong> preserve constant image regions
                (a flat 100 patch outputs 100), while <strong>weights summing to 0</strong> guarantee zero response on flat
                patches and fire only where intensity changes!
              </p>
              <p>
                Why does Sobel differ from simple finite differences <span className="mono">[-1, 0, 1]</span>? Because
                Sobel combines a <span className="mono">[1, 2, 1]^T</span> smoothing filter vertically with a{' '}
                <span className="mono">[-1, 0, 1]</span> difference horizontally, making its edge response far cleaner on
                noisy camera frames.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-worked-3x3-matrix',
          title: 'Worked 3x3 Matrix Calculation: Gaussian, Sobel Gx & Laplacian',
          subtitle: 'Compute exact pixel-by-pixel dot products on a 3x3 patch spanning a dark-to-bright vertical step edge.',
          tag: 'Worked Example',
          takeaway: 'At the edge boundary, Gaussian mixes dark and bright halves (90), Sobel Gx peaks strongly (+480), and Laplacian captures curvature (-240).',
          visual: (
            <div className="panel-box">
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>
                Input 3x3 Image Patch P (centered at an edge: left/middle cols = 20, right col = 140)
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--text)' }}>
                    1. Patch P &amp; Gaussian (1/16)
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`P = \begin{bmatrix} 20 & 20 & 140 \\ 20 & 20 & 140 \\ 20 & 20 & 140 \end{bmatrix}`}
                  />
                  <MathFormula
                    display
                    tex={String.raw`G = \frac{1}{16}\begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1 \end{bmatrix}`}
                  />
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Sum = <span className="mono">20(1+2+1 + 2+4+2) + 140(1+2+1) = 240 + 560 = 800</span>.<br />
                    Output = <strong className="mono">800 / 16 = 50.0</strong> (center lifted from 20 toward 140!).
                  </p>
                </div>

                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Sobel Horizontal Gx
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`K_x = \begin{bmatrix} -1 & 0 & +1 \\ -2 & 0 & +2 \\ -1 & 0 & +1 \end{bmatrix}`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Note: For correlation vs convolution, flipping <span className="mono">K_x</span> negates the sign.
                    Correlation at center:<br />
                    <span className="mono">-1(20)-2(20)-1(20) + 0 + 1(140)+2(140)+1(140)</span><br />
                    <span className="mono">= -80 + 560 = </span>
                    <strong className="mono">+480</strong> (strong positive right-facing gradient!).
                  </p>
                </div>

                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Discrete Laplacian
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`L = \begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Sum = <span className="mono">1(20) + 1(20) - 4(20) + 1(140) + 1(20)</span><br />
                    <span className="mono">= 20 + 20 - 80 + 140 + 20 = </span>
                    <strong className="mono">+120</strong>.<br />
                    On the bright side of the edge (center=140, left=20), Laplacian flips to <strong className="mono">-120</strong> (a zero-crossing!).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Work through every arithmetic term above yourself! Notice how Sobel <span className="mono">Gx</span> gives{' '}
                <span className="mono">+480</span> (scaled by 8 relative to the raw step <span className="mono">140 - 20 = 120</span>:
                specifically <span className="mono">4 * 120 = 480</span>, because the column weights sum to 4). Dividing
                Sobel by <span className="mono">8</span> normalizes it to units of intensity per pixel.
              </p>
              <p>
                Also watch boundary padding: at image border <span className="mono">x = 0</span>, zero-padding creates an
                artificial black frame that fires false Sobel edges around the entire image border—always use{' '}
                <strong>reflect / replicate padding</strong> (<span className="mono">BORDER_REFLECT_101</span>) for
                filtering.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'separable-kernels-and-pyramids',
      number: '1.3.2',
      title: 'Separable Kernels & Gaussian / Laplacian Pyramids',
      depth: 'mechanism',
      summary:
        'Factor rank-1 2D kernels into two 1D passes for massive speedups, and construct multi-scale Gaussian & Laplacian pyramids for seamless blending.',
      terms: ['separable filter', 'rank-1 matrix', 'Gaussian pyramid', 'Laplacian pyramid', 'multiresolution blending'],
      slides: [
        {
          id: 'cv-ch1-separability-derivation',
          title: 'Separable Convolution: Cutting O(k^2 HW) to O(2k HW)',
          subtitle: 'Any rank-1 2D kernel factors into a vertical 1D pass followed by a horizontal 1D pass with exact mathematical equivalence.',
          tag: 'Derivation',
          takeaway: 'For a 15x15 Gaussian blur, separability cuts multiply-adds from 225 per pixel down to 30—a 7.5x speedup with zero approximation.',
          visual: (
            <Derivation
              title="Separability of 2D Convolution via Outer-Product Factorization"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Rank-1 Kernel Outer Product',
                  tex: String.raw`K(u, v) = k_y(u)\, k_x(v), \quad \text{e.g., } G_{3\times 3} = \frac{1}{16}\begin{bmatrix}1\\2\\1\end{bmatrix}\begin{bmatrix}1 & 2 & 1\end{bmatrix}`,
                  note: 'Gaussian 2D exp(-(x^2+y^2)/2*sigma^2) splits naturally into exp(-y^2/2*sigma^2) * exp(-x^2/2*sigma^2); Sobel splits into [1,2,1]^T * [-1,0,1].',
                },
                {
                  label: '2. Factor the Double Sum',
                  tex: String.raw`(I * K)(y,x) = \sum_{u=-r}^{r} k_y(u) \underbrace{\left[\sum_{v=-r}^{r} k_x(v)\, I(y-u, x-v)\right]}_{T(y-u,\, x)}`,
                  note: 'First convolve every row horizontally with 1D kernel k_x (width 2r+1) to form intermediate image T.',
                },
                {
                  label: '3. Vertical Pass & Asymptotic Speedup',
                  tex: String.raw`(I * K)(y,x) = \sum_{u=-r}^{r} k_y(u)\, T(y-u,\, x) \implies \frac{(2r+1)^2}{2(2r+1)} = \frac{k}{2}\times \text{faster}`,
                  note: 'Then convolve every column vertically with k_y. Total ops drop from k^2 per pixel to 2k per pixel (225 -> 30 for k=15).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                What about the 3x3 Laplacian <span className="mono">[[0,1,0],[1,-4,1],[0,1,0]]</span>? Check its rank:
                rows 1 and 3 are identical, while row 2 is linearly independent—so it has <strong>rank 2</strong>, not
                rank 1! However, it equals a sum of two rank-1 1D second differences (<span className="mono">[1,-2,1]</span>{' '}
                horizontally plus <span className="mono">[1,-2,1]^T</span> vertically), which still runs in just 6 ops
                instead of 9!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-pyramids-visual',
          title: 'Gaussian & Laplacian Pyramids (Multi-Scale Representation)',
          subtitle: 'Subsampling without pre-blurring causes aliasing; Gaussian pyramids blur before 2x decimation, while Laplacian pyramids isolate each frequency octave.',
          tag: 'Visual Model',
          visual: <PyramidsDiagramSvg />,
          notes: (
            <>
              <p>
                Why can&rsquo;t you shrink an image by 2x simply by keeping every even row and column? Because high
                frequencies fold back as jagged <strong>aliasing</strong> (stair-stepping and moire). The{' '}
                <strong>Gaussian Pyramid</strong> blurs out frequencies above the new Nyquist limit before each 2x
                decimation, using total memory <span className="mono">1 + 1/4 + 1/16 + ... &lt;= 4/3</span> of the
                original image.
              </p>
              <p>
                Subtracting each upsampled coarse level from its finer neighbor yields the{' '}
                <strong>Laplacian Pyramid</strong>: a complete, lossless band-pass decomposition! Summing{' '}
                <span className="mono">L_0 + Expand(L_1 + Expand(G_2))</span> reconstructs <span className="mono">G_0</span>{' '}
                bit-for-bit.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-pyramid-code',
          title: 'Code Walkthrough: Separable Filter & Laplacian Blending',
          subtitle: 'Burt-Adelson multiresolution blending blends coarse colors smoothly while keeping fine seam textures crisp.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Separable 1D Convolution & Burt-Adelson Laplacian Blending"
              filename="pyramids.py"
              language="python"
              code={PYRAMID_CODE}
              steps={[
                {
                  title: 'Horizontal 1D Pass with Reflect Padding',
                  lines: [3, 4, 5],
                  explanation: 'Pads only left/right columns with mirror reflection and applies 1D kernel across every row.',
                  tag: 'O(kHW)',
                },
                {
                  title: 'Vertical 1D Pass Completes 2D Blur',
                  lines: [6, 7],
                  explanation: 'Pads top/bottom of intermediate result and applies 1D kernel along columns; exact match to 2D outer-product kernel.',
                  tag: 'O(kHW)',
                },
                {
                  title: 'Build Gaussian Pyramids for A, B & Mask',
                  lines: [10, 11, 12, 13, 14],
                  explanation: 'Each octave blurs with [1,4,6,4,1]/16 then slices [::2, ::2]. Notice the blend mask gets its own Gaussian pyramid!',
                  tag: 'Analysis',
                },
                {
                  title: 'Coarse-to-Fine Laplacian Reconstruction',
                  lines: [15, 16, 17, 18, 19, 20],
                  explanation: 'Blends low-frequency base with wide mask, then adds band-pass L_lvl weighted by progressively sharper masks.',
                  tag: 'Synthesis',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why does Burt–Adelson Laplacian blending produce invisible seams (like stitching an apple and an orange)?
                Because coarse sky/color gradients blend gradually over a wide blurred mask at the top of the pyramid,
                while fine textures at <span className="mono">L_0</span> transition rapidly across a crisp narrow mask!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bilateral-filtering-and-lab',
      number: '1.3.3',
      title: 'Edge-Preserving Bilateral Filtering & Interactive Lab',
      depth: 'internals',
      summary:
        'Combine spatial proximity and intensity similarity to denoise flat regions without blurring edges, then experiment live in the Interactive Lab.',
      terms: ['bilateral filter', 'range kernel', 'spatial kernel', 'guided filter', 'joint bilateral upsampling'],
      slides: [
        {
          id: 'cv-ch1-bilateral-math',
          title: 'Bilateral Filter: Spatial Distance Meets Intensity Difference',
          subtitle: 'Multiplying a Gaussian over space by a Gaussian over pixel intensity turns off averaging across edges.',
          tag: 'Formalism',
          takeaway: 'A bilateral filter acts like an anisotropic kernel that reshapes itself at every pixel to stay on one side of an edge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <MathFormula
                  display
                  tex={String.raw`I_{\text{BF}}(p) = \frac{1}{W_p} \sum_{q \in \mathcal{S}} G_{\sigma_s}(\|p - q\|)\; G_{\sigma_r}\!\left(|I(p) - I(q)|\right)\, I(q)`}
                />
                <MathFormula
                  display
                  tex={String.raw`W_p = \sum_{q \in \mathcal{S}} \exp\!\left(-\frac{\|p - q\|^2}{2\sigma_s^2}\right) \exp\!\left(-\frac{(I(p) - I(q))^2}{2\sigma_r^2}\right)`}
                />
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Spatial width: sigma_s
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Measures pixel coordinate distance <span className="mono">||p - q||</span>. Larger{' '}
                    <span className="mono">sigma_s</span> averages over a wider neighborhood.
                  </p>
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Range width: sigma_r
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Measures intensity gap <span className="mono">|I(p)-I(q)|</span>. When <span className="mono">|I(p)-I(q)| &gt; 3*sigma_r</span>,
                    weight plunges near zero—preserving sharp edges!
                  </p>
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Non-Linearity &amp; Normalization
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Because weights depend on image content, the filter is <strong>non-linear &amp; non-separable</strong>{' '}
                    and must divide by <span className="mono">W_p</span> at every pixel.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what happens in two extreme limits: as <span className="mono">sigma_r -&gt; infinity</span>, the
                range Gaussian approaches <span className="mono">1</span> everywhere and the Bilateral Filter collapses
                into an ordinary Gaussian blur. As <span className="mono">sigma_r -&gt; 0</span>, only identical pixels
                contribute and the image passes through untouched.
              </p>
              <p>
                Also watch out for <strong>salt-and-pepper impulse spikes</strong>: an isolated bright pixel has a huge{' '}
                <span className="mono">|I(p) - I(q)|</span> against all 8 neighbors, so it assigns weight ~0 to every
                neighbor and survives unsmoothed! Test this exact behavior in the lab on the next slide using the{' '}
                <em>Inject Spike</em> button.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch1-interactive-lab',
          title: 'Interactive Lab: 2D Convolution vs. Bilateral Filtering',
          subtitle: 'Click interior pixels near the step edge, toggle kernels, inject an impulse spike, and inspect the 1D cross-section.',
          tag: 'Lab',
          visual: <ConvKernelBilateralLab />,
          notes: (
            <>
              <p>
                Try three guided experiments in the lab above:
              </p>
              <ol>
                <li>Click pixel <span className="mono">(r=3, c=3)</span> right beside the edge. Under <strong>Gaussian 3x3</strong>, its value jumps from 32 up to ~77 (smearing the edge!). Under <strong>Bilateral 3x3</strong> (<span className="mono">sigma_r = 28</span>), the 3 right neighbors at ~210 get weight <span className="mono">0.000</span>, so the output stays ~31.</li>
                <li>Drag <span className="mono">sigma_r</span> up from 28 to 180 and watch the green curve converge onto the amber Gaussian blur curve.</li>
                <li>Click <strong>Inject Spike @ (2,2)</strong> and select <span className="mono">(2,2)</span>: notice Bilateral preserves the outlier spike (weight concentrated on itself), whereas a Median filter would remove it.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'cv-ch1-bilateral-triage-check',
          title: 'Complexity, Guided Filters & Retrieval Check',
          subtitle: 'Understand why naive Bilateral Filtering bottlenecks large kernels and how Guided Filters achieve O(1) runtime.',
          tag: 'Triage & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="production" title="O(k^2) Bilateral Bottleneck -> Guided Filter & Joint Bilateral Upsampling">
                Because a bilateral kernel is data-dependent and non-separable, naive execution costs{' '}
                <span className="mono">O(k^2 HW)</span>—painfully slow for <span className="mono">k = 31</span> portrait
                bokeh or tone-mapping. Production pipelines use either <strong>Bilateral Grid</strong> (3D splat-blur-slice
                in <span className="mono">(x, y, intensity)</span> space) or He et al.&rsquo;s <strong>Guided Filter</strong>,
                which models output locally as <span className="mono">q = a*I + b</span> using <span className="mono">O(1)</span>{' '}
                separable box filters independent of radius <span className="mono">r</span>, avoiding gradient-reversal halos too.
              </Callout>
              <CheckQuestion
                prompt="You run a Bilateral Filter on a portrait to smooth skin freckles (contrast ~15 gray levels) while keeping sharp hair-to-sky edges (contrast ~140 gray levels) crisp. Which parameter setting achieves this?"
                scenario="8-bit image [0..255]; spatial window 15x15"
                options={[
                  { id: 'a', label: 'sigma_s = 0.5, sigma_r = 200', detail: 'Tiny spatial window, huge range width' },
                  { id: 'b', label: 'sigma_s = 5.0, sigma_r = 120', detail: 'Wide spatial blur, permissive range' },
                  { id: 'c', label: 'sigma_s = 4.0, sigma_r = 25', detail: 'Wide spatial smoothing restricted to ±25 gray levels' },
                  { id: 'd', label: 'Replace bilateral with Sobel + Laplacian', detail: 'High-pass derivative stack' },
                ]}
                correctId="c"
                explanation="sigma_s = 4.0 covers a broad enough skin region to average out freckles, while sigma_r = 25 allows blending across mild ~15-level freckles (exp(-15^2 / 1250) ≈ 0.84) yet shuts down completely across the ~140-level hair boundary (exp(-140^2 / 1250) ≈ 1.5e-7)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Gaussian exponents tell the story: set <span className="mono">sigma_r</span> just
                above the noise/texture amplitude you want to erase, and well below the true object edge contrast you want
                to preserve.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
