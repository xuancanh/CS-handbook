import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment } from '@/primitives';
import { ProjectionMaupMatrixLab } from './labs/ProjectionMaupMatrixLab';

function ChoroplethVsCartogramSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Raw Count Choropleth mirroring population, Rate-Normalized Choropleth per 100k residents, and Dorling Cartogram scaling circle area by population"
    >
      {/* 1. Raw count fallacy */}
      <rect x="10" y="10" width="256" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="138" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Raw Count Choropleth (Fallacy!)
      </text>
      <rect x="28" y="48" width="90" height="86" rx="4" fill="#1d4ed8" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="73" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">City (10M)</text>
      <text x="73" y="102" textAnchor="middle" fontSize="8.5" fill="#dbeafe">1,000 cases</text>
      <rect x="122" y="48" width="126" height="86" rx="4" fill="#dbeafe" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="185" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">Rural (200k)</text>
      <text x="185" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">100 cases</text>
      <text x="138" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Just a population map in disguise!</text>
      <text x="138" y="176" textAnchor="middle" fontSize="8.4" fill="var(--danger)">Rural rate is 5× higher, yet looks empty!</text>

      {/* 2. Rate-Normalized */}
      <rect x="282" y="10" width="256" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Normalized Rate (Per 100k Pop)
      </text>
      <rect x="300" y="48" width="90" height="86" rx="4" fill="#93c5fd" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="345" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">City</text>
      <text x="345" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text)">10 / 100k</text>
      <rect x="394" y="48" width="126" height="86" rx="4" fill="#1e3a8a" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="457" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">Rural</text>
      <text x="457" y="102" textAnchor="middle" fontSize="8.5" fill="#dbeafe">50 / 100k!</text>
      <text x="410" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">True per-capita risk revealed,</text>
      <text x="410" y="176" textAnchor="middle" fontSize="8.4" fill="var(--ok)">though big rural polygon still dominates ink</text>

      {/* 3. Cartogram */}
      <rect x="554" y="10" width="256" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="682" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        3. Dorling Cartogram (Area = Pop)
      </text>
      <circle cx="634" cy="92" r="38" fill="#93c5fd" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="634" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">City (10M)</text>
      <text x="634" y="104" textAnchor="middle" fontSize="8.2" fill="var(--text)">10 / 100k</text>
      <circle cx="718" cy="92" r="14" fill="#1e3a8a" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="718" y="122" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">Rural (50/100k)</text>
      <text x="682" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Area encodes population weight;</text>
      <text x="682" y="176" textAnchor="middle" fontSize="8.4" fill="var(--purple)">Color encodes normalized rate!</text>
    </svg>
  );
}

