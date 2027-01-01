import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, MathFormula } from '@/primitives';

function ZhangCheckerboardSvg() {
  return (
    <svg
      viewBox="0 0 740 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Zhang's planar checkerboard calibration capturing multiple tilted views to solve for K and distortion"
    >
      <defs>
        <marker id="zhArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Camera */}
      <rect x="35" y="72" width="70" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="105,86 128,72 128,126 105,112" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="70" y="103" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Camera</text>

      {/* Board Pose 1 */}
      <g transform="translate(215, 22) rotate(-14)">
        <rect x="0" y="0" width="95" height="68" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
        <rect x="10" y="10" width="18" height="16" fill="var(--text)" />
        <rect x="46" y="10" width="18" height="16" fill="var(--text)" />
        <rect x="28" y="26" width="18" height="16" fill="var(--text)" />
        <rect x="64" y="26" width="18" height="16" fill="var(--text)" />
        <rect x="10" y="42" width="18" height="16" fill="var(--text)" />
        <rect x="46" y="42" width="18" height="16" fill="var(--text)" />
      </g>
      <text x="268" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">View 1: H1 (tilted)</text>

      {/* Board Pose 2 */}
      <g transform="translate(225, 128) rotate(12)">
        <rect x="0" y="0" width="95" height="54" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
        <rect x="12" y="8" width="16" height="13" fill="var(--text)" />
        <rect x="44" y="8" width="16" height="13" fill="var(--text)" />
        <rect x="28" y="21" width="16" height="13" fill="var(--text)" />
        <rect x="60" y="21" width="16" height="13" fill="var(--text)" />
      </g>
      <text x="348" y="168" fontSize="9.5" fontWeight="700" fill="var(--purple)">View 2..N: H_i (varying pitch/yaw)</text>

      <line x1="135" y1="88" x2="205" y2="62" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#zhArr)" />
      <line x1="135" y1="108" x2="215" y2="148" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#zhArr)" />

      {/* Pipeline box */}
      <rect x="405" y="22" width="315" height="158" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="562" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Zhang&rsquo;s Calibration Pipeline (Z_w = 0)
      </text>
      <text x="422" y="72" fontSize="10" fill="var(--text-secondary)">
        1. Detect sub-pixel saddle corners per view i
      </text>
      <text x="422" y="93" fontSize="10" fill="var(--accent)">
        2. Fit planar homography H_i = [h1, h2, h3] via DLT
      </text>
      <text x="422" y="114" fontSize="10" fill="var(--ok)">
        3. Solve 2 linear eqs/view on B = K^-T K^-1 (IAC)
      </text>
      <text x="422" y="135" fontSize="10" fill="var(--purple)">
        4. Extract K (Cholesky) + [R_i | t_i] closed-form
      </text>
      <text x="422" y="156" fontSize="10" fill="var(--warn)">
        5. Nonlinear LM polish for K, [R_i|t_i], (k1, k2, p1, p2)
      </text>
    </svg>
  );
}

const ZHANG_CODE = `import cv2
import numpy as np

# 9x6 inner corners on a 25 mm checkerboard (Z_w = 0 plane)
objp = np.zeros((9 * 6, 3), np.float32)
objp[:, :2] = np.mgrid[0:9, 0:6].T.reshape(-1, 2) * 0.025

objpoints, imgpoints = [], []
for frame in calibration_frames:
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    ok, corners = cv2.findChessboardCornersSB(gray, (9, 6))
    if ok:
        objpoints.append(objp)
        imgpoints.append(corners)

rms, K, dist, rvecs, tvecs = cv2.calibrateCamera(
    objpoints, imgpoints, gray.shape[::-1], None, None
)
print(f"Reprojection RMS: {rms:.3f} px")  # Target < 0.30 px for metrology!`;

