import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

function PinholeSimilarTrianglesSvg() {
  return (
    <svg
      viewBox="0 0 760 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Pinhole camera geometry using similar triangles to relate 3D coordinates (X, Y, Z) to image coordinates (f X/Z, f Y/Z)"
    >
      <defs>
        <marker id="pinArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Optical Axis Z */}
      <line x1="60" y1="125" x2="700" y2="125" stroke="var(--border-strong)" strokeDasharray="5 4" strokeWidth="1.4" />
      <text x="712" y="129" fontSize="11" fontWeight="700" fill="var(--text-muted)">Z (Optical Axis)</text>

      {/* Camera Center O */}
      <circle cx="150" cy="125" r="5" fill="var(--danger)" />
      <text x="150" y="147" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        O (0, 0, 0)
      </text>

      {/* Virtual Image Plane in front at Z = f (standard CV convention) */}
      <line x1="310" y1="38" x2="310" y2="195" stroke="var(--accent)" strokeWidth="2.8" />
      <text x="310" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Virtual Image Plane (Z = f)
      </text>

      {/* Focal length brace */}
      <line x1="150" y1="175" x2="310" y2="175" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="230" y="191" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        focal length f
      </text>

      {/* 3D Point P(X, Y, Z) */}
      <line x1="590" y1="125" x2="590" y2="42" stroke="var(--ok)" strokeWidth="2.8" />
      <circle cx="590" cy="42" r="5.5" fill="var(--ok)" />
      <text x="610" y="42" fontSize="11" fontWeight="700" fill="var(--ok)">
        3D Point X = (X, Y, Z)
      </text>
      <text x="605" y="145" fontSize="10.5" fill="var(--text-muted)">Depth Z</text>

      {/* Projection Ray */}
      <line x1="150" y1="125" x2="590" y2="42" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#pinArr)" />

      {/* Projected 2D point p */}
      <circle cx="310" cy="95" r="5" fill="var(--purple)" />
      <text x="322" y="90" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        p = (x, y) = (f X/Z, f Y/Z)
      </text>

      {/* Similar triangle shaded */}
      <polygon points="150,125 310,125 310,95" fill="var(--accent-soft)" opacity="0.55" />
    </svg>
  );
}

function VanishingPointsSvg() {
  return (
    <svg
      viewBox="0 0 680 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 680, margin: '0 auto' }}
      role="img"
      aria-label="3D parallel rails converging to a finite vanishing point on the horizon line in the image plane"
    >
      <rect x="20" y="14" width="320" height="158" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* Horizon line */}
      <line x1="20" y1="58" x2="340" y2="58" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="330" y="50" textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--purple)">Horizon Line l_inf</text>

      {/* Vanishing point */}
      <circle cx="180" cy="58" r="5" fill="var(--danger)" />
      <text x="180" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        VP v = K R d
      </text>

      {/* Parallel rails converging */}
      <line x1="65" y1="168" x2="180" y2="58" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="295" y1="168" x2="180" y2="58" stroke="var(--accent)" strokeWidth="2.4" />
      {/* Cross ties */}
      <line x1="88" y1="146" x2="272" y2="146" stroke="var(--ok)" strokeWidth="2" />
      <line x1="118" y1="118" x2="242" y2="118" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="142" y1="95" x2="218" y2="95" stroke="var(--ok)" strokeWidth="1.5" />

      {/* Explanation Panel */}
      <rect x="360" y="14" width="300" height="158" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="510" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Parallel 3D Lines Meet in 2D
      </text>
      <text x="376" y="64" fontSize="10" fill="var(--text-secondary)">
        3D ray along direction d: X(t) = X_0 + t * d
      </text>
      <text x="376" y="86" fontSize="10" fill="var(--text-secondary)">
        In homogeneous coords as t -&gt; infinity:
      </text>
      <text x="376" y="106" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        [X_0/t + d; 1/t] -&gt; [d_x, d_y, d_z, 0]^T
      </text>
      <text x="376" y="130" fontSize="10" fill="var(--text-secondary)">
        Project via K[R|t]: v ~ K(R d + t/t_inf) = K R d!
      </text>
      <text x="376" y="152" fontSize="9.5" fill="var(--text-muted)">
        Only lines parallel to image plane (d_z = 0) stay parallel.
      </text>
    </svg>
  );
}

