import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function ApertureAndGradientScatterSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Flat patch, edge patch suffering from the aperture problem, and corner patch with two large structure tensor eigenvalues"
    >
      {/* Flat */}
      <rect x="18" y="16" width="228" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="132" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
        1. Flat Patch (lambda1 ~ 0, lambda2 ~ 0)
      </text>
      <rect x="44" y="50" width="76" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <circle cx="82" cy="84" r="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="172" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Gradient Cloud
      </text>
      <circle cx="172" cy="100" r="3" fill="var(--text-muted)" />
      <circle cx="169" cy="97" r="2" fill="var(--text-muted)" />
      <circle cx="176" cy="102" r="2" fill="var(--text-muted)" />
      <text x="132" y="148" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        No change in any shift (u, v)
      </text>
      <text x="132" y="166" textAnchor="middle" fontSize="10" fill="var(--danger)">
        Ambiguous in ALL directions
      </text>

      {/* Edge */}
      <rect x="266" y="16" width="228" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Edge Patch (lambda1 &gt;&gt; lambda2 ~ 0)
      </text>
      <rect x="292" y="50" width="76" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="330" y="50" width="38" height="68" rx="0" fill="var(--warn-soft)" />
      <line x1="330" y1="50" x2="330" y2="118" stroke="var(--warn)" strokeWidth="2.2" />
      <circle cx="330" cy="84" r="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="424" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        (Ix, Iy) Scatter
      </text>
      <ellipse cx="424" cy="100" rx="28" ry="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="380" y="148" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Strong gradient across edge only
      </text>
      <text x="380" y="166" textAnchor="middle" fontSize="10" fill="var(--warn)">
        Aperture problem: slides along edge!
      </text>

      {/* Corner */}
      <rect x="514" y="16" width="228" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="628" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. Corner (lambda1 &gt;&gt; 0, lambda2 &gt;&gt; 0)
      </text>
      <rect x="540" y="50" width="76" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <path d="M 578 50 L 616 50 L 616 84 L 578 84 Z" fill="var(--ok-soft)" />
      <polyline points="578,50 578,84 616,84" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <circle cx="578" cy="84" r="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="672" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        (Ix, Iy) Scatter
      </text>
      <ellipse cx="672" cy="100" rx="24" ry="20" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="628" y="148" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Large change in ALL directions
      </text>
      <text x="628" y="166" textAnchor="middle" fontSize="10" fill="var(--ok)">
        Uniquely localized 2D keypoint!
      </text>
    </svg>
  );
}

function EigenClassificationSvg() {
  return (
    <svg
      viewBox="0 0 640 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 640, margin: '0 auto' }}
      role="img"
      aria-label="Harris and Shi-Tomasi classification regions on the structure tensor eigenvalue plane lambda1 vs lambda2"
    >
      {/* Axes */}
      <line x1="65" y1="175" x2="320" y2="175" stroke="var(--text)" strokeWidth="1.8" />
      <line x1="65" y1="175" x2="65" y2="20" stroke="var(--text)" strokeWidth="1.8" />
      <text x="328" y="179" fontSize="11" fontWeight="700" fill="var(--text)">lambda1</text>
      <text x="65" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">lambda2</text>

      {/* Flat region near origin */}
      <rect x="67" y="138" width="44" height="35" rx="4" fill="var(--bg-muted)" stroke="var(--border-strong)" />
      <text x="89" y="159" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">Flat</text>

      {/* Edge regions along axes */}
      <path d="M 116 142 L 305 142 L 305 173 L 116 173 Z" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="210" y="161" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Edge (R &lt; 0)
      </text>

      <path d="M 67 28 L 106 28 L 106 134 L 67 134 Z" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="86" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Edge</text>

      {/* Corner region */}
      <rect x="118" y="28" width="187" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="211" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Corner Region
      </text>
      <text x="211" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Harris R &gt; 0 &amp; Shi-Tomasi min(l1,l2) &gt; tau
      </text>

      {/* Comparison panel */}
      <rect x="352" y="24" width="270" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="487" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Harris vs. Shi-Tomasi Scoring
      </text>
      <text x="368" y="75" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Harris (1988) avoids sqrt():
      </text>
      <text x="368" y="94" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        R = det(M) - k * tr(M)^2  (k in [0.04, 0.06])
      </text>
      <text x="368" y="122" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Shi-Tomasi (1994, "Good Features"):
      </text>
      <text x="368" y="141" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        R_ST = min(lambda1, lambda2) &gt; threshold
      </text>
      <text x="368" y="164" fontSize="9.5" fill="var(--text-muted)">
        More accurate for tracking; standard in OpenCV goodFeaturesToTrack.
      </text>
    </svg>
  );
}

