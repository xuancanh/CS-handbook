import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

function ParallelCoordsSvg() {
  const axes = [
    { name: 'Params (B)', x: 80, min: '1B', max: '70B' },
    { name: 'Latency (ms)', x: 220, min: '10', max: '400' },
    { name: 'MMLU (%)', x: 360, min: '40%', max: '90%' },
    { name: 'Cost ($/1M)', x: 500, min: '$0.1', max: '$15' },
  ];
  const models = [
    { name: 'Small-Fast', vals: [0.15, 0.12, 0.52, 0.08], col: 'var(--ok)', w: 2.5 },
    { name: 'Mid-Balanced', vals: [0.45, 0.42, 0.78, 0.35], col: 'var(--accent)', w: 2.5 },
    { name: 'Frontier-XL', vals: [0.92, 0.88, 0.94, 0.90], col: 'var(--purple)', w: 2.5 },
    { name: 'Legacy-Slow', vals: [0.70, 0.92, 0.48, 0.78], col: 'var(--danger)', w: 1.8 },
  ];

  return (
    <svg
      viewBox="0 0 680 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 680, margin: '0 auto' }}
      role="img"
      aria-label="Parallel coordinates plot across four model dimensions showing brushed Pareto-optimal lines and negative crossing slopes between latency and accuracy"
    >
      <rect x="8" y="8" width="664" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {axes.map((ax) => (
        <g key={ax.name}>
          <text x={ax.x} y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">{ax.name}</text>
          <line x1={ax.x} y1="42" x2={ax.x} y2="174" stroke="var(--border-strong)" strokeWidth="2" />
          <text x={ax.x} y="38" textAnchor="middle" fontSize="8" fill="var(--text-muted)">{ax.max}</text>
          <text x={ax.x} y="188" textAnchor="middle" fontSize="8" fill="var(--text-muted)">{ax.min}</text>
        </g>
      ))}
      {/* Brushed filter box on Latency */}
      <rect x="212" y="102" width="16" height="70" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      {models.map((m) => {
        const pts = m.vals.map((v, i) => `${axes[i].x},${172 - v * 124}`).join(' ');
        return (
          <g key={m.name}>
            <polyline points={pts} fill="none" stroke={m.col} strokeWidth={m.w} opacity="0.9" />
            <text x="515" y={175 - m.vals[3] * 124} fontSize="9" fontWeight="700" fill={m.col}>{m.name}</text>
          </g>
        );
      })}
      <text x="340" y="200" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Interactive brush on Latency filters out Frontier-XL &amp; Legacy-Slow; parallel segments = positive correlation, X-crossings = negative correlation
      </text>
    </svg>
  );
}

function ProjectionTrapsSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three projection distortion traps: t-SNE low perplexity splitting one Gaussian into fake islands, t-SNE equalizing cluster sizes, and UMAP arbitrary inter-cluster gap distances"
    >
      {/* Trap 1 */}
      <rect x="10" y="10" width="256" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="138" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Trap 1: Low Perplexity Splits Clusters
      </text>
      <circle cx="88" cy="95" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="3 2" />
      <circle cx="182" cy="118" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="3 2" />
      <text x="88" y="99" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">Fake 1a</text>
      <text x="182" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">Fake 1b</text>
      <text x="138" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">One true uniform blob fractures at</text>
      <text x="138" y="179" textAnchor="middle" fontSize="8.8" fill="var(--danger)">perplexity = 2–5!</text>

      {/* Trap 2 */}
      <rect x="282" y="10" width="256" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Trap 2: Cluster Size ≠ Variance
      </text>
      <circle cx="348" cy="102" r="32" fill="var(--ok-soft)" stroke="var(--ok)" />
      <circle cx="468" cy="102" r="32" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="348" y="105" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">Dense (σ=0.1)</text>
      <text x="468" y="105" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">Sparse (σ=5.0)</text>
      <text x="410" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">t-SNE adjusts per-point σᵢ to match</text>
      <text x="410" y="179" textAnchor="middle" fontSize="8.8" fill="var(--warn)">perplexity → equalizes cluster radii!</text>

      {/* Trap 3 */}
      <rect x="554" y="10" width="256" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="682" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Trap 3: Inter-Cluster Gaps Lie
      </text>
      <circle cx="606" cy="102" r="18" fill="var(--accent-soft)" stroke="var(--accent)" />
      <circle cx="654" cy="102" r="18" fill="var(--ok-soft)" stroke="var(--ok)" />
      <circle cx="766" cy="102" r="18" fill="var(--danger-soft)" stroke="var(--danger)" />
      <line x1="624" y1="102" x2="636" y2="102" stroke="var(--text-muted)" strokeDasharray="2 2" />
      <line x1="672" y1="102" x2="748" y2="102" stroke="var(--text-muted)" strokeDasharray="2 2" />
      <text x="682" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Distance across empty space in t-SNE/UMAP</text>
      <text x="682" y="179" textAnchor="middle" fontSize="8.8" fill="var(--accent)">does NOT equal true high-D distance!</text>
    </svg>
  );
}

