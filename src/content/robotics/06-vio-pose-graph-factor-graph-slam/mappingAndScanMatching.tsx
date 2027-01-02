import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

export const mappingAndScanMatchingTopic: Topic = {
  id: 'mapping-and-scan-matching',
  number: '6.1',
  title: 'Occupancy Grids, ICP/NDT Scan Matching & VIO Front-Ends',
  summary:
    'Update probabilistic 2D/3D occupancy grids in log-odds space, align LiDAR point clouds using SVD-based point-to-point vs. point-to-plane ICP and NDT, and contrast MSCKF vs. optimization-based VIO.',
  status: 'ready',
  sections: [
    {
      id: 'occupancy-icp-ndt-vio',
      number: '6.1.1',
      title: 'Log-Odds Mapping, Point-Cloud Registration & VIO Basics',
      depth: 'mechanism',
      summary: 'From raw range rays to consistent maps and relative odometry edges.',
      terms: ['Occupancy Grid', 'Log-Odds', 'ICP', 'Point-to-Plane', 'NDT', 'MSCKF', 'VIO'],
      slides: [
        {
          id: 'robo-6-1-1-logodds',
          title: 'Occupancy Grids & Why Log-Odds Turns Multiply into Add',
          subtitle: 'Probabilistic mapping without float underflow to 0.0000',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Storing log-odds l = log(p/(1−p)) turns Bayesian map updates into a single integer addition!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-banner">
                <strong>Motivating Problem:</strong> A mobile robot sweeps a hallway with 1,000 laser rays per second.
                Each grid cell starts unknown (<code>p = 0.5</code>). How do we combine thousands of noisy hits and
                misses cheaply—and still adapt when someone moves a chair?
              </div>
              <Fragment index={1}>
                <MathFormula
                  tex="\ell_i = \log\frac{p_i}{1 - p_i}, \qquad \ell_t(m_i) = \ell_{t-1}(m_i) + \ell_{\text{sensor}}(m_i \mid z_t) - \ell_0"
                  display
                />
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Clamp [ℓ_min, ℓ_max]?</div>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>
                      Without clamping (e.g., <code>[−3.5, +3.5]</code>), a static wall observed 10,000 times locks at{' '}
                      <code>ℓ = +500</code> and takes hours to clear when a door opens!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">3D Memory Scaling</div>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>
                      Dense 3D grids waste RAM on empty air. Production stacks use <strong>OctoMap</strong>,{' '}
                      <strong>VDB/NanoVDB</strong>, or TSDF/ESDF voxel hashing (<code>Voxblox / nvblox</code>).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the beauty of log-odds: <code>p = 0.5 → ℓ = 0</code> (unknown), <code>p = 0.9 → ℓ = +2.2</code>{' '}
                (occupied), <code>p = 0.1 → ℓ = −2.2</code> (free). One simple <code>int8_t</code> addition per voxel
                handles millions of rays per second!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-6-1-1-icp',
          title: 'ICP Scan Matching: Point-to-Point vs. Point-to-Plane & NDT',
          subtitle: 'Aligning two point clouds to estimate relative motion ΔT ∈ SE(3)',
          tag: 'Mechanism',
          takeaway: 'Point-to-plane ICP lets flat walls slide smoothly along their tangent plane, converging 3–5× faster than point-to-point!',
          visual: (
            <Derivation
              title="Iterative Closest Point (ICP) Loop"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Associate Correspondences (k-d tree / ikd-Tree)',
                  tex: 'q_i = \\arg\\min_{q \\in \\mathcal{Q}} \\|R p_i + t - q\\|_2',
                  note: 'Drop pairs farther than a max distance gate (outlier rejection!).',
                },
                {
                  label: '2a. Point-to-Point Objective (Closed-Form SVD / Kabsch)',
                  tex: '\\min_{R,t} \\sum_i \\|R p_i + t - q_i\\|_2^2 \\;\\xrightarrow{\\text{SVD}(H)}\\; R = V U^\\top',
                  note: 'Exact single-step rigid solve per iteration (check det(R)=+1 to prevent reflections).',
                },
                {
                  label: '2b. Point-to-Plane Objective (Standard in LiDAR Odometry)',
                  tex: '\\min_{\\delta\\xi} \\sum_i \\bigl(n_i^\\top (T(\\delta\\xi) p_i - q_i)\\bigr)^2',
                  note: 'Minimizes distance perpendicular to local wall normal n_i—avoids getting stuck on sparse scan rings!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>NDT (Normal Distributions Transform)</strong> takes an alternative approach: instead of nearest
                points, it divides the target scan into 3D voxel cells, fits a Gaussian mean+covariance per cell, and
                maximizes point likelihood. Great for large outdoor highway scans where k-d tree queries get expensive.
              </p>
              <Callout kind="pitfall" title="Featureless Corridor Degeneracy">
                Inside a long straight concrete tunnel, point-to-plane normals all point sideways (±Y). Along the tunnel
                axis (X), the Hessian eigenvalue collapses to ~0—causing ICP/LIO to silently “slide” forward! Monitor
                Hessian eigenvalues (Zhang et al. degeneracy detection) and fuse wheel/IMU constraints along the
                degenerate direction.
              </Callout>
            </div>
          ),
        },
        {
          id: 'robo-6-1-1-vio-check',
          title: 'Retrieval Check: Visual-Inertial Odometry (MSCKF vs. Optimization)',
          subtitle: 'Compare filter-based VIO against sliding-window factor graphs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does point-to-plane ICP outperform point-to-point ICP when aligning two sparse LiDAR sweeps of a hallway?"
              options={[
                { id: 'a', label: 'It skips the nearest-neighbor search completely.' },
                { id: 'b', label: 'It penalizes error only along the surface normal nᵢ, allowing sparse rings to slide naturally along flat walls instead of locking to artificial discrete sample gaps.' },
                { id: 'c', label: 'It works without knowing any initial pose guess.' },
                { id: 'd', label: 'It always produces zero rotation error inside symmetric hallways.' },
              ]}
              correctId="b"
              explanation="Two consecutive spinning LiDAR sweeps rarely hit the exact same millimeter dot on a flat wall. Point-to-point pulls toward mismatched dots (zig-zagging convergence), whereas point-to-plane lets points glide freely along the true wall surface—cutting iterations dramatically."
            />
          ),
          notes: (
            <div>
              <p>
                <strong>VIO quick contrast:</strong> <strong>MSCKF</strong> (Multi-State Constraint Kalman Filter, e.g.,
                OpenVINS) projects landmark residuals onto the null space of the feature Jacobian—ultra-fast CPU
                footprint for embedded drones. <strong>Sliding-window optimization</strong> (e.g., VINS-Mono, Basalt)
                re-linearizes past keyframes for slightly higher accuracy at higher compute cost.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
