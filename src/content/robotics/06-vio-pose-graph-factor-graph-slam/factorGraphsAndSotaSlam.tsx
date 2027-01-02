import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';
import { FactorGraphLoopClosureLab } from './labs/FactorGraphLoopClosureLab';

function FactorGraphSparsitySvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Factor graph chain of poses x0 through x4 with a loop closure factor creating a sparse block-arrowhead information matrix H"
    >
      {/* Left: Factor Graph */}
      <rect x="20" y="16" width="380" height="172" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="210" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Pose-Graph Factor Network (Variables ○, Factors ■)
      </text>
      {/* Odometry links */}
      <line x1="70" y1="112" x2="350" y2="112" stroke="var(--text-muted)" strokeWidth="2" />
      {/* Loop closure arc */}
      <path d="M 70 112 Q 210 182 350 112" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="5 3" />
      <rect x="199" y="138" width="22" height="18" rx="3" fill="var(--accent)" />
      <text x="210" y="172" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-mono)">
        Loop Closure Factor (x₀ ↔ x₄)
      </text>
      {/* Pose circles */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={70 + i * 70} cy={112} r="16" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2.2" />
          <text x={70 + i * 70} y={116} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)" fontFamily="var(--font-mono)">
            x{i}
          </text>
          {i < 4 && <rect x={98 + i * 70} y={104} width="14" height="16" rx="2" fill="var(--purple)" />}
        </g>
      ))}
      <text x="210" y="62" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">
        Most pairs have NO direct edge → sparse H = JᵀΩJ!
      </text>

      {/* Right: Sparse Hessian H */}
      <rect x="425" y="16" width="295" height="172" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="572" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Sparse Information Matrix H (5×5 Blocks)
      </text>
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          const isDiag = r === c;
          const isBand = Math.abs(r - c) === 1;
          const isLoop = (r === 0 && c === 4) || (r === 4 && c === 0);
          const fill = isDiag
            ? 'var(--ok)'
            : isBand
            ? 'var(--purple)'
            : isLoop
            ? 'var(--accent)'
            : 'var(--bg)';
          return (
            <rect
              key={`${r}-${c}`}
              x={510 + c * 25}
              y={52 + r * 25}
              width="21"
              height="21"
              rx="3"
              fill={fill}
              stroke="var(--border)"
              opacity={isDiag || isBand || isLoop ? 0.9 : 0.4}
            />
          );
        })
      )}
      <text x="572" y="182" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Empty blocks = 0 → Sparse Cholesky O(n)
      </text>
    </svg>
  );
}