export const choroplethsAndCartogramsTopic: Topic = {
  id: 'choropleths-and-cartograms',
  number: '4.2',
  title: 'Choropleth Normalization, Classification & Cartograms',
  summary:
    'Avoid the "population-map fallacy" by normalizing rates before shading regions, compare Equal Interval vs. Quantile vs. Fisher–Jenks color breaks, and use Cartograms when land area misleads.',
  status: 'ready',
  sections: [
    {
      id: 'choropleth-normalization-cartograms',
      number: '4.2.1',
      title: 'Choropleth Rate Normalization, Classification & Cartograms',
      depth: 'mechanism',
      summary:
        'Normalize denominators, pick data-faithful color classification breaks (Quantiles vs. Fisher–Jenks), and resize geographic polygons into Cartograms when population matters more than land area.',
      terms: ['choropleth', 'rate normalization', 'Fisher-Jenks', 'quantile classification', 'Dorling cartogram', 'contiguous cartogram'],
      slides: [
        {
          id: 'choropleth-vocab-primer',
          title: 'Why Most County Choropleths Are Just Population Maps',
          subtitle: 'Shading raw counts by polygon mixes two signals: people and land area.',
          tag: 'Thematic Cartography',
          fragments: 1,
          takeaway: 'Never encode raw counts on a choropleth; always divide by an area or population denominator (rate), and consider a Cartogram when large sparse regions drown out dense cities.',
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
                <strong style={{ color: 'var(--danger)' }}>The xkcd #1138 Heatmap Trap:</strong> Map raw counts of
                <em>coffee shops</em>, <em>website visitors</em>, or <em>COVID cases</em> per county and every single map
                looks identical — bright over Los Angeles, New York, and Chicago! Worse, even after normalizing into{' '}
                <em>rates</em>, huge sparsely populated counties (like Wyoming or Alaska) cover 20× more pixels than
                dense urban districts!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Choropleth Normalization &amp; Breaks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Rate Normalization:</strong> Divide raw numerator by exposure denominator (e.g., <code>cases / 100k pop</code>, <code>orders / household</code>, or <code>tree cover / km²</code>).</li>
                      <li><strong>Classification Schemes:</strong> Continuous unclassed ramp OR binned breaks: <strong>Equal Interval</strong> (bad for skewed data), <strong>Quantile</strong> (equal region count per bin), <strong>Fisher–Jenks Natural Breaks</strong> (minimizes within-class variance!).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Cartograms &amp; Hex-Tile Maps
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Contiguous Cartogram (Gastner–Newman):</strong> Fluid-diffusion algorithm warping borders so polygon area becomes proportional to population while staying connected.</li>
                      <li><strong>Dorling Cartogram:</strong> Replaces polygons with non-overlapping circles sized by population and colored by rate!</li>
                      <li><strong>Tile Grid Map (Hex/Square):</strong> Gives every state/electoral unit identical pixel size (zero land-area bias).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['choropleth', 'rate normalization', 'Fisher-Jenks', 'Dorling cartogram'],
          notes: (
            <>
              <p>
                Notice how <strong>Choropleth + Cartogram</strong> solve two separate distortions:
              </p>
              <ol>
                <li><strong>Rate normalization</strong> fixes the numerator (dividing counts by population/area).</li>
                <li><strong>Cartograms or Tile Grids</strong> fix the visual denominator (preventing a huge low-population desert state from drowning out tiny dense urban states like Rhode Island or New Jersey).</li>
              </ol>
            </>
          ),
        },
        {
          id: 'choropleth-visual-and-worked-breaks',
          title: 'Visualizing Normalization & Comparing Classification Breaks',
          subtitle: 'Watch Equal Interval vs. Quantile vs. Fisher–Jenks partition the exact same skewed rates.',
          tag: 'Classification Math',
          takeaway: 'Fisher–Jenks minimizes Sum of Squared Deviations within each color bin, preserving natural clusters without letting one extreme outlier flatten everyone else into Bin 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ChoroplethVsCartogramSvg />
              <div className="panel-box" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong>Worked Classification on Skewed County Rates:</strong> <code>[2, 3, 4, 5, 18, 21, 95]</code>{' '}
                into 3 color bins:
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.15rem', lineHeight: 1.5 }}>
                  <li><strong>Equal Interval (width = (95−2)/3 = 31):</strong> <code>[2..33]</code> gets 6 counties, <code>[33..64]</code> gets 0, <code>[64..95]</code> gets 1! Almost every county looks identical pale blue!</li>
                  <li><strong>Quantile (2–3 counties per bin):</strong> Forces <code>[2,3]</code>, <code>[4,5,18]</code>, <code>[21,95]</code> — grouping <code>21</code> and <code>95</code> into the same darkest color!</li>
                  <li><strong>Fisher–Jenks (1D k-means optimal breaks):</strong> Finds natural gaps → <code>[2, 3, 4, 5]</code> | <code>[18, 21]</code> | <code>[95]</code> — cleanly separating all three true regimes!</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Equal Interval', 'Quantile breaks', 'Fisher-Jenks natural breaks'],
          notes: (
            <>
              <p>
                Notice why <strong>Fisher–Jenks</strong> (also called Jenks Natural Breaks) is the gold standard for binned
                choropleths: it applies dynamic programming to find the exact 1D breakpoints minimizing within-class
                variance and maximizing between-class variance! (When comparing two maps side-by-side over time, remember
                to lock the <em>same</em> breakpoints across both maps so colors mean the same numbers!)
              </p>
            </>
          ),
        },
        {
          id: 'lab-4-projection-maup-matrix',
          title: 'Interactive Lab: Map Projections, MAUP & Matrix Seriation',
          subtitle: 'Experiment with Web Mercator vs. Equal-Area, MAUP Zoning & Rate Normalization, and Graph Seriation.',
          tag: 'Hands-On Lab',
          visual: <ProjectionMaupMatrixLab />,
          terms: ['Web Mercator', 'MAUP', 'rate normalization', 'matrix seriation'],
          notes: (
            <>
              <p>
                In Tab 1 (<strong>Projections &amp; MAUP</strong>), toggle <em>Web Mercator</em> vs. <em>Equal-Area</em>{' '}
                to see Greenland shrink from rivaling Africa down to its true 1:14 area, then toggle{' '}
                <em>Normalize (Rate / 1k pop)</em> and switch MAUP zoning strips to watch hotspots invert! Save Tab 2
                (<em>Hairball vs. Matrix</em>) for Topic 4.3 right next door — or preview it now!
              </p>
            </>
          ),
        },
        {
          id: 'choropleth-check',
          title: 'Choropleth & Cartogram Check',
          subtitle: 'Diagnose raw-count map fallacies and skewed color-break traps.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An election-analytics map shows raw voter turnout counts per county using Equal Interval breaks across 50 counties where 49 counties have 5,000–40,000 voters and Los Angeles County has 4,000,000."
              prompt="Which two bugs ruin this map?"
              options={[
                { id: 'a', label: 'It uses an Equal-Area projection and Fisher–Jenks breaks', detail: 'Tests valid choices' },
                { id: 'b', label: 'It fails to normalize raw counts (by eligible voters / km²), AND Equal Interval puts 49 counties into the lowest bin while LA sits alone in bin 5', detail: 'Tests normalization + Equal Interval outlier collapse' },
                { id: 'c', label: 'It uses a Dorling cartogram with Okabe–Ito hues', detail: 'Tests valid cartogram choice' },
                { id: 'd', label: 'It divides counts by population, hiding high-density cities', detail: 'Tests inverse claim' },
              ]}
              correctId="b"
              explanation="Raw counts without a denominator turn any choropleth into a population map. Compounding that, Equal Interval stretches evenly from 5k to 4M (~800k per bin), dumping all 49 non-LA counties into the exact same lightest color bin!"
            />
          ),
          notes: (
            <>
              <p>
                To visualize voter turnout <em>percentage</em> faithfully across wildly unequal county sizes, normalize as{' '}
                <code>turnout / eligible_voters</code> and consider a <strong>Dorling/contiguous cartogram</strong> (or
                county dot/tile grid) where circle area represents eligible voters and color represents turnout rate!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
