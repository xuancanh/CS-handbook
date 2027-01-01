import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, MathFormula, StateTrace } from '@/primitives';
import { PinholeIntrinsicExtrinsicLab } from './labs/PinholeIntrinsicExtrinsicLab';

function DistortionShapesSvg() {
  return (
    <svg
      viewBox="0 0 740 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of ideal pinhole grid, barrel radial distortion (k1 < 0), and pincushion radial distortion (k1 > 0)"
    >
      {/* Ideal */}
      <rect x="24" y="18" width="210" height="156" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="129" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Ideal Pinhole (k1 = 0)
      </text>
      <rect x="64" y="52" width="130" height="104" fill="none" stroke="var(--ok)" strokeWidth="2" />
      <line x1="129" y1="52" x2="129" y2="156" stroke="var(--ok)" strokeWidth="1.2" />
      <line x1="64" y1="104" x2="194" y2="104" stroke="var(--ok)" strokeWidth="1.2" />

      {/* Barrel */}
      <rect x="265" y="18" width="210" height="156" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="370" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Barrel Distortion (k1 &lt; 0)
      </text>
      <path
        d="M 312 58 Q 370 42 428 58 Q 446 104 428 150 Q 370 166 312 150 Q 294 104 312 58 Z"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <line x1="370" y1="50" x2="370" y2="158" stroke="var(--accent)" strokeWidth="1.2" />
      <line x1="303" y1="104" x2="437" y2="104" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="370" y="170" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Common in wide-angle / action cams
      </text>

      {/* Pincushion */}
      <rect x="506" y="18" width="210" height="156" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="611" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Pincushion Distortion (k1 &gt; 0)
      </text>
      <path
        d="M 544 50 Q 611 66 678 50 Q 660 104 678 158 Q 611 142 544 158 Q 562 104 544 50 Z"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeWidth="2"
      />
      <line x1="611" y1="58" x2="611" y2="150" stroke="var(--warn)" strokeWidth="1.2" />
      <line x1="553" y1="104" x2="669" y2="104" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="611" y="170" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Common in telephoto lenses
      </text>
    </svg>
  );
}

