import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { NerfVs3dgsSplattingLab } from './labs/NerfVs3dgsSplattingLab';

const GSPLAT_PROJ_CODE = `def project_3d_gaussian_to_screen(quat, scale, mean_cam, fx, fy):
    # 1. Positive-definite 3D covariance Sigma = R * S * S^T * R^T (never optimize Sigma raw!)
    R = quat_to_rotmat(F.normalize(quat, dim=-1))       # (G, 3, 3) rotation matrix
    S = torch.diag_embed(torch.exp(scale))              # (G, 3, 3) positive scales
    M = R @ S
    Sigma_3d = M @ M.transpose(-1, -2)                  # guaranteed symmetric PSD!

    # 2. Local affine Jacobian J of perspective projection at mean_cam = (x, y, z)
    x, y, z = mean_cam.unbind(-1)
    inv_z, inv_z2 = 1.0 / z, 1.0 / (z * z)
    J = torch.zeros_like(Sigma_3d)[..., :2, :]          # (G, 2, 3)
    J[:, 0, 0] = fx * inv_z;     J[:, 0, 2] = -fx * x * inv_z2
    J[:, 1, 1] = fy * inv_z;     J[:, 1, 2] = -fy * y * inv_z2

    # 3. EWA Splatting projection + 0.3px low-pass filter to prevent sub-pixel aliasing
    Sigma_2d = J @ W @ Sigma_3d @ W.transpose(-1, -2) @ J.transpose(-1, -2)
    Sigma_2d[:, 0, 0] += 0.3;    Sigma_2d[:, 1, 1] += 0.3
    return Sigma_2d`;

function SplattingPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="3D Gaussian Splatting pipeline from SfM points to covariance projection, 16 by 16 tile radix sort, alpha blending, and adaptive density control"
    >
      {/* 1. SfM + 3D Gaussians */}
      <rect x="14" y="14" width="176" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="102" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        1. Explicit 3D Gaussians
      </text>
      <rect x="28" y="48" width="148" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="102" y="67" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Init from COLMAP SfM
      </text>
      <text x="102" y="83" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        μ ∈ R³ · α ∈ (0,1)
      </text>
      <text x="102" y="97" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Σ = R S Sᵀ Rᵀ (q, s)
      </text>
      <text x="102" y="111" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Color: 48 SH coeffs
      </text>

      <rect x="28" y="132" width="148" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="102" y="150" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Adaptive Density Ctrl
      </text>
      <text x="102" y="166" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Clone small under-recon
      </text>
      <text x="102" y="180" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Split big · Prune α&lt;0.005
      </text>

      <line x1="190" y1="112" x2="214" y2="112" stroke="var(--accent)" strokeWidth="1.8" />

      {/* 2. EWA Projection */}
      <rect x="214" y="14" width="186" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="307" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        2. EWA Screen Projection
      </text>
      <rect x="228" y="48" width="158" height="74" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="307" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Σ&apos; = J W Σ Wᵀ Jᵀ
      </text>
      <text x="307" y="88" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        W: world → camera view
      </text>
      <text x="307" y="102" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        J: affine pinhole Jacobian
      </text>
      <text x="307" y="115" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + 0.3px dilation filter
      </text>

      <rect x="228" y="134" width="158" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="307" y="154" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Zero Neural MLP Calls!
      </text>
      <text x="307" y="170" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Only frustum-culled splats
      </text>
      <text x="307" y="184" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        projected once per frame
      </text>

      <line x1="400" y1="112" x2="424" y2="112" stroke="var(--purple)" strokeWidth="1.8" />

      {/* 3. Tile Radix Sort */}
      <rect x="424" y="14" width="186" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="517" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        3. 16×16 Tile Radix Sort
      </text>
      <rect x="438" y="48" width="158" height="74" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="517" y="68" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        GPU Key: [tile_id | depth]
      </text>
      <text x="517" y="86" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Duplicate splat key per
      </text>
      <text x="517" y="100" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        touched 16×16 screen tile
      </text>
      <text x="517" y="114" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Single fast GPU Radix Sort
      </text>

      <rect x="438" y="134" width="158" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="517" y="154" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared-Mem Cooperative Load
      </text>
      <text x="517" y="170" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        256 threads/tile stream
      </text>
      <text x="517" y="184" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        sorted splats in batch!
      </text>

      <line x1="610" y1="112" x2="634" y2="112" stroke="var(--ok)" strokeWidth="1.8" />

      {/* 4. Tile Alpha Blend */}
      <rect x="634" y="14" width="172" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="720" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        4. Alpha Blend (100+ FPS)
      </text>
      <rect x="648" y="48" width="144" height="74" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="720" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C = Σ T_i α_i c_i
      </text>
      <text x="720" y="88" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        α_i = o_i · exp(−½ dᵀ Σ&apos;⁻¹ d)
      </text>
      <text x="720" y="103" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Halt tile once T &lt; 10⁻⁴!
      </text>

      <rect x="648" y="134" width="144" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="720" y="154" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L1 + D-SSIM Loss
      </text>
      <text x="720" y="170" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Backprop in reverse
      </text>
      <text x="720" y="184" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        order via stored T_end!
      </text>
    </svg>
  );
}

function ControlNetAndDepthSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ControlNet zero-convolution conditioning on a frozen diffusion U-Net and Depth Anything V2 synthetic teacher pipeline"
    >
      {/* Left: ControlNet */}
      <rect x="14" y="12" width="400" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        A. ControlNet: Spatial Conditioning via Zero-Convs
      </text>

      <rect x="30" y="50" width="150" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="105" y="69" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frozen SD/Flux Enc
      </text>
      <text x="105" y="83" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        θ locked (preserves prior)
      </text>

      <rect x="30" y="124" width="150" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="105" y="143" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Trainable Copy + Cond
      </text>
      <text x="105" y="158" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Depth / Canny / Pose map
      </text>

      <line x1="180" y1="148" x2="210" y2="148" stroke="var(--warn)" strokeWidth="1.6" />
      <rect x="210" y="124" width="84" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="252" y="144" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1×1 Zero Conv
      </text>
      <text x="252" y="159" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        W₀ = 0, b₀ = 0
      </text>

      <line x1="180" y1="72" x2="314" y2="72" stroke="var(--text-secondary)" strokeWidth="1.5" />
      <line x1="294" y1="148" x2="338" y2="96" stroke="var(--warn)" strokeWidth="1.5" />

      <rect x="314" y="50" width="84" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="356" y="69" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Skip Add (+)
      </text>
      <text x="356" y="83" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Frozen Decoder
      </text>

      <text x="214" y="196" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        At step 0: Zero-Conv outputs 0 → zero destructive noise to pretrained diffusion!
      </text>

      {/* Right: Depth Anything V2 */}
      <rect x="428" y="12" width="378" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="444" y="32" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        B. Depth Anything V2: Synthetic Teacher → Real Student
      </text>

      <rect x="444" y="50" width="160" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="524" y="69" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        1. DINOv2-G Teacher
      </text>
      <text x="524" y="85" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Trained ONLY on 595K crisp
      </text>
      <text x="524" y="98" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        synthetic 3D scenes (no holes!)
      </text>

      <line x1="604" y1="79" x2="626" y2="79" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="626" y="50" width="164" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="708" y="69" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Pseudo-Label 62M Real
      </text>
      <text x="708" y="85" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fixes LiDAR/ToF blindspots on
      </text>
      <text x="708" y="98" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        glass, mirrors &amp; thin hair!
      </text>

      <rect x="444" y="124" width="346" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="617" y="143" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Scale-Shift Invariant → Fine-Tune Metric Depth Head
      </text>
      <text x="617" y="159" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Relative model outputs affine disparity; fine-tuning on ZoeDepth /
      </text>
      <text x="617" y="173" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ARKitScenes/Hypersim recovers true meters for ControlNet &amp; 3DGS!
      </text>
    </svg>
  );
}

