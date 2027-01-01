import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ApertureProblemSvg() {
  return (
    <svg
      viewBox="0 0 800 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Aperture ambiguity on a straight moving edge versus unique solution on a textured corner"
    >
      <defs>
        <marker id="ofOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ofWarn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ofAccent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        The Aperture Problem: Why a Straight Edge Cannot Recover Tangential Motion
      </text>

      {/* Left: Straight edge inside circular pinhole */}
      <rect x="24" y="42" width="356" height="184" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="202" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        1. Straight Edge Inside Small Patch (Rank 1)
      </text>

      <circle cx="130" cy="134" r="56" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="86" y1="168" x2="174" y2="100" stroke="var(--text)" strokeWidth="3.2" />
      <line x1="94" y1="178" x2="182" y2="110" stroke="var(--text-faint)" strokeWidth="1.6" strokeDasharray="4 3" />

      {/* True motion vs Normal motion */}
      <line x1="130" y1="134" x2="172" y2="134" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#ofOk)" />
      <text x="176" y="137" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">u_true</text>

      <line x1="130" y1="134" x2="152" y2="162" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#ofWarn)" />
      <text x="155" y="172" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">v_⊥ (seen)</text>

      <rect x="204" y="76" width="160" height="132" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="216" y="96" fontSize="8.8" fontWeight="700" fill="var(--text)">Collinear Gradients:</text>
      <text x="216" y="114" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">I_x u + I_y v + I_t = 0</text>
      <text x="216" y="134" fontSize="8.2" fill="var(--text-muted)">All pixels share one</text>
      <text x="216" y="148" fontSize="8.2" fill="var(--text-muted)">normal direction ∇I.</text>
      <text x="216" y="168" fontSize="8.2" fontWeight="700" fill="var(--warn)">λ₁ &gt; 0, λ₂ ≈ 0</text>
      <text x="216" y="186" fontSize="8.0" fill="var(--text-muted)">Slide along the edge</text>
      <text x="216" y="199" fontSize="8.0" fill="var(--text-muted)">is completely invisible.</text>

      {/* Right: Corner inside circular pinhole */}
      <rect x="404" y="42" width="372" height="184" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="590" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        2. Textured Corner Inside Patch (Rank 2 — Well-Posed)
      </text>

      <circle cx="496" cy="134" r="56" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      <polyline points="454,158 496,120 538,154" fill="none" stroke="var(--text)" strokeWidth="3.2" />
      <polyline points="468,168 510,130 552,164" fill="none" stroke="var(--text-faint)" strokeWidth="1.6" strokeDasharray="4 3" />

      <line x1="496" y1="120" x2="510" y2="130" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#ofAccent)" />
      <text x="515" y="126" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">(u, v) unique!</text>

      <rect x="572" y="76" width="188" height="132" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="584" y="96" fontSize="8.8" fontWeight="700" fill="var(--text)">2 Orthogonal Edges:</text>
      <text x="584" y="114" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">Line 1: ∇I₁ · u = -I_t1</text>
      <text x="584" y="131" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">Line 2: ∇I₂ · u = -I_t2</text>
      <text x="584" y="152" fontSize="8.2" fill="var(--text-muted)">Two distinct lines cross</text>
      <text x="584" y="166" fontSize="8.2" fill="var(--text-muted)">at one exact (u, v).</text>
      <text x="584" y="186" fontSize="8.2" fontWeight="700" fill="var(--ok)">λ₁ ≥ λ₂ ≫ 0 (Invertible)</text>
      <text x="584" y="200" fontSize="8.0" fill="var(--text-muted)">Lucas–Kanade succeeds.</text>
    </svg>
  );
}