export const intrinsicsExtrinsicsDistortionTopic: Topic = {
  id: 'intrinsics-extrinsics-distortion',
  number: '3.2',
  title: 'Intrinsics K, Extrinsics [R|t] & Lens Distortion',
  summary:
    'Decompose the 3x4 camera projection matrix P = K[R|t] into 5 internal optical parameters and 6 external rigid-body pose parameters, and model Brown-Conrady radial/tangential lens distortion.',
  status: 'ready',
  sections: [
    {
      id: 'k-and-extrinsic-decomposition',
      number: '3.2.1',
      title: 'Decomposing x ~ K[R|t]X: Intrinsics vs. Extrinsics',
      depth: 'mechanism',
      summary:
        'Separate sensor geometry K (fx, fy, cx, cy, s) from 6-DoF rigid world-to-camera pose [R|t], work a concrete 3D projection, and explore the interactive camera lab.',
      terms: ['intrinsic matrix K', 'extrinsic matrix', 'skew parameter', 'camera center', '6-DoF pose'],
      slides: [
        {
          id: 'cv-ch3-k-rt-derivation',
          title: 'Factoring Projection Into Extrinsics [R|t] and Intrinsics K',
          subtitle: 'World coordinates X_w first rigidly transform into the camera frame X_c, then project onto sensor pixels via K.',
          tag: 'Derivation',
          takeaway: 'K captures internal lens-sensor parameters (5 DoF: fx, fy, cx, cy, s); [R|t] captures external 3D pose (6 DoF: 3 rotation + 3 translation).',
          visual: (
            <Derivation
              title="Complete Pinhole Camera Model: x ~ K [R | t] X"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Extrinsic Rigid Transform (World -> Camera Frame)',
                  tex: String.raw`\mathbf{X}_c = R\,\mathbf{X}_w + \mathbf{t} = \begin{bmatrix} R & \mathbf{t} \end{bmatrix} \begin{bmatrix} \mathbf{X}_w \\ 1 \end{bmatrix},\quad R \in SO(3),\; \mathbf{t} \in \mathbb{R}^3`,
                  note: 'R (3x3 orthonormal, det(R)=+1) rotates world axes into camera axes; t is the world origin expressed in camera coordinates. Camera center in world is C_w = -R^T t.',
                },
                {
                  label: '2. Intrinsic Calibration Matrix K (Camera Ray -> Pixels)',
                  tex: String.raw`K = \begin{bmatrix} f_x & s & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}`,
                  note: 'fx = f / dx (focal length in horizontal pixels), fy = f / dy (vertical pixels; fx != fy for non-square pixels), (cx, cy) = principal point, s = axis skew (0 on modern CMOS).',
                },
                {
                  label: '3. Full 3x4 Projection Matrix P = K [R | t]',
                  tex: String.raw`\lambda \begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = K \begin{bmatrix} R & \mathbf{t} \end{bmatrix} \begin{bmatrix} X_w \\ Y_w \\ Z_w \\ 1 \end{bmatrix} = P \tilde{\mathbf{X}}_w`,
                  note: 'P has 11 DoF (12 entries minus global scale lambda): 5 intrinsic DoF + 6 extrinsic DoF.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Watch out for a subtle sign/frame convention trap that breaks robotics codebases daily: in{' '}
                <span className="mono">X_c = R X_w + t</span>, <span className="mono">t</span> is the{' '}
                <em>world origin&rsquo;s position as seen by the camera</em>—NOT the camera&rsquo;s position in the
                world! The camera&rsquo;s optical center in world coordinates is <span className="mono">C_w = -R^T t</span>.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-worked-krt',
          title: 'Worked Matrix Example: Projecting World Point X_w via K[R|t]',
          subtitle: 'Multiplying a 90-degree rotated pose [R|t] and intrinsic matrix K step-by-step.',
          tag: 'Worked Example',
          takeaway: 'Never forget perspective division by the 3rd homogeneous entry (Z_c) at the end!',
          visual: (
            <div className="panel-box">
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.45rem' }}>
                Camera rotated +90° around Y: R swaps X and Z; t = [0, 0, 5]^T. World point X_w = [2, 1, 3]^T. K has fx=fy=600, cx=320, cy=240, s=0.
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Step 1: Camera Coords X_c = R X_w + t
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\mathbf{X}_c = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix} + \begin{bmatrix} 0 \\ 0 \\ 5 \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \\ 3 \end{bmatrix}`}
                  />
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Step 2: Multiply K X_c &amp; Divide by Z_c = 3
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`K\mathbf{X}_c = \begin{bmatrix} 600 & 0 & 320 \\ 0 & 600 & 240 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 3 \\ 1 \\ 3 \end{bmatrix} = \begin{bmatrix} 2760 \\ 1040 \\ 3 \end{bmatrix}`}
                  />
                  <MathFormula
                    display
                    tex={String.raw`(u, v) = \left(\frac{2760}{3},\; \frac{1040}{3}\right) = (920.0,\; 346.7)\text{ px}`}
                  />
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice <span className="mono">u = 920 px</span> on a 640-wide sensor (<span className="mono">cx = 320</span>)
                means this 3D point falls outside the right border of the image sensor—a clean reminder that projection
                equations work everywhere in front of the camera (<span className="mono">Z_c &gt; 0</span>) and must be
                clipped against <span className="mono">[0, W) x [0, H)</span> during visibility culling.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-pinhole-lab',
          title: 'Interactive Lab: Intrinsics K, Extrinsics [R|t] & Distortion',
          subtitle: 'Adjust focal length, principal point, yaw/pitch/depth, and radial k1 live on a 3D unit cube.',
          tag: 'Lab',
          visual: <PinholeIntrinsicExtrinsicLab />,
          notes: (
            <>
              <p>
                Try two insightful experiments:
              </p>
              <ol>
                <li>Increase <strong>Focal Length</strong> from 420 to 800 AND pull <strong>Camera Depth tz</strong> back from 5.0 m to 8.8 m: notice the front and back squares of the cube become nearly identical in size (weak perspective / telephoto compression!).</li>
                <li>Reset, then drag <strong>Radial Distortion k1</strong> to <span className="mono">-0.36</span> (wide-angle barrel) vs <span className="mono">+0.36</span> (telephoto pincushion), comparing the solid curved cube against the dashed pinhole ghost!</li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'radial-tangential-lens-distortion',
      number: '3.2.2',
      title: 'Radial (k1, k2) & Tangential Lens Distortion',
      depth: 'internals',
      summary:
        'Model Brown-Conrady polynomial radial and decentering tangential distortion in normalized camera coordinates, and see how undistortion LUTs run in real time.',
      terms: ['radial distortion', 'barrel distortion', 'pincushion distortion', 'tangential distortion', 'Brown-Conrady model'],
      slides: [
        {
          id: 'cv-ch3-distortion-model',
          title: 'Brown-Conrady Radial & Tangential Lens Distortion',
          subtitle: 'Real curved glass bends off-axis rays nonlinearly; distortion applies in normalized coordinates (x_n, y_n) BEFORE multiplying by K.',
          tag: 'Visual Model',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DistortionShapesSvg />
              <div className="panel-box">
                <MathFormula
                  display
                  tex={String.raw`\begin{aligned}
x_d &= x_n(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + \big[2 p_1 x_n y_n + p_2(r^2 + 2 x_n^2)\big] \\
y_d &= y_n(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + \big[p_1(r^2 + 2 y_n^2) + 2 p_2 x_n y_n\big]
\end{aligned}`}
                />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Here <span className="mono">x_n = X_c / Z_c</span>, <span className="mono">y_n = Y_c / Z_c</span>, and{' '}
                  <span className="mono">r^2 = x_n^2 + y_n^2</span>. Finally, pixel coordinates are{' '}
                  <span className="mono">u = f_x x_d + c_x</span>, <span className="mono">v = f_y y_d + c_y</span>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two physical causes inside Brown–Conrady:
              </p>
              <ul>
                <li><strong>Radial coefficients (<span className="mono">k_1, k_2, k_3</span>):</strong> Spherical lens curvature magnifies rays differently as radius <span className="mono">r</span> grows from the optical center. Straight lines in 3D bow outward (<span className="mono">k_1 &lt; 0</span>, barrel) or inward (<span className="mono">k_1 &gt; 0</span>, pincushion).</li>
                <li><strong>Tangential coefficients (<span className="mono">p_1, p_2</span>):</strong> Caused when lens elements aren&rsquo;t perfectly parallel/centered over the CMOS chip during assembly.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'cv-ch3-undistort-trace',
          title: 'Production Undistortion: Why Backward Mapping + LUT Wins',
          subtitle: 'Inverting a degree-5 polynomial per pixel on every video frame is expensive; OpenCV precomputes a remap lookup table once.',
          tag: 'Internals',
          visual: (
            <StateTrace
              title="Real-Time Frame Undistortion Pipeline (initUndistortRectifyMap + remap)"
              columns={['Phase', 'Operation', 'Compute Cost / Note']}
              steps={[
                {
                  label: '1. Startup Precompute',
                  summary: 'Iterate over every target undistorted pixel (u_u, v_u); convert to normalized (x_n, y_n) via inv(K).',
                  status: 'normal',
                  state: {
                    Frequency: 'Once at camera boot',
                    Direction: 'Target -> Source (Backward map)',
                    Avoids: 'Empty pixel holes from forward splatting',
                  },
                },
                {
                  label: '2. Forward Distortion Eval',
                  summary: 'Plug (x_n, y_n) directly into Brown-Conrady polynomial to find exact distorted pixel (u_d, v_d)!',
                  status: 'ok',
                  state: {
                    Trick: 'Backward mapping needs forward Brown-Conrady (no Newton solve!)',
                    Output: 'Float32 (map_x, map_y) LUT',
                    Memory: '2 * 4 bytes * W * H (~16 MB @ 1080p)',
                  },
                },
                {
                  label: '3. Per-Frame Remap',
                  summary: 'For every incoming video frame, cv2.remap samples distorted frame at (map_x, map_y) via bilinear/bicubic.',
                  status: 'ok',
                  state: {
                    Latency: '< 0.4 ms on GPU / 2 ms SIMD CPU',
                    Pitfall: 'Only valid if lens focus/zoom stays fixed',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice that gorgeous trick in Step 2: if you tried <em>forward</em> warping every distorted pixel to its
                undistorted location, you would have to iteratively solve the inverse 5th-degree polynomial (Newton&rsquo;s
                method) AND deal with black pixel holes! By iterating over the <strong>undistorted output grid</strong>{' '}
                and evaluating the <em>forward</em> polynomial to find where to sample in the raw image, you get zero
                holes and zero nonlinear root-finding!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-check-distortion',
          title: 'Predict -> Observe -> Explain: Cropping & Intrinsics',
          subtitle: 'Check which entries of K change when you resize vs. crop an image.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You calibrated a camera at 1920x1080 (fx=1000, fy=1000, cx=960, cy=540). Before running inference, your dataloader center-crops a 1080x1080 square (removing 420 px from left and 420 px from right), then resizes it to 540x540 (0.5x). What are the new (fx', fy', cx', cy')?"
              scenario="Start: (1000, 1000, 960, 540) on 1920x1080 -> crop x in [420, 1500) -> downsample 0.5x"
              options={[
                { id: 'a', label: 'fx=500, fy=500, cx=480, cy=270', detail: 'Forgot the 420 px left crop offset before scaling' },
                { id: 'b', label: 'fx=1000, fy=1000, cx=270, cy=270', detail: 'Forgot to scale focal length by 0.5x' },
                { id: 'c', label: 'fx=500, fy=500, cx=270, cy=270', detail: 'Crop shifts cx to 960 - 420 = 540, then 0.5x scales all 4 params' },
                { id: 'd', label: 'fx=500, fy=1000, cx=270, cy=540', detail: 'Asymmetric vertical/horizontal scale' },
              ]}
              correctId="c"
              explanation="Cropping x_0 = 420 shifts the origin without changing focal length: cx becomes 960 - 420 = 540, cy stays 540. Resizing uniformly by 0.5x scales BOTH focal lengths and principal point coordinates: fx'=500, fy'=500, cx'=270, cy'=270."
            />
          ),
          notes: (
            <>
              <p>
                A huge percentage of production 3D perception bugs come from forgetting to update <span className="mono">K</span>{' '}
                after resizing or letterboxing/cropping inputs for a neural network!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
