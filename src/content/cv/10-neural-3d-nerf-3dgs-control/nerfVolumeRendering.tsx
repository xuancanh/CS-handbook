import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function NerfRayMarchingSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="NeRF ray marching from camera origin through 3D volume density sigma and view-dependent radiance c to integrate pixel color"
    >
      {/* Camera & Ray */}
      <rect x="14" y="12" width="480" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="10" fontWeight="700" fill="var(--accent)">
        A. Ray Marching Through Continuous 5D Radiance Field
      </text>

      {/* Camera frustum */}
      <polygon points="34,112 72,88 72,136" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="34" cy="112" r="4" fill="var(--accent)" />
      <text x="48" y="154" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        origin o
      </text>

      {/* Ray line */}
      <line x1="38" y1="112" x2="466" y2="112" stroke="var(--text-secondary)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="115" y="102" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        r(t) = o + t·d
      </text>

      {/* Sample points */}
      {[
        { x: 165, label: 't₁ (air)', sub: 'σ₁=0.1, T₁=1.0', color: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
        { x: 270, label: 't₂ (surface)', sub: 'σ₂=4.0, T₂=0.95', color: 'var(--ok)', bg: 'var(--ok-soft)' },
        { x: 375, label: 't₃ (occluded)', sub: 'σ₃=3.0, T₃=0.13', color: 'var(--purple)', bg: 'var(--purple-soft)' },
      ].map((pt) => (
        <g key={pt.label}>
          <circle cx={pt.x} cy="112" r="7" fill={pt.bg} stroke={pt.color} strokeWidth="1.8" />
          <rect x={pt.x - 46} y="54" width="92" height="36" rx="5" fill={pt.bg} stroke={pt.color} />
          <text x={pt.x} y="69" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill={pt.color}>
            {pt.label}
          </text>
          <text x={pt.x} y="82" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {pt.sub}
          </text>
        </g>
      ))}

      {/* Transmittance Curve */}
      <path d="M 85 182 L 165 180 L 270 156 L 375 188 L 455 190" fill="none" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="270" y="198" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Transmittance T(t) drops sharply after hitting dense surface t₂ (occlusion!)
      </text>

      {/* Right: 5D MLP */}
      <rect x="508" y="12" width="298" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="524" y="32" fontSize="10" fontWeight="700" fill="var(--purple)">
        B. 5D NeRF MLP Structure
      </text>

      <rect x="524" y="48" width="118" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="583" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        γ(x,y,z) (60-D)
      </text>
      <text x="583" y="81" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        position only
      </text>

      <line x1="642" y1="70" x2="664" y2="70" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="664" y="48" width="126" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="727" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        8-Layer MLP
      </text>
      <text x="727" y="81" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        outputs σ(x) FIRST!
      </text>

      <rect x="524" y="110" width="118" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="583" y="129" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        γ(d) (24-D)
      </text>
      <text x="583" y="143" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        view direction
      </text>

      <line x1="727" y1="92" x2="727" y2="110" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="642" y1="132" x2="664" y2="132" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="664" y="110" width="126" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="727" y="129" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1-Layer Color Head
      </text>
      <text x="727" y="143" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        outputs RGB c(x, d)
      </text>

      <text x="657" y="178" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Density σ is view-independent (solid geometry);
      </text>
      <text x="657" y="193" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Color c depends on d (captures specular glints!).
      </text>
    </svg>
  );
}

