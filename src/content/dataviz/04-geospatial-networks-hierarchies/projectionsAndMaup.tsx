import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';

function ProjectionDistortionSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Web Mercator conformal projection distorting high-latitude areas by sec squared latitude versus Equal-Area projection preserving relative landmass areas with Tissot indicatrices"
    >
      {/* Left: Web Mercator */}
      <rect x="10" y="10" width="388" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="204" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Web Mercator (EPSG:3857) — Conformal (Preserves Angles)
      </text>
      {[
        { lat: '0° Equator', y: 146, r: 9, scale: '1.0× area' },
        { lat: '45° Mid-lat', y: 102, r: 13, scale: '2.0× area' },
        { lat: '60° North', y: 64, r: 18, scale: '4.0× area' },
      ].map((t) => (
        <g key={t.lat}>
          <line x1="34" y1={t.y} x2="376" y2={t.y} stroke="var(--border)" strokeDasharray="3 3" />
          <text x="38" y={t.y + 3} fontSize="9" fill="var(--text-muted)">{t.lat}</text>
          <circle cx="204" cy={t.y} r={t.r} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
          <text x="268" y={t.y + 3} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {t.scale}
          </text>
        </g>
      ))}
      <text x="204" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Tissot circles stay circular (conformal), but explode at high latitudes!
      </text>

      {/* Right: Equal-Area */}
      <rect x="422" y="10" width="388" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="616" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Equal-Area (Albers / Equal Earth) — Preserves Area
      </text>
      {[
        { lat: '0° Equator', y: 146, rx: 10, ry: 10, scale: '1.0× area' },
        { lat: '45° Mid-lat', y: 102, rx: 12, ry: 8.3, scale: '1.0× area' },
        { lat: '60° North', y: 64, rx: 14, ry: 7.1, scale: '1.0× area' },
      ].map((t) => (
        <g key={t.lat}>
          <line x1="446" y1={t.y} x2="788" y2={t.y} stroke="var(--border)" strokeDasharray="3 3" />
          <text x="450" y={t.y + 3} fontSize="9" fill="var(--text-muted)">{t.lat}</text>
          <ellipse cx="616" cy={t.y} rx={t.rx} ry={t.ry} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
          <text x="680" y={t.y + 3} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {t.scale}
          </text>
        </g>
      ))}
      <text x="616" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Tissot ellipses shear shapes slightly, keeping area = 1.0× everywhere!
      </text>
    </svg>
  );
}

function MaupEffectsSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Modifiable Areal Unit Problem showing Scale Effect aggregating 4 micro-cells into 2 vs 1, and Zoning Effect redrawing identical cells vertically versus horizontally to flip majority counts"
    >
      {/* Scale Effect */}
      <rect x="10" y="10" width="388" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="204" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. MAUP Scale Effect (Changing Resolution)
      </text>
      {[
        { x: 42, v: '10', c: 'var(--bg-elevated)' },
        { x: 84, v: '90', c: 'var(--danger-soft)' },
        { x: 126, v: '12', c: 'var(--bg-elevated)' },
        { x: 168, v: '88', c: 'var(--danger-soft)' },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y="56" width="38" height="38" rx="4" fill={b.c} stroke="var(--border-strong)" />
          <text x={b.x + 19} y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">{b.v}</text>
        </g>
      ))}
      <text x="125" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Micro-cells: Range = 10..90</text>
      <rect x="242" y="56" width="128" height="38" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="306" y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Mean = 50</text>
      <text x="306" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Coarse aggregate hides extremes!</text>
      <text x="204" y="176" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Coarser census tracts / counties inflate R² correlations artificially!
      </text>

      {/* Zoning Effect */}
      <rect x="422" y="10" width="388" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="616" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. MAUP Zoning Effect (Same Cells, Redrawn Borders!)
      </text>
      {/* Left 2x2: Row-split */}
      <rect x="454" y="48" width="54" height="44" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <rect x="508" y="48" width="54" height="44" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="481" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">8</text>
      <text x="535" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">2</text>
      <rect x="454" y="92" width="54" height="44" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <rect x="508" y="92" width="54" height="44" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="481" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">8</text>
      <text x="535" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">2</text>
      <text x="508" y="152" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Horizontal: 5 vs 5 (Tie!)</text>

      {/* Right 2x2: Col-split */}
      <rect x="650" y="48" width="54" height="88" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <rect x="704" y="48" width="54" height="88" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="677" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">8</text>
      <text x="677" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">8</text>
      <text x="731" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">2</text>
      <text x="731" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">2</text>
      <text x="704" y="152" textAnchor="middle" fontSize="8.4" fill="var(--danger)">Vertical: 8 vs 2 (4× gap!)</text>
      <text x="616" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Identical 4 precincts yield opposite map patterns under different borders
      </text>
    </svg>
  );
}

