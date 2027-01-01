import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart, SequenceDiagram } from '@/primitives';

function SchurComplementSvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Sparse block arrow-head Hessian structure H = [U W; W^T V] in Bundle Adjustment where V is block-diagonal"
    >
      {/* Matrix Box */}
      <text x="155" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        BA Normal Equations H * delta = -g
      </text>

      {/* U block (Cameras) */}
      <rect x="45" y="34" width="60" height="60" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="75" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">U</text>
      <text x="75" y="106" textAnchor="middle" fontSize="9" fill="var(--text-muted)">C cams</text>

      {/* W block */}
      <rect x="110" y="34" width="155" height="60" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="187" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">W (sparse visibility)</text>

      {/* W^T block */}
      <rect x="45" y="99" width="60" height="90" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="75" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">W^T</text>

      {/* V block-diagonal */}
      <rect x="110" y="99" width="155" height="90" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={116 + i * 29}
          y={104 + i * 16}
          width="24"
          height="14"
          rx="2"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
          strokeWidth="1.3"
        />
      ))}
      <text x="187" y="183" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        V: 3x3 Block-Diagonal (P points!)
      </text>

      {/* Arrow & Schur Complement Explanation */}
      <rect x="295" y="34" width="425" height="155" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="507" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Schur Complement Makes Million-Point BA Fast
      </text>
      <text x="312" y="83" fontSize="10" fill="var(--text-secondary)">
        1. Cameras never directly interact with other cameras in V; 3D points
      </text>
      <text x="312" y="99" fontSize="10" fill="var(--text-secondary)">
        never interact with other 3D points -&gt; V is strictly 3x3 block-diagonal!
      </text>
      <text x="312" y="122" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Inverting V takes O(P) tiny 3x3 inversions (milliseconds, not O(P^3))!
      </text>
      <text x="312" y="145" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. Reduced Camera System: (U - W V^-1 W^T) delta_c = b_c - W V^-1 b_p
      </text>
      <text x="312" y="168" fontSize="10" fill="var(--text-muted)">
        Solves only C cameras (e.g. 500 poses) instead of (6C + 3P = 1,000,000) vars!
      </text>
    </svg>
  );
}