function MipNerf360Svg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Vanilla NeRF point ray aliasing versus mip-NeRF conical frustums and mip-NeRF 360 scene contraction"
    >
      {/* Left: Vanilla NeRF Aliasing */}
      <rect x="14" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--danger)">
        A. Vanilla NeRF: Infinitesimal Point Sampling Aliases
      </text>

      <polygon points="34,104 378,62 378,146" fill="var(--bg-subtle)" stroke="var(--border)" />
      <line x1="34" y1="104" x2="378" y2="104" stroke="var(--danger)" strokeWidth="1.6" />
      <circle cx="140" cy="104" r="4" fill="var(--danger)" />
      <circle cx="240" cy="104" r="4" fill="var(--danger)" />
      <circle cx="340" cy="104" r="4" fill="var(--danger)" />

      <text x="208" y="168" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Single zero-width ray misses wide pixel footprint at far range
      </text>
      <text x="208" y="185" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        → jagged aliasing when zoomed out; blurry when zoomed in!
      </text>

      {/* Right: mip-NeRF + 360 */}
      <rect x="418" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10" fontWeight="700" fill="var(--ok)">
        B. mip-NeRF 360: Conical IPE + Unbounded Contraction
      </text>

      <polygon points="438,104 780,58 780,150" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <ellipse cx="540" cy="104" rx="14" ry="11" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <ellipse cx="645" cy="104" rx="22" ry="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <ellipse cx="745" cy="104" rx="26" ry="30" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />

      <text x="612" y="168" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        IPE damps high freqs by exp(−0.5 · 4^l · σ²): wide cone = smooth!
      </text>
      <text x="612" y="185" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Contract(x): maps ||x|| &gt; 1 into radius 2 sphere (unbounded sky/bg)
      </text>
    </svg>
  );
}

