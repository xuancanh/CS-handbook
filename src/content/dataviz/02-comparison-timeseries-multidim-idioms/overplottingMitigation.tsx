import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';
import { OverplottingProjectionLab } from './labs/OverplottingProjectionLab';

function OverplottingStrategiesSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four overplotting mitigation tiers: Raw Scatter saturation plateau, Alpha Blending alpha_eff, Hexagonal Binning with count colormap, and 2D KDE Contours"
    >
      {/* 1. Raw */}
      <rect x="8" y="10" width="192" height="195" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="104" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">1. Raw (α = 1.0)</text>
      <circle cx="104" cy="108" r="34" fill="var(--accent)" />
      <circle cx="132" cy="94" r="18" fill="var(--accent)" />
      <text x="104" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">10 pts = 10,000 pts</text>
      <text x="104" y="185" textAnchor="middle" fontSize="8.4" fill="var(--danger)">Internal peaks invisible</text>

      {/* 2. Alpha */}
      <rect x="210" y="10" width="192" height="195" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="306" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">2. Alpha (α = 0.05–0.2)</text>
      <circle cx="306" cy="108" r="34" fill="var(--accent)" fillOpacity="0.22" />
      <circle cx="306" cy="108" r="17" fill="var(--accent)" fillOpacity="0.48" />
      <circle cx="306" cy="108" r="8" fill="var(--accent)" fillOpacity="0.9" />
      <text x="306" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Good for 1k–50k pts</text>
      <text x="306" y="185" textAnchor="middle" fontSize="8.4" fill="var(--warn)">Saturates at 8-bit 255!</text>

      {/* 3. Hexbin */}
      <rect x="412" y="10" width="192" height="195" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="508" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">3. Hexbin Aggregation</text>
      {[
        { x: 486, y: 92, c: '#93c5fd' },
        { x: 514, y: 92, c: '#1d4ed8' },
        { x: 542, y: 92, c: '#bfdbfe' },
        { x: 500, y: 116, c: '#1e3a8a' },
        { x: 528, y: 116, c: '#3b82f6' },
      ].map((h, i) => (
        <polygon
          key={i}
          points={`${h.x},${h.y - 14} ${h.x + 12},${h.y - 7} ${h.x + 12},${h.y + 7} ${h.x},${h.y + 14} ${h.x - 12},${h.y + 7} ${h.x - 12},${h.y - 7}`}
          fill={h.c}
          stroke="var(--bg-elevated)"
          strokeWidth="1.2"
        />
      ))}
      <text x="508" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Exact counts per cell</text>
      <text x="508" y="185" textAnchor="middle" fontSize="8.4" fill="var(--ok)">Scales to 100M+ rows!</text>

      {/* 4. 2D KDE */}
      <rect x="614" y="10" width="198" height="195" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="713" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">4. 2D KDE Contours</text>
      <ellipse cx="713" cy="108" rx="46" ry="30" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <ellipse cx="713" cy="108" rx="28" ry="18" fill="var(--purple)" fillOpacity="0.25" stroke="var(--purple)" strokeWidth="1.6" />
      <ellipse cx="713" cy="108" rx="13" ry="9" fill="var(--purple)" fillOpacity="0.55" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="713" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Smooth iso-density rings</text>
      <text x="713" y="185" textAnchor="middle" fontSize="8.4" fill="var(--purple)">Clean when overlaid by class</text>
    </svg>
  );
}

