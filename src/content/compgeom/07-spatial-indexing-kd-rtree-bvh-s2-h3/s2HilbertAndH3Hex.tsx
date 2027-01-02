import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Fragment, MathFormula } from '@/primitives';

function S2H3GlobeSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Google S2 projected cube with Hilbert curve versus Uber H3 icosahedron with hexagonal cells and 12 pentagons"
    >
      {/* S2 Cube */}
      <rect x="14" y="12" width="356" height="196" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Google S2 (6-Face Cube + Hilbert Curve)
      </text>
      <circle cx="192" cy="112" r="56" fill="var(--accent-soft)" fillOpacity="0.3" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="148" y="68" width="88" height="88" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
      {/* Hilbert curve sketch inside cube face */}
      <path d="M 162 142 L 162 120 L 182 120 L 182 142 L 202 142 L 202 120 L 222 120 L 222 142 M 162 120 L 162 98 L 182 98 L 182 82 L 202 82 L 202 98 L 222 98 L 222 82" fill="none" stroke="var(--purple)" strokeWidth="2" />
      <text x="192" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Exact 1→4 hierarchy, 64-bit range scans, quadratic warp
      </text>
      <text x="192" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Powers Google Maps, BigQuery GIS, Spanner, MongoDB
      </text>

      {/* H3 Icosahedron */}
      <rect x="390" y="12" width="356" height="196" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Uber H3 (20-Face Icosahedron + Hexagons)
      </text>
      <polygon points="568,54 624,84 624,140 568,170 512,140 512,84" fill="var(--ok-soft)" fillOpacity="0.35" stroke="var(--ok)" strokeWidth="2" />
      <line x1="568" y1="54" x2="568" y2="170" stroke="var(--ok)" strokeWidth="1.2" opacity="0.6" />
      <line x1="512" y1="84" x2="624" y2="140" stroke="var(--ok)" strokeWidth="1.2" opacity="0.6" />
      <line x1="624" y1="84" x2="512" y2="140" stroke="var(--ok)" strokeWidth="1.2" opacity="0.6" />
      {/* Center pentagon marker */}
      <circle cx="568" cy="112" r="7" fill="var(--warn)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="580" y="116" fontSize="9.5" fontWeight="700" fill="var(--warn)">12 pentagons</text>
      <text x="568" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Aperture-7 hex grid (6 equidistant neighbors!), low distortion
      </text>
      <text x="568" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Powers Uber surge pricing, DuckDB H3, Snowflake, Databricks
      </text>
    </svg>
  );
}