export const cornersAndStructureTensorTopic: Topic = {
  id: 'corners-and-structure-tensor',
  number: '2.1',
  title: 'Aperture Problem, Harris & Shi-Tomasi Corners',
  summary:
    'Motivate why local keypoints are needed for correspondence, resolve the aperture problem with the 2x2 structure tensor, and distinguish flat, edge, and corner patches via eigenvalues.',
  status: 'ready',
  sections: [
    {
      id: 'aperture-problem-corner-intuition',
      number: '2.1.1',
      title: 'The Aperture Problem & Structure Tensor Intuition',
      depth: 'concept',
      summary:
        'See why peering through a tiny window makes straight edges ambiguous and compute a 2x2 structure tensor by hand on a tiny corner patch.',
      terms: ['keypoint', 'aperture problem', 'SSD', 'structure tensor', 'Harris corner', 'Shi-Tomasi'],
      slides: [
        {
          id: 'cv-ch2-aperture-vocab',
          title: 'Why Can We Match Corners Across Photos, Not Straight Edges? (Vocabulary)',
          subtitle: 'Before matching two images to stitch a panorama or estimate 3D motion, we must pick points whose 2D location is unambiguous.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Through a small peephole (aperture), a flat patch looks identical everywhere and an edge can slide parallel to itself; only a corner locks both x and y.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Finding Corresponding Points Between Two Handheld Photos
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  You take two slightly rotated photos of a building. Comparing every pixel to every pixel in the other
                  photo (<span className="mono">(2e6)^2 = 4e12</span> pairs!) is both impossibly slow and ambiguous on
                  blank white walls or long straight window bars. Which 0.1% of pixels can be localized reliably?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Feature Detection Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Keypoint / Interest Point:</strong> An <span className="mono">(x, y)</span> pixel location repeatable across viewpoint, lighting, and noise changes.</li>
                      <li><strong>Aperture Problem:</strong> Looking through a small local patch at a straight line makes motion along the line invisible.</li>
                      <li><strong>Auto-Correlation (SSD):</strong> Sum of Squared Differences between a patch and itself shifted by <span className="mono">(u, v)</span>.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Corner Criterion
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Flat Region:</strong> Shifting <span className="mono">(u, v)</span> barely changes SSD in any direction.</li>
                      <li><strong>Edge:</strong> Shifting perpendicular changes SSD sharply, but shifting parallel leaves SSD ~ 0.</li>
                      <li><strong>Corner:</strong> Shifting in <em>any</em> direction spikes SSD—uniquely pinned in 2D!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the barber-pole illusion: when diagonal stripes rotate behind a narrow vertical window, your eye
                perceives upward motion even though the pole is spinning horizontally. That is the{' '}
                <strong>aperture problem</strong>. Any patch containing only one dominant edge direction cannot disambiguate
                sliding along that edge.
              </p>
              <p>
                To defeat the aperture problem mathematically, Harris and Stephens (1988) asked: how fast does a patch&rsquo;s
                appearance change for <em>every</em> tiny 2D shift <span className="mono">(u, v)</span>?
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-aperture-diagram',
          title: 'Visualizing Flat, Edge, and Corner Gradient Distributions',
          subtitle: 'How the scatter of image derivatives (Ix, Iy) inside a window reveals whether a patch is flat, an edge, or a true corner.',
          tag: 'Visual Model',
          visual: <ApertureAndGradientScatterSvg />,
          notes: (
            <>
              <p>
                Look at the three gradient scatter plots <span className="mono">(Ix, Iy)</span> on the right side of each
                card:
              </p>
              <ul>
                <li>In a <strong>Flat</strong> patch, all gradients cluster near <span className="mono">(0, 0)</span>; both principal variances <span className="mono">lambda1, lambda2</span> are tiny.</li>
                <li>In an <strong>Edge</strong> patch, gradients point strongly along one axis (say horizontal <span className="mono">Ix</span>) while <span className="mono">Iy ≈ 0</span>, forming a flat pancake (<span className="mono">lambda1 &gt;&gt; lambda2</span>).</li>
                <li>In a <strong>Corner</strong> patch, the window contains two different edge orientations, spreading gradients in both axes so <strong>both eigenvalues</strong> <span className="mono">lambda1</span> and <span className="mono">lambda2</span> are large!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'cv-ch2-worked-structure-tensor',
          title: 'Worked Numerical Example: 2x2 Structure Tensor M on a Corner',
          subtitle: 'Hand-calculating Ix, Iy, the 2x2 matrix M, its eigenvalues, and Harris vs. Shi-Tomasi scores.',
          tag: 'Worked Example',
          takeaway: 'Two perpendicular edges inside a window produce off-diagonal cancellation and two positive eigenvalues, firing both Harris and Shi-Tomasi.',
          visual: (
            <div className="panel-box">
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>
                Suppose a 3-pixel window samples gradients: Pixel A = (Ix=4, Iy=0), Pixel B = (Ix=0, Iy=3), Pixel C = (Ix=2, Iy=1), uniform weights w=1.
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Step 1: Accumulate 2x2 Tensor M
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`M = \sum_{p} \begin{bmatrix} I_x^2 & I_x I_y \\ I_x I_y & I_y^2 \end{bmatrix}`}
                  />
                  <MathFormula
                    display
                    tex={String.raw`M = \begin{bmatrix} 16+0+4 & 0+0+2 \\ 0+0+2 & 0+9+1 \end{bmatrix} = \begin{bmatrix} 20 & 2 \\ 2 & 10 \end{bmatrix}`}
                  />
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Step 2: Eigenvalues &amp; Corner Scores
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`\det(M) = 20(10) - 2^2 = 196,\quad \operatorname{tr}(M) = 20 + 10 = 30`}
                  />
                  <MathFormula
                    display
                    tex={String.raw`\lambda_{1,2} = \frac{30 \pm \sqrt{30^2 - 4(196)}}{2} = 15 \pm \sqrt{29} \approx \{20.39,\; 9.61\}`}
                  />
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Shi–Tomasi:</strong> <span className="mono">min(20.39, 9.61) = 9.61</span> (strong!).<br />
                    <strong>Harris (k=0.04):</strong> <span className="mono">196 - 0.04 * 900 = +160 &gt; 0</span> (corner!).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast that corner with a pure vertical edge having three pixels all at{' '}
                <span className="mono">(Ix=4, Iy=0)</span>: then <span className="mono">M = [[48, 0], [0, 0]]</span>,
                so <span className="mono">det(M) = 0</span>, <span className="mono">tr(M) = 48</span>, giving{' '}
                <span className="mono">lambda_min = 0</span> and Harris <span className="mono">R = 0 - 0.04(48^2) = -92.16 &lt; 0</span>{' '}
                (decisively rejected as an edge!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'structure-tensor-eigenvalues-harris',
      number: '2.1.2',
      title: 'Taylor Derivation of Harris & Shi-Tomasi Eigenvalues',
      depth: 'mechanism',
      summary:
        'Derive the second-moment matrix from weighted SSD, map eigenvalues onto the classification plane, and check invariance properties.',
      terms: ['Taylor expansion', 'second-moment matrix', 'rotation invariance', 'non-maximum suppression'],
      slides: [
        {
          id: 'cv-ch2-harris-derivation',
          title: 'Deriving the Structure Tensor From Weighted SSD',
          subtitle: 'First-order Taylor approximation turns patch matching error into a symmetric positive-semidefinite quadratic form.',
          tag: 'Derivation',
          takeaway: 'Eigenvalues of M capture directional curvature of SSD; Harris avoids the square root via det(M) - k*tr(M)^2 because det = l1*l2 and tr = l1+l2.',
          visual: (
            <Derivation
              title="Weighted SSD -> Structure Tensor M -> Eigenvalue Scoring"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Weighted Sum of Squared Differences',
                  tex: String.raw`E(u, v) = \sum_{(x,y) \in W} w(x,y) \big[I(x+u,\, y+v) - I(x, y)\big]^2`,
                  note: 'Gaussian window weight w(x,y) gives isotropic circular response instead of boxy rectangular artifacts.',
                },
                {
                  label: '2. First-Order Taylor Expansion',
                  tex: String.raw`I(x+u, y+v) \approx I(x,y) + I_x u + I_y v \implies E(u,v) \approx \begin{bmatrix} u & v \end{bmatrix} M \begin{bmatrix} u \\ v \end{bmatrix}`,
                  note: 'Substituting linear approximation yields quadratic form in shift vector [u, v]^T.',
                },
                {
                  label: '3. Structure Tensor (Second-Moment Matrix)',
                  tex: String.raw`M = \sum_{(x,y) \in W} w(x,y) \begin{bmatrix} I_x^2 & I_x I_y \\ I_x I_y & I_y^2 \end{bmatrix} = R_{\theta} \begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix} R_{\theta}^T`,
                  note: 'M is symmetric positive-semidefinite: rotating the image rotates eigenvectors R_theta while leaving eigenvalues lambda1, lambda2 unchanged!',
                },
                {
                  label: '4. Harris vs. Shi-Tomasi Thresholding',
                  tex: String.raw`R_{\text{Harris}} = \lambda_1 \lambda_2 - k(\lambda_1 + \lambda_2)^2,\qquad R_{\text{ST}} = \min(\lambda_1, \lambda_2)`,
                  note: 'After computing R per pixel, apply 3x3 or 5x5 Non-Maximum Suppression (NMS) so clusters collapse to single local peaks.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two invariance checks matter deeply in interviews and real systems:
              </p>
              <ul>
                <li><strong>Rotation invariance:</strong> Because <span className="mono">w(x,y)</span> is a circular Gaussian and eigenvalues are rotation-invariant, Harris/Shi–Tomasi detect the exact same corners under arbitrary in-plane rotation!</li>
                <li><strong>Contrast / Scale caveat:</strong> Multiplying brightness by <span className="mono">c</span> multiplies gradients by <span className="mono">c</span> and eigenvalues by <span className="mono">c^2</span>—so fixed thresholds break under severe exposure changes, and zooming in turns a sharp corner into a smooth curved edge (requiring multi-scale pyramids next!).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'cv-ch2-eigen-plane',
          title: 'The (lambda1, lambda2) Classification Plane',
          subtitle: 'Comparing Harris response R against Shi-Tomasi minimum-eigenvalue boundaries.',
          tag: 'Visual Model',
          visual: <EigenClassificationSvg />,
          notes: (
            <>
              <p>
                Notice why Shi–Tomasi (<span className="mono">min(lambda1, lambda2) &gt; tau</span>) became the default
                for optical-flow feature selection (<span className="mono">cv2.goodFeaturesToTrack</span>): Kanade–Lucas–Tomasi
                tracking inverts <span className="mono">M</span>, whose numerical stability depends directly on its{' '}
                <em>smaller</em> eigenvalue <span className="mono">lambda_min</span>.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-harris-check',
          title: 'Predict -> Observe -> Explain: Why Harris Breaks Under Zoom',
          subtitle: 'Check which geometric transformation preserves Harris corners and which breaks a fixed-window detector.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You detect Harris corners with a fixed 5x5 Gaussian window in Image A, then zoom the camera lens in 4x (scaling the object 4x larger in pixels). Why do many original corners disappear in the zoomed image?"
              scenario="Corner was crisp inside 5x5 px at 1x zoom; at 4x zoom it occupies a gentle 20x20 px arc."
              options={[
                { id: 'a', label: 'Rotating the optical zoom breaks M symmetry', detail: 'Eigenvectors become complex' },
                { id: 'b', label: 'Harris is NOT scale-invariant: inside a fixed 5x5 window, the zoomed corner now looks like a single gentle edge', detail: 'lambda2 drops toward 0 at fixed window radius' },
                { id: 'c', label: 'Intensity shifts invert the sign of det(M)', detail: 'Negative determinant' },
                { id: 'd', label: 'NMS deletes all pixels with R > 0', detail: 'Suppression bug' },
              ]}
              correctId="b"
              explanation="At 4x zoom, a 5x5 pixel window sees only a small segment of one side of the zoomed corner—looking locally like a straight or gently curved edge (one large eigenvalue, one near-zero eigenvalue). To achieve scale invariance, we must search across a Gaussian scale pyramid (DoG / SIFT)."
            />
          ),
          notes: (
            <>
              <p>
                That exact failure—scale variance—is why David Lowe introduced <strong>Difference-of-Gaussians (DoG)
                scale-space extrema</strong> in SIFT!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