export const overplottingMitigationTopic: Topic = {
  id: 'overplotting-mitigation',
  number: '2.3',
  title: 'Scatter Overplotting Mitigation: Alpha, Hexbin & 2D KDE Contours',
  summary:
    'Prevent high-density scatter clouds from collapsing into solid opaque blobs using alpha compositing math, hexagonal spatial binning, and 2D kernel density contours.',
  status: 'ready',
  sections: [
    {
      id: 'alpha-hexbin-kde',
      number: '2.3.1',
      title: 'Breaking the Saturation Plateau: Alpha Blending, Hexbins & 2D KDE',
      depth: 'mechanism',
      summary:
        'Understand why raw points and even 8-bit alpha blending saturate at scale, and when to aggregate into hexagons or smooth density contours.',
      terms: ['overplotting', 'alpha compositing', 'hexbin', '2D KDE', 'iso-density contour', '8-bit saturation'],
      slides: [
        {
          id: 'overplotting-vocab-primer',
          title: 'Why Scatter Plots Lie Above 2,000 Points',
          subtitle: 'When 500 stacked points paint the exact same solid pixel as 5 points.',
          tag: 'Density Blindness',
          fragments: 1,
          takeaway: 'Opaque scatter marks lose all density information once points overlap; restoring density requires partial opacity (α), spatial aggregation (hexbin), or smooth density fields (2D KDE).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--danger)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--danger)' }}>The Latency-vs-Payload Blind Spot:</strong> Plot 50,000
                HTTP request logs (<code>payload_kb</code> vs. <code>latency_ms</code>) with solid 4 px dots. You see
                a giant solid wall of blue — completely missing that <strong>92% of all traffic</strong> sits inside one
                tiny 2×2 pixel corner while sparse outliers dominate the outer frame!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Point-Level Mitigations (N ≤ 50k)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Alpha Blending (α):</strong> Draw translucent marks (e.g., <code>α = 0.1</code>) so overlapping marks accumulate darkness.</li>
                      <li><strong>Hollow Strokes / Smaller Radius:</strong> Shrinking dots from <code>r=4</code> to <code>r=1.2</code> reduces collision area by <code>11×</code>!</li>
                      <li><strong>Subsampling / Jitter:</strong> Only jitter discrete integers; never silently drop outliers without warning!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Aggregated Density Mitigations (N → ∞)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Hexbin (Hexagonal Binning):</strong> Partition 2D space into regular hexagons and map <code>count</code> (or <code>log(count)</code>) to a sequential OKLCH ramp.</li>
                      <li><strong>2D KDE Contours:</strong> Evaluate a smooth 2D Gaussian kernel over a grid and trace closed iso-density contour lines (great for comparing 2 overlapping classes!).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['overplotting', 'alpha compositing', 'hexbin', '2D KDE'],
          notes: (
            <>
              <p>
                Notice why <strong>hexagons</strong> beat squares for 2D binning: a square grid has two different
                neighbor distances (1.0 orthogonal vs. 1.414 diagonal) and exhibits strong horizontal/vertical visual
                striping artifacts. A regular hexagon touches <strong>6 equidistant neighbors</strong> and approximates
                a circle cleanly!
              </p>
            </>
          ),
        },
        {
          id: 'overplotting-strategies-visual',
          title: 'Visual Comparison & Alpha Compositing Saturation Math',
          subtitle: 'Calculate exactly when α-blending clips to solid color — and why hexbins never saturate.',
          tag: 'Mechanism & Math',
          takeaway: 'With 8-bit color channels, α-blending saturates once k overlapping points push 1 − (1 − α)^k ≥ 254.5/255; hexbins scale smoothly via log(count).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <OverplottingStrategiesSvg />
              <Derivation
                title="Worked Alpha-Blending Compositing & 8-Bit Saturation Limit"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Porter-Duff Over Compositing for k Identical Marks',
                    tex: '\\alpha_{\\text{eff}}(k) = 1 - (1 - \\alpha)^k',
                    note: 'Each overlapping point with opacity α ∈ (0, 1) covers fraction α of the remaining background transparency (1 − α).',
                  },
                  {
                    label: '2. Worked Check at α = 0.20',
                    tex: 'k=1: 0.20, \\quad k=5: 1 - 0.8^5 = 0.67, \\quad k=15: 1 - 0.8^{15} = 0.965',
                    note: 'At k = 15 points, pixels already hit 96.5% opacity! Any cluster of k = 50 vs. k = 5,000 points looks identical.',
                  },
                  {
                    label: '3. 8-Bit Canvas Rounding Floor',
                    tex: '\\alpha < \\frac{1}{255} \\approx 0.0039 \\implies \\text{rounds to } 0\\text{!}',
                    note: 'In standard 8-bit RGBA framebuffers, you cannot set α = 0.0001 to fix 100k-point overlap — 8-bit integers quantize low α to zero unless using float32 WebGL accumulation buffers or Hexbins.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Porter-Duff over', '8-bit quantization', 'float32 accumulation'],
          notes: (
            <>
              <p>
                Step through the derivation above: that 8-bit ceiling (<code>1/255 ≈ 0.004</code>) is why browser{' '}
                <code>Canvas 2D</code> scatter plots with 1,000,000 points cannot be fixed by turning{' '}
                <code>globalAlpha</code> down to <code>0.001</code> — pixels literally vanish! Either use{' '}
                <strong>Hexbin/square binning</strong> in SQL/DuckDB or render into a <strong>float32 WebGL texture</strong>{' '}
                before tone-mapping with <code>log(1 + count)</code>.
              </p>
            </>
          ),
        },
        {
          id: 'lab-2-overplotting-projection',
          title: 'Interactive Lab: Overplotting Mitigation & Projection Traps',
          subtitle: 'Switch between Raw, Alpha, Hexbin, and 2D KDE on N=520 points (and test PCA vs. t-SNE/UMAP on tab 2).',
          tag: 'Hands-On Lab',
          visual: <OverplottingProjectionLab />,
          terms: ['Hexbin', '2D KDE', 't-SNE perplexity'],
          notes: (
            <>
              <p>
                In the <strong>Overplotting (N=520)</strong> tab, compare <em>Raw Scatter</em> (where 220 tightly packed
                points disappear inside one solid disk) against <em>Alpha Blending</em>, <em>Hexagonal Binning</em>,
                and <em>2D KDE Contours</em>. Try dragging the hex radius from <code>10 px</code> to <code>24 px</code>{' '}
                to feel the bias-variance trade-off of spatial bin sizes!
              </p>
            </>
          ),
        },
        {
          id: 'overplotting-check',
          title: 'Overplotting Check',
          subtitle: 'Diagnose alpha saturation and choose scalable density idioms.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A telemetry plot renders 2,000,000 trace points on an HTML5 Canvas 2D with fillStyle = 'rgba(29, 78, 216, 0.002)' hoping to prevent saturation in the dense core."
              prompt="Why does the plot turn completely blank instead of showing smooth density?"
              options={[
                { id: 'a', label: 'Canvas 2D limits draw calls to 100,000 circles per frame', detail: 'Tests Canvas draw limits' },
                { id: 'b', label: 'In an 8-bit RGBA framebuffer, alpha < 1/255 (≈0.0039) quantizes down to 0/255 ink per draw call, contributing zero pixels', detail: 'Tests 8-bit premultiplied rounding floor' },
                { id: 'c', label: 'Hexbins are required by WCAG for all datasets over 10,000 points', detail: 'Tests accessibility rules' },
                { id: 'd', label: 'Alpha blending violates Stevens power law whenever n < 1.0', detail: 'Tests psychophysics vs compositing' },
              ]}
              correctId="b"
              explanation="Standard 8-bit Canvas 2D framebuffers store 0..255 per channel. An alpha of 0.002 (0.51/255) rounds to zero when blended onto opaque backgrounds. To visualize 2M points cleanly, bin into a 2D hexbin/raster histogram first and map log(count) to an OKLCH sequential ramp."
            />
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>overlaying outliers</strong> on top of a hexbin or KDE plot preserves individual
                anomalies: draw dense interiors via hexbin/contours, then draw isolated points in sparse outer bins (e.g.,{' '}
                <code>bin_count &lt; 3</code>) as crisp individual dots!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
