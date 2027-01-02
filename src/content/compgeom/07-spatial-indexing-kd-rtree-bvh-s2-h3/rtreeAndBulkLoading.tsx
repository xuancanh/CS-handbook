import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart, StateTrace } from '@/primitives';

function RtreeStrSvg() {
  return (
    <svg
      viewBox="0 0 760 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of overlapping Guttman R-tree MBRs with wasted dead space versus tight non-overlapping STR bulk-loaded tiles"
    >
      {/* Left: Bad Guttman split */}
      <rect x="14" y="12" width="356" height="208" rx="10" fill="var(--bg-code)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Bad Online Split (Dead Space + High Overlap)
      </text>
      <rect x="46" y="54" width="214" height="122" rx="6" fill="var(--danger-soft)" fillOpacity="0.28" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <rect x="126" y="76" width="214" height="114" rx="6" fill="var(--warn-soft)" fillOpacity="0.28" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="192" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">overlap zone</text>
      <text x="192" y="138" textAnchor="middle" fontSize="9.5" fill="var(--danger)">reads BOTH pages!</text>
      {/* Child rectangles */}
      <rect x="56" y="64" width="32" height="24" fill="var(--accent)" fillOpacity="0.35" stroke="var(--accent)" />
      <rect x="96" y="140" width="36" height="22" fill="var(--accent)" fillOpacity="0.35" stroke="var(--accent)" />
      <rect x="252" y="88" width="38" height="24" fill="var(--purple)" fillOpacity="0.35" stroke="var(--purple)" />
      <rect x="288" y="148" width="36" height="28" fill="var(--purple)" fillOpacity="0.35" stroke="var(--purple)" />
      <text x="192" y="204" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Queries falling in overlap trigger extra 4 KB/8 KB disk page reads
      </text>

      {/* Right: STR Bulk Loading */}
      <rect x="390" y="12" width="356" height="208" rx="10" fill="var(--bg-code)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        STR Bulk Loading (Sort-Tile-Recursive)
      </text>
      {/* 2x2 tight strips */}
      <rect x="424" y="54" width="128" height="58" rx="5" fill="var(--ok-soft)" fillOpacity="0.35" stroke="var(--ok)" strokeWidth="2" />
      <rect x="424" y="124" width="128" height="58" rx="5" fill="var(--ok-soft)" fillOpacity="0.35" stroke="var(--ok)" strokeWidth="2" />
      <rect x="580" y="54" width="128" height="58" rx="5" fill="var(--teal-soft)" fillOpacity="0.35" stroke="var(--teal)" strokeWidth="2" />
      <rect x="580" y="124" width="128" height="58" rx="5" fill="var(--teal-soft)" fillOpacity="0.35" stroke="var(--teal)" strokeWidth="2" />
      <text x="488" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Page 0 (M recs)</text>
      <text x="488" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Page 1 (M recs)</text>
      <text x="644" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Page 2 (M recs)</text>
      <text x="644" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Page 3 (M recs)</text>
      <text x="568" y="204" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Near-100% page fill factor, minimal overlap &amp; shallow height!
      </text>
    </svg>
  );
}

