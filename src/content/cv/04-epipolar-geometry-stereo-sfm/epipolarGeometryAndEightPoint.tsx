import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function EpipolarGeometrySvg() {
  return (
    <svg
      viewBox="0 0 760 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Two-view epipolar geometry showing camera centers O1 and O2, 3D point X, epipolar plane, epipoles e1 and e2, and epipolar lines l1 and l2"
    >
      {/* Epipolar Plane Triangle */}
      <polygon
        points="135,185 625,185 385,36"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
        opacity="0.7"
      />

      {/* Baseline */}
      <line x1="135" y1="185" x2="625" y2="185" stroke="var(--text)" strokeWidth="2.2" />
      <text x="380" y="205" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Baseline t (O1 -&gt; O2)
      </text>

      {/* Camera Centers */}
      <circle cx="135" cy="185" r="5.5" fill="var(--danger)" />
      <text x="125" y="204" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">O1</text>

      <circle cx="625" cy="185" r="5.5" fill="var(--danger)" />
      <text x="635" y="204" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">O2</text>

      {/* 3D Point X */}
      <circle cx="385" cy="36" r="6" fill="var(--ok)" />
      <text x="385" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3D Point X
      </text>

      {/* Image Plane 1 (tilted quad) */}
      <polygon points="182,88 265,112 265,212 182,190" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" opacity="0.88" />
      <text x="200" y="82" fontSize="10" fontWeight="700" fill="var(--accent)">Image 1</text>

      {/* Image Plane 2 */}
      <polygon points="578,88 495,112 495,212 578,190" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.8" opacity="0.88" />
      <text x="538" y="82" fontSize="10" fontWeight="700" fill="var(--teal)">Image 2</text>

      {/* Rays */}
      <line x1="135" y1="185" x2="385" y2="36" stroke="var(--warn)" strokeWidth="2" />
      <line x1="625" y1="185" x2="385" y2="36" stroke="var(--warn)" strokeWidth="2" />

      {/* Epipoles */}
      <circle cx="222" cy="185" r="4" fill="var(--purple)" />
      <text x="222" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">e1</text>
      <circle cx="538" cy="185" r="4" fill="var(--purple)" />
      <text x="538" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">e2</text>

      {/* Image points x1, x2 */}
      <circle cx="235" cy="125" r="4.5" fill="var(--ok)" />
      <text x="247" y="124" fontSize="10.5" fontWeight="700" fill="var(--ok)">x</text>
      <circle cx="525" cy="125" r="4.5" fill="var(--ok)" />
      <text x="509" y="124" fontSize="10.5" fontWeight="700" fill="var(--ok)">x&apos;</text>

      {/* Epipolar lines l1, l2 */}
      <line x1="216" y1="196" x2="245" y2="105" stroke="var(--purple)" strokeWidth="2" />
      <text x="251" y="156" fontSize="10" fontWeight="700" fill="var(--purple)">l</text>
      <line x1="544" y1="196" x2="515" y2="105" stroke="var(--purple)" strokeWidth="2" />
      <text x="498" y="156" fontSize="10" fontWeight="700" fill="var(--purple)">l&apos; = F x</text>

      <text x="380" y="125" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Epipolar Plane
      </text>
    </svg>
  );
}