export const multidimensionalAndProjectionsTopic: Topic = {
  id: 'multidimensional-and-projections',
  number: '2.4',
  title: 'Multidimensional Idioms: Parallel Coordinates & PCA / t-SNE / UMAP Traps',
  summary:
    'Visualize 5–20D records without quadratic scatterplot matrices using parallel coordinates, and avoid the classic mathematical misinterpretations of non-linear embeddings.',
  status: 'ready',
  sections: [
    {
      id: 'parallel-coords-and-dr-traps',
      number: '2.4.1',
      title: 'Parallel Coordinates & Dimensionality Reduction Distortion Traps',
      depth: 'internals',
      summary:
        'Master parallel coordinate axis ordering & brushing, then contrast linear variance-preserving PCA against neighborhood-preserving t-SNE and UMAP.',
      terms: ['parallel coordinates', 'SPLOM', 'PCA', 't-SNE', 'UMAP', 'perplexity', 'crowding problem', 'Trustworthiness'],
      slides: [
        {
          id: 'multidim-vocab-primer',
          title: 'Visualizing 10+ Dimensions Without 45 Scatter Plots',
          subtitle: 'Why Scatterplot Matrices (SPLOMs) hit a wall and how Parallel Coordinates & Embeddings work.',
          tag: 'High-Dimensional Data',
          fragments: 1,
          takeaway: 'A SPLOM requires d(d−1)/2 panels (45 panels at d=10); Parallel Coordinates scale linearly in d horizontal axes, while PCA/t-SNE/UMAP project d dimensions down to 2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>The 10-Dimension Scaling Wall:</strong> Suppose every LLM
                benchmark run records 10 metrics (params, latency, throughput, VRAM, MMLU, GSM8K, HumanEval, cost,
                quantization, context). A <strong>SPLOM</strong> (<em>Scatterplot Matrix</em>) of all pairs needs{' '}
                <code>10 × 9 / 2 = 45</code> tiny unreadable subplots! You have two high-D alternatives:
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Lossless Axis Layout: Parallel Coordinates
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>Place all <code>d</code> axes vertically side-by-side instead of orthogonally at 90°.</li>
                      <li>Each data row becomes a <strong>polyline</strong> crossing each vertical axis at its value.</li>
                      <li>Needs only <code>d</code> columns — 100% lossless! Requires interactive <strong>axis brushing</strong> and smart axis ordering to avoid clutter.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Lossy Projections: PCA, t-SNE &amp; UMAP
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>PCA (Principal Component Analysis):</strong> Linear rotation onto the 2 orthogonal directions capturing maximum global variance.</li>
                      <li><strong>t-SNE (van der Maaten &amp; Hinton, 2008):</strong> Non-linear probabilistic mapping matching local Gaussian similarities in high-D to heavy-tailed Student-t similarities in 2D.</li>
                      <li><strong>UMAP (McInnes et al., 2018):</strong> Constructs a fuzzy k-NN manifold graph in high-D and optimizes a force-directed 2D layout via cross-entropy.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SPLOM', 'parallel coordinates', 'PCA', 't-SNE', 'UMAP'],
          notes: (
            <>
              <p>
                Notice the fundamental trade-off: <strong>Parallel Coordinates</strong> show exact coordinates on every
                dimension simultaneously, whereas <strong>PCA / t-SNE / UMAP</strong> discard <code>(d − 2)</code>{' '}
                dimensions to fit onto a 2D scatter canvas — meaning <em>something</em> mathematical is always distorted!
              </p>
            </>
          ),
        },
        {
          id: 'parallel-coords-mechanics',
          title: 'Reading & Brushing Parallel Coordinates',
          subtitle: 'Spot positive vs. negative correlations between adjacent axes — and why axis order matters.',
          tag: 'Axis Geometry',
          takeaway: 'Parallel line segments between adjacent axes indicate positive correlation; crisp X-crossings indicate negative correlation; reordering axes reveals hidden pairs.',
          visual: <ParallelCoordsSvg />,
          terms: ['axis brushing', 'axis reordering', 'correlation crossings'],
          notes: (
            <>
              <p>
                Look closely at the 4-axis parallel coordinate plot above:
              </p>
              <ul>
                <li>
                  Between <code>Params (B)</code> and <code>Latency (ms)</code>, lines stay roughly parallel (bigger
                  models → slower latency = <strong>positive correlation</strong>).
                </li>
                <li>
                  If you invert an axis (e.g., flip Latency so <em>fast</em> is at the top), positive and negative slopes
                  swap! And because you can only directly see pairwise relationships between <em>adjacent</em> axes,
                  interactive tools let analysts drag columns left/right to test new pairs and drag green{' '}
                  <strong>brush boxes</strong> along any axis to filter Pareto-optimal candidates.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'dr-distortion-traps-diagram',
          title: 'The Three Classic t-SNE & UMAP Interpretation Traps',
          subtitle: 'Never treat a 2D UMAP/t-SNE plot like a Euclidean map of global cluster size or distance.',
          tag: 'Distortion Traps',
          takeaway: 't-SNE and UMAP preserve local k-nearest neighbors, NOT cluster diameters, cluster densities, or inter-cluster distances.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ProjectionTrapsSvg />
              <Callout kind="pitfall" title="Why Student-t Fixes Crowding But Breaks Global Distances">
                In 100D space, a sphere of radius 1 has vastly more volume near its surface than in 2D. If t-SNE used a
                Gaussian in 2D, moderately distant neighbors would crush inward (<strong>the crowding problem</strong>).
                Using a heavy-tailed <strong>Student-t (df = 1)</strong> kernel in 2D pushes non-neighbors far away into
                empty space — making intra-cluster neighborhoods legible while rendering inter-cluster whitespace
                arbitrary!
              </Callout>
            </div>
          ),
          terms: ['crowding problem', 'Student-t kernel', 'perplexity', 'inter-cluster distance'],
          notes: (
            <>
              <p>
                Revisit Tab 2 of <strong>Lab 2</strong> (on the previous topic or directly via your interactive lab) and
                observe Wattenberg, Viégas &amp; Johnson’s (<em>Distill.pub, 2016</em>) famous t-SNE lessons shown in the
                three panels above:
              </p>
              <ol>
                <li>
                  <strong>Trap 1 (Hyperparameter Hallucinations):</strong> Low <code>perplexity</code> (2–5) or low UMAP{' '}
                  <code>n_neighbors</code> forces algorithms to find structure inside pure random noise, tearing one
                  connected cluster into fake sub-islands.
                </li>
                <li>
                  <strong>Trap 2 (Density Equalization):</strong> t-SNE adapts per-point Gaussian bandwidth{' '}
                  <code>σᵢ</code> so every point sees the same effective number of neighbors (<code>2^H = perplexity</code>).
                  Dense clusters expand and sparse clouds shrink until all clusters look the same size!
                </li>
                <li>
                  <strong>Trap 3 (Meaningless Global Gaps):</strong> Seeing Cluster C twice as far from B as A in a UMAP
                  or t-SNE scatter plot does <em>not</em> mean C is twice as far in embedding space — use{' '}
                  <strong>PCA</strong> (or explicit pairwise cosine distance heatmaps) whenever global distances matter!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dr-metrics-and-worked-pca',
          title: 'Quantifying Projection Fidelity: PCA Explained Variance vs. Trustworthiness',
          subtitle: 'Measure how much structure survived 12D → 2D before trusting any embedding scatter plot.',
          tag: 'Fidelity Metrics',
          takeaway: 'Always report PCA explained variance ratio (PC1 + PC2) or k-NN Trustworthiness / Continuity alongside any 2D projection.',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                How to Audit Any 2D Projection Before Publishing
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div style={{ padding: '0.55rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)', minWidth: 0 }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>
                    PCA Explained Variance Ratio
                  </div>
                  <MathFormula tex="R^2_2 = \frac{\lambda_1 + \lambda_2}{\sum_{j=1}^d \lambda_j}" display />
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    Here <MathFormula tex="\lambda_j" /> are covariance eigenvalues. If{' '}
                    <MathFormula tex="R^2_2 = 28\%" />, 72% of variance is hidden orthogonal to your screen!
                  </div>
                </div>
                <div style={{ padding: '0.55rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', border: '1px solid var(--border)', minWidth: 0 }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ok)', marginBottom: '0.25rem' }}>
                    Trustworthiness &amp; Continuity (k-NN)
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • <strong>Trustworthiness (0–1):</strong> Do 2D nearest neighbors truly belong to the high-D k-NN
                    set? Catches <em>false neighbors</em>.<br />
                    • <strong>Continuity (0–1):</strong> Did true high-D neighbors stay close in 2D? Catches{' '}
                    <em>torn clusters</em>.<br />
                    • Overlay <strong>Shepard Diagram</strong> (2D dist vs. high-D dist) to detect metric warping!
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['explained variance', 'Trustworthiness', 'Continuity', 'Shepard diagram'],
          notes: (
            <>
              <p>
                In production ML observability (embedding drift monitors, vector DB explorers), pair UMAP/t-SNE with{' '}
                <strong>k-NN Trustworthiness</strong> or color points by an independent ground-truth label or local
                projection error (e.g., <em>Projection Precision Score</em>). Never present an unlabeled UMAP cluster plot
                as proof of “three distinct user personas” without checking stability across multiple random seeds and
                perplexity values!
              </p>
            </>
          ),
        },
        {
          id: 'multidim-check',
          title: 'Multidimensional & Projection Check',
          subtitle: 'Verify projection trap diagnostics on an embedding review.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A data scientist runs t-SNE (perplexity = 4) on 5,000 customer embeddings and presents two claims: (1) 'Group A broke into 3 tight islands, proving 3 sub-personas,' and (2) 'Group B has 3× larger radius than Group A, proving Group B is 3× more diverse.'"
              prompt="Which audit conclusion accurately identifies the mathematical errors in BOTH claims?"
              options={[
                { id: 'a', label: 'Both claims are valid because t-SNE preserves global Euclidean distances and cluster variance', detail: 'Tests linear vs non-linear properties' },
                { id: 'b', label: 'Claim 1 is valid if perplexity=4, but Claim 2 fails because t-SNE shrinks sparse clusters', detail: 'Tests perplexity artifact' },
                { id: 'c', label: 'Claim 2 is valid, but Claim 1 fails because Student-t kernels merge unrelated clusters', detail: 'Tests crowding direction' },
                { id: 'd', label: 'Both fail: perplexity=4 commonly fractures uniform clouds into fake islands, and t-SNE equalizes local perplexity so projected cluster sizes do NOT reflect high-D variance', detail: 'Tests both t-SNE traps' },
              ]}
              correctId="d"
              explanation="At very low perplexity (4), t-SNE magnifies tiny random sampling fluctuations into disconnected islands (false sub-clusters). Worse, because t-SNE adapts Gaussian bandwidth per point to match a fixed perplexity, dense and sparse clusters expand/contract to nearly equal apparent sizes—making cluster diameter meaningless."
            />
          ),
          notes: (
            <>
              <p>
                To check true cluster variance or inter-cluster separation, run <strong>PCA</strong>, compute{' '}
                high-dimensional silhouette/intra-cluster distances directly, or inspect features via{' '}
                <strong>Parallel Coordinates</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