export const pnpBundleAdjustmentAnd3dFoundationsTopic: Topic = {
  id: 'pnp-bundle-adjustment-and-3d-foundations',
  number: '4.3',
  title: 'PnP, Bundle Adjustment & COLMAP vs. DUSt3R / VGGT',
  summary:
    'Localize cameras from 2D-3D matches using PnP, jointly optimize poses and 3D structure via sparse Schur-complement Bundle Adjustment, and compare classical COLMAP SfM against 2024–2026 DUSt3R and VGGT 3D foundation models.',
  status: 'ready',
  sections: [
    {
      id: 'pnp-and-sparse-bundle-adjustment',
      number: '4.3.1',
      title: 'Perspective-n-Point (PnP) & Sparse Schur Bundle Adjustment',
      depth: 'mechanism',
      summary:
        'Estimate a camera\'s 6-DoF pose against a known 3D point cloud via P3P/EPnP, then refine all cameras and 3D points simultaneously using the Schur complement.',
      terms: ['PnP', 'P3P', 'EPnP', 'Bundle Adjustment', 'reprojection error', 'Schur complement', 'gauge ambiguity'],
      slides: [
        {
          id: 'cv-ch4-pnp-ba-math',
          title: 'Perspective-n-Point (PnP) & The Bundle Adjustment Objective',
          subtitle: 'Once 3D points are triangulated, new views register via 2D-3D PnP before nonlinear Bundle Adjustment polishes the whole map.',
          tag: 'Mechanism',
          fragments: 2,
          takeaway: 'Minimal P3P solves 6-DoF pose from 3 2D-3D pairs inside RANSAC; Bundle Adjustment minimizes total pixel reprojection error with robust Huber/Cauchy loss.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Perspective-n-Point (PnP) Pose Estimation
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Given calibrated <span className="mono">K</span> and known 3D points{' '}
                    <span className="mono">X_i</span> matched to 2D pixels <span className="mono">x_i</span>, find{' '}
                    <span className="mono">[R | t]</span> (6 DoF):
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>P3P (3 points = 6 eqs):</strong> Minimal RANSAC solver using law of cosines on ray angles; yields up to 4 roots (disambiguated by 4th point!).</li>
                    <li><strong>EPnP / SQPnP (n &gt;= 4):</strong> Expresses 3D points as weighted sums of 4 virtual control points—runs in <span className="mono">O(n)</span>!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Bundle Adjustment Nonlinear Objective
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\min_{\{R_i, \mathbf{t}_i, K_i\}, \{\mathbf{X}_j\}} \sum_{i=1}^{C} \sum_{j=1}^{P} v_{ij}\, \rho\!\left(\left\|\mathbf{x}_{ij} - \pi\!\left(K_i, R_i, \mathbf{t}_i, \mathbf{X}_j\right)\right\|_2^2\right)`}
                  />
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Here <span className="mono">v_ij in &#123;0,1&#125;</span> is visibility and{' '}
                    <span className="mono">rho(.)</span> is a robust Cauchy/Huber kernel dampening residual outliers.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is it called <strong>Bundle Adjustment</strong>? Because it simultaneously adjusts the{' '}
                <em>bundle of light rays</em> leaving every 3D point toward every camera optical center so that every
                reprojection error shrinks to sub-pixel precision! Notice also the <strong>7-DoF gauge freedom</strong>{' '}
                in uncalibrated/monocular BA: rotating, translating, or uniformly scaling the entire world (all cameras +
                all 3D points) leaves every 2D projection unchanged—so solvers anchor the first camera pose and fix one
                baseline length (or use Levenberg–Marquardt damping <span className="mono">+ lambda I</span>).
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-schur-complement',
          title: 'Sparsity & The Schur Complement Trick in Bundle Adjustment',
          subtitle: 'How Ceres / g2o / COLMAP optimize 500,000+ 3D landmarks in milliseconds instead of choking on a dense O((C+P)^3) linear solve.',
          tag: 'Derivation',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SchurComplementSvg />
              <Derivation
                title="Eliminating 3D Landmarks via Schur Complement"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Partition Normal Equations (Gauss–Newton / LM)',
                    tex: String.raw`\begin{bmatrix} U & W \\ W^T & V \end{bmatrix} \begin{bmatrix} \Delta \mathbf{c} \\ \Delta \mathbf{p} \end{bmatrix} = -\begin{bmatrix} \mathbf{b}_c \\ \mathbf{b}_p \end{bmatrix}`,
                    note: 'U = J_c^T J_c + lambda I (cameras), V = J_p^T J_p + lambda I (points), W = J_c^T J_p (camera-point cross terms).',
                  },
                  {
                    label: '2. Block Elimination via V^-1 (3x3 per point!)',
                    tex: String.raw`\left(U - W V^{-1} W^T\right) \Delta \mathbf{c} = -\mathbf{b}_c + W V^{-1} \mathbf{b}_p`,
                    note: 'Solve the tiny C-camera reduced system via Cholesky or Preconditioned Conjugate Gradient (PCG).',
                  },
                  {
                    label: '3. Back-Substitute for All 3D Points',
                    tex: String.raw`\Delta \mathbf{p} = -V^{-1}\left(\mathbf{b}_p + W^T \Delta \mathbf{c}\right)`,
                    note: 'Costs only O(P) embarrassingly parallel 3x3 matrix-vector multiplies!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Pause to appreciate how dramatic that speedup is: with <span className="mono">C = 200</span> cameras
                and <span className="mono">P = 100,000</span> 3D points, a dense Hessian has{' '}
                <span className="mono">301,200</span> unknowns—requiring <span className="mono">~10^16</span> FLOPs and
                360 GB of RAM per step! Exploiting the <strong>block-diagonal structure of V</strong> via the Schur
                complement shrinks the linear solve to <span className="mono">1,200 x 1,200</span> (solved in ~15 ms!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'colmap-vs-dust3r-vggt-sota',
      number: '4.3.2',
      title: 'COLMAP Incremental SfM vs. DUSt3R & VGGT (2024–2026)',
      depth: 'sota',
      summary:
        'Compare the classical sequential COLMAP Structure-from-Motion pipeline against 2024–2026 feed-forward 3D foundation models DUSt3R and VGGT, and triage production SfM failures.',
      terms: ['COLMAP', 'Structure from Motion', 'DUSt3R', 'MASt3R', 'VGGT', 'pointmap', 'scale ambiguity'],
      slides: [
        {
          id: 'cv-ch4-colmap-vs-foundation',
          title: 'Classical COLMAP SfM vs. Feed-Forward 3D Foundations (DUSt3R / VGGT)',
          subtitle: 'Shifting from multi-stage sparse keypoint correspondence pipelines to unified Transformer geometry regression.',
          tag: 'SOTA',
          visual: (
            <SequenceDiagram
              title="COLMAP Incremental SfM vs. DUSt3R & VGGT Execution Flow"
              actors={[
                { id: 'input', label: 'Multi-View RGB', sublabel: 'N uncalibrated images' },
                { id: 'colmap', label: 'COLMAP (2016)', sublabel: 'Classical Geometric SfM' },
                { id: 'dust3r', label: 'DUSt3R / MASt3R (2024)', sublabel: 'Pairwise Pointmap' },
                { id: 'vggt', label: 'VGGT (2025–2026)', sublabel: 'Feed-Forward Multi-View' },
              ]}
              steps={[
                {
                  from: 'input',
                  to: 'colmap',
                  label: '1. RootSIFT + VocabTree + RANSAC F/E',
                  detail: 'Detects sparse corners, matches pairwise descriptors, and verifies epipolar geometry before 3D begins.',
                  cost: 'Minutes–Hours',
                },
                {
                  from: 'colmap',
                  to: 'colmap',
                  label: '2. Seed Pair -> Incremental PnP + Schur BA',
                  detail: 'Triangulates initial 2-view seed, registers images one-by-one with PnP, and runs periodic global BA.',
                  cost: '< 0.5 px RMS',
                },
                {
                  from: 'input',
                  to: 'dust3r',
                  label: '3. Cross-Attention ViT Pairwise Pointmaps',
                  detail: 'DUSt3R takes image pairs directly (zero intrinsics/matching needed!) and predicts dense 3D pointmaps X_1,1 and X_2,1 in Camera 1 frame + confidence.',
                  cost: 'Pairwise + Global Align',
                },
                {
                  from: 'input',
                  to: 'vggt',
                  label: '4. Joint N-View Alternating Attention',
                  detail: 'VGGT processes all N frames in a single feed-forward pass (<1s!), jointly outputting camera extrinsics/intrinsics, dense depth maps, 3D pointmaps, and point tracks.',
                  cost: '< 1s Feed-Forward',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the architectural revolution from 2024 to 2026:
              </p>
              <ul>
                <li><strong>COLMAP (2016):</strong> Gold standard for sub-millimeter survey accuracy when texture is abundant and overlap is high—yet brittle on blank walls, specular glass, or sparse wide-baseline views (only 3–5 photos), and slow on thousands of frames.</li>
                <li><strong>DUSt3R (CVPR 2024) &amp; MASt3R:</strong> Replaced the entire feature-matching + triangulation + pose stack for image pairs using a ViT encoder/cross-attention decoder predicting dense <strong>3D pointmaps</strong> directly in a shared coordinate frame, followed by lightweight global alignment (or MASt3R-SfM dense matching).</li>
                <li><strong>VGGT (CVPR 2025 Best Paper / 2025–2026):</strong> Eliminates pairwise alignment bottlenecks by applying alternating frame-wise and global cross-view self-attention across <em>all N frames simultaneously</em>—regressing cameras, depth, 3D pointmaps, and dense tracks in under a second!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'cv-ch4-sfm-metrics',
          title: 'Comparing Classical SfM vs. Feed-Forward 3D Foundations',
          subtitle: 'Speed, textureless resilience, and where classical Bundle Adjustment still wins.',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="3D Reconstruction Regimes: Typical Latency & Precision Profile (16-Frame Scene)"
              defaultScale="log"
              items={[
                { label: 'COLMAP (SIFT + Incremental BA)', sublabel: 'Sub-pixel accuracy (0.3 px); fails on sparse/blank walls', value: 18000, displayValue: '~18,000 ms (CPU)', tone: 'accent' },
                { label: 'DUSt3R + Global Alignment', sublabel: 'Dense pointmaps on wide baselines; pairwise O(N^2) alignment', value: 3200, displayValue: '~3,200 ms (GPU)', tone: 'purple' },
                { label: 'VGGT Feed-Forward Transformer', sublabel: 'Joint cameras + depth + tracks in 1 pass; optional BA polish', value: 220, displayValue: '~220 ms (GPU)', tone: 'ok' },
              ]}
              footnote="In high-precision photogrammetry and 3D Gaussian Splatting (Ch 10), production teams increasingly run VGGT/MASt3R for rock-solid initialization (even on textureless scenes) followed by a quick sparse Schur BA pass to lock sub-pixel camera precision."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the old and new paradigms complement each other: learned foundations eliminate{' '}
                <em>initialization failure</em> on sparse or textureless captures, while classical Bundle Adjustment
                guarantees <em>strict geometric consistency</em> across loop closures and large multi-room surveys!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-sfm-triage-check',
          title: 'Staff Production Triage & SfM Retrieval Check',
          subtitle: 'Diagnose monocular scale ambiguity, drift, and why Schur complement BA scales to huge reconstructions.',
          tag: 'Triage & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="pitfall" title="Production Traps: Monocular Scale Ambiguity & Trajectory Drift">
                <strong>1. Monocular Scale Ambiguity:</strong> Pure RGB SfM (COLMAP, ORB-SLAM monocular) can NEVER recover absolute meters—a 1/10th scale model room photographed with 1/10th camera baseline yields identical images! Always fuse wheel odometry, stereo baseline <span className="mono">B</span>, IMU pre-integration, or calibrated known-size markers (AprilTags) for metric robotics.<br />
                <strong>2. Open-Loop Drift:</strong> Sequential PnP accumulates tiny rotation/scale errors over long hallways unless loop-closure (BoW / NetVLAD + pose-graph + global BA) ties start and end together.
              </Callout>
              <CheckQuestion
                prompt="You are running Bundle Adjustment on a city-block reconstruction with C = 150 cameras (6 DoF each) and P = 80,000 triangulated 3D points (3 DoF each). Why does the Schur complement solve this in milliseconds instead of inverting a 240,900 x 240,900 matrix?"
                scenario="Normal matrix H = [[U, W], [W^T, V]] where U is 900x900 and V is 240,000x240,000"
                options={[
                  { id: 'a', label: 'The Schur complement forces every camera rotation matrix to equal the identity', detail: 'Gauge fix' },
                  { id: 'b', label: 'Bundle Adjustment drops all 3D point variables and optimizes only Fundamental matrices', detail: 'Pointless BA' },
                  { id: 'c', label: 'Each camera is optimized independently without coupling to shared 3D points', detail: 'Ignores W' },
                  { id: 'd', label: '3D points do not directly observe each other in reprojection residuals, making V strictly 3x3 block-diagonal (O(P) to invert)', detail: 'Eliminating V reduces the system to a 900x900 camera-only matrix U - W V^-1 W^T' },
                ]}
                correctId="d"
                explanation="Every reprojection residual r_ij depends on ONLY ONE camera i and ONLY ONE 3D point j. Therefore, no residual couples two different 3D points j and k, making the bottom-right Hessian block V strictly 3x3 block-diagonal! Inverting 80,000 independent 3x3 blocks costs O(P) microseconds, leaving only the 900x900 reduced camera system."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice our 4-chapter arc now clicks together seamlessly: Chapter 1 turned photons into filtered pixel
                arrays; Chapter 2 extracted invariant corners and matched them with RANSAC; Chapter 3 calibrated{' '}
                <span className="mono">K[R|t]</span> and distortion; and Chapter 4 turned 2D pixel correspondences into
                full 3D metric geometry and camera poses!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
