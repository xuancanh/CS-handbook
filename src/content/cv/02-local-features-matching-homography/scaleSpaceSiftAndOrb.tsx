import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { Fragment, MathFormula, MetricChart } from '@/primitives';

function DogScaleSpaceSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian scale-space octave, Difference-of-Gaussians subtraction, and 26-neighbor 3D local extrema detection"
    >
      <defs>
        <marker id="dogArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Gaussian Octave */}
      <text x="125" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Gaussian Blurred Stack (Octave)
      </text>
      {[0, 1, 2, 3].map((i) => {
        const y = 36 + i * 44;
        return (
          <g key={i}>
            <rect x="35" y={y} width="180" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
            <text x="125" y={y + 21} textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">
              L(x, y, k^{i} * sigma)
            </text>
          </g>
        );
      })}

      {/* Subtract Arrows */}
      <line x1="220" y1="53" x2="292" y2="75" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dogArr)" />
      <line x1="220" y1="97" x2="292" y2="75" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dogArr)" />
      <line x1="220" y1="97" x2="292" y2="119" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dogArr)" />
      <line x1="220" y1="141" x2="292" y2="119" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dogArr)" />
      <line x1="220" y1="141" x2="292" y2="163" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dogArr)" />
      <line x1="220" y1="185" x2="292" y2="163" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dogArr)" />

      {/* DoG Stack */}
      <text x="385" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        DoG = L(k*sigma) - L(sigma)
      </text>
      {[0, 1, 2].map((i) => {
        const y = 58 + i * 44;
        return (
          <g key={i}>
            <rect
              x="298"
              y={y}
              width="175"
              height="34"
              rx="6"
              fill={i === 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={i === 1 ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={i === 1 ? 1.8 : 1.3}
            />
            <text x="385" y={y + 21} textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">
              D{i + 1} (approx scale-norm LoG)
            </text>
          </g>
        );
      })}

      {/* 26-Neighbor Box */}
      <rect x="502" y="36" width="240" height="168" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="622" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3D Scale-Space Extrema
      </text>
      <text x="622" y="84" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Compare center (x, y, sigma) against:
      </text>
      <text x="622" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        8 neighbors in current scale D1
      </text>
      <text x="622" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        + 9 in scale above (D2)
      </text>
      <text x="622" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        + 9 in scale below (D0)
      </text>
      <text x="622" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        = 26 neighbors total!
      </text>
      <text x="622" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Sub-pixel quadratic fit + edge ratio filter
      </text>
    </svg>
  );
}