export const nerfVolumeRenderingTopic: Topic = {
  id: 'nerf-volume-rendering',
  number: '10.1',
  title: 'NeRF, Volume Rendering & Spectral Bias',
  summary:
    'Classical emission-absorption volume rendering integral, optimizing a 5D MLP field from posed 2D images, Fourier positional encoding to defeat NTK spectral bias, and conical mip-NeRF 360.',
  status: 'ready',
  sections: [
    {
      id: 'classical-volume-rendering-nerf',
      number: '10.1.1',
      title: 'Classical Volume Rendering & Neural Radiance Fields (NeRF)',
      depth: 'concept',
      summary:
        'How NeRF represents a continuous 3D scene as an MLP mapping (x, d) to density and radiance, rendered via differentiable ray marching.',
      prerequisites: ['Pinhole camera rays and basic MLP backpropagation'],
      terms: ['Ray Marching', 'Volume Density σ', 'Transmittance T(t)', 'View-Dependent Radiance', 'Alpha Compositing', 'Hierarchical Sampling'],
      slides: [
        {
          id: 'nerf-problem-vocab',
          title: 'Novel View Synthesis Without Triangle Meshes',
          subtitle: 'Stage 1 · Motivating problem & plain-English volume rendering primer',
          tag: 'Concept · Foundations',
          fragments: 1,
          takeaway:
            'Instead of reconstructing brittle polygon meshes, NeRF optimizes a continuous neural field of density σ(x) and color c(x, d) directly against posed RGB photographs via differentiable ray integration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Inverse Rendering Challenge</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Given 50 calibrated photos of a shiny ceramic mug or tree canopy, we want to render the scene from
                  any brand-new camera viewpoint. Meshes break on thin leaves, fur, and translucency — and discrete
                  voxel grids blow up as <MathFormula tex="O(N^3)" />. <strong>NeRF</strong> stores the entire 3D world
                  inside the weights of a compact neural network <MathFormula tex="F_\Theta(\mathbf{x}, \mathbf{d}) \to (\mathbf{c}, \sigma)" />.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Ray Physics</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Camera Ray <span className="mono">r(t)</span></strong></span>
                        <span><MathFormula tex="\mathbf{o} + t\mathbf{d}" /> from origin along pixel dir</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Density <span className="mono">σ(x)</span></strong></span>
                        <span>Differential probability ray stops at <span className="mono">x</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Transmittance <span className="mono">T(t)</span></strong></span>
                        <span>Probability ray reaches <span className="mono">t</span> unoccluded</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Neural Field</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Radiance <span className="mono">c(x, d)</span></strong></span>
                        <span>Emitted RGB color seen from dir <span className="mono">d</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>View-Dependence</strong></span>
                        <span><span className="mono">σ</span> ignores <span className="mono">d</span>; <span className="mono">c</span> uses <span className="mono">d</span> for reflections</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Hierarchical Sampling</strong></span>
                        <span>Coarse pass finds surface; Fine pass zooms</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why volume rendering is a dream for gradient descent: unlike hard triangle intersection (which
                has zero gradient with respect to mesh geometry at occlusion edges), soft volumetric density{' '}
                <MathFormula tex="\sigma(\mathbf{x}) \ge 0" /> makes pixel brightness a smooth, completely
                differentiable function of both density and color along the entire ray!
              </p>
            </>
          ),
        },
        {
          id: 'nerf-ray-diagram',
          title: 'Ray Marching & The 5D NeRF MLP Architecture',
          subtitle: 'Stage 2 · How density σ(x) drives transmittance decay while c(x, d) adds specular reflections',
          tag: 'Concept · Visual Diagram',
          fragments: 0,
          takeaway:
            'By predicting σ(x) before injecting viewing direction d, NeRF forces solid 3D geometry to stay multi-view consistent while allowing metallic and glossy highlights to shift with camera angle.',
          visual: <NerfRayMarchingSvg />,
          notes: (
            <>
              <p>
                Trace both panels carefully:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Ray Marching):</strong> As a ray marches from near plane <MathFormula tex="t_n" /> to
                  far plane <MathFormula tex="t_f" />, empty air (<MathFormula tex="\sigma_1 = 0.1" />) barely dents
                  transmittance <MathFormula tex="T(t)" />. When the ray hits the object surface (<MathFormula tex="\sigma_2 = 4.0" />),
                  it absorbs most of the ray, dropping <MathFormula tex="T" /> from <MathFormula tex="0.95" /> down to{' '}
                  <MathFormula tex="0.13" /> so points hidden behind the surface (<MathFormula tex="t_3" />) contribute
                  almost nothing.
                </li>
                <li>
                  <strong>Panel B (5D MLP bottleneck):</strong> If you fed viewing direction <MathFormula tex="\mathbf{d}" />{' '}
                  into the very first layer alongside <MathFormula tex="(x, y, z)" />, the MLP could cheat by painting a
                  different floating cloud for each training photo (overfitting with zero 3D geometry!). Outputting{' '}
                  <MathFormula tex="\sigma" /> from position <em>alone</em> enforces a single shared 3D geometry across
                  all camera views.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis',
              authors: 'B. Mildenhall, P. P. Srinivasan, M. Tancik, J. T. Barron, R. Ramamoorthi, R. Ng',
              venue: 'ECCV',
              year: 2020,
            },
          ],
        },
        {
          id: 'nerf-worked-example',
          title: 'Worked Example: Hand-Computing 3-Sample Volume Rendering',
          subtitle: 'Stage 3 · Exact transmittance T_i, alpha α_i, weights w_i, and final RGB',
          tag: 'Mechanism · Worked Example',
          fragments: 1,
          takeaway:
            'Discrete quadrature converts continuous density σ_i over step δ_i into opacity α_i = 1 − exp(−σ_i δ_i), then accumulates T_i = ∏(1 − α_j).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Given 3 Samples Along a Ray (Uniform Step δ = 0.50 m)</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Sample 1 (air): <span className="mono">σ₁ = 0.2</span>, color <span className="mono">[0.2, 0.4, 0.9]</span> ·
                  Sample 2 (leaf): <span className="mono">σ₂ = 4.0</span>, color <span className="mono">[0.1, 0.8, 0.2]</span> ·
                  Sample 3 (bark): <span className="mono">σ₃ = 2.0</span>, color <span className="mono">[0.6, 0.3, 0.1]</span>.
                </div>
              </div>

              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Sample 1 (Air)</div>
                  <div className="kv-list">
                    <div className="kv-row"><span><span className="mono">T₁</span></span><span className="mono">1.000</span></div>
                    <div className="kv-row"><span><span className="mono">α₁ = 1−e^(−0.1)</span></span><span className="mono">0.095</span></div>
                    <div className="kv-row"><span>Weight <span className="mono">w₁ = T₁α₁</span></span><strong className="mono">0.095</strong></div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Sample 2 (Leaf)</div>
                  <div className="kv-list">
                    <div className="kv-row"><span><span className="mono">T₂ = 1−0.095</span></span><span className="mono">0.905</span></div>
                    <div className="kv-row"><span><span className="mono">α₂ = 1−e^(−2.0)</span></span><span className="mono">0.865</span></div>
                    <div className="kv-row"><span>Weight <span className="mono">w₂ = T₂α₂</span></span><strong className="mono" style={{ color: 'var(--ok)' }}>0.783</strong></div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Sample 3 (Bark)</div>
                  <div className="kv-list">
                    <div className="kv-row"><span><span className="mono">T₃ = 0.905×0.135</span></span><span className="mono">0.122</span></div>
                    <div className="kv-row"><span><span className="mono">α₃ = 1−e^(−1.0)</span></span><span className="mono">0.632</span></div>
                    <div className="kv-row"><span>Weight <span className="mono">w₃ = T₃α₃</span></span><strong className="mono">0.077</strong></div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Final Composited Pixel Color</div>
                  <div className="mono" style={{ fontSize: '0.84rem' }}>
                    Ĉ = 0.095·[0.2, 0.4, 0.9] + 0.783·[0.1, 0.8, 0.2] + 0.077·[0.6, 0.3, 0.1] = [0.144, 0.688, 0.250]
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Notice sum of weights = 0.095 + 0.783 + 0.077 = 0.955 (remaining transmittance T_end = 0.045 passes to background).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <MathFormula tex="\sum w_i + T_{\text{end}} = 1" /> always holds identically! That conservation
                law guarantees pixel brightness stays bounded in <MathFormula tex="[0, 1]" />, and lets NeRF define the
                exact expected depth along a ray as <MathFormula tex="\hat{D}(\mathbf{r}) = \sum_i w_i t_i" />.
              </p>
            </>
          ),
        },
        {
          id: 'volume-rendering-derivation-check',
          title: 'Exact Volume Integral Derivation & Retrieval Check',
          subtitle: 'Stage 4 · Continuous emission-absorption integral → Max’s discrete quadrature',
          tag: 'Formal Theory · Derivation & Check',
          fragments: 1,
          takeaway:
            'Every variable in the NeRF integral — transmittance T(t), differential opacity σ(t)dt, and radiance c — maps cleanly to piecewise-constant quadrature weights w_i.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="From Continuous Volume Integral to Differentiable Quadrature (Max, 1995 / NeRF)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Continuous Expected Radiance Along Ray r(t) = o + td',
                    tex: String.raw`C(\mathbf{r}) = \int_{t_n}^{t_f} T(t)\,\sigma(\mathbf{r}(t))\,\mathbf{c}(\mathbf{r}(t), \mathbf{d})\,dt, \quad T(t) = \exp\!\left(-\int_{t_n}^{t} \sigma(\mathbf{r}(s))\,ds\right)`,
                    note: 't_n, t_f: near/far bounds; σ(x): volume density; c(x,d): RGB radiance; T(t): survival probability.',
                  },
                  {
                    label: 'Piecewise-Constant Density Approximation on Segment δ_i = t_{i+1} − t_i',
                    tex: String.raw`\int_{t_i}^{t_{i+1}} \sigma(s)\,ds \approx \sigma_i \delta_i \implies \alpha_i = 1 - \exp(-\sigma_i \delta_i)`,
                    note: 'α_i is the exact probability a photon is absorbed somewhere inside bin i.',
                  },
                  {
                    label: 'Discrete Transmittance & Pixel Estimate',
                    tex: String.raw`T_i = \prod_{j=1}^{i-1} (1 - \alpha_j), \qquad \hat{C}(\mathbf{r}) = \sum_{i=1}^{N} T_i\,\alpha_i\,\mathbf{c}_i`,
                    note: 'Trained purely with photometric L2 loss ||Ĉ(r) − C_gt(r)||² across coarse and fine MLPs!',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  prompt="In NeRF’s hierarchical sampling, a coarse network evaluates N_c = 64 stratified samples and outputs weights w_i = T_i α_i. How does the fine network pick its N_f = 128 samples?"
                  options={[
                    {
                      id: 'a',
                      label: 'It normalizes w_i into a piecewise-constant PDF along the ray and inverse-transform samples 128 points clustered around high-density surfaces',
                      detail: 'Avoids wasting MLP evaluations in empty air or occluded interiors behind the surface',
                    },
                    {
                      id: 'b',
                      label: 'It samples uniformly only near t_n because foreground objects are always closest',
                    },
                    {
                      id: 'c',
                      label: 'It drops transmittance T_i and maximizes density σ_i directly',
                    },
                    {
                      id: 'd',
                      label: 'It runs Marching Cubes to extract triangles before rendering',
                    },
                  ]}
                  correctId="a"
                  explanation="Normalizing w_i into a PDF p_i = w_i / Σw_j places fine samples sharply where visible surfaces actually sit (high T_i AND high α_i), dramatically boosting detail without spending 1,000 uniform samples per ray."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Even with hierarchical importance sampling (<MathFormula tex="64 + 128 = 192" /> MLP queries per pixel),
                rendering a single <MathFormula tex="800 \times 800" /> image requires{' '}
                <MathFormula tex="640{,}000 \times 192 \approx 123\text{ million}" /> 8-layer MLP forward passes — taking
                ~15–30 seconds per frame! That computational wall sets the stage for Fourier encoding, Instant-NGP hash
                grids, and 3D Gaussian Splatting.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'spectral-bias-and-mipnerf360',
      number: '10.1.2',
      title: 'Spectral Bias, Fourier Positional Encoding & mip-NeRF 360',
      depth: 'internals',
      summary:
        'Why standard coordinate MLPs smear sharp edges (NTK spectral bias), how high-frequency Fourier embeddings fix it, and how mip-NeRF 360 eliminates aliasing and handles unbounded scenes.',
      prerequisites: ['10.1.1 NeRF ray marching and 5D MLP'],
      terms: ['Spectral Bias', 'Fourier Positional Encoding', 'Integrated Positional Encoding (IPE)', 'mip-NeRF 360', 'Scene Contraction', 'Instant-NGP Hash Grid'],
      slides: [
        {
          id: 'spectral-bias-vocab',
          title: 'Why Raw Coordinates (x, y, z) Produce Blurry Blobs',
          subtitle: 'Stage 1 · NTK spectral bias & plain-English Fourier / IPE vocabulary primer',
          tag: 'Internals · Foundations',
          fragments: 1,
          takeaway:
            'Neural Tangent Kernel theory proves standard ReLU MLPs learn low frequencies exponentially faster than sharp edges; lifting coordinates into multi-octave sin/cos waves solves this.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Spectral Bias Bottleneck</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Feed raw <MathFormula tex="(x, y, z) \in [-1, 1]^3" /> directly into an 8-layer ReLU MLP and optimize
                  a 3D scene: the rendered output looks like smooth, smeared plastic! Why?{' '}
                  <strong>Spectral bias</strong>: the eigenvalues of a standard MLP&apos;s Neural Tangent Kernel (NTK)
                  decay rapidly for high-frequency spatial variations, so gradient descent ignores crisp textures, text,
                  and leaf edges.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Encoding</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Fourier Encoding <span className="mono">γ(p)</span></strong></span>
                        <span>Maps scalar <span className="mono">p</span> to <span className="mono">2L</span> sin/cos octaves</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>NTK Conditioning</strong></span>
                        <span>High-freq <span className="mono">2^l π</span> flattens kernel decay</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Anti-Aliasing</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Cone Frustum (mip-NeRF)</strong></span>
                        <span>Pixel casts a cone, approximated by 3D Gaussian</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>IPE &amp; Contraction</strong></span>
                        <span>Damps high freqs + warps <span className="mono">||x||&gt;1</span> into sphere</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Fourier Positional Encoding as giving the MLP a built-in ruler with tick marks at{' '}
                <MathFormula tex="1\text{ m}, 0.5\text{ m}, 0.25\text{ m}, \dots, 1\text{ mm}" />! Moving a tiny
                distance <MathFormula tex="\Delta x = 0.002" /> barely changes raw <MathFormula tex="x" />, but flips{' '}
                <MathFormula tex="\sin(2^9 \pi x)" /> through an entire period, giving the MLP crisp gradients for fine
                geometry.
              </p>
            </>
          ),
        },
        {
          id: 'mipnerf360-diagram',
          title: 'Point Ray Aliasing vs. mip-NeRF 360 Conical Frustums',
          subtitle: 'Stage 2 · Integrated Positional Encoding (IPE) and unbounded scene contraction',
          tag: 'Internals · Visual Diagram',
          fragments: 0,
          takeaway:
            'mip-NeRF replaces zero-width rays with Gaussian-approximated conical frustums whose high-frequency Fourier features naturally decay when pixels cover wide regions.',
          visual: <MipNerf360Svg />,
          notes: (
            <>
              <p>
                Follow the two upgrades from vanilla NeRF (Panel A) to <strong>mip-NeRF 360</strong> (Panel B):
              </p>
              <ol>
                <li>
                  <strong>Integrated Positional Encoding (IPE):</strong> Instead of evaluating <MathFormula tex="\gamma(\mathbf{x})" />{' '}
                  at a single point <MathFormula tex="\mathbf{x}" />, mip-NeRF integrates <MathFormula tex="\gamma" />{' '}
                  over a 3D Gaussian <MathFormula tex="\mathcal{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})" /> fitted to
                  each conical frustum segment. Closed-form integration simply multiplies each frequency octave{' '}
                  <MathFormula tex="l" /> by <MathFormula tex="\exp(-\frac{1}{2} 4^l \sigma_p^2)" />!
                </li>
                <li>
                  <strong>Unbounded 360° Scene Contraction:</strong> Outdoor scenes have distant trees, buildings, and
                  sky out to kilometers. mip-NeRF 360 applies{' '}
                  <MathFormula tex="\text{contract}(\mathbf{x}) = (2 - 1/\|\mathbf{x}\|)\frac{\mathbf{x}}{\|\mathbf{x}\|}" />{' '}
                  for <MathFormula tex="\|\mathbf{x}\| > 1" />, smoothly compressing all of infinite space into a ball
                  of radius 2!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Fourier Features Let Networks Learn High Frequency Functions in Low Dimensional Domains',
              authors: 'M. Tancik et al.',
              venue: 'NeurIPS',
              year: 2020,
            },
            {
              label: 'Mip-NeRF 360: Unbounded Anti-Aliased Neural Radiance Fields',
              authors: 'J. T. Barron, B. Mildenhall, D. Verbin, P. P. Srinivasan, P. Hedman',
              venue: 'CVPR',
              year: 2022,
            },
            {
              label: 'Instant Neural Graphics Primitives with a Multiresolution Hash Encoding (Instant-NGP)',
              authors: 'T. Müller, A. Evans, C. Schied, A. Keller',
              venue: 'SIGGRAPH',
              year: 2022,
            },
          ],
        },
        {
          id: 'fourier-ipe-worked-example',
          title: 'Worked Example: Fourier Encoding & IPE Attenuation Numbers',
          subtitle: 'Stage 3 · Computing γ(p) and exp(−0.5 · 4^l · σ²) at close vs. far camera distances',
          tag: 'Internals · Worked Example',
          fragments: 1,
          takeaway:
            'At wide pixel footprints (far camera), IPE shrinks octave l=5 amplitude to 0.000 while keeping l=0 at 0.995 — automatically acting as a continuous 3D mipmap!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Fourier Encoding Formula (L = 10 octaves for position, L = 4 for dir)</div>
                <MathFormula
                  tex="\gamma(p) = \big[\sin(2^0 \pi p),\, \cos(2^0 \pi p),\, \dots,\, \sin(2^{L-1} \pi p),\, \cos(2^{L-1} \pi p)\big]"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  For 3D <MathFormula tex="\mathbf{x} = (x,y,z)" /> with <MathFormula tex="L=10" />: output width is{' '}
                  <MathFormula tex="3 \times 2 \times 10 = 60" /> dimensions.
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Close-up View (σ_p = 0.005)</div>
                  <div className="kv-list">
                    <div className="kv-row"><span>Octave <span className="mono">l=0</span> (<span className="mono">4^0=1</span>)</span><span className="mono">exp(−0.00001) = 1.000</span></div>
                    <div className="kv-row"><span>Octave <span className="mono">l=3</span> (<span className="mono">4^3=64</span>)</span><span className="mono">exp(−0.0008) = 0.999</span></div>
                    <div className="kv-row"><span>Octave <span className="mono">l=5</span> (<span className="mono">4^5=1024</span>)</span><strong className="mono" style={{ color: 'var(--ok)' }}>exp(−0.0128) = 0.987</strong></div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Far Zoomed-Out View (σ_p = 0.10)</div>
                  <div className="kv-list">
                    <div className="kv-row"><span>Octave <span className="mono">l=0</span> (<span className="mono">4^0=1</span>)</span><span className="mono">exp(−0.005) = 0.995</span></div>
                    <div className="kv-row"><span>Octave <span className="mono">l=3</span> (<span className="mono">4^3=64</span>)</span><span className="mono">exp(−0.320) = 0.726</span></div>
                    <div className="kv-row"><span>Octave <span className="mono">l=5</span> (<span className="mono">4^5=1024</span>)</span><strong className="mono" style={{ color: 'var(--warn)' }}>exp(−5.120) = 0.006</strong></div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="Instant-NGP & Zip-NeRF Speedup">
                  Instead of pushing a huge 8-layer MLP to learn every high frequency from scratch,{' '}
                  <strong>Instant-NGP</strong> stores learnable feature vectors in a 16-level multiresolution hash
                  table (<MathFormula tex="16^3 \to 524288^3" />) followed by a tiny 2-layer MLP — cutting NeRF training
                  from 12 hours down to <strong>5 seconds</strong>! <strong>Zip-NeRF</strong> combines grid hashes with
                  mip-NeRF 360 multisampling for fast, alias-free scenes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the math works out: because the expectation of <MathFormula tex="\sin(\omega x)" />{' '}
                under a Gaussian <MathFormula tex="x \sim \mathcal{N}(\mu, \sigma^2)" /> is{' '}
                <MathFormula tex="\exp(-\frac{1}{2}\omega^2\sigma^2)\sin(\omega \mu)" />, mip-NeRF doesn&apos;t even
                need extra Monte Carlo samples per frustum — it computes the exact anti-aliased integral in closed form!
              </p>
            </>
          ),
        },
        {
          id: 'spectral-bias-check',
          title: 'Retrieval Check: Spectral Bias & Unbounded Contraction',
          subtitle: 'Stage 4 · Predict → Observe → Explain',
          tag: 'Check · NeRF Internals',
          fragments: 0,
          takeaway:
            'Fourier positional encoding overcomes NTK spectral bias, and IPE scales each frequency by exp(−0.5·4^l·σ²) to eliminate multi-scale aliasing.',
          visual: (
            <CheckQuestion
              prompt="You train a NeRF on a detailed brick facade with raw (x, y, z) inputs (no Fourier encoding, no hash grid). What failure do you observe, and why?"
              options={[
                {
                  id: 'a',
                  label: 'The MLP explodes to NaN because ReLU cannot accept negative coordinates',
                },
                {
                  id: 'b',
                  label: 'The rendered brick facade looks overly smooth and blurry, missing mortar lines due to MLP spectral bias toward low spatial frequencies',
                  detail: 'NTK eigenvalues decay rapidly for high spatial frequencies when coordinates are unencoded',
                },
                {
                  id: 'c',
                  label: 'Transmittance T(t) becomes larger than 1.0 along rays',
                },
                {
                  id: 'd',
                  label: 'The viewing direction d overrides σ(x) and causes flickering shadows',
                },
              ]}
              correctId="b"
              explanation="Without high-frequency Fourier positional encoding γ(x) (or a multiresolution hash grid like Instant-NGP), standard coordinate MLPs suffer from NTK spectral bias: low-frequency color trends converge first while sharp brick edges remain blurry."
            />
          ),
          notes: (
            <>
              <p>
                In the Mildenhall et al. (ECCV 2020) ablation study, removing positional encoding dropped PSNR on Lego /
                Ship scenes by over <strong>4–6 dB</strong> — visibly wiping out ropes, brick textures, and fine specular
                edges.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