export const pinholeAndHomogeneousGeometryTopic: Topic = {
  id: 'pinhole-and-homogeneous-geometry',
  number: '3.1',
  title: 'Pinhole Projection & Homogeneous Geometry',
  summary:
    'Model perspective projection with similar triangles, lift 2D/3D points into projective homogeneous coordinates so projection becomes linear matrix algebra, and locate vanishing points.',
  status: 'ready',
  sections: [
    {
      id: 'perspective-projection-triangles',
      number: '3.1.1',
      title: 'From 3D Rays to 2D Pixels: Pinhole Model',
      depth: 'concept',
      summary:
        'Build the pinhole perspective equation from similar triangles and hand-calculate the pixel location of a 3D road sign.',
      terms: ['pinhole camera', 'optical center', 'optical axis', 'perspective division', 'foreshortening'],
      slides: [
        {
          id: 'cv-ch3-pinhole-vocab',
          title: 'How Does a 3D World Collapse Onto a Flat 2D Image? (Vocabulary)',
          subtitle: 'Every pixel is the intersection of one 3D viewing ray with the camera sensor plane—losing depth along that ray.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Perspective projection divides (X, Y) by depth Z: closer objects appear larger and depth cannot be recovered from a single pixel ray alone.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Why Can a Tiny Toy Car Block a Giant Building in a Photo?
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Hold a 5 cm toy car 20 cm in front of a camera and it projects to the exact same pixel height as a
                  25-meter tall building 100 meters behind it! Projection throws away 1D depth along every viewing ray.
                  To measure 3D size or pose, we first formalize the exact mapping from 3D coordinates to 2D pixels.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Camera Geometry Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Optical Center (<span className="mono">O</span>):</strong> Single 3D point where all incoming light rays intersect (the pinhole).</li>
                      <li><strong>Optical Axis (<span className="mono">Z</span>):</strong> Ray perpendicular to the sensor plane passing through <span className="mono">O</span>.</li>
                      <li><strong>Principal Point (<span className="mono">c_x, c_y</span>):</strong> Pixel coordinate where the optical axis pierces the image plane.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Virtual Image Plane Convention
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      A real camera sensor sits <em>behind</em> the pinhole at <span className="mono">Z = -f</span>,
                      producing an upside-down image. In computer vision math, we place a{' '}
                      <strong>virtual image plane</strong> in front at <span className="mono">Z = +f</span> so
                      projections stay upright without flipping signs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice our ratio check on the toy car: <span className="mono">5 cm / 20 cm = 0.25</span>, and{' '}
                <span className="mono">25 m / 100 m = 0.25</span>! Because pinhole projection depends purely on the ratios{' '}
                <span className="mono">X/Z</span> and <span className="mono">Y/Z</span>, any point scaled along a ray{' '}
                <span className="mono">lambda * (X, Y, Z)</span> lands on the exact same 2D pixel.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-similar-triangles-diagram',
          title: 'Similar Triangles & The Perspective Projection Equations',
          subtitle: 'Tracing the ray from O through virtual image plane Z = f to 3D point (X, Y, Z).',
          tag: 'Visual Model',
          visual: <PinholeSimilarTrianglesSvg />,
          notes: (
            <>
              <p>
                Compare the blue shaded right triangle (base <span className="mono">f</span>, height{' '}
                <span className="mono">y</span>) with the full green triangle (base <span className="mono">Z</span>,
                height <span className="mono">Y</span>). By similar triangles,{' '}
                <span className="mono">y / f = Y / Z</span>, giving immediately <span className="mono">y = f * Y / Z</span>{' '}
                and identically <span className="mono">x = f * X / Z</span>.
              </p>
              <p>
                Notice one non-linear catch: dividing by <span className="mono">Z</span> is <em>not</em> a linear matrix
                operation in ordinary Euclidean <span className="mono">R^2</span>! That is why we introduce{' '}
                <strong>homogeneous coordinates</strong> in the next section.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-worked-pinhole-projection',
          title: 'Worked Numerical Example: Projecting a 3D Stop Sign to Pixels',
          subtitle: 'Hand-calculating (u, v) pixel coordinates from 3D camera coordinates (X, Y, Z).',
          tag: 'Worked Example',
          takeaway: 'Divide (X, Y) by depth Z to get normalized coordinates, scale by focal length in pixels, and shift by principal point (cx, cy).',
          visual: (
            <div className="panel-box">
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>
                A camera has focal length f_x = f_y = 800 px and image resolution 1280 x 720 (center c_x = 640, c_y = 360).
                A stop sign corner sits at X = 2.4 m right, Y = -1.2 m up (camera Y points down), Z = 12.0 m ahead.
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Step 1: Normalized Camera Coordinates
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`x_n = \frac{X}{Z} = \frac{2.4}{12.0} = 0.20,\qquad y_n = \frac{Y}{Z} = \frac{-1.2}{12.0} = -0.10`}
                  />
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Step 2: Scale by f and Offset by (cx, cy)
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`u = f_x x_n + c_x = 800(0.20) + 640 = 800\text{ px}`}
                  />
                  <MathFormula
                    display
                    tex={String.raw`v = f_y y_n + c_y = 800(-0.10) + 360 = 280\text{ px}`}
                  />
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the standard image coordinate convention: pixel <span className="mono">(u, v) = (0, 0)</span> sits
                at the <strong>top-left</strong> corner of the image, with <span className="mono">+u</span> pointing right
                and <span className="mono">+v</span> pointing <strong>down</strong>. Therefore, camera{' '}
                <span className="mono">+Y</span> also points down (and <span className="mono">+Z</span> points forward
                out of the lens, keeping <span className="mono">(X, Y, Z)</span> right-handed!). An object above the
                optical axis (<span className="mono">Y = -1.2 m</span>) lands at row <span className="mono">v = 280 &lt; 360</span>{' '}
                in the upper half of the frame.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'homogeneous-coords-and-vanishing-points',
      number: '3.1.2',
      title: 'Homogeneous Coordinates & Vanishing Points',
      depth: 'mechanism',
      summary:
        'Represent points, lines, and points at infinity in projective space P^2/P^3 so perspective projection becomes pure matrix multiplication.',
      terms: ['homogeneous coordinates', 'projective equivalence', 'point at infinity', 'vanishing point', 'horizon line'],
      slides: [
        {
          id: 'cv-ch3-homogeneous-algebra',
          title: 'Why Projective Geometry Uses Homogeneous Coordinates',
          subtitle: 'Adding a trailing scale coordinate w turns nonlinear 1/Z division and 3D translation into single linear matrix products.',
          tag: 'Mechanism',
          fragments: 2,
          takeaway: 'Any nonzero scalar multiple w * [u, v, 1]^T represents the exact same pixel (u, v); points with w = 0 encode directions at infinity.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2D &amp; 3D Homogeneous Lifting
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\mathbf{p} = \begin{bmatrix} u \\ v \end{bmatrix} \longleftrightarrow \tilde{\mathbf{p}} = \begin{bmatrix} w u \\ w v \\ w \end{bmatrix} \sim \begin{bmatrix} u \\ v \\ 1 \end{bmatrix}`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    The tilde/wave <span className="mono">~</span> denotes <strong>equality up to nonzero scale</strong>.
                    De-homogenizing <span className="mono">[x_1, x_2, x_3]^T</span> simply divides by the last entry:{' '}
                    <span className="mono">(x_1 / x_3, x_2 / x_3)</span>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Lines &amp; Ideal Points (w = 0)
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\mathbf{l}^T \tilde{\mathbf{p}} = a u + b v + c = 0,\quad \tilde{\mathbf{p}}_\infty = \begin{bmatrix} d_x \\ d_y \\ d_z \\ 0 \end{bmatrix}`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Cross product of two points gives the line joining them (<span className="mono">l = p1 x p2</span>);
                    cross product of two lines gives their intersection (<span className="mono">p = l1 x l2</span>)—even
                    for parallel lines!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at that duality in 2D projective space <span className="mono">P^2</span>: both a point and a line are
                3-vectors! Even two parallel Euclidean lines like <span className="mono">x = 1</span> and{' '}
                <span className="mono">x = 5</span> (<span className="mono">[1,0,-1]^T</span> and{' '}
                <span className="mono">[1,0,-5]^T</span>) have a well-defined cross product <span className="mono">[0, 4, 0]^T ~ [0, 1, 0]^T</span>:
                the point at infinity along the vertical <span className="mono">y</span>-direction!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-vanishing-points-diagram',
          title: 'Vanishing Points (v = K R d) & Horizon Calibration',
          subtitle: 'Parallel 3D edges converge to finite image pixels whose coordinates directly reveal camera orientation R.',
          tag: 'Visual Model',
          visual: <VanishingPointsSvg />,
          notes: (
            <>
              <p>
                Notice an astonishing consequence of <span className="mono">v ~ K R d</span>: because translation{' '}
                <span className="mono">t</span> drops out completely at <span className="mono">w = 0</span>,{' '}
                <strong>vanishing points depend ONLY on camera rotation R and intrinsics K</strong>! If a street scene
                contains three mutually orthogonal vanishing points (vertical buildings + two perpendicular road axes),
                you can solve for focal length <span className="mono">f</span> and rotation <span className="mono">R</span>{' '}
                from a single uncalibrated photograph because <span className="mono">d_i^T d_j = 0</span> implies{' '}
                <span className="mono">v_i^T (K^-T K^-1) v_j = 0</span>!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch3-check-vanishing',
          title: 'Predict -> Observe -> Explain: Vanishing Point Behavior',
          subtitle: 'Verify what happens to parallel 3D lines when the camera translates sideways vs. rotates.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You stand between two parallel straight train tracks looking down the tracks. You take Photo 1, then step 2 meters strictly sideways to the right (pure translation, same camera rotation R) and take Photo 2. How does the vanishing point pixel coordinate change?"
              scenario="Vanishing point v ~ K R d, where d is the 3D unit direction vector of the tracks"
              options={[
                { id: 'a', label: 'The vanishing point shifts right by 2 meters scaled by f/Z', detail: 'Parallax affects infinity' },
                { id: 'b', label: 'The vanishing point pixel stays at the EXACT same (u, v) coordinate!', detail: 'Independent of camera translation t' },
                { id: 'c', label: 'The two rails become parallel in Photo 2', detail: 'Vanishing point moves to infinity' },
                { id: 'd', label: 'The vanishing point moves downward to the bottom of the frame', detail: 'Horizon drops' },
              ]}
              correctId="b"
              explanation="Because parallel 3D rays meet at the ideal point at infinity [d; 0], multiplying by K[R | t] gives K(R d + t * 0) = K R d. Translation t drops out completely! The rails in the foreground shift sideways in the image, yet both still converge to the exact same vanishing pixel."
            />
          ),
          notes: (
            <>
              <p>
                This invariance is used everywhere in visual odometry and Manhattan-world SLAM: vanishing lines give an
                instant, drift-free compass for camera pitch, roll, and yaw regardless of translation!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