function CoarseToFinePyramidSvg() {
  return (
    <svg
      viewBox="0 0 800 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="3-level coarse-to-fine image pyramid with upsampling and bilinear warping for large optical flow"
    >
      <defs>
        <marker id="pyrArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Coarse-to-Fine Gaussian Pyramid Warping: Turning a 6 px Jump into Sub-Pixel Residuals
      </text>

      {/* Level 2 */}
      <rect x="26" y="54" width="190" height="154" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="121" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Level 2 (1/4 Res)
      </text>
      <rect x="76" y="88" width="90" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="121" y="112" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        6 px / 4 = 1.5 px
      </text>
      <text x="121" y="128" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
        Taylor holds!
      </text>
      <text x="121" y="164" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Solve u₂ ≈ 1.4 px
      </text>
      <text x="121" y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Upsample ×2 → 2.8 px
      </text>

      <line x1="220" y1="130" x2="264" y2="130" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pyrArr)" />
      <text x="242" y="120" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">×2</text>

      {/* Level 1 */}
      <rect x="270" y="48" width="224" height="166" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="382" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        Level 1 (1/2 Res) + Warp
      </text>
      <rect x="292" y="82" width="180" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="382" y="102" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Warp I₂(x + 2u₂) toward I₁
      </text>
      <text x="382" y="119" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Residual: 3.0 − 2.8 = 0.2 px
      </text>
      <text x="382" y="135" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Aligned within &lt; 1 px!
      </text>
      <text x="382" y="166" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        u₁ = 2u₂ + Δu₁ ≈ 3.0 px
      </text>
      <text x="382" y="185" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Upsample ×2 → 6.0 px
      </text>

      <line x1="498" y1="130" x2="542" y2="130" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pyrArr)" />
      <text x="520" y="120" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">×2</text>

      {/* Level 0 */}
      <rect x="548" y="42" width="226" height="178" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="661" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Level 0 (Full Res) Final Polish
      </text>
      <rect x="568" y="76" width="186" height="68" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="661" y="96" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Warp I₂(x + 2u₁)
      </text>
      <text x="661" y="114" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tiny sub-pixel Δu₀
      </text>
      <text x="661" y="132" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Preserves crisp edge detail
      </text>
      <text x="661" y="168" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        u₀ = 2u₁ + Δu₀ = 6.00 px
      </text>
      <text x="661" y="187" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Max motion scales as O(2^L)
      </text>
    </svg>
  );
}

