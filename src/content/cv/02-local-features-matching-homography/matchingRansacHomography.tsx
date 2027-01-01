import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation } from '@/primitives';
import { RansacHomographyMatchLab } from './labs/RansacHomographyMatchLab';

function LoweRatioSvg() {
  return (
    <svg
      viewBox="0 0 720 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 720, margin: '0 auto' }}
      role="img"
      aria-label="Lowe's ratio test comparing ambiguous repeated texture matches against a unique confident feature match"
    >
      {/* Left: Ambiguous */}
      <rect x="18" y="16" width="330" height="152" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="183" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Repetitive Texture (Reject: d1 / d2 = 0.94 &gt; 0.75)
      </text>
      <circle cx="80" cy="100" r="14" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.8" />
      <text x="80" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">q</text>

      <line x1="94" y1="95" x2="215" y2="75" stroke="var(--danger)" strokeWidth="2" />
      <text x="155" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">d1 = 0.31</text>
      <circle cx="228" cy="73" r="12" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="228" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">p1</text>

      <line x1="94" y1="106" x2="225" y2="128" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="160" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">d2 = 0.33</text>
      <circle cx="238" cy="130" r="12" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="238" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">p2</text>

      <text x="183" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Two nearly identical windows (e.g. bricks) -&gt; ambiguous!
      </text>

      {/* Right: Confident */}
      <rect x="372" y="16" width="330" height="152" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="537" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Distinctive Match (Accept: d1 / d2 = 0.42 &lt; 0.75)
      </text>
      <circle cx="430" cy="100" r="14" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.8" />
      <text x="430" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">q</text>

      <line x1="444" y1="95" x2="508" y2="75" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="476" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">d1 = 0.21</text>
      <circle cx="520" cy="73" r="12" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="520" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">p1</text>

      <line x1="444" y1="106" x2="646" y2="128" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="548" y="131" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">d2 = 0.50</text>
      <circle cx="658" cy="130" r="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="658" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">p2</text>

      <text x="537" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Nearest neighbor beats runner-up by huge margin -&gt; keep!
      </text>
    </svg>
  );
}

const HOMOGRAPHY_DLT_CODE = `import numpy as np

def normalize_points(pts: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    mean = pts.mean(axis=0)
    rms = np.sqrt(np.mean(np.sum((pts - mean) ** 2, axis=1)))
    s = np.sqrt(2.0) / max(rms, 1e-8)
    T = np.array([[s, 0, -s * mean[0]], [0, s, -s * mean[1]], [0, 0, 1.0]])
    pts_h = np.column_stack([pts, np.ones(len(pts))])
    return (T @ pts_h.T).T, T

def fit_homography_dlt(src: np.ndarray, dst: np.ndarray) -> np.ndarray:
    src_n, T_src = normalize_points(src)
    dst_n, T_dst = normalize_points(dst)
    A = []
    for (x, y, _), (u, v, _) in zip(src_n, dst_n):
        A.append([-x, -y, -1, 0, 0, 0, u * x, u * y, u])
        A.append([0, 0, 0, -x, -y, -1, v * x, v * y, v])
    _, _, Vt = np.linalg.svd(np.asarray(A))
    H_norm = Vt[-1].reshape(3, 3)
    H = np.linalg.inv(T_dst) @ H_norm @ T_src
    return H / H[2, 2]`;