export const projectionsAndMaupTopic: Topic = {
  id: 'projections-and-maup',
  number: '4.1',
  title: 'Map Projections & The Modifiable Areal Unit Problem (MAUP)',
  summary:
    'Understand Gauss’s impossibility of flat distortion-free spheres, separate Conformal (Web Mercator) vs. Equal-Area projections, and diagnose Scale & Zoning bias in geographic aggregation.',
  status: 'ready',
  sections: [
    {
      id: 'map-projection-distortion',
      number: '4.1.1',
      title: 'Equal-Area vs. Web Mercator Distortion',
      depth: 'concept',
      summary:
        'Why Web Mercator is ideal for street zoom tiles yet disastrous for thematic maps, and how Tissot’s indicatrix measures shape vs. area distortion.',
      terms: ['Gauss Theorema Egregium', 'Web Mercator', 'Equal-Area', 'Conformal', 'Tissot indicatrix', 'Equal Earth'],
      slides: [
        {
          id: 'geo-projection-vocab',
          title: 'Why Every Flat World Map Must Distort Something',
          subtitle: 'Carl Friedrich Gauss proved you cannot flatten a sphere without tearing or stretching it.',
          tag: 'Cartographic Geometry',
          fragments: 1,
          takeaway: 'Every map projection trades off Area, Shape (Angles), Distance, or Direction; thematic maps encoding data across regions MUST preserve Area.',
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
                <strong style={{ color: 'var(--danger)' }}>The Greenland Illusion:</strong> Open Google Maps or
                Mapbox defaults (<code>Web Mercator, EPSG:3857</code>) and Greenland looks nearly as big as the entire
                continent of Africa. In reality, Africa (<code>30.3M km²</code>) is <strong>14× larger</strong> than
                Greenland (<code>2.16M km²</code>)! Any choropleth or density map drawn on Web Mercator screams high-latitude
                outliers visually.
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Conformal Projections (Web Mercator)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Conformal:</strong> Preserves <em>local angles</em> (90° street corners stay 90°, compass bearings stay straight lines) — essential for slippy web navigation tiles!</li>
                      <li><strong>Cost:</strong> Area explodes toward the poles by <code>sec²(φ)</code>, approaching ∞ at 90°.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Equal-Area Projections (Albers / Equal Earth)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Equal-Area:</strong> Every 1 cm² on screen represents the exact same square kilometers on Earth everywhere.</li>
                      <li><strong>Standard Choices:</strong> <strong>Equal Earth</strong> (2018) for world data maps; <strong>Albers Equal-Area Conic</strong> for mid-latitude countries/continents (e.g., US states).</li>
                      <li><strong>Tissot’s Indicatrix:</strong> Test circles placed on a globe to visualize stretching/shearing after projection.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Conformal', 'Equal-Area', 'Web Mercator', 'Tissot indicatrix'],
          notes: (
            <>
              <p>
                By Gauss’s <em>Theorema Egregium</em>, a sphere has non-zero Gaussian curvature while a flat screen has
                zero curvature — so no map projection can preserve both <strong>angles</strong> (Conformal) and{' '}
                <strong>areas</strong> (Equal-Area) simultaneously!
              </p>
              <p>
                Whenever a map encodes values across polygons (choropleths, dot density maps, regional heatmaps), visual
                ink area directly affects reader attention. Switching D3 or Vega-Lite from <code>geoMercator()</code> to{' '}
                <code>geoEqualEarth()</code> or <code>geoAlbersUsa()</code> takes 1 line of code and eliminates polar
                inflation completely.
              </p>
            </>
          ),
        },
        {
          id: 'projection-tissot-diagram',
          title: 'Visualizing Web Mercator sec²(φ) Inflation vs. Equal-Area Preservation',
          subtitle: 'Watch Tissot’s indicatrix circles expand 4× by 60°N in Web Mercator while Equal-Area shears gently at 1.0×.',
          tag: 'Geometric Proof',
          takeaway: 'In Web Mercator, linear scale stretches by sec(φ) = 1/cos(φ) in both E–W and N–S directions, inflating area by sec²(φ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ProjectionDistortionSvg />
              <Derivation
                title="Worked Scale Factor Calculation: Equator vs. 60°N (Stockholm / Anchorage)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Web Mercator Linear Scale Factor',
                    tex: 'k(\\varphi) = \\sec(\\varphi) = \\frac{1}{\\cos(\\varphi)}',
                    note: 'Because Mercator is Conformal, East–West stretching equals North–South stretching k(φ) at latitude φ.',
                  },
                  {
                    label: '2. Area Inflation Factor at Latitude φ',
                    tex: 'A(\\varphi) = k(\\varphi)^2 = \\sec^2(\\varphi)',
                    note: 'At the Equator (φ = 0°), cos(0°) = 1 → A(0°) = 1.0×.',
                  },
                  {
                    label: '3. Evaluate at 60°N and 72°N (Greenland)',
                    tex: '\\varphi = 60^\\circ \\implies \\cos(60^\\circ)=0.5 \\implies A = 2^2 = 4.0\\times! \\quad (\\varphi=72^\\circ \\implies A \\approx 10.5\\times)',
                    note: 'A region at 60°N renders 4× larger on Web Mercator than an identically sized region at the Equator!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['secant squared', 'area inflation'],
          notes: (
            <>
              <p>
                Notice how fast <code>sec²(φ)</code> grows: at <code>45°N</code> (Minneapolis / Milan), area is already{' '}
                <code>2×</code> inflated; at <code>60°N</code> (Helsinki / Anchorage), it is <code>4×</code> inflated;
                and at <code>72°N</code> (Greenland), it explodes past <code>10×</code>!
              </p>
            </>
          ),
        },
        {
          id: 'projection-check',
          title: 'Map Projection Check',
          subtitle: 'Verify projection selection for global choropleths vs. street routing.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A climate analytics team publishes a global dot-density and choropleth map comparing carbon emissions per km² across Brazil (equator), Germany (51°N), and Canada (60°N)."
              prompt="Why does using Web Mercator (EPSG:3857) systematically bias visual interpretation of this map?"
              options={[
                { id: 'a', label: 'Web Mercator distorts compass angles so north-south borders curve diagonally', detail: 'Tests Conformal angle preservation' },
                { id: 'b', label: 'Web Mercator drops all regions south of the Equator', detail: 'Tests hemisphere coverage' },
                { id: 'c', label: 'Web Mercator inflates area by sec²(φ), making Canada (4×+) and Germany (~2.5×) occupy far more visual ink per true km² than equatorial Brazil', detail: 'Tests sec²(φ) area distortion' },
                { id: 'd', label: 'Web Mercator automatically converts rates into raw counts', detail: 'Tests projection vs normalization' },
              ]}
              correctId="c"
              explanation="Web Mercator is Conformal (preserving local angles), not Equal-Area. Its area scale factor sec²(φ) makes high-latitude regions like Canada and Scandinavia appear dramatically larger than equatorial countries like Brazil, distorting visual density perception. Use Equal Earth or Mollweide instead."
            />
          ),
          notes: (
            <>
              <p>
                Rule of thumb: <strong>Conformal (Web Mercator)</strong> for interactive street/navigation tiles where
                buildings must have 90° corners; <strong>Equal-Area (Equal Earth / Albers)</strong> for all thematic
                data visualizations!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'modifiable-areal-unit-problem',
      number: '4.1.2',
      title: 'The Modifiable Areal Unit Problem (MAUP)',
      depth: 'mechanism',
      summary:
        'See how aggregating point events into arbitrary administrative boundaries (zip codes, counties) produces Scale and Zoning distortions—and how uniform H3 hex grids mitigate it.',
      terms: ['MAUP', 'Scale effect', 'Zoning effect', 'ecological fallacy', 'H3 hexagonal grid', 'dasymetric mapping'],
      slides: [
        {
          id: 'maup-vocab-primer',
          title: 'Why Redrawing Zip-Code Borders Reverses Your Map’s Conclusion',
          subtitle: 'Point events are real; administrative polygons are arbitrary containers.',
          tag: 'Spatial Aggregation Trap',
          fragments: 1,
          takeaway: 'MAUP means statistical summaries, hotspots, and correlations change drastically purely from changing polygon size (Scale Effect) or polygon boundaries (Zoning Effect).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--warn)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>The Gerrymandered Correlation Trap:</strong> Openshaw &amp;
                Taylor (1979) famously took 99 Iowa counties and regrouped them into different valid 12-district maps:
                the exact same underlying voting data produced correlations ranging from{' '}
                <strong>r = −0.97 to r = +0.99</strong> purely by moving district borders!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Two Components of MAUP
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Scale Effect:</strong> Averaging finer micro-cells into larger regions (tract → county → state) smooths away variance and artificially inflates correlation <code>R²</code>!</li>
                      <li><strong>Zoning Effect:</strong> Holding scale constant (still 4 regions!) but shifting boundaries horizontally vs. vertically flips which region wins or looks anomalous.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Mitigating MAUP in Production
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Uniform Hexagonal Grids (Uber H3):</strong> Aggregate GPS/point events into equal-area regular hexagons instead of wildly unequal postal zip codes.</li>
                      <li><strong>Multi-Scale Sensitivity Check:</strong> Verify patterns hold across H3 resolutions (e.g., res 6 vs. res 7).</li>
                      <li><strong>Dasymetric Mapping:</strong> Mask out uninhabited parks/lakes before computing density denominators.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['MAUP', 'Scale effect', 'Zoning effect', 'H3'],
          notes: (
            <>
              <p>
                Notice how closely MAUP connects to <strong>Gerrymandering</strong> and the{' '}
                <strong>Ecological Fallacy</strong> (assuming an aggregate correlation at the county level applies to
                every individual inside that county). Whenever you aggregate raw point data into polygons, the resulting
                map is a joint property of <em>the data AND the boundary geometry</em>!
              </p>
            </>
          ),
        },
        {
          id: 'maup-diagram-walkthrough',
          title: 'Visualizing Scale Compression vs. Zoning Flips',
          subtitle: 'Trace how identical 2×2 micro-precincts produce a 5-vs-5 tie or an 8-vs-2 landslide.',
          tag: 'Visual Proof',
          takeaway: 'Aggregating across heterogeneous sub-cells erases local hotspots (Scale) and lets boundary orientation pick arbitrary winners (Zoning).',
          visual: <MaupEffectsSvg />,
          terms: ['scale compression', 'zoning flip'],
          notes: (
            <>
              <p>
                Walk through both panels:
              </p>
              <ul>
                <li><strong>Scale Effect (Left):</strong> Four adjacent cells alternate <code>10, 90, 12, 88</code>. Merge all four into one coarse polygon and you report <code>50</code> everywhere — hiding the extreme 90/88 spikes!</li>
                <li><strong>Zoning Effect (Right):</strong> The exact same 4 cells contain <code>[8, 2]</code> in the top row and <code>[8, 2]</code> in the bottom row. Group horizontally → both districts average <code>5</code> (zero spatial contrast!). Group vertically → West averages <code>8</code> and East averages <code>2</code> (a dramatic 4× East–West divide!).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'maup-check',
          title: 'MAUP Diagnostic Check',
          subtitle: 'Identify Scale vs. Zoning artifacts and select appropriate spatial aggregation.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A ride-hailing team aggregates pickup points into city postal zip codes and notices a 3× pickup-rate jump across one zip boundary, which vanishes completely when re-aggregated into uniform 1 km Uber H3 hexagons."
              prompt="What explains this disappearing boundary artifact?"
              options={[
                { id: 'a', label: 'The H3 projection uses Web Mercator coordinates which shrink zip codes', detail: 'Tests projection vs MAUP' },
                { id: 'b', label: 'MAUP Zoning & Scale Effects: irregular zip polygons happened to group high-density downtown blocks with sparse riverfront differently from uniform equal-area H3 cells', detail: 'Tests MAUP boundary artifact + H3 mitigation' },
                { id: 'c', label: 'Equal-Area projections preserve angles instead of area', detail: 'Tests Conformal vs Equal-Area' },
                { id: 'd', label: 'Zip codes have a lower Stevens exponent than hexagons', detail: 'Tests psychophysics vs spatial aggregation' },
              ]}
              correctId="b"
              explanation="Postal zip codes are optimized for mail-truck routes, not uniform statistical analysis—their irregular shapes and varying sizes induce strong MAUP Zoning and Scale artifacts. Switching to equal-area uniform grids (like Uber H3) exposes whether hotspots are real or artifacts of arbitrary borders."
            />
          ),
          notes: (
            <>
              <p>
                We will experiment interactively with MAUP Zoning &amp; Choropleth Rate Normalization inside{' '}
                <strong>Lab 4</strong> in Topic 4.2!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