export const opticalFlowFoundationsTopic: Topic = {
  id: 'optical-flow-foundations',
  number: '5.1',
  title: 'Optical Flow Equations, Lucas–Kanade & Coarse-to-Fine Pyramids',
  summary:
    'Brightness constancy, the aperture ambiguity, local Lucas–Kanade least squares vs. global Horn–Schunck smoothness, and coarse-to-fine image pyramid warping for large displacements.',
  status: 'ready',
  sections: [
    {
      id: 'brightness-constancy-aperture-lk-hs',
      number: '5.1.1',
      title: 'Brightness Constancy, Aperture Ambiguity, Lucas–Kanade & Horn–Schunck',
      depth: 'concept',
      summary:
        'Derive the optical flow constraint equation, see why a single pixel is underdetermined, compare local patch least squares against global variational smoothness, and work a 2×2 patch by hand.',
      prerequisites: ['Basic multivariable partial derivatives and 2×2 matrix inversion'],
      terms: [
        'Optical Flow',
        'Motion Field',
        'Brightness Constancy',
        'Aperture Problem',
        'Lucas–Kanade',
        'Horn–Schunck',
        'Structure Tensor',
      ],
      slides: [
        {
          id: 'of-motivating-problem-vocab',
          title: 'Seeing Motion in Pixels: Motivating Problem & Vocabulary Primer',
          subtitle: 'Stage 1 · Why two consecutive video frames still leave 2D velocity underdetermined',
          tag: 'Concept · Section 5.1.1',
          fragments: 2,
          takeaway:
            'Every pixel gives 1 linear equation (I_x u + I_y v + I_t = 0) for 2 unknowns (u, v); solving flow requires pooling neighbors locally or smoothing globally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.88rem' }}>
                  <strong>Core Question:</strong> Given two consecutive video frames{' '}
                  <MathFormula tex="I(x, y, t)" /> and <MathFormula tex="I(x, y, t + \Delta t)" />, how far did
                  each pixel move: <MathFormula tex="\mathbf{u} = (u, v)" />?
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Motion Field vs. Optical Flow</div>
                  <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Motion Field:</strong> True 2D projection of 3D scene velocities onto the camera sensor.
                    <br />
                    <strong>Optical Flow:</strong> Apparent 2D motion of <em>brightness patterns</em>. A spinning
                    uniform sphere has nonzero motion field but zero optical flow; a stationary wall under a sweeping
                    flashlight has zero motion field but nonzero optical flow!
                  </p>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title">Brightness Constancy Assumption</div>
                  <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A surface point keeps the same pixel intensity from frame <MathFormula tex="t" /> to{' '}
                    <MathFormula tex="t+1" />:
                  </p>
                  <MathFormula tex="I(x + u,\, y + v,\, t + 1) \approx I(x, y, t)" display />
                  <p style={{ fontSize: '0.81rem', margin: 0, color: 'var(--text-muted)' }}>
                    <MathFormula tex="I_x, I_y" />: spatial image gradients (edge slopes);{' '}
                    <MathFormula tex="I_t = I_{t+1} - I_t" />: frame intensity change over time.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    The 1-Equation, 2-Unknowns Trap & Aperture Problem
                  </div>
                  <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Taylor-expanding Brightness Constancy gives <strong>one scalar equation per pixel</strong>:{' '}
                    <MathFormula tex="I_x u + I_y v + I_t = 0" />. You can observe motion <em>parallel to the gradient</em>{' '}
                    <MathFormula tex="\nabla I = (I_x, I_y)" /> (across an edge), but motion <em>along an edge</em> leaves
                    brightness unchanged — just like watching a barber pole stripe through a narrow keyhole!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Lucas–Kanade (1981) · Local Sparse Patch
                    </div>
                    <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Assume <MathFormula tex="(u, v)" /> is <strong>constant inside a small <MathFormula tex="k\times k" /> window</strong>{' '}
                      (e.g., <MathFormula tex="5\times 5" /> = 25 equations for 2 unknowns) and solve by least squares.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Horn–Schunck (1981) · Global Dense Smoothness
                    </div>
                    <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Keep per-pixel <MathFormula tex="(u, v)" /> and add a <strong>global smoothness penalty</strong>{' '}
                      <MathFormula tex="\alpha(\|\nabla u\|^2 + \|\nabla v\|^2)" /> so motion diffuses from corners into flat interiors.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of optical flow as the fundamental bridge between single-frame spatial vision and temporal video
                understanding. Before tracking objects or stabilizing video, you need to know where each pixel goes
                next.
              </p>
              <p>
                The core algebraic obstacle appears immediately: at a single pixel <MathFormula tex="(x, y)" />, we
                only measure three numbers — horizontal slope <MathFormula tex="I_x" />, vertical slope{' '}
                <MathFormula tex="I_y" />, and temporal difference <MathFormula tex="I_t" /> — giving one line{' '}
                <MathFormula tex="I_x u + I_y v = -I_t" /> in the 2D velocity plane. Every classic optical flow algorithm
                is simply a different prior assumption added to make that underdetermined system solvable.
              </p>
            </>
          ),
          terms: ['Optical Flow', 'Brightness Constancy', 'Aperture Problem'],
        },
        {
          id: 'of-aperture-diagram',
          title: 'Visualizing the Aperture Ambiguity: Edge vs. Corner',
          subtitle: 'Stage 2 · Guided walkthrough of why normal flow is unique on edges, while full 2D flow needs corners',
          tag: 'Concept · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Only the normal velocity component along ∇I is visible on a straight edge; a corner supplies two non-parallel gradient lines whose intersection pins down (u, v).',
          visual: <ApertureProblemSvg />,
          notes: (
            <>
              <p>
                Look at the left panel first. Inside the small circular aperture, you see a diagonal black line moving
                to the right (<MathFormula tex="\mathbf{u}_{\text{true}}" />, green arrow). Because the line is infinitely
                uniform along its length inside the window, sliding it along itself changes zero pixel values. Any
                velocity ending on the shifted dashed line produces the exact same frame <MathFormula tex="t+1" />!
                Projecting onto the gradient normal leaves only <MathFormula tex="v_\perp = -I_t / \|\nabla I\|_2" />{' '}
                (orange arrow).
              </p>
              <p>
                Now look at the right panel. When the aperture captures a <strong>corner</strong>, the top-left leg
                gives constraint line 1 (purple) and the top-right leg gives constraint line 2 (teal). Because their
                normals point in two different directions, the two constraint lines intersect at a unique point{' '}
                <MathFormula tex="(u, v)" />. Algebraically, the <MathFormula tex="2\times 2" /> patch structure tensor{' '}
                <MathFormula tex="M = \sum \nabla I \nabla I^T" /> has two large eigenvalues{' '}
                <MathFormula tex="\lambda_1 \ge \lambda_2 \gg 0" /> — the exact same corner criterion used by the Harris
                and Shi–Tomasi corner detectors!
              </p>
            </>
          ),
          terms: ['Aperture Problem', 'Structure Tensor'],
        },
        {
          id: 'of-lk-hand-worked-example',
          title: 'Hand-Worked Example: Solving a 2×2 Patch with Lucas–Kanade',
          subtitle: 'Stage 3 · Exact integer arithmetic from patch gradients to solved displacement (u, v)',
          tag: 'Mechanism · Section 5.1.1',
          fragments: 2,
          takeaway:
            'Building AᵀA turns a patch of noisy pixel equations into a 2×2 linear system whose determinant reveals whether the patch is a reliable corner.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Given 4 Pixels in a Corner Patch (2×2 Window)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Pixel</th>
                      <th>Iₓ (horiz. slope)</th>
                      <th>Iᵧ (vert. slope)</th>
                      <th>Iₜ = I(t+1) − I(t)</th>
                      <th>Constraint Iₓu + Iᵧv = −Iₜ</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">p₁ (0,0)</td>
                      <td className="mono">2</td>
                      <td className="mono">0</td>
                      <td className="mono">−4</td>
                      <td className="mono">2u + 0v = 4</td>
                    </tr>
                    <tr>
                      <td className="mono">p₂ (0,1)</td>
                      <td className="mono">2</td>
                      <td className="mono">1</td>
                      <td className="mono">−3</td>
                      <td className="mono">2u + 1v = 3</td>
                    </tr>
                    <tr>
                      <td className="mono">p₃ (1,0)</td>
                      <td className="mono">0</td>
                      <td className="mono">2</td>
                      <td className="mono">2</td>
                      <td className="mono">0u + 2v = −2</td>
                    </tr>
                    <tr>
                      <td className="mono">p₄ (1,1)</td>
                      <td className="mono">1</td>
                      <td className="mono">2</td>
                      <td className="mono">0</td>
                      <td className="mono">1u + 2v = 0</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Step 1: Accumulate 2×2 Matrix AᵀA</div>
                    <MathFormula
                      tex={String.raw`\sum I_x^2 = 2^2+2^2+0^2+1^2 = 9`}
                      display
                    />
                    <MathFormula
                      tex={String.raw`\sum I_y^2 = 0^2+1^2+2^2+2^2 = 9`}
                      display
                    />
                    <MathFormula
                      tex={String.raw`\sum I_x I_y = 0 + 2 + 0 + 2 = 4`}
                      display
                    />
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Step 2: Accumulate Right-Hand Vector −Aᵀb</div>
                    <MathFormula
                      tex={String.raw`-\sum I_x I_t = -(2(-4)+2(-3)+0+0) = 14`}
                      display
                    />
                    <MathFormula
                      tex={String.raw`-\sum I_y I_t = -(0+1(-3)+2(2)+2(0)) = -1`}
                      display
                    />
                    <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-muted)' }}>
                      Determinant: <MathFormula tex="9 \cdot 9 - 4^2 = 65 \neq 0" /> (well-conditioned!).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.86rem' }}>
                    <strong>Step 3: Invert 2×2 System:</strong>{' '}
                    <MathFormula
                      tex={String.raw`\begin{bmatrix} u \\ v \end{bmatrix} = \frac{1}{65}\begin{bmatrix} 9 & -4 \\ -4 & 9 \end{bmatrix}\begin{bmatrix} 14 \\ -1 \end{bmatrix} = \frac{1}{65}\begin{bmatrix} 130 \\ -65 \end{bmatrix} = \begin{bmatrix} 2.0 \\ -1.0 \end{bmatrix}\text{ px/frame}`}
                    />
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <MathFormula tex="4\times 2" /> overdetermined system collapses to a single{' '}
                <MathFormula tex="2\times 2" /> matrix regardless of whether your window has 4 pixels or 225 pixels
                (<MathFormula tex="15\times 15" />). You simply accumulate five running sums over the patch:{' '}
                <MathFormula tex="\sum I_x^2, \sum I_y^2, \sum I_x I_y, \sum I_x I_t, \sum I_y I_t" />.
              </p>
              <p>
                Notice also why <MathFormula tex="\det(A^T A) = 65" /> matters: the eigenvalues are{' '}
                <MathFormula tex="9 + 4 = 13" /> and <MathFormula tex="9 - 4 = 5" /> (condition number{' '}
                <MathFormula tex="13/5 = 2.6" />). Even if one pixel has mild sensor noise, the inverse stays stable.
                By contrast, if all four pixels sat on a vertical edge (<MathFormula tex="I_y = 0" /> everywhere), then{' '}
                <MathFormula tex="\sum I_y^2 = 0" />, <MathFormula tex="\det = 0" />, and <MathFormula tex="v" /> blows up!
              </p>
            </>
          ),
          terms: ['Lucas–Kanade', 'Structure Tensor'],
        },
        {
          id: 'of-lk-vs-hs-formal',
          title: 'Formal Derivation: Lucas–Kanade Least Squares vs. Horn–Schunck Variational Flow',
          subtitle: 'Stage 4 · Exact Taylor derivation, normal equations, and global smoothness energy',
          tag: 'Mechanism · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Lucas–Kanade enforces hard local constancy (fast, sparse, crisp edges); Horn–Schunck enforces soft global smoothness (dense, fills flat regions, blurs boundaries).',
          visual: (
            <Derivation
              title="From Brightness Constancy to Lucas–Kanade & Horn–Schunck"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'First-Order Taylor Linearization of Brightness Constancy',
                  tex: String.raw`I(x+u, y+v, t+1) \approx I(x,y,t) + I_x u + I_y v + I_t = I(x,y,t) \implies I_x u + I_y v + I_t = 0`,
                  note: 'Here (u, v) is horizontal/vertical displacement per frame, I_x = ∂I/∂x, I_y = ∂I/∂y, I_t = ∂I/∂t. Valid only for small sub-pixel displacements.',
                },
                {
                  label: 'Lucas–Kanade Local Weighted Least Squares',
                  tex: String.raw`\min_{u,v} \sum_{p \in \mathcal{N}(x,y)} w(p)\,\bigl(I_x(p)u + I_y(p)v + I_t(p)\bigr)^2 \implies (A^T W A)\begin{bmatrix}u\\v\end{bmatrix} = -A^T W \mathbf{b}`,
                  note: 'w(p) is typically a Gaussian window weight. Invertible iff both eigenvalues λ₁, λ₂ of AᵀWA exceed a noise threshold τ.',
                },
                {
                  label: 'Horn–Schunck Global Variational Energy',
                  tex: String.raw`E(u,v) = \iint \Bigl[\bigl(I_x u + I_y v + I_t\bigr)^2 + \alpha\bigl(\|\nabla u\|_2^2 + \|\nabla v\|_2^2\bigr)\Bigr]\,dx\,dy`,
                  note: 'α > 0 trades data fidelity for spatial smoothness. Large α spreads motion smoothly across textureless walls; small α preserves sharp details.',
                },
                {
                  label: 'Horn–Schunck Iterative Gauss–Seidel Update',
                  tex: String.raw`u^{k+1} = \bar{u}^k - \frac{I_x\bigl(I_x \bar{u}^k + I_y \bar{v}^k + I_t\bigr)}{\alpha^2 + I_x^2 + I_y^2}, \qquad v^{k+1} = \bar{v}^k - \frac{I_y\bigl(I_x \bar{u}^k + I_y \bar{v}^k + I_t\bigr)}{\alpha^2 + I_x^2 + I_y^2}`,
                  note: 'ū^k, v̄^k are 4-neighbor local averages. Every iteration diffuses reliable corner flow into flat interiors without matrix inversion.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Comparing these two 1981 classics highlights a timeless design trade-off in vision.{' '}
                <strong>Lucas–Kanade</strong> is <em>local and sparse</em>: it runs independently per patch in{' '}
                <MathFormula tex="O(1)" /> per keypoint, making it ideal for real-time feature tracking (KLT tracker in
                SLAM/VIO), but it refuses to guess flow inside textureless regions.
              </p>
              <p>
                <strong>Horn–Schunck</strong> is <em>global and dense</em>: even inside a blank sky where{' '}
                <MathFormula tex="I_x = I_y = 0" />, the update simplifies to <MathFormula tex="u^{k+1} = \bar{u}^k" />,
                harmonic-interpolating velocities inward from textured boundaries. Its drawback is isotropic quadratic
                smoothing (<MathFormula tex="\|\nabla u\|_2^2" />), which smears across object silhouettes where a moving
                car passes a static background — later fixed by L1/Charbonnier robust penalties (TV-L1 optical flow).
              </p>
            </>
          ),
          terms: ['Lucas–Kanade', 'Horn–Schunck'],
          references: [
            {
              label: 'An Iterative Image Registration Technique with an Application to Stereo Vision',
              authors: 'Lucas & Kanade',
              venue: 'IJCAI',
              year: 1981,
            },
            {
              label: 'Determining Optical Flow',
              authors: 'Horn & Schunck',
              venue: 'Artificial Intelligence',
              year: 1981,
            },
          ],
        },
        {
          id: 'of-aperture-check',
          title: 'Retrieval Check: Structure Tensor Rank & Aperture Ambiguity',
          subtitle: 'Diagnose when Lucas–Kanade succeeds vs. collapses to normal flow',
          tag: 'Check · Section 5.1.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You compute the 2×2 Lucas–Kanade structure tensor M = AᵀA on a 7×7 image patch and observe eigenvalues λ₁ = 4,800 and λ₂ = 3.2, with image intensity moving across a sharp straight lane line."
              prompt="What happens if you naively invert M without regularization?"
              options={[
                {
                  id: 'a',
                  label: 'The system suffers aperture ambiguity: tangential flow along the lane line explodes from tiny noise',
                  detail: 'Condition number κ ≈ 1,500 amplifies noise along the eigenvector of λ₂',
                },
                {
                  id: 'b',
                  label: 'Both u and v are uniquely and accurately recovered because λ₁ is large',
                  detail: 'Ignores the rank-1 collapse along the orthogonal eigenvector',
                },
                {
                  id: 'c',
                  label: 'Horn–Schunck global smoothness also fails to produce any output vector on this patch',
                  detail: 'Horn–Schunck fills smooth flow using α² + I_x² + I_y² regularization',
                },
                {
                  id: 'd',
                  label: 'The patch must be a flat textureless region with zero edges',
                  detail: 'A flat region has both λ₁ ≈ 0 and λ₂ ≈ 0',
                },
              ]}
              correctId="a"
              explanation="When λ₁ ≫ λ₂ ≈ 0, the patch sits on a straight edge: gradients exist perpendicular to the edge (λ₁ = 4,800) but vanish along the edge (λ₂ = 3.2). Dividing by λ₂ during matrix inversion amplifies tiny temporal intensity noise by ~1/3.2 along the edge tangent—classic aperture ambiguity."
            />
          ),
          notes: (
            <p>
              Always inspect <em>both</em> eigenvalues of <MathFormula tex="M = A^T A" />. Only when{' '}
              <MathFormula tex="\min(\lambda_1, \lambda_2) > \tau" /> (Shi–Tomasi cornerness) can local patch flow
              determine both components of <MathFormula tex="(u, v)" /> reliably.
            </p>
          ),
        },
      ],
    },
    {
      id: 'coarse-to-fine-pyramid-warping',
      number: '5.1.2',
      title: 'Coarse-to-Fine Image Pyramids & Iterative Warping',
      depth: 'mechanism',
      summary:
        'Why first-order Taylor expansion breaks above ~1 pixel displacement, how Gaussian pyramids + bilinear warping extend range to tens of pixels, and production failure modes under lighting shifts.',
      prerequisites: ['Section 5.1.1 (Taylor Optical Flow)', '2D Gaussian blurring and bilinear interpolation'],
      terms: ['Gaussian Pyramid', 'Bilinear Warping', 'Residual Flow', 'Census Transform'],
      slides: [
        {
          id: 'pyr-motivation-vocab',
          title: 'Why Large Motion Breaks Linear Flow & Pyramid Vocabulary',
          subtitle: 'Stage 1 · Taylor linearization fails past 1 pixel unless coarse scales bring frames close together',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 1,
          takeaway:
            'First-order Taylor expansion is valid only for displacements ≤ 1 pixel; Gaussian pyramids shrink large jumps into sub-pixel steps and iteratively warp I₂ toward I₁.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner lab-banner--warn">
                <div style={{ fontSize: '0.86rem' }}>
                  <strong>The 1-Pixel Linearization Wall:</strong> If a car moves <MathFormula tex="12\text{ px}" />{' '}
                  between frames while a lane edge is <MathFormula tex="2\text{ px}" /> wide, the finite difference{' '}
                  <MathFormula tex="I_t = I_{t+1}(x,y) - I_t(x,y)" /> sees blank asphalt instead of the shifted edge!
                  Taylor expansion completely misses the true minimum.
                </div>
              </div>

              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">1. Gaussian Pyramid</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Repeatedly low-pass blur (anti-alias) and downsample <MathFormula tex="2\times" />:{' '}
                    <MathFormula tex="I^{(0)}, I^{(1)}, \dots, I^{(L-1)}" />. A <MathFormula tex="12\text{ px}" /> shift
                    at level 0 becomes <MathFormula tex="12 / 2^3 = 1.5\text{ px}" /> at level 3!
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">2. Bilinear Back-Warping</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Given current estimate <MathFormula tex="\mathbf{u}^{(l)}" />, synthesize a warped second frame{' '}
                    <MathFormula tex="\tilde{I}_2(x) = I_2(x + \mathbf{u}^{(l)}(x))" /> using bilinear interpolation at
                    non-integer coordinates.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">3. Residual Update Δu</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Compute temporal difference between <MathFormula tex="I_1" /> and <em>warped</em>{' '}
                    <MathFormula tex="\tilde{I}_2" />, solve for tiny residual <MathFormula tex="\Delta\mathbf{u}" />,
                    and update <MathFormula tex="\mathbf{u} \leftarrow \mathbf{u} + \Delta\mathbf{u}" />.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Rule of Thumb: Max Resolvable Displacement</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)' }}>
                    If single-level linearized flow converges up to <MathFormula tex="\approx 1\text{ px}" /> (or half
                    a patch radius), an <MathFormula tex="L" />-level pyramid with <MathFormula tex="2\times" />{' '}
                    downsampling handles motions up to roughly <MathFormula tex="2^{L-1}\text{ px}" />—e.g.,{' '}
                    <MathFormula tex="L=5" /> levels resolves <MathFormula tex="\sim 16\text{–}32\text{ px}" /> jumps.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why must you apply a Gaussian anti-aliasing blur <em>before</em> subsampling each pyramid level? Without
                blurring, high-frequency textures alias (fold into false low-frequency ripples), corrupting spatial
                gradients <MathFormula tex="I_x, I_y" /> at coarse scales.
              </p>
              <p>
                Also pay attention to the direction of warping: we use <strong>backward warping</strong> (for each
                pixel <MathFormula tex="\mathbf{x}" /> in frame 1, sample <MathFormula tex="I_2" /> at{' '}
                <MathFormula tex="\mathbf{x} + \mathbf{u}(\mathbf{x})" />). Unlike forward splatting, backward warping
                leaves zero holes and differentiates smoothly via PyTorch <code>grid_sample</code>.
              </p>
            </>
          ),
          terms: ['Gaussian Pyramid', 'Bilinear Warping', 'Residual Flow'],
        },
        {
          id: 'pyr-diagram-walkthrough',
          title: 'Coarse-to-Fine Pyramid Pipeline Diagram',
          subtitle: 'Stage 2 · Guided walkthrough from coarsest 1/4-scale alignment down to full-resolution refinement',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Each pyramid level upsamples the coarser flow by 2× (doubling both resolution and pixel displacement magnitude) before solving a sub-pixel residual.',
          visual: <CoarseToFinePyramidSvg />,
          notes: (
            <>
              <p>
                Trace the flow from left to right. At <strong>Level 2 (1/4 resolution)</strong>, a fast{' '}
                <MathFormula tex="6\text{ px}" /> motion shrinks to <MathFormula tex="1.5\text{ px}" />, where spatial
                gradients smoothly overlap across frames. Solving Lucas–Kanade or Horn–Schunck here gives{' '}
                <MathFormula tex="u_2 \approx 1.4\text{ px}" />.
              </p>
              <p>
                When promoting <MathFormula tex="u_2" /> to <strong>Level 1 (1/2 resolution)</strong>, remember to
                multiply <em>both</em> the spatial grid size and the flow values by <MathFormula tex="2" />:{' '}
                <MathFormula tex="1.4\text{ px}" /> at quarter scale equals <MathFormula tex="2.8\text{ px}" /> at half
                scale! Warping <MathFormula tex="I_2^{(1)}" /> by <MathFormula tex="2.8\text{ px}" /> leaves only a{' '}
                <MathFormula tex="0.2\text{ px}" /> mismatch against <MathFormula tex="I_1^{(1)}" />, well inside the
                linear Taylor regime. Repeating once more at Level 0 recovers crisp <MathFormula tex="6.00\text{ px}" />{' '}
                precision.
              </p>
            </>
          ),
        },
        {
          id: 'pyr-state-trace',
          title: 'Step-by-Step Numerical Trace: Tracking a 5.0 px Shift Across 3 Levels',
          subtitle: 'Stage 3 · Exact level-by-level state transitions for true displacement u* = 5.0 px',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 0,
          takeaway:
            'At every level, warping removes the coarse offset so the remaining residual |u*_l − u_init| stays < 1.0 px.',
          visual: (
            <StateTrace
              title="Coarse-to-Fine Iterative Warping Trace (True Shift u* = 5.00 px)"
              columns={['Pyramid State', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Level 2 Init (1/4 res)',
                  status: 'normal',
                  summary: 'At 1/4 scale, true shift is 5.00 / 4 = 1.25 px. Initial flow guess u_init = 0.00 px.',
                  state: {
                    scale: '1/4 (Level 2)',
                    'u*_level (true)': '1.25 px',
                    'u_init (upsampled)': '0.00 px',
                    'residual error': '1.25 px',
                    'Δu solved': '+1.15 px',
                    'u_out': '1.15 px',
                  },
                },
                {
                  label: 'Level 1 Warp (1/2 res)',
                  status: 'normal',
                  summary: 'Upsample u_out × 2 → 2.30 px. True half-res shift is 2.50 px, leaving only 0.20 px residual!',
                  state: {
                    scale: '1/2 (Level 1)',
                    'u*_level (true)': '2.50 px',
                    'u_init (upsampled)': '2.30 px',
                    'residual error': '0.20 px (< 1 px!)',
                    'Δu solved': '+0.19 px',
                    'u_out': '2.49 px',
                  },
                },
                {
                  label: 'Level 0 Polish (Full res)',
                  status: 'ok',
                  summary: 'Upsample 2.49 × 2 → 4.98 px. Warping I₂ aligns edges within 0.02 px; final polish hits 5.00 px.',
                  state: {
                    scale: '1/1 (Level 0)',
                    'u*_level (true)': '5.00 px',
                    'u_init (upsampled)': '4.98 px',
                    'residual error': '0.02 px',
                    'Δu solved': '+0.02 px',
                    'u_out': '5.00 px',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through the three pyramid levels carefully. Notice the golden invariant: at Level 2 the linear step
              under-estimates slightly (<MathFormula tex="1.15" /> vs. <MathFormula tex="1.25" />), which is totally fine
              because Level 1 starts at <MathFormula tex="2.30\text{ px}" />—already within{' '}
              <MathFormula tex="0.20\text{ px}" /> of the <MathFormula tex="2.50\text{ px}" /> target. Usually each
              level runs 3–5 Newton/warping iterations before upsampling.
            </p>
          ),
        },
        {
          id: 'pyr-production-pitfalls',
          title: 'Production Failure Modes: Lighting Shifts & Small Fast Objects',
          subtitle: 'Stage 4 · When pyramids fail in real robotics, AR, and video compression',
          tag: 'Internals · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Global illumination changes violate brightness constancy (fix with Census/gradient constancy), while coarse blurring erases tiny fast-moving balls/drones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="pitfall" title="Failure Mode 1: Auto-Exposure & Shadows Break Brightness Constancy">
                When a camera pans from shade into sunlight, auto-exposure scales all pixel intensities by{' '}
                <MathFormula tex="1.2\times" />. Raw <MathFormula tex="I_t = I_{t+1} - I_t" /> becomes nonzero everywhere,
                hallucinating phantom outward flow! Production classical trackers (e.g., OpenCV TV-L1 / KLT) replace raw
                pixel intensity with <strong>gradient constancy</strong> (<MathFormula tex="\nabla I_2 \approx \nabla I_1" />),{' '}
                <strong>Zero-Mean Normalized Cross-Correlation (ZNCC)</strong>, or the illumination-invariant{' '}
                <strong>Census Transform</strong> (comparing each pixel to its 8 neighbors as an 8-bit signature).
              </Callout>

              <Callout kind="pitfall" title="Failure Mode 2: The Small-Fast-Object Blind Spot">
                If a <MathFormula tex="4\times 4\text{ px}" /> tennis ball moves <MathFormula tex="24\text{ px}" /> in
                one frame, downsampling <MathFormula tex="8\times" /> to reach a <MathFormula tex="3\text{ px}" /> step
                smears the <MathFormula tex="4\times 4" /> ball into <MathFormula tex="0.5\times 0.5\text{ px}" />—completely
                erasing it from the coarse pyramid! Once missed at Level 3, fine levels stay locked onto the static
                background. This exact limitation motivated <strong>RAFT</strong> (all-pairs high-res correlation).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              If you ever debug why a classical pyramid tracker drops a drone, baseball, or bird against sky while
              tracking large cars cleanly, check the object diameter vs. its per-frame displacement. Whenever{' '}
              <MathFormula tex="\text{displacement} > \text{object diameter}" />, coarse-to-fine blurring wipes out the
              object before coarse matching can see it.
            </p>
          ),
          terms: ['Census Transform'],
        },
        {
          id: 'pyr-check',
          title: 'Retrieval Check: Pyramid Levels & Motion Range',
          subtitle: 'Verify coarse-to-fine scaling arithmetic',
          tag: 'Check · Section 5.1.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A drone camera records at 1080p. Between two frames, a nearby traffic sign shifts horizontally by 24 pixels. At each pyramid level, your Lucas–Kanade solver can reliably converge for residual shifts up to 1.5 pixels."
              prompt="What is the minimum number of pyramid levels L (starting from Level 0 full resolution) required so the coarsest level sees ≤ 1.5 pixels of shift?"
              options={[
                { id: 'a', label: 'L = 3 levels (Levels 0, 1, 2)', detail: 'Coarsest scale is 1/4 → 24 / 4 = 6.0 px' },
                { id: 'b', label: 'L = 4 levels (Levels 0..3)', detail: 'Coarsest scale is 1/8 → 24 / 8 = 3.0 px' },
                { id: 'c', label: 'L = 5 levels (Levels 0..4)', detail: 'Coarsest scale is 1/16 → 24 / 16 = 1.5 px' },
                { id: 'd', label: 'L = 6 levels (Levels 0..5)', detail: 'Over-downsamples to 1/32 (0.75 px), not minimal' },
              ]}
              correctId="c"
              explanation="At Level k, the scale factor is 2^{-k}. For k=4 (which means L = 5 total levels: 0, 1, 2, 3, 4), 24 / 2^4 = 24 / 16 = 1.5 pixels, hitting the solver limit exactly. L=4 only divides by 8 (3.0 px, still too large for linear Taylor)."
            />
          ),
          notes: (
            <p>
              Remember off-by-one indexing: <MathFormula tex="L=5" /> levels means scales{' '}
              <MathFormula tex="1, 1/2, 1/4, 1/8, 1/16" /> (downsampling factor <MathFormula tex="2^{L-1} = 16" />).
            </p>
          ),
        },
      ],
    },
  ],
};