export const matchingRansacHomographyTopic: Topic = {
  id: 'matching-ransac-homography',
  number: '2.3',
  title: 'Ratio Test, RANSAC & DLT Homography',
  summary:
    'Reject ambiguous repetitive descriptors with Lowe ratio test, derive the RANSAC iteration bound for outlier rejection, and compute 2D projective Homographies with normalized DLT.',
  status: 'ready',
  sections: [
    {
      id: 'lowe-ratio-and-ransac-math',
      number: '2.3.1',
      title: 'Lowe Ratio Test & RANSAC Iteration Bound Math',
      depth: 'mechanism',
      summary:
        'Filter repetitive false matches before geometry estimation, derive N = ceil(ln(1-p)/ln(1-w^s)), and experiment in the RANSAC Lab.',
      terms: ["Lowe's ratio test", 'RANSAC', 'inlier ratio', 'minimal sample size', 'consensus set'],
      slides: [
        {
          id: 'cv-ch2-lowe-ratio',
          title: "Lowe's Ratio Test + Mutual Cross-Check",
          subtitle: 'Why absolute descriptor distance fails on repetitive facades and why comparing d1 / d2 catches 90% of false matches immediately.',
          tag: 'Mechanism',
          visual: <LoweRatioSvg />,
          notes: (
            <>
              <p>
                Suppose you match keypoint <span className="mono">q</span> in Image A against all descriptors in Image B.
                Even if <span className="mono">q</span> is occluded in Image B, nearest-neighbor search <em>always</em>{' '}
                returns some closest point <span className="mono">p1</span>! Worse, on a tiled office building with 40
                identical windows, the true window and 39 wrong windows all sit at roughly the same distance.
              </p>
              <p>
                David Lowe&rsquo;s insight: ask how much better the 1st-nearest neighbor <span className="mono">d1</span>{' '}
                is than the 2nd-nearest neighbor <span className="mono">d2</span>. Rejecting whenever{' '}
                <span className="mono">d1 / d2 &gt;= 0.75</span> discards both occluded points and repetitive textures,
                leaving a far cleaner match set for RANSAC. Combining it with <strong>mutual cross-check</strong> (A-&gt;B
                and B-&gt;A agree) suppresses outliers even further.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-ransac-bound-derivation',
          title: 'RANSAC Outlier Rejection & Iteration Bound Derivation',
          subtitle: 'Random Sample Consensus guarantees finding an all-inlier minimal sample with probability p despite high outlier contamination.',
          tag: 'Derivation',
          takeaway: 'Because clean-sample probability decays exponentially as w^s, minimizing sample size s (e.g. 4 for Homography vs 8 for F) drastically shrinks required RANSAC iterations N.',
          visual: (
            <Derivation
              title="Deriving N = ceil(ln(1 - p) / ln(1 - w^s))"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Probability of One Clean Minimal Sample',
                  tex: String.raw`P(\text{all } s \text{ picks are inliers}) = w^s,\quad \text{where } w = \frac{\#\text{inliers}}{\#\text{matches}}`,
                  note: 'Here s is minimal sample size (2 for similarity, 4 for Homography, 7-8 for Fundamental matrix) and w in (0,1] is the true inlier fraction.',
                },
                {
                  label: '2. Probability ALL N Trials Fail (Each Picks >= 1 Outlier)',
                  tex: String.raw`P(\text{all } N \text{ trials fail}) = \left(1 - w^s\right)^N \le 1 - p`,
                  note: 'We want failure probability across N independent random trials to be at most (1 - p), where p is target confidence (typically 0.99).',
                },
                {
                  label: '3. Solve for Iteration Count N',
                  tex: String.raw`N \ln(1 - w^s) \le \ln(1 - p) \implies N = \left\lceil \frac{\ln(1 - p)}{\ln(1 - w^s)} \right\rceil`,
                  note: 'Notice ln(1 - w^s) < 0 flips the inequality! Worked check: for p=0.99, w=0.5, s=4 -> w^4 = 0.0625 -> N = ceil(-4.605 / -0.0645) = 72 trials. At s=8, N jumps to 1,177 trials!',
                },
                {
                  label: '4. Final Consensus Refit',
                  tex: String.raw`\hat{\theta} = \arg\min_{\theta} \sum_{i \in \mathcal{I}^*} \rho\!\left(r_i(\theta)^2\right)`,
                  note: 'After picking the hypothesis with largest consensus set I* (residual <= tau), re-estimate theta on ALL inliers in I* (not just the s minimal points!).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Pause on Step 3&rsquo;s worked numbers: with 50% outliers (<span className="mono">w = 0.5</span>) and 99%
                target confidence (<span className="mono">p = 0.99</span>), a 4-point Homography needs only{' '}
                <strong>72 iterations</strong>. Bump the outlier rate to 80% (<span className="mono">w = 0.2</span>) and{' '}
                <span className="mono">w^4 = 0.0016</span> shoots <span className="mono">N</span> up to{' '}
                <strong>2,876 iterations</strong>!
              </p>
              <p>
                In production, <strong>adaptive RANSAC</strong> updates <span className="mono">w</span> dynamically from
                the best consensus fraction found so far—stopping early when <span className="mono">w</span> is high
                without wasting fixed iterations.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-ransac-lab',
          title: 'Interactive Lab: RANSAC Iteration Bound & Consensus Search',
          subtitle: 'Vary outlier ratio (1-w), sample size s, and threshold tau to watch clean minimal samples emerge.',
          tag: 'Lab',
          visual: <RansacHomographyMatchLab />,
          notes: (
            <>
              <p>
                Experiment in the lab above:
              </p>
              <ol>
                <li>Start at <span className="mono">Outlier Ratio = 45% (w = 0.55)</span>, <span className="mono">s = 4</span>, <span className="mono">p = 0.99</span> (<span className="mono">N = 48</span>). Step trials one by one and notice how any sample containing even 1 red outlier yields tiny consensus, while a clean 4-point sample lights up all ~11 true green correspondences!</li>
                <li>Increase <span className="mono">s</span> from 4 to 8 (like the 8-point Fundamental matrix): watch <span className="mono">w^s</span> plummet and <span className="mono">N</span> explode from 48 to 548!</li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'dlt-homography-panorama',
      number: '2.3.2',
      title: '2D Projective Homography (DLT) & Panorama Stitching',
      depth: 'internals',
      summary:
        'Derive the 8-DoF planar homography, build the normalized Direct Linear Transform (DLT) SVD solver, and avoid panorama parallax artifacts.',
      terms: ['homography', 'DLT', 'Hartley normalization', 'SVD', 'parallax', 'bundle blending'],
      slides: [
        {
          id: 'cv-ch2-dlt-derivation',
          title: '2D Homography (8 DoF) & Direct Linear Transform (DLT)',
          subtitle: 'When does a 3x3 matrix H map every pixel in Image A exactly to Image B? Only on planar scenes or pure camera rotation!',
          tag: 'Derivation',
          takeaway: 'A 3x3 homography has 8 degrees of freedom (9 entries minus scale); each 2D match gives 2 linear equations, so 4 non-collinear matches solve Ah = 0.',
          visual: (
            <Derivation
              title="Projective Homography p' ~ Hp & Linear DLT Equations"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Projective Mapping in Homogeneous Coordinates',
                  tex: String.raw`\begin{bmatrix} w u \\ w v \\ w \end{bmatrix} = \begin{bmatrix} h_1 & h_2 & h_3 \\ h_4 & h_5 & h_6 \\ h_7 & h_8 & h_9 \end{bmatrix} \begin{bmatrix} x \\ y \\ 1 \end{bmatrix} \implies u = \frac{h_1 x + h_2 y + h_3}{h_7 x + h_8 y + h_9},\; v = \frac{h_4 x + h_5 y + h_6}{h_7 x + h_8 y + h_9}`,
                  note: 'Dividing by w removes overall scale ambiguity (H and c*H represent the same transform), leaving 9 - 1 = 8 DoF.',
                },
                {
                  label: '2. Cross-Multiply to Eliminate Nonlinear Division (DLT)',
                  tex: String.raw`\begin{bmatrix} -x & -y & -1 & 0 & 0 & 0 & u x & u y & u \\ 0 & 0 & 0 & -x & -y & -1 & v x & v y & v \end{bmatrix} \mathbf{h} = \mathbf{0}`,
                  note: 'Each correspondence (x,y) <-> (u,v) contributes 2 rows of A in R^(2N x 9), where h = [h1..h9]^T.',
                },
                {
                  label: '3. SVD Solution & Hartley Normalization',
                  tex: String.raw`\min_{\|\mathbf{h}\|_2=1} \|A\mathbf{h}\|_2 \implies \mathbf{h} = \mathbf{v}_9 \text{ (last right singular vector of } A\text{)}`,
                  note: 'CRITICAL: Raw pixel coords (e.g. x=1920) make columns of A differ by 10^6 in scale! Always translate centroid to (0,0) and scale RMS distance to sqrt(2) before SVD, then de-normalize H = T_dst^-1 H_norm T_src.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why 4 correspondences are minimal: 4 pairs × 2 equations = 8 linear rows for 9 unknowns (up to scale).
                Why must no 3 of those 4 points be collinear? Because if 3 points lie on a single straight line, their
                equations are linearly dependent, dropping <span className="mono">rank(A) &lt; 8</span> and exploding{' '}
                <span className="mono">H</span>!
              </p>
              <p>
                Also remember DLT minimizes <em>algebraic</em> error <span className="mono">||Ah||</span>, not geometric
                pixel reprojection error <span className="mono">sum ||p_i&apos; - proj(H p_i)||^2</span>. So production
                stitchers initialize with normalized DLT inside RANSAC, then polish <span className="mono">H</span> with
                Levenberg–Marquardt nonlinear least squares.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-dlt-code',
          title: 'Code Walkthrough: Hartley-Normalized DLT Homography Solver',
          subtitle: 'Implementing coordinate normalization, 2Nx9 DLT matrix construction, and SVD extraction in NumPy.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Hartley-Normalized Direct Linear Transform (DLT)"
              filename="homography_dlt.py"
              language="python"
              code={HOMOGRAPHY_DLT_CODE}
              steps={[
                {
                  title: 'Compute Similarity Normalization T',
                  lines: [3, 4, 5, 6, 7, 8],
                  explanation: 'Centers points at (0,0) and scales mean distance to sqrt(2), keeping condition number of A small and stable.',
                  tag: 'Conditioning',
                },
                {
                  title: 'Assemble 2Nx9 DLT Matrix A',
                  lines: [10, 11, 12, 13, 14, 15, 16],
                  explanation: 'Each normalized match (x,y) <-> (u,v) appends two linear homogeneous constraints on the 9 entries of H_norm.',
                  tag: 'DLT',
                },
                {
                  title: 'Extract Nullspace Vector via SVD & Denormalize',
                  lines: [17, 18, 19, 20],
                  explanation: 'Last row of Vt gives unit-norm minimizer of ||Ah||; sandwiching with inv(T_dst) and T_src maps back to pixel units.',
                  tag: 'SVD',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice line 20: dividing by <span className="mono">H[2, 2]</span> sets <span className="mono">h_9 = 1</span>{' '}
                only as a display convention. Guard against <span className="mono">|H[2,2]| ≈ 0</span> if a homography
                maps the origin to infinity!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-homography-triage-check',
          title: 'Panorama Stitching Failure Modes & Retrieval Check',
          subtitle: 'When does a single global homography break down in real-world stitching, and how do modern stitchers fix it?',
          tag: 'Triage & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="pitfall" title="Parallax Failure: When Translation Breaks the Planar Homography Assumption">
                A 2D homography <span className="mono">H = K&apos; (R - t n^T / d) K^-1</span> is exact ONLY when either:
                (1) all scene points lie on a single 3D plane (billboard, soccer field), or (2) the camera translates zero
                distance (<span className="mono">t = 0</span>, pure rotation around optical center). Walking sideways
                while taking panorama photos creates <strong>motion parallax</strong>: near lamp posts shift fast while
                distant mountains stay still—causing ghosting and double edges that require APAP (as-projective-as-possible)
                mesh warping and graph-cut seam finding + Laplacian blending!
              </Callout>
              <CheckQuestion
                prompt="You are stitching two photos with 60% outliers (inlier fraction w = 0.40) using a 4-point Homography (s = 4) and want 99% probability (p = 0.99) of drawing at least one outlier-free sample. Approximately how many RANSAC iterations N are required?"
                scenario="w = 0.40, s = 4, p = 0.99 -> w^4 = 0.0256; ln(0.01) = -4.605, ln(1 - 0.0256) = -0.0259"
                options={[
                  { id: 'a', label: 'N = 12 iterations', detail: 'Too few when only 2.56% of samples are clean' },
                  { id: 'b', label: 'N = 45 iterations', detail: 'Corresponds to ~67% confidence' },
                  { id: 'c', label: 'N = 1,800 iterations', detail: 'Would correspond to s = 8 or w ≈ 0.22' },
                  { id: 'd', label: 'N = 178 iterations', detail: 'ceil(-4.605 / -0.0259) = ceil(177.8) = 178' },
                ]}
                correctId="d"
                explanation="With w=0.40 and s=4, each random 4-tuple has probability 0.4^4 = 0.0256 of being all-inliers. Plugging into ceil(ln(1 - 0.99) / ln(1 - 0.0256)) = ceil(-4.605 / -0.02593) gives 178 trials."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the quick mental estimate works too: <span className="mono">-ln(1 - 0.99) ≈ 4.6</span>,
                and for small <span className="mono">w^s</span>, <span className="mono">-ln(1 - w^s) ≈ w^s</span>—so{' '}
                <span className="mono">N ≈ 4.6 / w^s = 4.6 / 0.0256 ≈ 180</span>! That mental shortcut lets you sanity-check
                RANSAC budgets in seconds during system design.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