export const s2HilbertAndH3HexTopic: Topic = {
  id: 's2-hilbert-and-h3-hex',
  number: '7.4',
  title: 'Discrete Global Grids: Google S2 Hilbert vs. Uber H3 Hexagons',
  summary:
    'Indexing the entire curved Earth into single 64-bit integer keys — cube-to-sphere Hilbert curves, icosahedral hexagons, bit layouts, and Staff GIS selection.',
  status: 'ready',
  sections: [
    {
      id: 's2-vs-h3',
      number: '7.4.1',
      title: 'How S2 & H3 Eliminate Poles, Antimeridian Bugs & Lat/Lon Joins',
      depth: 'internals',
      summary: 'Comparing exact 1-to-4 Hilbert containment against isotropic 6-neighbor hexagonal analytics.',
      terms: ['DGGS', 'Google S2', 'Hilbert curve', 'Uber H3', 'Aperture-7', 'Pentagon cells', 'Region covering'],
      slides: [
        {
          id: 's2-h3-visual',
          title: 'Two Ways to Tile the Entire Earth into 64-Bit Integers',
          subtitle: 'Replace messy floating-point lat/lon polygons with integer range scans and B-tree / KV lookups!',
          tag: 'Architecture',
          visual: <S2H3GlobeSvg />,
          notes: (
            <div>
              <p>
                Why did Google and Uber build <strong>Discrete Global Grid Systems (DGGS)</strong> instead of using raw latitude/longitude or Web Mercator?
              </p>
              <ul>
                <li>Raw lat/lon cells pinch to zero width at the North/South Poles and snap catastrophically at the <MathFormula tex="\pm 180^\circ" /> antimeridian!</li>
                <li>Both <strong>S2</strong> and <strong>H3</strong> project the sphere onto a platonic solid with nearly uniform cell areas worldwide and pack every cell ID into a single <strong>64-bit integer</strong> — turning expensive 2D spatial joins into ordinary sorted integer B-tree or hash-map joins!</li>
              </ul>
            </div>
          ),
          takeaway: 'S2 and H3 convert curved-Earth spatial indexing into fast, uniform 64-bit integer keys with zero polar collapse.',
        },
        {
          id: 's2-h3-bitfields',
          title: 'Inside the 64-Bit Keys: S2CellId vs. H3Index',
          subtitle: 'Bit layouts explain why S2 excels at hierarchical range queries while H3 excels at neighborhood smoothing',
          tag: 'Bit-Level Internals',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <BitField
                title="Google S2CellId (64 bits — exact B-tree prefix ordering!)"
                wordWidthLabel="64-bit S2CellId"
                segments={[
                  { id: 'face', bits: '63:61', name: 'face', value: '0..5', widthWeight: 1.4, tone: 'accent', description: 'Selects one of the 6 projected cube faces covering the sphere.' },
                  { id: 'hilbert', bits: '60:1', name: 'Hilbert curve position', value: '30 levels × 2b', widthWeight: 7, tone: 'purple', description: 'Encodes the 2D Hilbert curve path inside the face down to level 30 (~0.7 cm² leaf cell).' },
                  { id: 'sentinel', bits: '0', name: 'sentinel', value: '1', widthWeight: 1, tone: 'ok', description: 'Lowest set bit marks the cell resolution — found in 1 cycle with ctz(), giving contiguous [min, max] ranges.' },
                ]}
              />
              <BitField
                title="Uber H3Index (64 bits — base cell + aperture-7 resolution digits)"
                wordWidthLabel="64-bit H3Index"
                segments={[
                  { id: 'hdr', bits: '63:56', name: 'mode / res', value: 'res 0..15', widthWeight: 1.8, tone: 'accent', description: '4-bit index mode plus 4-bit resolution level (0 = continental, 15 = sub-meter).' },
                  { id: 'base', bits: '55:49', name: 'base cell', value: '0..121', widthWeight: 1.6, tone: 'ok', description: 'Identifies one of the 122 icosahedral root cells (110 hexagons + 12 pentagons placed in oceans).' },
                  { id: 'digits', bits: '48:4', name: '15 aperture-7 digits', value: '3b each (0..6)', widthWeight: 5.5, tone: 'purple', description: 'Each 3-bit digit selects a child cell at the next finer resolution; 7 (0b111) marks unused finer levels.' },
                  { id: 'rsv', bits: '3:0', name: 'reserved', value: '0000', widthWeight: 1, tone: 'teal', description: 'Reserved bits set to zero in standard H3 cell indexes.' },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, fontSize: 12.5 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>When to Pick Google S2</div>
                    <ul style={{ margin: '4px 0 0', paddingLeft: 16 }}>
                      <li>Exact parent→4 child containment (no boundary jitter!).</li>
                      <li>Key-value / range databases (Spanner, Bigtable, RocksDB): every cell corresponds to a contiguous `[min, max]` `uint64` range!</li>
                      <li>Polygon covering with bounded cell counts (`RegionCoverer`).</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>When to Pick Uber H3</div>
                    <ul style={{ margin: '4px 0 0', paddingLeft: 16 }}>
                      <li>Uniform 6-neighbor distance (`gridDisk` / `kRing`) for heatmaps, surge pricing, convolutions, and spatial ML features!</li>
                      <li>Lower area distortion (~1.9× max vs ~2.1× for S2).</li>
                      <li>Note: 12 base cells are <strong>pentagons</strong> (placed in oceans!), and child hexagons only <em>approximately</em> tile their parent!</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="H3 Exact Containment Gotcha">
                  A hexagon cannot be tiled seamlessly by 7 smaller hexagons — their edges slightly sawtooth across parent boundaries! Never assume `h3_to_parent(child) == parent` guarantees exact geometric containment for safety-critical geofences; use S2 or exact spherical polygons for legal/border checks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Fun mathematical fact (Euler&apos;s formula on a sphere): it is <strong>mathematically impossible</strong> to tile a sphere exclusively with hexagons! Exactly <strong>12 pentagons</strong> must exist at every resolution (the same 12 pentagons on a soccer ball!). H3 deliberately rotates the icosahedron (Dymaxion orientation) so all 12 pentagons land inside oceans away from major population centers.
              </p>
              <p>
                Notice also how clever S2&apos;s trailing sentinel bit `1` is: finding the exact level of any S2 cell takes a single `ctz` (count trailing zeros) CPU instruction — and its entire subtree is a contiguous integer interval `[range_min, range_max]`!
              </p>
            </div>
          ),
          takeaway: 'S2 wins for exact hierarchical KV range scans; H3 wins for uniform 6-neighbor radius queries, analytics, and ML heatmaps.',
        },
        {
          id: 'ch7-check',
          title: 'Concept Check: S2 vs. H3 Trade-Offs',
          subtitle: 'Verify the exact topological difference between square Hilbert cells and hex grids',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You are designing a global rider-demand heatmap and k-ring surge-pricing model where every cell's neighbors should be equidistant from its center, AND you need to watch out for topological edge cases. Which statement accurately describes Uber H3?"
              options={[
                { id: 'a', label: 'H3 uses 100% hexagons globally with zero exceptions and exact parent-child geometric containment' },
                { id: 'b', label: 'H3 maps every point onto 6 cube faces ordered by a single continuous Hilbert curve' },
                { id: 'c', label: 'H3 gives 6 equidistant edge neighbors on hexagons, includes exactly 12 pentagons per resolution, and has approximate aperture-7 parent containment' },
                { id: 'd', label: 'H3 stores only 32-bit coordinates so it cannot resolve smaller than 1 km²' },
              ]}
              correctId="c"
              explanation="By Euler's polyhedron formula, any hexagonal tiling of a sphere must include exactly 12 pentagons. H3 gives isotropic 6-neighbor smoothing on hexagons (with pentagons rotated over oceans), uses 64-bit indices down to < 1 m², and its aperture-7 hex children only approximately nest inside their parent boundary."
            />
          ),
          notes: (
            <div>
              <p>
                Chapter 7 complete! Now let&apos;s tackle Chapter 8: collision detection (SAT, GJK, EPA), high-dimensional Johnson-Lindenstrauss &amp; hypersphere concentration, GPU BVH refits, PostGIS/DuckDB/Sedona internals, and spherical vs. planar GIS production postmortems.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