export const gaussianSplattingAndControlTopic: Topic = {
  id: 'gaussian-splatting-and-control',
  number: '10.2',
  title: '3D Gaussian Splatting, 4D Scenes, ControlNet & Metric Depth',
  summary:
    'Explicit anisotropic 3D Gaussians projecting Σ′ = J W Σ Wᵀ Jᵀ into 100+ FPS differentiable tile alpha-blending, 4D dynamic deformation fields, ControlNet spatial conditioning, and Depth Anything V2.',
  status: 'ready',
  sections: [
    {
      id: 'three-d-gaussian-splatting',
      number: '10.2.1',
      title: '3D Gaussian Splatting (3DGS): Differentiable Tile Rasterization at 100+ FPS',
      depth: 'mechanism',
      summary:
        'Replacing expensive per-pixel MLP ray marching with millions of explicit 3D ellipsoids projected via EWA Jacobians onto 16×16 GPU tiles.',
      prerequisites: ['10.1.1 Volume rendering alpha compositing and pinhole camera extrinsics'],
      terms: ['3D Gaussian Splatting', 'Covariance Factorization', 'Spherical Harmonics', 'EWA Splatting', 'Tile Radix Sort', 'Adaptive Density Control'],
      slides: [
        {
          id: 'gsplat-vocab-primer',
          title: 'Inverting the Rendering Direction: From Ray Marching to Splatting',
          subtitle: 'Stage 1 · Motivating problem & plain-English 3DGS vocabulary primer',
          tag: 'Mechanism · Foundations',
          fragments: 1,
          takeaway:
            'Instead of shooting rays from every pixel and querying a slow MLP 192 times per ray, 3DGS projects explicit 3D Gaussian ellipsoids forward onto the screen and blends them in sorted 16×16 tiles at 100+ FPS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why NeRF Hits a Real-Time Wall</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  NeRF asks every pixel to march through mostly empty air querying an MLP dozens of times.{' '}
                  <strong>3D Gaussian Splatting (Kerbl et al., SIGGRAPH 2023)</strong> flips the loop completely: store
                  only occupied space as 1–4 million soft, glowing 3D ellipsoids, project them onto the image plane in
                  one parallel GPU pass, sort by depth per <span className="mono">16×16</span> tile, and blend!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Gaussian Primitives</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>3D Gaussian <span className="mono">G(x)</span></strong></span>
                        <span>Soft ellipsoid <MathFormula tex="\exp(-\frac{1}{2}\Delta x^T \Sigma^{-1} \Delta x)" /></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Covariance <span className="mono">Σ = RSSᵀRᵀ</span></strong></span>
                        <span>Factored via quaternion <span className="mono">q</span> + 3D scale <span className="mono">s</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Spherical Harmonics</strong></span>
                        <span>View-dependent color coefficients (degree 3)</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Rasterizer</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>EWA Projection <span className="mono">Σ&apos;</span></strong></span>
                        <span><MathFormula tex="J W \Sigma W^T J^T" /> maps 3D ellipsoid to 2D ellipse</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>16×16 Tile Sort</strong></span>
                        <span>Single global GPU radix sort by tile + depth</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Adaptive Density Ctrl</strong></span>
                        <span>Clone, Split, and Prune splats during training</span>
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
                Notice why 3DGS uses the exact same front-to-back alpha-blending equation as NeRF (
                <MathFormula tex="C = \sum_i T_i \alpha_i c_i" />), yet runs <strong>1,000× faster</strong>: all
                empty space contains zero Gaussians, and there is no MLP to evaluate at render time — just lightweight 2D
                exponential evaluations inside CUDA shared memory!
              </p>
            </>
          ),
        },
        {
          id: 'gsplat-pipeline-diagram',
          title: 'The 4-Stage 3DGS Differentiable Rasterization Pipeline',
          subtitle: 'Stage 2 · From COLMAP sparse points to EWA projection, tile sorting, and alpha blending',
          tag: 'Mechanism · Visual Diagram',
          fragments: 0,
          takeaway:
            'Factorizing Σ = R S Sᵀ Rᵀ guarantees positive semi-definiteness during gradient descent, while 16×16 tile radix sorting lets CUDA warps blend millions of splats without per-pixel sorting.',
          visual: <SplattingPipelineSvg />,
          notes: (
            <>
              <p>
                Walk through the 4 stages of 3DGS:
              </p>
              <ol>
                <li>
                  <strong>Explicit Initialization &amp; Adaptive Density Control:</strong> Starts from sparse SfM points
                  (e.g., COLMAP). Every 100 training steps, Gaussians with large positional gradients are either{' '}
                  <strong>cloned</strong> (if tiny, to fill missing under-reconstructed geometry) or{' '}
                  <strong>split</strong> into two smaller Gaussians (if oversized, to carve sharp boundaries), while
                  nearly invisible splats (<MathFormula tex="\alpha < 0.005" />) are <strong>pruned</strong>.
                </li>
                <li>
                  <strong>EWA Splatting Projection:</strong> Because perspective projection is nonlinear, a 3D Gaussian
                  projected through a pinhole camera isn&apos;t strictly Gaussian — so Zwicker&apos;s EWA approximation
                  linearizes projection around the splat center via Jacobian <MathFormula tex="J" />, yielding{' '}
                  <MathFormula tex="\Sigma' = J W \Sigma W^T J^T" /> (where <MathFormula tex="W" /> is the world-to-camera
                  rotation).
                </li>
                <li>
                  <strong>16×16 Tile Radix Sort:</strong> Each visible 2D ellipse is tagged with every{' '}
                  <MathFormula tex="16 \times 16" /> tile its bounding box overlaps, creating keys{' '}
                  <span className="mono">[tile_id | view_z]</span> sorted once across the GPU.
                </li>
                <li>
                  <strong>Tile Alpha Blending &amp; Exact Backprop:</strong> Each tile&apos;s 256 pixels cooperatively
                  load splats into fast shared memory, blend front-to-back until <MathFormula tex="T < 10^{-4}" />, and
                  save only the final <MathFormula tex="T_{\text{end}}" /> so the backward pass can reverse-divide{' '}
                  <MathFormula tex="T" /> without storing an arbitrary-length per-pixel list!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: '3D Gaussian Splatting for Real-Time Radiance Field Rendering',
              authors: 'B. Kerbl, G. Kopanas, T. Leimkühler, G. Drettakis',
              venue: 'ACM SIGGRAPH',
              year: 2023,
            },
          ],
        },
        {
          id: 'gsplat-worked-example',
          title: 'Worked Example: EWA Covariance Projection & 2-Splat Alpha Blending',
          subtitle: 'Stage 3 · Computing Σ′ = J W Σ Wᵀ Jᵀ and screen-space pixel compositing by hand',
          tag: 'Mechanism · Worked Example',
          fragments: 1,
          takeaway:
            'Perspective projection scales variance by (f/z)²; evaluating exp(−½ dᵀ Σ′⁻¹ d) at pixel offset d yields opacity α_i for NeRF-identical alpha compositing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Given Axis-Aligned 3D Gaussian at Depth z = 2.0 m</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  World-aligned (<MathFormula tex="W = I, R = I" />), scales <span className="mono">s = (0.10, 0.05, 0.02) m</span>,
                  camera focal <span className="mono">f_x = f_y = 500 px</span>, splat centered at <span className="mono">(x=0, y=0, z=2.0)</span>.
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. EWA Screen Covariance Σ&apos;</div>
                  <div className="kv-list">
                    <div className="kv-row"><span>3D variances <span className="mono">s²</span></span><span className="mono">diag(0.01, 0.0025, 0.0004)</span></div>
                    <div className="kv-row"><span>Jacobian at <span className="mono">x=y=0</span></span><span className="mono">diag(500/2, 500/2) = 250</span></div>
                    <div className="kv-row"><span>Projected <span className="mono">J Σ Jᵀ</span></span><span className="mono">diag(250²·0.01, 250²·0.0025)</span></div>
                    <div className="kv-row"><span>Result + <span className="mono">0.3 px</span> filter</span><strong className="mono" style={{ color: 'var(--accent)' }}>diag(625.3, 156.55) px²</strong></div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Pixel Offset d = (25 px, 0) &amp; Blend</div>
                  <div className="kv-list">
                    <div className="kv-row"><span>Exponent <span className="mono">−½·25²/625.3</span></span><span className="mono">−0.500 → exp = 0.6065</span></div>
                    <div className="kv-row"><span>If <span className="mono">o₁ = 0.80</span></span><span className="mono">α₁ = 0.80 × 0.6065 = 0.485</span></div>
                    <div className="kv-row"><span>Behind it: <span className="mono">α₂ = 0.90</span></span><span className="mono">T₂ = 1 − 0.485 = 0.515</span></div>
                    <div className="kv-row"><span>Blend weights <span className="mono">(w₁, w₂)</span></span><strong className="mono" style={{ color: 'var(--ok)' }}>(0.485, 0.464)</strong></div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Never Optimize Σ Matrix Entries Directly?">
                  A valid covariance matrix <MathFormula tex="\Sigma" /> MUST remain symmetric positive semi-definite
                  (all eigenvalues <MathFormula tex="\ge 0" />). Raw gradient descent on 6 unconstrained entries can flip
                  an eigenvalue negative, causing <MathFormula tex="\Sigma^{-1}" /> to explode! Parameterizing{' '}
                  <MathFormula tex="\Sigma = R S S^T R^T" /> via normalized quaternion <MathFormula tex="q" /> and
                  exponential scale <MathFormula tex="s = \exp(\tilde{s})" /> makes PSD guaranteed by construction.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the pixel radii follow from <MathFormula tex="\Sigma'_{xx} = 625.3\text{ px}^2" />:
                the horizontal standard deviation is <MathFormula tex="\sqrt{625.3} = 25\text{ pixels}" />, and the
                vertical standard deviation is <MathFormula tex="\sqrt{156.55} = 12.5\text{ pixels}" /> — a crisp 2:1
                anisotropic ellipse! Look also at the <span className="mono">+0.3 px</span> low-pass dilation: if a
                tiny Gaussian moves far away (<MathFormula tex="z \to \infty" />), <MathFormula tex="J \Sigma J^T \to 0" />,
                and adding <MathFormula tex="0.3" /> ensures every splat stays at least ~1 pixel wide so it never aliases
                into single-pixel sparkles.
              </p>
            </>
          ),
        },
        {
          id: 'gsplat-code-and-check',
          title: 'Covariance Factorization Code & Retrieval Check',
          subtitle: 'Stage 4 · PyTorch EWA Jacobian projection + Predict → Observe → Explain',
          tag: 'Internals · Code & Check',
          fragments: 1,
          takeaway:
            'Factorizing Σ = R S Sᵀ Rᵀ and linearizing projection via J lets gradients flow smoothly from 2D pixel loss back to 3D Gaussian positions, rotations, and anisotropic scales.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Positive-Definite 3DGS Covariance & EWA Screen Projection"
                filename="gsplat_project.py"
                language="python"
                code={GSPLAT_PROJ_CODE}
                steps={[
                  {
                    title: 'Guaranteed Positive-Definite Covariance',
                    lines: [3, 4, 5, 6],
                    tag: 'Σ = (RS)(RS)ᵀ',
                    explanation:
                      'Normalizing quaternion quat ensures orthonormal rotation R; exponentiating log-scale ensures positive diagonal S. Computing M @ M^T guarantees Σ_3d is symmetric PSD.',
                  },
                  {
                    title: 'Perspective Projection Jacobian J',
                    lines: [9, 10, 11, 12, 13],
                    tag: 'Linearize Pinhole',
                    explanation:
                      'Differentiating (fx·x/z, fy·y/z) with respect to camera-space (x, y, z) gives the 2×3 Jacobian matrix J (note off-diagonal −fx·x/z² terms capture perspective shearing near image borders!).',
                  },
                  {
                    title: 'EWA Screen Covariance + 0.3px Anti-Aliasing',
                    lines: [16, 17],
                    tag: 'Screen Space',
                    explanation:
                      'Transforms world covariance into camera view W and projects to 2D via J, adding +0.3 px² isotropic variance as a screen-space low-pass filter.',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  prompt="During 3DGS optimization on a complex outdoor garden, a distant tree looks chunky and blocky in one region, while a nearby wooden fence shows thin transparent haze. Which Adaptive Density Control operation fixes each defect?"
                  options={[
                    {
                      id: 'a',
                      label: 'Increase SH degree to 5 for the tree and delete the fence points',
                    },
                    {
                      id: 'b',
                      label: 'Remove the +0.3 px EWA low-pass filter so Gaussians shrink to zero width',
                    },
                    {
                      id: 'c',
                      label: 'Split oversized Gaussians (large variance) in the chunky tree region, and Clone small Gaussians in under-reconstructed regions while pruning low-opacity (α < ε) floaters',
                      detail: 'Large gradient + large scale → Split; large gradient + small scale → Clone; α < 0.005 → Prune',
                    },
                    {
                      id: 'd',
                      label: 'Replace tile sorting with an 8-layer MLP ray marcher',
                    },
                  ]}
                  correctId="c"
                  explanation="Adaptive Density Control inspects the view-space positional gradient norm: high gradient + oversized scale triggers Splitting into two smaller Gaussians; high gradient + tiny scale triggers Cloning to add coverage; and periodic opacity resets + pruning eliminate transparent floaters."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how 3DGS handles view-dependent appearance without an MLP: each Gaussian stores{' '}
                <strong>Spherical Harmonics (SH)</strong> coefficients (degree 3 = 16 basis functions × 3 RGB channels =
                48 floats per splat), which evaluate glossy specular highlights in just a few dot products along the
                viewing direction!
              </p>
            </>
          ),
        },
        {
          id: 'nerf-vs-3dgs-lab-slide',
          title: 'Interactive Lab: NeRF Ray Quadrature vs. 3DGS Tile Splatting',
          subtitle: 'Stage 5 · Explore anisotropic Σ′ projection, alpha blending, FPS scaling, and mip-NeRF IPE',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Interactively test how Gaussian scale, rotation, depth, and opacity change Σ′ and pixel weights, and compare 3DGS FPS against ray-marched NeRFs.',
          visual: <NerfVs3dgsSplattingLab />,
          notes: (
            <>
              <p>
                Try two quick experiments in the lab:
              </p>
              <ol>
                <li>
                  In <strong>1. 3DGS Projection &amp; FPS</strong>, stretch <MathFormula tex="s_x = 2.4" /> vs.{' '}
                  <MathFormula tex="s_y = 0.3" /> and rotate <MathFormula tex="\theta" /> — watch the off-diagonal{' '}
                  <MathFormula tex="\Sigma'_{xy}" /> peak at <MathFormula tex="\pm 45^\circ" />, then drag camera depth{' '}
                  <MathFormula tex="z" /> from <MathFormula tex="1.8\text{ m}" /> to <MathFormula tex="7.0\text{ m}" />{' '}
                  to see perspective shrinkage (<MathFormula tex="\propto 1/z^2" />).
                </li>
                <li>
                  In <strong>2. NeRF Ray &amp; mip-NeRF IPE</strong>, widen the cone footprint radius and watch the
                  high-frequency octave (<MathFormula tex="l=4" />) attenuate toward zero while <MathFormula tex="l=1" />{' '}
                  remains intact.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: '4d-controlnet-and-metric-depth',
      number: '10.2.2',
      title: '4D Dynamic Scenes, ControlNet Conditioning & Monocular Metric Depth',
      depth: 'sota',
      summary:
        'Extending static 3DGS to 4D dynamic motion, conditioning diffusion generators with ControlNet zero-convolutions, and bridging relative vs. metric depth foundations (Depth Anything V2).',
      prerequisites: ['10.2.1 3D Gaussian Splatting primitives and diffusion U-Nets/DiTs'],
      terms: ['4D Gaussian Splatting', 'Deformation Field', 'ControlNet', 'Zero-Convolution', 'Affine-Invariant Depth', 'Depth Anything V2'],
      slides: [
        {
          id: '4dgs-control-depth-vocab',
          title: 'From Static 3D Snapshots to 4D Motion, Spatial Control & Metric Depth',
          subtitle: 'Stage 1 · Motivating problem & plain-English SOTA vocabulary primer',
          tag: 'SOTA · Foundations',
          fragments: 1,
          takeaway:
            'Real-world scenes move over time (4DGS), generative models need pixel-exact geometry constraints (ControlNet), and monocular depth models must separate relative ordering from true metric scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Three Frontiers Connecting 3D Vision &amp; Generation</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Static 3DGS freezes a single instant in time. To capture dancing humans or deformable robotics scenes
                  in real time, we extend Gaussians into <strong>4D (<MathFormula tex="x, y, z, t" />)</strong>.
                  Meanwhile, when generating or editing scenes with diffusion models, text prompts alone cannot dictate
                  exact edge/depth layout — requiring <strong>ControlNet</strong> fed by robust monocular depth
                  foundations like <strong>Depth Anything V2</strong>.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">4D Dynamic Scenes</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Deformable 3DGS / 4DGS:</strong> Canonical 3D Gaussians warped by a HexPlane/MLP time
                      deformation <MathFormula tex="(\Delta\boldsymbol{\mu}, \Delta q, \Delta s)" />, or explicit 4D
                      covariance slices evaluated at timestamp <MathFormula tex="t" />.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">ControlNet Conditioning</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Zero-Convolution (<span className="mono">1×1</span>):</strong> Locks pretrained diffusion
                      backbone while a trainable encoder copy injects Canny edges, depth maps, or normals safely from
                      step 0.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Monocular Metric Depth</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Depth Anything V2:</strong> Synthetic 3D teacher + 62M pseudo-labeled real images yield
                      razor-sharp affine depth, fine-tuned into metric meters.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how tightly these three technologies interlock in modern 2024–2026 CV pipelines: a monocular metric
                depth foundation model predicts per-pixel geometry from single images; <strong>ControlNet</strong>{' '}
                uses those depth/Canny maps to enforce 3D structural fidelity during diffusion synthesis; and{' '}
                <strong>4DGS</strong> reconstructs or renders dynamic multi-view videos at 80–120 FPS!
              </p>
            </>
          ),
        },
        {
          id: 'controlnet-depth-diagram',
          title: 'ControlNet Zero-Conv Architecture & Depth Anything V2 Pipeline',
          subtitle: 'Stage 2 · Preserving generative priors while injecting exact spatial & depth constraints',
          tag: 'SOTA · Visual Diagram',
          fragments: 0,
          takeaway:
            'ControlNet’s zero-initialized 1×1 convolutions ensure step-0 gradient stability, while Depth Anything V2’s synthetic-teacher distillation avoids noisy LiDAR holes on glass and thin edges.',
          visual: <ControlNetAndDepthSvg />,
          notes: (
            <>
              <p>
                Walk through both halves of the diagram:
              </p>
              <ul>
                <li>
                  <strong>Panel A (ControlNet):</strong> You clone the pretrained diffusion encoder into a trainable
                  branch, add the conditioning image (Canny edges or depth map), and pass every skip connection through a{' '}
                  <strong>zero-initialized <MathFormula tex="1\times 1" /> conv</strong> (<MathFormula tex="W = 0, b = 0" />).
                  At training step 0, <MathFormula tex="y = \mathcal{F}(x; \Theta) + \mathcal{Z}(\mathcal{F}(x + \mathcal{Z}(c)))" />{' '}
                  evaluates to literally <MathFormula tex="\mathcal{F}(x; \Theta)" /> — zero random corruption of the
                  pretrained model!
                </li>
                <li>
                  <strong>Panel B (Depth Anything V2):</strong> Real-world depth sensors (LiDAR, Kinect, stereo) fail on
                  glass windows, glossy cars, and thin tree branches. Depth Anything V2 trains a massive ViT-G teacher
                  solely on <strong>595K clean synthetic 3D images</strong> (perfect ground truth on hair and glass!),
                  pseudo-labels <strong>62M diverse real images</strong>, and distills fast student models (<span className="mono">ViT-S/B/L</span>)
                  that can be fine-tuned to true metric meters!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Adding Conditional Control to Text-to-Image Diffusion Models (ControlNet)',
              authors: 'L. Zhang, A. Rao, M. Agrawala',
              venue: 'ICCV',
              year: 2023,
            },
            {
              label: '4D Gaussian Splatting for Real-Time Dynamic Scene Rendering',
              authors: 'G. Wu et al.',
              venue: 'CVPR',
              year: 2024,
            },
            {
              label: 'Depth Anything V2',
              authors: 'L. Yang, B. Kang, Z. Huang, Z. Zhao, X. Xu, J. Feng, H. Zhao',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: '4dgs-depth-comparison-chart',
          title: 'Comparing Dynamic 4DGS Speed & Relative vs. Metric Depth Ambiguity',
          subtitle: 'Stage 3 · Why affine scale-shift ambiguity breaks metrology without metric fine-tuning',
          tag: 'Mechanism · Comparison',
          fragments: 1,
          takeaway:
            '4DGS delivers ~80–120 FPS dynamic playback (20×+ faster than D-NeRF), while Depth Anything V2 separates clean affine-invariant structure from camera-calibrated metric scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Dynamic 3D/4D Novel-View Rendering Speed (800×800 / 1080p)"
                defaultScale="log"
                items={[
                  {
                    label: 'D-NeRF (Deformable MLP)',
                    sublabel: 'Per-ray MLP deformation + ray marching',
                    value: 0.15,
                    displayValue: '0.15 FPS',
                    tone: 'danger',
                  },
                  {
                    label: 'HexPlane / K-Planes',
                    sublabel: 'Factorized 4D grid + small MLP decoder',
                    value: 8.5,
                    displayValue: '8.5 FPS',
                    tone: 'warn',
                  },
                  {
                    label: '4DGS (HexPlane + 3DGS)',
                    sublabel: 'Canonical Gaussians + time deformation + tile splat',
                    value: 82,
                    displayValue: '82 FPS',
                    tone: 'ok',
                  },
                  {
                    label: 'Static 3DGS Baseline',
                    sublabel: 'No per-frame deformation evaluation',
                    value: 135,
                    displayValue: '135 FPS',
                    tone: 'accent',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Relative (Affine-Invariant) vs. Metric Depth Math</div>
                  <div className="lab-grid-2">
                    <div style={{ minWidth: 0 }}>
                      <MathFormula tex="\hat{d}_{\text{rel}} \approx s \cdot d_{\text{true}}^{-1} + t \quad (\text{unknown } s, t)" display />
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Great for ControlNet shading &amp; bokeh; cannot tell a toy car at 0.3 m from a real SUV at 6 m!
                      </div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <MathFormula tex="\hat{Z}_{\text{metric}} = \text{Head}_{\text{metric}}\big(f_{\text{ViT}}(I)\big) \in \mathbb{R}_{>0}\text{ (meters)}" display />
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Fine-tuned with focal-length scaling or indoor/outdoor metric heads (e.g., Depth Pro, Depth
                        Anything V2-Metric) for 3DGS init &amp; AR occlusion.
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
                Notice why relative disparity (<MathFormula tex="1/Z" />) is trained with a scale-and-shift invariant
                loss: because a single monocular photo has fundamental focal-length vs. distance ambiguity (a close
                miniature vs. a distant building project identically onto pixels unless camera intrinsics or known object
                priors resolve scale <MathFormula tex="s" /> and shift <MathFormula tex="t" />).
              </p>
            </>
          ),
        },
        {
          id: 'neural-3d-triage-check',
          title: 'Staff Production Triage & Retrieval Check',
          subtitle: 'Stage 4 · Fixing 3DGS floaters, ControlNet conflicts & Predict → Observe → Explain',
          tag: 'Check · Production Triage',
          fragments: 1,
          takeaway:
            '3DGS floaters stem from uncalibrated poses or view-overfitting; ControlNet over-conditioning suppresses prompt semantics unless guidance scale and end-step are scheduled.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Callout kind="pitfall" title="3DGS Floaters & Camera Popping">
                  Camera-near cloudy &quot;floaters&quot; appear when training views lack overlap or exposure varies
                  between photos. Fix with <strong>2DGS / Mip-Splatting</strong> anti-aliasing, depth-distortion
                  regularization, and per-image appearance embeddings!
                </Callout>
                <Callout kind="production" title="ControlNet Conditioning Balance">
                  Setting ControlNet conditioning scale too high (<span className="mono">&gt; 1.2</span>) or using noisy
                  relative depth maps forces plastic textures. Stop ControlNet injection around{' '}
                  <span className="mono">75–85%</span> of denoising steps so fine textures refine cleanly.
                </Callout>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="Why does ControlNet initialize its 1×1 bridge convolutions with weights W = 0 and bias b = 0, and why doesn’t training stay stuck at zero gradient?"
                  options={[
                    {
                      id: 'a',
                      label: 'Zero weights guarantee the frozen U-Net becomes linear and convex',
                    },
                    {
                      id: 'b',
                      label: 'Zero-conv forces the diffusion model to ignore the text prompt permanently',
                    },
                    {
                      id: 'c',
                      label: 'Zero-conv converts Canny edge maps into 3D Gaussian covariances',
                    },
                    {
                      id: 'd',
                      label: 'At step 0 the bridge adds zero noise to the frozen backbone, while ∂L/∂W = (∂L/∂y)·xᵀ is non-zero whenever input feature x ≠ 0, allowing smooth progressive conditioning',
                      detail: 'Bias=0, W=0 gives y_0 = 0 (safe prior preservation), yet ∂(W·x)/∂W = xᵀ ≠ 0 wakes up W on step 1!',
                    },
                  ]}
                  correctId="d"
                  explanation="For a linear layer y = Wx + b with W=0, b=0, forward output is 0 at step 0 (zero perturbation to the pretrained diffusion U-Net). However, the gradient ∂L/∂W = (∂L/∂y) · xᵀ depends on the non-zero input activation x (from the trainable encoder copy), so W updates immediately on the first backward pass!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                That zero-convolution trick generalizes beyond UNet ControlNets to modern Diffusion Transformers (DiTs /
                Flux ControlNet): initializing residual adapter projections to zero preserves pretrained generation
                quality from iteration 0 while letting spatial hints (depth, Canny, normals) blend in smoothly.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