export const zhangCalibrationAndMetrologyTopic: Topic = {
  id: 'zhang-calibration-and-metrology',
  number: '3.3',
  title: "Zhang's Calibration & Single-View 3D Metrology",
  summary:
    "Derive Zhang's planar checkerboard calibration constraints on the Image of the Absolute Conic B = K^-T K^-1, run OpenCV calibration diagnostics, and perform single-view 3D height metrology using cross-ratios.",
  status: 'ready',
  sections: [
    {
      id: 'zhang-planar-calibration',
      number: '3.3.1',
      title: "Zhang's Planar Checkerboard Calibration",
      depth: 'mechanism',
      summary:
        'See why sliding a cheap printed checkerboard at 3+ angles provides enough linear equations to recover all 5 intrinsic parameters plus radial distortion.',
      terms: ["Zhang's method", 'Image of the Absolute Conic', 'Cholesky factorization', 'reprojection RMS error'],
      slides: [
        {
          id: 'cv-ch3-zhang-overview',
          title: 'Why a Printed Flat Checkerboard Replaced Expensive 3D Rigs',
          subtitle: 'Setting the world plane Z_w = 0 reduces projection K[r1, r2, r3, t] to a 3x3 planar homography H = K[r1, r2, t].',
          tag: 'Visual Model',
          visual: <ZhangCheckerboardSvg />,
          notes: (
            <>
              <p>
                Before Zhengyou Zhang (2000), calibrating a camera required machining expensive precision 3D targets
                (two orthogonal planes with known millimeter coordinates). Zhang proved that filming a flat{' '}
                <strong>2D printed checkerboard</strong> from multiple tilted orientations works just as well—and each
                view gives 2 linear constraints on <span className="mono">K</span>!
              </p>
              <p>
                Notice why <strong>at least 3 non-parallel views</strong> are mathematically required when skew{' '}
                <span className="mono">s</span> is unknown: <span className="mono">B = K^-T K^-1</span> is a symmetric{' '}
                <span className="mono">3x3</span> matrix (6 entries, 5 DoF up to scale), and each checkerboard image yields{' '}
                2 independent linear equations (<span className="mono">3 * 2 = 6 &gt;= 5</span>). In practice, capture{' '}
                <strong>15–25 diverse tilted/corner-filling views</strong> to also constrain <span className="mono">k_1, k_2</span>!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-zhang-derivation',
          title: "Deriving Zhang's Two Constraints on B = K^-T K^-1",
          subtitle: 'Orthonormality of rotation columns r1 and r2 turns every planar homography H into two linear equations on the symmetric matrix B.',
          tag: 'Derivation',
          takeaway: 'r1^T r2 = 0 and ||r1|| = ||r2|| yield h1^T B h2 = 0 and h1^T B h1 = h2^T B h2—solving K in closed form before nonlinear bundle refinement.',
          visual: (
            <Derivation
              title="Zhang's Planar Calibration Derivation (Z_w = 0)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Homography From Board Plane (Z_w = 0) to Image',
                  tex: String.raw`\mathbf{x} \sim K \begin{bmatrix} \mathbf{r}_1 & \mathbf{r}_2 & \mathbf{r}_3 & \mathbf{t} \end{bmatrix} \begin{bmatrix} X_w \\ Y_w \\ 0 \\ 1 \end{bmatrix} \implies H = \lambda K \begin{bmatrix} \mathbf{r}_1 & \mathbf{r}_2 & \mathbf{t} \end{bmatrix}`,
                  note: 'Here H = [h1, h2, h3] is estimated per view from known checkerboard corner coordinates (e.g., 25 mm grid) via DLT.',
                },
                {
                  label: '2. Rotation Orthonormality Constraints',
                  tex: String.raw`\mathbf{r}_1 = \lambda^{-1} K^{-1}\mathbf{h}_1,\quad \mathbf{r}_2 = \lambda^{-1} K^{-1}\mathbf{h}_2,\quad \mathbf{r}_1^T \mathbf{r}_2 = 0,\quad \|\mathbf{r}_1\|_2 = \|\mathbf{r}_2\|_2`,
                  note: 'Because R is a 3D rotation matrix, its first two columns are orthogonal and have equal unit length.',
                },
                {
                  label: '3. Linear Equations on Symmetric B = K^-T K^-1',
                  tex: String.raw`\mathbf{h}_1^T B\, \mathbf{h}_2 = 0,\qquad \mathbf{h}_1^T B\, \mathbf{h}_1 - \mathbf{h}_2^T B\, \mathbf{h}_2 = 0`,
                  note: 'B has 6 unknown entries b = [B11, B12, B22, B13, B23, B33]^T. Stacking >= 3 views gives V b = 0, solved via SVD, then Cholesky/closed-form recovers K!',
                },
                {
                  label: '4. Nonlinear Levenberg–Marquardt Refinement',
                  tex: String.raw`\min_{K, \mathbf{k}, \{R_i, \mathbf{t}_i\}} \sum_{i=1}^{N} \sum_{j=1}^{M} \left\|\mathbf{x}_{ij} - \pi\!\left(K, \mathbf{k}, R_i, \mathbf{t}_i, \mathbf{X}_j\right)\right\|_2^2`,
                  note: 'Jointly refines K, lens distortion k=(k1,k2,p1,p2), and all N board poses to sub-pixel (< 0.25 px) reprojection RMS.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <span className="mono">r_3</span> (the 3rd column of <span className="mono">R</span>) comes
                for free once <span className="mono">K</span> is known: <span className="mono">r_1 = lambda * K^-1 h_1</span>,{' '}
                <span className="mono">r_2 = lambda * K^-1 h_2</span>, and <span className="mono">r_3 = r_1 x r_2</span>{' '}
                (followed by SVD polar re-orthogonalization so <span className="mono">R^T R = I</span>!).
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-zhang-code',
          title: 'Code Walkthrough: OpenCV Checkerboard Calibration & Diagnostics',
          subtitle: 'Sub-pixel corner detection with findChessboardCornersSB and evaluating RMS reprojection error.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Zhang Camera Calibration in OpenCV Python"
              filename="calibrate_camera.py"
              language="python"
              code={ZHANG_CODE}
              steps={[
                {
                  title: 'Define Metric 3D Board Coordinates (Z=0)',
                  lines: [4, 5, 6],
                  explanation: 'Square size (0.025 m) only sets translation tvecs scale in meters; K itself is scale-invariant.',
                  tag: 'World Plane',
                },
                {
                  title: 'Detect Corners with Saddle-Point Refinement',
                  lines: [9, 10, 11, 12, 13],
                  explanation: 'findChessboardCornersSB uses a saddle-point detector immune to perspective skew & partial blur.',
                  tag: 'Sub-Pixel',
                },
                {
                  title: 'Run Closed-Form Init + LM Bundle Refinement',
                  lines: [16, 17, 18, 19],
                  explanation: 'calibrateCamera runs Zhang linear B initialization followed by joint LM over K, distortion, and poses.',
                  tag: 'Calibration',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                What counts as a good <span className="mono">rms</span> reprojection error? Under <span className="mono">0.30 px</span>{' '}
                on 1080p frames indicates solid corner coverage and accurate distortion fit. If RMS exceeds{' '}
                <span className="mono">0.8 px</span>, inspect per-view errors—usually one blurry frame, a warped poster
                board, or rolling-shutter motion during hand-held capture is poisoning the fit.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'single-view-3d-metrology-traps',
      number: '3.3.2',
      title: 'Single-View 3D Metrology & Production Calibration Traps',
      depth: 'sota',
      summary:
        'Measure real-world object heights from a single uncalibrated photo using projective cross-ratios, and diagnose degenerate views, thermal drift, and rolling shutter.',
      terms: ['single-view metrology', 'cross-ratio', 'degenerate fronto-parallel view', 'thermal focal drift', 'rolling shutter'],
      slides: [
        {
          id: 'cv-ch3-single-view-metrology',
          title: 'Single-View 3D Metrology via Vanishing Line & Cross-Ratio',
          subtitle: 'Even though perspective projection loses absolute scale, ratios of four collinear points—the cross-ratio—remain invariant!',
          tag: 'Mechanism',
          takeaway: 'Knowing one reference height (e.g., a 1.8 m doorframe) plus the ground horizon line and vertical vanishing point determines any other vertical height on that ground plane.',
          visual: (
            <div className="panel-box">
              <div className="lab-grid-2">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Projective Cross-Ratio Invariant
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\operatorname{CR}(A, B; C, D) = \frac{|AC| \cdot |BD|}{|BC| \cdot |AD|} = \text{const}`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Projective transforms distort lengths and even length ratios—yet the ratio of ratios across 4 collinear
                    points is <strong>100% invariant</strong>!
                  </p>
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Criminisi Height Formula (Ref Height Z_r)
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\frac{Z_x}{Z_r} = \frac{\|\mathbf{t}_x - \mathbf{b}_x\|\;\|\mathbf{v}_z - \mathbf{t}_r\|}{\|\mathbf{t}_r - \mathbf{b}_r\|\;\|\mathbf{v}_z - \mathbf{t}_x\|} \cdot \frac{\|\mathbf{v}_z - \mathbf{i}\|}{\|\mathbf{v}_z - \mathbf{b}_x\|} \dots`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Forensics and sports VAR systems transfer a known vertical stick (<span className="mono">b_r -&gt; t_r</span>)
                    via the horizon line <span className="mono">l_inf</span> onto an unknown suspect/player (<span className="mono">b_x -&gt; t_x</span>)
                    using vertical vanishing point <span className="mono">v_z</span>.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Intuitively, why does this work without <span className="mono">K</span>? Because the horizon line{' '}
                <span className="mono">l_inf</span> marks every 3D point sitting at the exact eye height of the camera
                on the ground plane, and the vertical vanishing point <span className="mono">v_z</span> sits at{' '}
                <span className="mono">Z = infinity</span> along the vertical direction—providing the 4th collinear
                reference point needed to evaluate the cross-ratio!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-calibration-triage-check',
          title: 'Staff Production Triage & Calibration Retrieval Check',
          subtitle: 'Spot degenerate calibration captures, thermal focal drift, and rolling-shutter skew before shipping hardware.',
          tag: 'Triage & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="production" title="Three Hardware Calibration Failure Modes in Fleet Deployment">
                <strong>1. Fronto-parallel degeneracy:</strong> Holding the checkerboard flat/parallel to the sensor across all views makes <span className="mono">h1^T B h2 = 0</span> linearly dependent, exploding focal length <span className="mono">f</span>! Always tilt 25°–45° in both pitch and yaw.<br />
                <strong>2. Thermal focal drift:</strong> Plastic lens barrels expand in sunny windshields, shifting <span className="mono">f_x</span> by 1–3% (4+ px shift at corners!). Factory-calibrate across temperature bands or run online self-calibration.<br />
                <strong>3. Rolling-shutter skew:</strong> Consumer CMOS reads rows sequentially (15–30 ms top-to-bottom); fast pan shears vertical poles and breaks static <span className="mono">K[R|t]</span> unless using global-shutter sensors or modeling per-row <span className="mono">R(t_y)</span>.
              </Callout>
              <CheckQuestion
                prompt="You attempt Zhang's checkerboard calibration using 12 photos where you translated the board left, right, up, down, and closer/farther—but kept the board strictly parallel (fronto-parallel) to the camera image plane in every photo. What fails?"
                scenario="Board normal n_b stays parallel to camera optical axis Z in all 12 frames"
                options={[
                  { id: 'a', label: 'Checkerboard saddle corners cannot be detected', detail: 'Corner detector fails' },
                  { id: 'b', label: 'Radial distortion k1 becomes infinite', detail: 'Polynomial diverges' },
                  { id: 'c', label: 'The rotation matrix det(R) becomes -1', detail: 'Reflection' },
                  { id: 'd', label: 'All homographies collapse to similarity transforms; focal length f is unobservable (singular system)', detail: 'h1^T B h1 - h2^T B h2 gives 0 = 0 tautologies' },
                ]}
                correctId="d"
                explanation="When the board stays fronto-parallel, each H is just scaled/rotated 2D similarity (h1 = [s cos, s sin, 0]^T, h2 = [-s sin, s cos, 0]^T). Both Zhang constraints become trivial 0=0 identities or leave f completely ambiguous with distance tz! Tilting the board >= 25 degrees introduces perspective foreshortening that pins f."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Every robotics engineer learns this lesson the hard way: <em>translation of a flat board without tilt
                never identifies focal length</em>—you need perspective foreshortening across tilted planes AND corners
                near all four edges of the image to pin <span className="mono">(k_1, k_2)</span>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