export const rtreeAndBulkLoadingTopic: Topic = {
  id: 'rtree-and-bulk-loading',
  number: '7.2',
  title: 'Disk-Aligned R-Trees, R*-Trees & STR / Hilbert Bulk Loading',
  summary:
    'How PostGIS, SQLite R*Tree, and spatial databases pack Minimum Bounding Rectangles (MBRs) into 4–8 KB disk pages with minimal overlap.',
  status: 'ready',
  sections: [
    {
      id: 'rtree-guttman-rstar',
      number: '7.2.1',
      title: 'Why Disk Databases Choose R-Trees Over k-d Trees',
      depth: 'internals',
      summary: 'High branching factor (M ~ 100–250) keeps billion-polygon indexes only 3–4 disk pages tall.',
      terms: ['R-Tree', 'MBR', 'Guttman split', 'R*-Tree', 'Forced reinsertion', 'STR bulk loading', 'Hilbert R-Tree'],
      slides: [
        {
          id: 'rtree-primer',
          title: 'B-Trees for 2D Shapes: Minimum Bounding Rectangles on Disk Pages',
          subtitle: 'Every internal node fills one OS/DB page (4–8 KB) with ~100–200 child bounding boxes',
          tag: 'Database Internals',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">R-Tree Structural Invariants</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Balanced height:</strong> Just like a B+-Tree, <em>every leaf sits at the exact same depth</em>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Minimum Bounding Rectangle (MBR):</strong> Each entry stores `(minX, minY, maxX, maxY)` + child pointer (`uint64`). Note: MBRs are <strong>allowed to overlap</strong>!
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Fill factor `[m, M]`:</strong> Each page holds between <MathFormula tex="m \approx 0.4M" /> and <MathFormula tex="M" /> entries (typically <MathFormula tex="M \approx 100\text{–}200" /> on an 8 KB PostgreSQL page).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Index height:</strong> For <MathFormula tex="n = 100\text{M}" /> polygons with <MathFormula tex="M = 150" />, height is <MathFormula tex="\lceil \log_{150}(10^8) \rceil = 4" /> pages!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)', fontSize: 13 }}>
                  <strong>Guttman&apos;s Classic Flaw vs. R*-Tree Fix:</strong> Original Guttman (1984) minimized only bounding-box <em>area</em> on insertion/split, creating long skinny overlapping boxes. <strong>R*-Tree (Beckmann 1990)</strong> minimizes <strong>overlap enlargement, perimeter (margin), and area</strong> — plus performs <strong>forced reinsertion</strong> of the 30% farthest entries from a full page before splitting!
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Exact 4 KB / 8 KB Page Packing Math">
                  With 4 × `float32` (16 B) + `uint64` TID/offset (8 B) = <strong>24 B/entry</strong> (or 40 B with `float64`), an 8 KB PostgreSQL page (minus ~64 B header) packs <MathFormula tex="\lfloor 8128 / 40 \rfloor \approx 203" /> child boxes! Wait: PostGIS uses `float32` (16 B) MBRs for 2D `box2df` keys — saving RAM &amp; I/O, which is why PostGIS marks GiST matches <strong>lossy / Recheck Cond</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize that PostGIS detail! PostgreSQL GiST stores rounded `float32` bounding boxes (rounded <em>outward</em> so no true match is ever missed). That cuts index size roughly in half and doubles branching factor — and explains why `EXPLAIN ANALYZE` always shows a `Recheck Cond` against exact `float64` polygon geometry!
              </p>
            </div>
          ),
          takeaway: 'R-Trees achieve B-tree-like depth 3–4 at 100M+ rows by packing 100–200 MBR entries per disk page.',
        },
        {
          id: 'rtree-str-visual',
          title: 'Online Splits vs. STR Bulk Loading',
          subtitle: 'If you already have static data, NEVER insert row-by-row — bulk load with STR or Hilbert ordering!',
          tag: 'Visual Diagram',
          visual: <RtreeStrSvg />,
          notes: (
            <div>
              <p>
                On the left, sequential inserts create bloated overlapping boxes — every query touching the middle must read <em>both</em> pages from disk.
              </p>
              <p>
                On the right, <strong>Sort-Tile-Recursive (STR)</strong> computes <MathFormula tex="P = \lceil n / M \rceil" /> leaf pages, slices the data into <MathFormula tex="S = \lceil \sqrt{P} \rceil" /> vertical x-strips sorted by centroid x, then sorts each strip by centroid y and packs consecutive chunks of <MathFormula tex="M" /> entries into tight square-like pages!
              </p>
              <p>
                <strong>Hilbert R-Tree</strong> achieves similar tight packing by sorting all objects by the 1D Hilbert space-filling curve index of their center — AND naturally supports dynamic updates via sibling rebalancing!
              </p>
            </div>
          ),
          takeaway: 'STR bulk loading creates near-100%-full, low-overlap pages and builds indexes 10–30x faster than repeated inserts.',
        },
        {
          id: 'rtree-trace',
          title: 'Worked STR Packing Calculation (n = 1,000,000 polygons)',
          subtitle: 'Calculate exact slice count, page fill, and disk I/O depth from first principles',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="STR Bulk-Load Math: n = 1,000,000 objects, page capacity M = 100"
              columns={['Level / Step', 'Formula', 'Result']}
              steps={[
                {
                  label: '1. Leaf pages (L0)',
                  summary: 'Pack 100 objects per page.',
                  status: 'normal',
                  state: {
                    'Leaf pages P': 'ceil(1,000,000 / 100) = 10,000 pages',
                    'Vertical slices S': 'ceil(sqrt(10,000)) = 100 x-strips',
                    'Objects per x-strip': '100 × 100 = 10,000 objects',
                  },
                },
                {
                  label: '2. Sort within strips',
                  summary: 'Sort each x-strip by center y; emit 100 leaf pages per strip.',
                  status: 'normal',
                  state: {
                    'Page fill factor': '~100% (vs. ~68% online R-tree!)',
                    'Overlap': 'Near zero for point/small-polygon data',
                    'Disk reads to build': 'External sort O((n/B) log_(M/B)(n/B))',
                  },
                },
                {
                  label: '3. Internal levels (L1, L2)',
                  summary: 'Recurse STR bottom-up on the 10,000 leaf MBRs.',
                  status: 'ok',
                  state: {
                    'Level 1 pages': 'ceil(10,000 / 100) = 100 pages',
                    'Root (Level 2)': '1 single root page (pinned in buffer cache!)',
                    'Total tree height': '3 levels -> max 2 disk I/Os if root cached!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice the huge win: with the root (8 KB) and Level 1 (800 KB) pinned in RAM, <strong>every point-in-polygon lookup touches only 1 leaf page on SSD</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'rtree-bench',
          title: 'Comparing R-Tree Builders in Production',
          subtitle: 'Query I/O amplification drops dramatically when switching from Guttman insert to R* or STR',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Relative Page Reads per Window Query (lower = fewer disk I/Os)"
              defaultScale="linear"
              items={[
                { label: 'Guttman Quadratic Insert', sublabel: 'Area-only split, ~65% fill', value: 100, displayValue: '100% (baseline)', tone: 'danger' },
                { label: 'R*-Tree (Forced Reinsert)', sublabel: 'Overlap+margin+area cost', value: 52, displayValue: '~52% reads', tone: 'warn' },
                { label: 'Hilbert Bulk-Loaded R-Tree', sublabel: '1D Hilbert center sort', value: 38, displayValue: '~38% reads', tone: 'accent' },
                { label: 'STR Bulk-Loaded R-Tree', sublabel: 'Sqrt(P) recursive grid tiles', value: 33, displayValue: '~33% reads', tone: 'ok' },
              ]}
              footnote="Illustrative relative disk-page read ratios on mixed urban GIS footprint workloads (actual ratios depend on aspect skew and query size)."
            />
          ),
          notes: (
            <div>
              <p>
                In PostgreSQL/PostGIS, `CREATE INDEX USING gist (geom)` performs PostgreSQL&apos;s buffered GiST build / sortsupport (Hilbert-style fast build in newer Postgres versions) to get STR/Hilbert-like quality automatically during initial indexing!
              </p>
            </div>
          ),
        },
        {
          id: 'rtree-check',
          title: 'Concept Check: R-Tree vs. R*-Tree',
          subtitle: 'Confirm why forced reinsertion improves query speed',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Why does an R*-Tree perform 'forced reinsertion' of ~30% of a full node's entries before splitting the node?"
              options={[
                { id: 'a', label: 'To encrypt bounding boxes against range-inference attacks' },
                { id: 'b', label: 'To give outlier entries introduced early a second chance to land in tighter sibling MBRs, shrinking overlap and dead space' },
                { id: 'c', label: 'To enforce zero overlap between every pair of bounding boxes' },
                { id: 'd', label: 'To convert the R-Tree into a binary k-d tree dynamically' },
              ]}
              correctId="b"
              explanation="Early insertions shape MBRs arbitrarily before the true data distribution is known. Re-inserting the 30% farthest entries from the node centroid often moves outliers into neighboring pages without even needing a split, raising fill factor and sharply cutting overlap."
            />
          ),
          notes: (
            <div>
              <p>
                Notice it triggers only once per tree level during an insertion to guarantee no infinite reinsertion loops!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