export const factorGraphsAndSotaSlamTopic: Topic = {
  id: 'factor-graphs-and-sota-slam',
  number: '6.2',
  title: 'Factor Graphs (GTSAM/iSAM2), Robust Loop Closure & 3DGS SLAM',
  summary:
    'Exploit sparse Hessian structure in Gauss–Newton / LM pose-graph optimization, update incrementally with iSAM2 Bayes trees, neutralize false loops with Huber/Cauchy/GNC, and survey FAST-LIO2 and 3D Gaussian Splatting SLAM.',
  status: 'ready',
  sections: [
    {
      id: 'factor-graphs-and-sota',
      number: '6.2.1',
      title: 'Sparse Nonlinear Least Squares, Robust Kernels & 2024–2026 SLAM',
      depth: 'sota',
      summary: 'From GTSAM factor graphs and false-loop immunity to FAST-LIO2 (ikd-Tree) and 3DGS photometric SLAM.',
      terms: ['Factor Graph', 'GTSAM', 'iSAM2', 'Bayes Tree', 'Schur Complement', 'Huber / GNC', 'FAST-LIO2', '3DGS SLAM'],
      slides: [
        {
          id: 'robo-6-2-1-sparsity',
          title: 'Why SLAM with 10,000 Poses Solves in Milliseconds',
          subtitle: 'Bipartite factor graphs turn O(n³) dense solvers into near-linear sparse Cholesky',
          tag: 'Visual Walkthrough',
          visual: <FactorGraphSparsitySvg />,
          notes: (
            <div>
              <p>
                Every pose-graph optimization minimizes the sum of squared weighted residuals:
              </p>
              <MathFormula tex="\min_x \sum_{(i,j)\in\mathcal{E}} \|e_{ij}(x_i, x_j)\|_{\Omega_{ij}}^2 \;\implies\; H\,\delta x = -b,\;\; H = J^\top \Omega J" display />
              <p>
                Because each pose only connects to its neighbors and a handful of loop closures, <strong>99% of entries in
                <code>H</code> are strictly zero</strong>! Libraries like <strong>GTSAM</strong>, <strong>Ceres</strong>,
                and <strong>g2o</strong> reorder variables (COLAMD) and run sparse Cholesky / Schur complement (marginalizing
                landmarks first in bundle adjustment) in milliseconds!
              </p>
              <p>
                <strong>iSAM2</strong> goes one step further: it converts the sparse factor matrix into a{' '}
                <strong>Bayes tree</strong> so when a new pose arrives, only the affected branch is re-linearized
                incrementally!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-6-2-1-robust',
          title: 'Surviving False Loop Closures: M-Estimators & GNC',
          subtitle: 'Perceptual aliasing (two identical office doors) destroys naive L₂ SLAM',
          tag: 'Production Triage',
          fragments: 2,
          takeaway: 'Never feed raw place-recognition loops into an unprotected L₂ graph—one bad edge ruins the whole map!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Huber Loss</div>
                  <p style={{ fontSize: '0.78rem', margin: 0 }}>
                    Quadratic inside <code>|r| ≤ δ</code>, linear outside. Convex and safe, though extreme outliers
                    still exert constant non-zero pull (<code>w = δ/|r|</code>).
                  </p>
                </div>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Cauchy / Tukey (Redescending)</div>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>
                      Weight drops as <code>1/(1 + (r/δ)²)</code>—massive outliers get weight ≈ 0 and are completely
                      ignored! Non-convex, so pair with good initialization.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">GNC / PCM (Modern Back-End)</div>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>
                      <strong>Graduated Non-Convexity (GNC)</strong> smoothly anneals from convex L₂ to sharp truncated
                      least squares—rejecting <strong>50–90%</strong> false loops!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Defense-in-Depth Loop Validation">
                Stack 3 gates: (1) geometric verification (ICP fitness + RANSAC), (2) <strong>Pairwise Consistency
                Maximization (PCM)</strong> checking mutual agreement between loop pairs, and (3) robust M-estimator /
                GNC inside the factor graph optimizer.
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                In warehouse deployments, identical racks on Aisle 3 and Aisle 7 fool bag-of-words / neural place
                recognizers constantly. Without robust kernels or GNC, a single false loop closure ties Aisle 3 and
                Aisle 7 into a twisted knot and leaves every forklift stranded!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-6-2-1-sota',
          title: '2024–2026 SOTA: FAST-LIO2 & 3D Gaussian Splatting SLAM',
          subtitle: 'Sub-millisecond LiDAR-inertial tracking meets photorealistic spatial maps',
          tag: 'SOTA Landscape',
          visual: (
            <MetricChart
              title="Qualitative Runtime & Map Richness Trade-Offs (Relative Scores)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: 'FAST-LIO2 (ikd-Tree + IESKF)', sublabel: '100 Hz onboard LiDAR-inertial odometry', value: 96, displayValue: 'Real-time CPU (Sparse)', tone: 'ok' },
                { label: 'GTSAM / iSAM2 Pose-Graph', sublabel: 'Global drift-free multi-session SLAM', value: 88, displayValue: 'Incremental Sparse', tone: 'teal' },
                { label: '3DGS SLAM (SplaTAM / MonoGS)', sublabel: 'Photorealistic dense differentiable map', value: 64, displayValue: 'GPU Real-time (Dense)', tone: 'purple' },
              ]}
              footnote="Modern stack pairing: FAST-LIO2 / OpenVINS tracks smooth 100 Hz pose; iSAM2/GNC closes global loops; 3DGS builds rich photorealistic scene models for manipulation & simulation."
            />
          ),
          notes: (
            <div>
              <p>
                <strong>FAST-LIO2</strong> eliminated hand-crafted edge/plane feature extraction completely: it registers
                raw points directly onto an incremental k-d tree (<strong>ikd-Tree</strong>) with an iterated ESKF on
                manifolds—running comfortably on tiny ARM drone CPUs! Meanwhile, <strong>3D Gaussian Splatting (3DGS)
                SLAM</strong> replaces heavy voxel/NeRF MLPs with explicit differentiable 3D Gaussians for fast
                photorealistic rendering and robotic digital twins.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-6-2-1-lab',
          title: 'Interactive Lab: Pose-Graph Optimization & Robust Loop Closure',
          subtitle: 'Inject a false loop closure and compare L₂ corruption vs. Huber and Cauchy M-estimators',
          tag: 'Interactive Lab',
          visual: <FactorGraphLoopClosureLab />,
          notes: (
            <div>
              <p>Run this experiment:</p>
              <ol>
                <li>
                  With <strong>Standard L₂</strong> and <strong>Inject False Loop</strong> checked, note how{' '}
                  <code>x₂</code> and <code>x₅</code> collapse toward each other and ATE explodes!
                </li>
                <li>
                  Switch to <strong>Huber</strong>: damage shrinks partially because linear tails cap the gradient pull.
                </li>
                <li>
                  Switch to <strong>Cauchy M-Estimator</strong>: the red false-loop edge fades away (weight → 0),
                  preserving the true loop closure and dropping ATE cleanly!
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'robo-6-2-1-check',
          title: 'Retrieval Check: Choosing the Right SLAM Back-End',
          subtitle: 'Spot the failure mode of standard quadratic L₂ error',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You run a warehouse robot with GTSAM pose-graph SLAM. One day, two identical storage aisles trigger a false loop closure that folds the map in half. Which change BEST prevents a single gross outlier edge from corrupting the global trajectory?"
              options={[
                { id: 'a', label: 'Double the information weight Ω on all loop closure edges.' },
                { id: 'b', label: 'Switch from Levenberg–Marquardt to plain Gauss–Newton with L₂ loss.' },
                { id: 'c', label: 'Increase odometry noise variance by 10×.' },
                { id: 'd', label: 'Gate loops with geometric/PCM consistency and optimize with a redescending M-estimator (Cauchy/Tukey) or GNC.' },
              ]}
              correctId="d"
              explanation="Under quadratic L₂ loss, a single gross outlier pulls with force proportional to its huge residual error—folding the map. Combining geometric/PCM outlier rejection with a redescending robust kernel or GNC drives the outlier edge's effective weight toward zero while retaining valid loops."
            />
          ),
          notes: (
            <div>
              <p>
                Congratulations on completing Chapters 1–6 of Book #54 Robotics! You now have the complete geometric,
                kinematic, dynamic, real-time middleware, Bayesian filtering, and SLAM foundation behind modern
                autonomous robots.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