export const scaleSpaceSiftAndOrbTopic: Topic = {
  id: 'scale-space-sift-and-orb',
  number: '2.2',
  title: 'Scale Space (DoG), SIFT & Binary ORB',
  summary:
    'Achieve scale invariance via Difference-of-Gaussians 3D extrema, build illumination- and rotation-invariant SIFT 128-D descriptors, and match 10x faster in SLAM with binary ORB.',
  status: 'ready',
  sections: [
    {
      id: 'dog-scale-space-extrema',
      number: '2.2.1',
      title: 'Scale-Space Pyramids & Difference-of-Gaussians (DoG)',
      depth: 'concept',
      summary:
        'Understand characteristic scale selection using scale-normalized Laplacian approximated by subtracting adjacent Gaussian blurs.',
      terms: ['scale space', 'octave', 'Difference-of-Gaussians', 'blob detector', 'characteristic scale'],
      slides: [
        {
          id: 'cv-ch2-scale-vocab',
          title: 'Finding Characteristic Scale Automatically (Vocabulary Primer)',
          subtitle: 'Instead of guessing one window size, search jointly over (x, y, scale sigma) to pick each blob or corner at its natural radius.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Subtracting two adjacent Gaussian blurs approximates the scale-normalized Laplacian (sigma^2 nabla^2 G) with no extra second-derivative cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>
                  Motivating Problem: Matching a Building Facade at 5 m vs. 40 m Distance
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A circular window frame measures <span className="mono">48 px</span> wide in a drone photo and{' '}
                  <span className="mono">12 px</span> wide in a street-level photo. If both detectors compute descriptors
                  over a fixed <span className="mono">16x16</span> pixel patch, the patches describe completely different
                  content! Each detector must first discover the object&rsquo;s <strong>characteristic scale</strong>.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Scale-Space Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Octave:</strong> Doubling of <span className="mono">sigma</span> (e.g., <span className="mono">[1.6, 2.0, 2.5, 3.2]</span>), after which image resolution is halved 2x.</li>
                      <li><strong>Scale-Normalized LoG:</strong> <span className="mono">sigma^2 * nabla^2 G</span>, whose response peaks when filter radius <span className="mono">sqrt(2)*sigma</span> matches the blob radius.</li>
                      <li><strong>DoG (<span className="mono">D</span>):</strong> <span className="mono">G(x,y,k*sigma)*I - G(x,y,sigma)*I</span>, approximating <span className="mono">(k-1) sigma^2 nabla^2 G</span> via the heat equation!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Post-Extrema Filtering (Why Raw Extrema Aren&rsquo;t Enough)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Low-Contrast Rejection:</strong> Drop extrema with <span className="mono">|D(x_hat)| &lt; 0.03</span> (flat sensor noise).</li>
                      <li><strong>Edge Rejection via Hessian:</strong> Just like Harris, check <span className="mono">tr(H)^2 / det(H) &lt; (r+1)^2 / r</span> (<span className="mono">r=10</span>) to discard unstable edge ripples!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does subtracting two Gaussian blurs automatically give scale normalization (<span className="mono">sigma^2</span>)?
                Because the Gaussian kernel satisfies the 2D heat-diffusion PDE{' '}
                <span className="mono">dG / d(sigma) = sigma * nabla^2 G</span>. Multiplying by finite step{' '}
                <span className="mono">Delta sigma = (k - 1)*sigma</span> yields{' '}
                <span className="mono">G(k*sigma) - G(sigma) ≈ (k - 1) * sigma^2 * nabla^2 G</span>!
              </p>
              <p>
                By computing DoG as simple subtraction between images we <em>already</em> blurred for the pyramid, SIFT
                gets scale-normalized blob peaks almost for free.
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-dog-diagram',
          title: 'DoG Octave Stack & 26-Neighbor Scale-Space Extrema',
          subtitle: 'Every candidate pixel is compared against 8 spatial neighbors plus 9 neighbors in the scale above and below.',
          tag: 'Visual Model',
          visual: <DogScaleSpaceSvg />,
          notes: (
            <>
              <p>
                Notice why an octave containing <span className="mono">s</span> target intervals needs{' '}
                <span className="mono">s + 3</span> Gaussian blurred images: subtracting adjacent pairs produces{' '}
                <span className="mono">s + 2</span> DoG layers, and checking above-and-below neighbors leaves{' '}
                <span className="mono">s</span> middle DoG layers eligible for 26-neighbor extrema tests.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sift-and-orb-descriptors',
      number: '2.2.2',
      title: 'SIFT Orientation Histograms vs. Binary ORB',
      depth: 'mechanism',
      summary:
        'Rotate gradient patches to canonical orientation for SIFT 128-D descriptors, contrast with FAST + rBRIEF 256-bit binary ORB descriptors, and compare modern learned keypoints.',
      terms: ['SIFT', 'orientation histogram', '128-D descriptor', 'ORB', 'FAST corner', 'rBRIEF', 'Hamming distance'],
      slides: [
        {
          id: 'cv-ch2-sift-descriptor',
          title: 'SIFT: Canonical Orientation + 4x4x8 = 128-D Histogram',
          subtitle: 'How SIFT makes a local patch invariant to rotation, scale, and linear brightness/contrast changes.',
          tag: 'Mechanism',
          fragments: 2,
          takeaway: 'Rotating patch gradients relative to the dominant 36-bin peak achieves rotation invariance; clipping L2-normalized vectors at 0.2 resists non-linear glare.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Step A: Dominant Orientation Assignment
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Around the keypoint at its detected scale <span className="mono">sigma</span>, compute gradient
                    magnitude <span className="mono">m(x,y)</span> and angle <span className="mono">theta(x,y)</span>,
                    weighted by a Gaussian (<span className="mono">1.5*sigma</span>) into a <strong>36-bin orientation histogram</strong>{' '}
                    (10°/bin).
                  </p>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    The highest peak sets canonical angle <span className="mono">theta_0</span>. Any secondary peak within{' '}
                    <strong>80%</strong> of the max spawns an additional keypoint copy with that second angle.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Step B: 128-D Descriptor &amp; Illumination Normalization
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Rotate a <span className="mono">16x16</span> window by <span className="mono">-theta_0</span>, split
                    into a <strong>4x4 grid</strong> of <span className="mono">4x4</span> cells, and bin gradients into{' '}
                    <strong>8 orientations</strong> per cell:
                  </p>
                  <MathFormula
                    display
                    tex={String.raw`4 \times 4 \times 8 = 128\text{-D vector } \mathbf{d},\quad \mathbf{d} \leftarrow \operatorname{norm}\!\big(\min(\mathbf{d}/\|\mathbf{d}\|_2,\, 0.2)\big)`}
                  />
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Unit-norm cancels contrast scaling (<span className="mono">a*I+b</span>); clipping at 0.2 limits specular glare spikes.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why use histograms over 4x4 subregions instead of storing raw aligned pixel intensities? Because small
                non-rigid perspective shifts or 3D viewpoint tilts move edges by 1–2 pixels inside each cell. Histograms
                aggregate orientations across each <span className="mono">4x4</span> cell (with trilinear interpolation
                across adjacent bins and cells), tolerating slight 3D foreshortening without breaking the match!
              </p>
            </>
          ),
        },
        {
          id: 'cv-ch2-orb-binary',
          title: 'ORB: Oriented FAST + Rotated BRIEF (Real-Time Binary Features)',
          subtitle: 'Replacing float32 histograms and L2 distances with 256-bit pairwise intensity tests and single-cycle CPU XOR + popcnt.',
          tag: 'Mechanism',
          takeaway: 'ORB matches 10-50x faster than SIFT using 32-byte binary descriptors and Hamming distance, powering real-time visual SLAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    1. oFAST (Multi-Scale Oriented FAST)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li><strong>FAST-9 Test:</strong> Check a 16-pixel Bresenham circle around pixel <span className="mono">p</span>; if 9 contiguous pixels are brighter than <span className="mono">I_p + t</span> or darker than <span className="mono">I_p - t</span>, fire!</li>
                    <li><strong>Harris Ranking + Pyramid:</strong> Keep top-<span className="mono">N</span> corners across pyramid octaves to reject edge points and regain scale invariance.</li>
                    <li><strong>Intensity Centroid Angle:</strong> Compute moments <span className="mono">m_10, m_01</span> over circular patch to get angle <span className="mono">theta = atan2(m_01, m_10)</span>.</li>
                  </ul>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. rBRIEF (Steered 256-Bit Binary Descriptor)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Evaluate 256 pre-learned, low-correlation pixel pairs <span className="mono">(p_i, q_i)</span> rotated by{' '}
                    <span className="mono">R_theta</span> on a smoothed patch:
                  </p>
                  <MathFormula
                    display
                    tex={String.raw`b_i = \begin{cases} 1 & \text{if } I(R_\theta p_i) < I(R_\theta q_i) \\ 0 & \text{otherwise} \end{cases},\quad d_{\text{Hamming}}(\mathbf{b}, \mathbf{b}') = \operatorname{popcnt}(\mathbf{b} \oplus \mathbf{b}')`}
                  />
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Only 32 bytes per keypoint! Distance = 4 CPU <span className="mono">XOR + POPCNT</span> instructions on x86-64.
                  </p>
                </div>
              </div>
              <MetricChart
                title="Local Feature Trade-Offs (Descriptor Bytes vs. 1000-Keypoint Match Latency)"
                defaultScale="log"
                items={[
                  { label: 'ORB (256-bit Binary)', sublabel: '32 bytes / keypoint — CPU XOR+POPCNT', value: 1.2, displayValue: '1.2 ms (32 B)', tone: 'ok' },
                  { label: 'RootSIFT (128-D float32)', sublabel: '512 bytes / keypoint — CPU L2/FLANN', value: 18.0, displayValue: '18.0 ms (512 B)', tone: 'accent' },
                  { label: 'SuperPoint + LightGlue (GPU)', sublabel: '256-D fp16 — Learned Transformer matcher', value: 8.5, displayValue: '8.5 ms (GPU)', tone: 'purple' },
                ]}
                footnote="Approximate 1080p pair budgets: ORB wins ultra-low-power embedded SLAM (ORB-SLAM3); RootSIFT dominates CPU SfM accuracy; SuperPoint/DISK+LightGlue win extreme day/night & wide-baseline matching."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>rBRIEF</strong> needs greedy pair selection during offline training: if you pick 256
                random point pairs and rotate them by <span className="mono">theta</span>, many pairs become strongly
                correlated (wasting bits). Rublee et al. (2011) ran a greedy search over candidate pairs to maximize
                mean=0.5 variance and minimize pairwise correlation—delivering SIFT-like matching at a fraction of the
                compute and zero patent restrictions.
              </p>
              <Callout kind="research" title="RootSIFT & Modern Learned Matchers (2024–2026)">
                In classical SfM (COLMAP), switching from Euclidean SIFT to <strong>RootSIFT</strong> (L1-normalize the
                128-D histogram, then take element-wise square root, turning L2 matching into the Hellinger kernel) boosts
                retrieval accuracy for free. Meanwhile, modern pipelines use <strong>DISK / ALIKED / SuperPoint</strong>{' '}
                with <strong>LightGlue</strong> or detector-free <strong>LoFTR / RoMa</strong> when matching textureless
                indoor walls or extreme day-to-night viewpoint changes.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