export const epipolarGeometryAndEightPointTopic: Topic = {
  id: 'epipolar-geometry-and-eight-point',
  number: '4.1',
  title: 'Epipolar Geometry, E vs. F & Triangulation',
  summary:
    'Understand why a 2D point in Camera 1 restricts its match in Camera 2 to a 1D epipolar line, distinguish Essential (E) from Fundamental (F) matrices, run the normalized 8-point algorithm, and triangulate 3D points.',
  status: 'ready',
  sections: [
    {
      id: 'epipolar-constraint-intuition',
      number: '4.1.1',
      title: 'Two-View Epipolar Geometry & The Epipolar Constraint',
      depth: 'concept',
      summary:
        'Reduce 2D stereo correspondence search from an entire W x H image down to a single 1D line using coplanarity of viewing rays.',
      terms: ['epipolar plane', 'epipole', 'epipolar line', 'baseline', 'epipolar constraint'],
      slides: [
        {
          id: 'cv-ch4-epipolar-vocab',
          title: 'Why Depth Ambiguity Turns Into a 1D Search Line (Vocabulary)',
          subtitle: 'When a second camera observes the ray leaving Camera 1, that 3D ray projects to a straight line—not a 2D region—in Camera 2.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Every pixel x in Image 1 determines a unique 1D epipolar line l\' = Fx in Image 2 where its true 3D match MUST lie.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Searching for a Pixel Match Across Two Views Without Checking All 2 Million Pixels
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose Camera 1 sees a small pebble at pixel <span className="mono">x</span>. Since single-view
                  projection loses depth <span className="mono">Z</span>, the pebble could sit anywhere along the 3D ray{' '}
                  <span className="mono">O1 -&gt; X</span> (at 1 m, 5 m, or 100 m). Now look at that exact ray from
                  Camera 2&rsquo;s viewpoint: a straight 3D ray viewed through a pinhole camera projects onto a{' '}
                  <strong>straight 1D line</strong>!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Epipolar Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Baseline (<span className="mono">t</span>):</strong> 3D line segment connecting camera optical centers <span className="mono">O1</span> and <span className="mono">O2</span>.</li>
                      <li><strong>Epipole (<span className="mono">e, e&apos;</span>):</strong> Projection of the <em>other</em> camera&rsquo;s optical center onto each image plane.</li>
                      <li><strong>Epipolar Plane:</strong> Unique triangle/plane spanned by <span className="mono">O1</span>, <span className="mono">O2</span>, and 3D point <span className="mono">X</span>.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why It Revolutionizes Stereo &amp; SfM
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Epipolar Line (<span className="mono">l&apos; = F x</span>):</strong> Intersection of the epipolar plane with Image 2; all candidate matches lie on <span className="mono">l&apos;</span>.</li>
                      <li><strong>1000x Speedup:</strong> Dense matching searches only <span className="mono">O(W)</span> pixels along <span className="mono">l&apos;</span> instead of <span className="mono">O(WH)</span>!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that ALL epipolar lines in Image 2 pass through the epipole <span className="mono">e2</span> (the
                image of Camera 1&rsquo;s lens center). When two cameras sit side-by-side looking straight ahead (standard
                stereo rig), Camera 1 sits strictly to the left of Camera 2—so <span className="mono">e2</span> lies at
                horizontal infinity <span className="mono">[1, 0, 0]^T</span>, making all epipolar lines horizontal
                scanlines!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-epipolar-diagram',
          title: 'Two-View Epipolar Geometry Diagram',
          subtitle: 'Coplanarity of rays (O1 -> X), (O2 -> X), and baseline (O1 -> O2) enforces x\'^T F x = 0.',
          tag: 'Visual Model',
          visual: <EpipolarGeometrySvg />,
          notes: (
            <>
              <p>
                Trace the diagram carefully: 3D point <span className="mono">X</span> together with camera centers{' '}
                <span className="mono">O1</span> and <span className="mono">O2</span> defines the blue{' '}
                <strong>epipolar plane</strong>. As <span className="mono">X</span> slides closer or farther along the
                yellow ray from <span className="mono">O1</span>, its projection <span className="mono">x&apos;</span>{' '}
                slides strictly along the purple epipolar line <span className="mono">l&apos; = F x</span> in Image 2!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-worked-f-check',
          title: 'Worked Numerical Check: Verifying x\'^T F x = 0 on Pure Horizontal Stereo',
          subtitle: 'Computing the Fundamental matrix F for side-by-side cameras and testing an inlier vs. outlier match.',
          tag: 'Worked Example',
          takeaway: 'For horizontally rectified cameras, F simplifies to [[0,0,0],[0,0,-1],[0,1,0]], so x\'^T F x = v - v\' = 0 (rows must match!).',
          visual: (
            <div className="panel-box">
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>
                Suppose two identical cameras sit side-by-side along X: R = I, t = [-B, 0, 0]^T, and K = I (normalized coords).
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Step 1: Skew-Symmetric [t]_x and E = [t]_x R
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`[\mathbf{t}]_\times = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & B \\ 0 & -B & 0 \end{bmatrix} \implies F \sim E \sim \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}`}
                  />
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Step 2: Test Candidate Pairs
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\mathbf{x}'^T F \mathbf{x} = \begin{bmatrix} u' & v' & 1 \end{bmatrix} \begin{bmatrix} 0 \\ -1 \\ v \end{bmatrix} = v - v' = 0`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Point <span className="mono">x=(0.3, 0.2, 1)</span> &amp; <span className="mono">x&apos;=(0.1, 0.2, 1)</span>: residual = <strong className="mono">0.2 - 0.2 = 0</strong> (valid stereo match!).<br />
                    Point <span className="mono">x&apos;=(0.1, 0.5, 1)</span>: residual = <strong className="mono">-0.3 != 0</strong> (epipolar outlier!).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at how algebraic magic aligns with geometry: for side-by-side cameras, the epipolar constraint{' '}
                <span className="mono">x&apos;^T F x = 0</span> reduces to <span className="mono">v = v&apos;</span>—meaning
                corresponding pixels MUST sit on the same horizontal row!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'essential-fundamental-8point-triangulation',
      number: '4.1.2',
      title: 'Essential vs. Fundamental, Normalized 8-Point & Triangulation',
      depth: 'mechanism',
      summary:
        'Derive E = [t]_x R and F = K\'^-T E K^-1, count their 5 vs. 7 degrees of freedom, solve F with Hartley 8-point + rank-2 SVD, and triangulate 3D points.',
      terms: ['Essential matrix', 'Fundamental matrix', '8-point algorithm', '5-point algorithm', 'DLT triangulation', 'cheirality'],
      slides: [
        {
          id: 'cv-ch4-e-vs-f-derivation',
          title: 'Essential Matrix (E) vs. Fundamental Matrix (F)',
          subtitle: 'E lives in calibrated normalized camera rays (5 DoF); F includes unknown intrinsics K and K\' (7 DoF).',
          tag: 'Derivation',
          takeaway: 'Both E and F are singular 3x3 rank-2 matrices: E has two equal nonzero singular values (sigma, sigma, 0) encoding rigid pose, while F = K\'^-T E K^-1 works directly in pixels.',
          visual: (
            <Derivation
              title="Deriving E = [t]_x R and F = K'^-T E K^-1 from Coplanarity"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Calibrated Ray Coplanarity (E)',
                  tex: String.raw`\hat{\mathbf{x}}' = K'^{-1}\mathbf{x}',\quad \hat{\mathbf{x}} = K^{-1}\mathbf{x};\qquad \hat{\mathbf{x}}'^{\,T} \big(\mathbf{t} \times (R\hat{\mathbf{x}})\big) = 0`,
                  note: 'In Camera 2 coordinates, ray1 direction is R*x_hat, baseline is t, ray2 is x_hat\'. Triple scalar product = 0 because all 3 vectors lie in the epipolar plane!',
                },
                {
                  label: '2. Essential Matrix E = [t]_x R (5 DoF)',
                  tex: String.raw`\mathbf{t} \times (R\hat{\mathbf{x}}) = [\mathbf{t}]_\times R\hat{\mathbf{x}} \implies \hat{\mathbf{x}}'^{\,T} E\, \hat{\mathbf{x}} = 0,\quad E = [\mathbf{t}]_\times R`,
                  note: '3 DoF for R + 3 DoF for t - 1 overall scale ambiguity = 5 DoF! E always has singular values (sigma, sigma, 0) (Demazure/Huang-Faugeras property).',
                },
                {
                  label: '3. Fundamental Matrix F (7 DoF, Uncalibrated Pixels)',
                  tex: String.raw`(\mathbf{x}'^{\,T} K'^{-T})\, E\, (K^{-1}\mathbf{x}) = 0 \implies F = K'^{-T} E\, K^{-1},\quad \mathbf{x}'^{\,T} F\, \mathbf{x} = 0`,
                  note: 'F has 9 entries - 1 scale - 1 rank-2 constraint (det(F) = 0) = 7 DoF! Right nullspace is epipole e (F e = 0); left nullspace is e\' (F^T e\' = 0).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why recovering pose from <span className="mono">E</span> yields <strong>4 candidate (R, t)</strong>{' '}
                solutions: SVD gives <span className="mono">E = U diag(1,1,0) V^T</span>, from which <span className="mono">t = ±u_3</span>{' '}
                (sign ambiguity) and <span className="mono">R = U W V^T</span> or <span className="mono">U W^T V^T</span>.
                Only <strong>one</strong> of the 4 combinations places triangulated 3D points in front of <em>both</em>{' '}
                cameras (<span className="mono">Z_1 &gt; 0</span> and <span className="mono">Z_2 &gt; 0</span>)—the{' '}
                <strong>cheirality check</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-8point-triangulation',
          title: 'Normalized 8-Point Algorithm & Linear DLT Triangulation',
          subtitle: 'Solving F linearly from 8+ pixel correspondences, enforcing rank-2 singularity, and intersecting two rays in 3D.',
          tag: 'Mechanism',
          fragments: 2,
          takeaway: 'Never skip Hartley coordinate normalization or rank-2 SVD projection when computing F—otherwise epipolar lines fail to intersect at a single epipole.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Hartley Normalized 8-Point Algorithm
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\begin{bmatrix} u'u & u'v & u' & v'u & v'v & v' & u & v & 1 \end{bmatrix} \mathbf{f} = 0`}
                  />
                  <ol style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>Normalize both point sets with <span className="mono">T, T&apos;</span> (centroid 0, RMS <span className="mono">sqrt(2)</span>).</li>
                    <li>Solve <span className="mono">A f = 0</span> from <span className="mono">&gt;= 8</span> matches via SVD (<span className="mono">v_9</span>).</li>
                    <li>Enforce <span className="mono">rank(F) = 2</span>: factor <span className="mono">F_n = U diag(s1,s2,s3) V^T</span> and zero out <span className="mono">s3 &lt;- 0</span>!</li>
                    <li>Denormalize: <span className="mono">F = T&apos;^T F_n T</span>.</li>
                  </ol>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Linear DLT 3D Triangulation
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\mathbf{x} \times (P \mathbf{X}) = \mathbf{0} \implies \begin{bmatrix} u \mathbf{p}_3^T - \mathbf{p}_1^T \\ v \mathbf{p}_3^T - \mathbf{p}_2^T \\ u' \mathbf{p}_3'^{T} - \mathbf{p}_1'^{T} \\ v' \mathbf{p}_3'^{T} - \mathbf{p}_2'^{T} \end{bmatrix} \mathbf{X} = \mathbf{0}`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Because noisy 2D rays never intersect exactly in 3D, DLT SVD solves the closest 3D point{' '}
                    <span className="mono">X = [X,Y,Z,W]^T</span> (minimum algebraic midpoint), followed by 2–3 Gauss–Newton
                    iterations minimizing pixel reprojection error!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why we use the <strong>8-point linear algorithm</strong> inside RANSAC for <span className="mono">F</span>{' '}
                (or Nister&rsquo;s <strong>5-point polynomial solver</strong> when intrinsics <span className="mono">K</span>{' '}
                are known to get <span className="mono">E</span> directly!). Why does Nister&rsquo;s 5-point solver win
                when <span className="mono">K</span> is calibrated? Remember our Chapter 2 RANSAC bound{' '}
                <span className="mono">N = ceil(ln(1-p)/ln(1-w^s))</span>: dropping sample size from{' '}
                <span className="mono">s = 8</span> to <span className="mono">s = 5</span> cuts RANSAC trials by{' '}
                <strong>8x–15x</strong> at 50% outliers, AND avoids planar degeneracy when points lie on a wall!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch4-check-ef',
          title: 'Predict -> Observe -> Explain: E vs. F & Planar Degeneracy',
          subtitle: 'Check why a planar scene breaks F estimation and what distinguishes E from F.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You run the 8-point algorithm to compute the Fundamental matrix F between two drone photos, but all 8 matched keypoints happen to lie on a single flat parking lot (one 3D plane). What happens to F?"
              scenario="All 3D points satisfy n^T X + d = 0 -> x' ~ H x (planar homography)"
              options={[
                { id: 'a', label: 'F becomes uniquely determined with lower reprojection error', detail: 'Planar constraint helps SVD' },
                { id: 'b', label: 'F becomes degenerate (non-unique): any F = [e\']_x H satisfies x\'^T F x = 0 for arbitrary epipole e\'!', detail: '8-point matrix A drops rank because x\' = H x adds extra linear dependence' },
                { id: 'c', label: 'Det(F) becomes +1 instead of 0', detail: 'F becomes orthonormal' },
                { id: 'd', label: 'Triangulation works identically without a baseline', detail: 'Zero parallax ok' },
              ]}
              correctId="b"
              explanation="When all points lie on a plane, x' ~ H x holds exactly. Substituting into x'^T ([e']_x H) x = x'^T (e' x x') = 0 vanishes for ANY choice of epipole e'! Thus planar scenes under-constrain F (leaving 2-DoF ambiguity in e')—which is why SfM systems like COLMAP test BOTH H and F (GRIC / model selection) and switch to Homography or Nister 5-point!"
            />
          ),
          notes: (
            <>
              <p>
                This is one of the deepest geometric traps in visual SLAM and drone mapping: flying high above flat
                ground makes every scene nearly planar, causing uncalibrated 8-point <span className="mono">F</span> to
                hallucinate wild epipoles unless you switch to calibrated 5-point <span className="mono">E</span> or
                homography decomposition!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
