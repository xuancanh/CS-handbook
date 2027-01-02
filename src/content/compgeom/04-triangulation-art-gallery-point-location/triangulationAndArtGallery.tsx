import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';

function CombArtGallerySvg() {
  return (
    <svg
      viewBox="0 0 760 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="9-vertex comb polygon demonstrating why floor(n/3) = 3 cameras are strictly necessary and sufficient via Fisk 3-coloring"
    >
      <rect x="16" y="14" width="728" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Chvátal&apos;s Comb Polygon (n = 9): ⌊9/3⌋ = 3 Guards Are Strictly Necessary AND Sufficient
      </text>
      {/* Polygon shape (3 prongs) */}
      <polygon
        points="110,185 650,185 650,62 560,145 470,62 380,145 290,62 200,145 110,62"
        fill="var(--accent-soft)"
        stroke="var(--text)"
        strokeWidth="2.4"
      />
      {/* Triangulation diagonals */}
      <line x1="110" y1="185" x2="200" y2="145" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="200" y1="145" x2="650" y2="185" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="200" y1="145" x2="380" y2="145" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="380" y1="145" x2="650" y2="185" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="380" y1="145" x2="560" y2="145" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="560" y1="145" x2="650" y2="185" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* 3 guards at base of prongs */}
      {[
        { x: 200, y: 145, lbl: 'G1' },
        { x: 380, y: 145, lbl: 'G2' },
        { x: 560, y: 145, lbl: 'G3' },
      ].map((g) => (
        <g key={g.lbl}>
          <circle cx={g.x} cy={g.y} r="13" fill="none" stroke="var(--danger)" strokeWidth="2.2" />
          <circle cx={g.x} cy={g.y} r="6" fill="var(--danger)" />
          <text x={g.x} y={g.y - 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">{g.lbl}</text>
        </g>
      ))}
      {/* Non-guard vertices */}
      {[
        [110, 185], [650, 185], [650, 62], [470, 62], [290, 62], [110, 62],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.8" fill={i % 2 === 0 ? 'var(--ok)' : 'var(--accent)'} stroke="var(--text)" strokeWidth="1.4" />
      ))}
      <text x="380" y="205" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        No single camera can see down two separate prong tips at once — forcing ≥ k = n/3 guards for k prongs.
      </text>
    </svg>
  );
}

function VertexTypesSvg() {
  const cards = [
    {
      title: 'Start Vertex',
      desc: 'Both neighbors BELOW\nInterior angle < 180°',
      color: 'var(--ok)',
      bg: 'var(--ok-soft)',
      path: 'M 44 102 L 75 56 L 106 102',
      vx: 75,
      vy: 56,
      fillPath: 'M 44 102 L 75 56 L 106 102 Z',
    },
    {
      title: 'Split Vertex (!)',
      desc: 'Both neighbors BELOW\nInterior angle > 180°',
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
      path: 'M 44 102 L 75 68 L 106 102',
      vx: 75,
      vy: 68,
      fillPath: 'M 28 48 L 122 48 L 122 104 L 106 102 L 75 68 L 44 102 L 28 104 Z',
    },
    {
      title: 'End Vertex',
      desc: 'Both neighbors ABOVE\nInterior angle < 180°',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
      path: 'M 44 56 L 75 102 L 106 56',
      vx: 75,
      vy: 102,
      fillPath: 'M 44 56 L 75 102 L 106 56 Z',
    },
    {
      title: 'Merge Vertex (!)',
      desc: 'Both neighbors ABOVE\nInterior angle > 180°',
      color: 'var(--warn)',
      bg: 'var(--warn-soft)',
      path: 'M 44 56 L 75 90 L 106 56',
      vx: 75,
      vy: 90,
      fillPath: 'M 28 110 L 122 110 L 122 54 L 106 56 L 75 90 L 44 56 L 28 54 Z',
    },
  ];
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Classification of Start, Split, End, and Merge vertices for y-monotone polygon partitioning"
    >
      {cards.map((c, idx) => (
        <g key={c.title} transform={`translate(${16 + idx * 184}, 14)`}>
          <rect x="0" y="0" width="172" height="176" rx="10" fill="var(--bg-subtle)" stroke={c.color} strokeWidth="1.6" />
          <text x="86" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill={c.color}>{c.title}</text>
          <g transform="translate(11, 2)">
            <path d={c.fillPath} fill={c.bg} opacity="0.85" />
            <path d={c.path} fill="none" stroke="var(--text)" strokeWidth="2.4" />
            <circle cx={c.vx} cy={c.vy} r="5.5" fill={c.color} stroke="var(--bg-elevated)" strokeWidth="1.5" />
          </g>
          <text x="86" y="138" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">
            {c.desc.split('\n')[0]}
          </text>
          <text x="86" y="156" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
            {c.desc.split('\n')[1]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const triangulationAndArtGalleryTopic: Topic = {
  id: 'geom-04-triangulation-art-gallery',
  number: '4.1',
  title: 'Art Gallery Theorem, Ear Clipping & y-Monotone Triangulation',
  summary:
    'Prove Chvátal’s ⌊n/3⌋ camera bound in 4 lines via Fisk 3-coloring, clip ears in O(n²), and partition polygons into y-monotone pieces for O(n log n) triangulation.',
  status: 'ready',
  sections: [
    {
      id: 'geom-04-s1-art-gallery',
      number: '4.1.1',
      title: 'Chvátal’s Art Gallery Theorem & Ear Clipping',
      depth: 'concept',
      summary:
        'Why every n-wall museum can be guarded by at most ⌊n/3⌋ cameras, and how Meisters’ Two-Ears Theorem guarantees ear clipping always terminates.',
      terms: ['Simple Polygon', 'Triangulation', 'Dual Tree', '3-Coloring', 'Ear Clipping'],
      slides: [
        {
          id: 'geom-04-s1-1',
          title: 'The Museum Camera Problem & Triangulation Vocabulary',
          subtitle: 'How many 360° security cameras do you need to watch every square inch of an n-wall gallery?',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Every simple n-gon decomposes into exactly n − 2 triangles using n − 3 non-crossing diagonals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>
                  Motivating Problem (Victor Klee, 1973)
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  To render complex 2D polygons on GPUs or plan visibility in video games, we slice any <strong>simple polygon</strong> (closed boundary with no self-intersections) into <strong>triangles</strong> — which are always convex and trivially rasterized!
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Diagonal &amp; Triangulation</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>diagonal</strong> connects two non-adjacent vertices while staying strictly inside the polygon. Adding diagonals until none remain produces exactly <strong>n − 2 triangles</strong> and <strong>n − 3 diagonals</strong>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Dual Graph Is a Tree!</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Place one node per triangle and connect triangles sharing a diagonal. Because every diagonal cuts the polygon into two disconnected halves, the dual graph contains <strong>zero cycles</strong> — it is a tree!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Fisk&apos;s 4-Line Proof of Chvátal&apos;s Theorem (1978)</div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    (1) Triangulate the polygon. (2) Walk the dual tree (DFS/BFS) and <strong>3-color</strong> vertices so every triangle gets all 3 colors <code>{'{A, B, C}'}</code>. (3) By the Pigeonhole Principle, the least-used color has <strong>≤ ⌊n/3⌋ vertices</strong>. (4) Put cameras on that color — every triangle (hence every point!) is watched!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Chvátal originally gave a difficult case-by-case proof in 1975. Three years later, Steve Fisk published the astonishingly short 3-coloring proof above — often cited in <em>Proofs from THE BOOK</em>!
              </p>
              <p>
                Why can you <em>always</em> 3-color a triangulated simple polygon? Pick a root triangle and give its vertices colors <code>A, B, C</code>. Whenever you step across a diagonal to a neighboring triangle along the dual tree, 2 vertices are already colored differently — so the 3rd vertex simply takes the unique remaining color!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s1-2',
          title: 'Visualizing the Worst-Case Comb Polygon',
          subtitle: 'Every prong needs its own camera, proving ⌊n/3⌋ is tight (unimprovable in general).',
          tag: 'Visual Mental Model',
          visual: <CombArtGallerySvg />,
          notes: (
            <>
              <p>
                In the 9-vertex comb polygon above, imagine standing inside any one of the 3 top peaks. Its line of sight only reaches down to the base — it cannot bend around the sharp reflex corners (<code>G1, G2, G3</code>) to see the other two peaks.
              </p>
              <p>
                Because Fisk&apos;s coloring places guards at <code>G1, G2, G3</code>, <strong>3 cameras watch the entire museum</strong> — matching the lower bound <code>⌊9/3⌋ = 3</code> exactly!
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s1-3',
          title: 'Ear Clipping (O(n²)) & Meisters’ Two-Ears Theorem',
          subtitle: 'The simplest triangulation algorithm for games, WebGL, and earcut.js.',
          tag: 'Practical Algorithm',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">What Is an Ear?</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Three consecutive vertices <code>(vᵢ₋₁, vᵢ, vᵢ₊₁)</code> form an <strong>ear</strong> if: (1) <code>vᵢ</code> is <strong>convex</strong> (<code>orient2d &gt; 0</code> in CCW order), AND (2) no other vertex of the polygon lies inside or on triangle <code>(vᵢ₋₁, vᵢ, vᵢ₊₁)</code>.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Two-Ears Theorem (Meisters 1975)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Every simple polygon with <code>n ≥ 4</code> vertices has <strong>at least two non-overlapping ears</strong>! Therefore clipping one ear off reduces <code>n → n − 1</code> and is guaranteed to terminate with <code>n − 2</code> triangles.
                  </div>
                </div>
              </div>
              <Callout kind="production" title="Why Mapbox Earcut Dominates Web/GIS Rendering">
                Despite <code>O(n²)</code> worst-case complexity, Ear Clipping has tiny constant factors, handles holes via horizontal bridge-stitching, and uses Z-order spatial hashing (<code>earcut.js</code>) to run near-linearly on real building footprints!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fast Ear Clipping is to implement: just ~60 lines of code! If you only need to triangulate polygons with <code>n ≤ 500</code> vertices (UI shapes, GIS parcels, navmesh tiles), Ear Clipping almost always beats complex sweep-line implementations in wall-clock speed.
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s1-4',
          title: 'Quick Check: Triangulation Counts & Ear Definition',
          subtitle: 'Check the exact invariants for triangulating a simple polygon.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A simple polygon without holes has n = 15 vertices. After any valid triangulation, how many diagonals were added, how many triangles exist, and what is the maximum number of guards guaranteed by Chvátal’s theorem?"
              options={[
                { id: 'a', label: '13 diagonals, 14 triangles, ≤ 4 guards', detail: 'Off by one on all three formulas.' },
                { id: 'b', label: '12 diagonals, 15 triangles, ≤ 5 guards', detail: 'Triangle count is n − 2, not n.' },
                { id: 'c', label: '12 diagonals, 13 triangles, ≤ 5 guards', detail: 'n−3 = 12, n−2 = 13, ⌊15/3⌋ = 5!' },
                { id: 'd', label: '11 diagonals, 12 triangles, ≤ 3 guards', detail: 'Underestimates both triangulation and guard bound.' },
              ]}
              correctId="c"
              explanation="Every triangulation of a simple n-gon has n − 3 = 12 diagonals and n − 2 = 13 triangles. Fisk’s 3-coloring guarantees the smallest color class has at most ⌊15/3⌋ = 5 vertices."
            />
          ),
          notes: (
            <>
              <p>
                Remember: for polygons with <code>h</code> interior holes, the guard bound changes slightly to <code>⌊(n + h)/3⌋</code> (or <code>⌊(n + 2h)/3⌋</code> in the original proof before tightening by Hoffmann et al.).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-04-s2-ymono',
      number: '4.1.2',
      title: 'y-Monotone Partitioning & Linear Triangulation',
      depth: 'mechanism',
      summary:
        'Eliminate split and merge vertices in O(n log n) with a sweep line, then triangulate every y-monotone piece in strictly O(n) linear time.',
      terms: ['y-Monotone Polygon', 'Split Vertex', 'Merge Vertex', 'Helper Edge', 'Stack Triangulation'],
      slides: [
        {
          id: 'geom-04-s2-1',
          title: 'The Four Key Vertex Types for y-Monotone Partitioning',
          subtitle: 'A simple polygon is y-monotone iff it contains NO Split vertices and NO Merge vertices!',
          tag: 'Visual Classification',
          visual: <VertexTypesSvg />,
          notes: (
            <>
              <p>
                A polygon is <strong>y-monotone</strong> if every horizontal line intersects it in at most a single connected segment (equivalently, its left and right chains strictly descend from top to bottom).
              </p>
              <ul>
                <li><strong>Start / End vertices</strong> are convex extrema — harmless!</li>
                <li><strong>Split vertices</strong> (red) are reflex peaks pointing <em>upward</em> into the interior — they split the polygon into two downward branches.</li>
                <li><strong>Merge vertices</strong> (amber) are reflex valleys pointing <em>downward</em> into the interior — they merge two descending branches back together.</li>
                <li>Any remaining vertex has one neighbor above and one below (called a <strong>Regular</strong> vertex — also harmless!).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-04-s2-2',
          title: 'Hand-Worked Sweep-Line Partitioning & helper(e_j)',
          subtitle: 'Connect every Split vertex upward and every Merge vertex downward using the helper of the edge directly to its left.',
          tag: 'Worked Trace',
          visual: (
            <StateTrace
              title="Sweep-Line Fix for Split & Merge Vertices (helper(e_j))"
              columns={['Event Vertex', 'Rule Applied', 'Diagonal Added?']}
              steps={[
                {
                  label: 'Start vertex v',
                  summary: 'Insert left edge e_v into status tree T; set helper(e_v) = v.',
                  status: 'normal',
                  state: { Type: 'START', Helper: 'helper(e_v) ← v', Diagonal: 'None' },
                },
                {
                  label: 'Split vertex v (!)',
                  summary: 'Find edge e_j directly left of v in T. Connect v UPWARD to helper(e_j)! Update helper(e_j) = v.',
                  status: 'fault',
                  state: { Type: 'SPLIT', Helper: 'helper(e_j) ← v', Diagonal: '(v, old helper(e_j))' },
                },
                {
                  label: 'Merge vertex v (!)',
                  summary: 'Wait for a later vertex below v! Set helper(e_j) = v so the next event seeing e_j connects downward to v.',
                  status: 'fault',
                  state: { Type: 'MERGE', Helper: 'helper(e_j) ← v', Diagonal: 'Deferred until seen!' },
                },
                {
                  label: 'End / Regular vertex sees merge helper',
                  summary: 'If helper(e_prev) was marked as a MERGE vertex, insert diagonal (v, helper(e_prev)) to resolve it!',
                  status: 'ok',
                  state: { Type: 'END/REG', Helper: 'cleared', Diagonal: '(v, merge_v)!' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Definition of <code>helper(e_j)</code>:</strong> the lowest vertex <em>above</em> the sweep line such that the horizontal segment from that vertex left to edge <code>e_j</code> lies entirely inside the polygon!
              </p>
              <p>
                That single invariant guarantees every diagonal added for a Split or Merge vertex stays strictly inside the polygon and never crosses another diagonal — partitioning any <code>n</code>-gon (even with holes!) into <code>y</code>-monotone pieces in <strong>O(n log n)</strong> time.
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s2-3',
          title: 'Linear O(n) Greedy Stack Triangulation & Chazelle’s Theorem',
          subtitle: 'Once a polygon is y-monotone, you never need a balanced BST again — a single stack finishes in O(n).',
          tag: 'Linear Algorithm',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Greedy Stack Algorithm for y-Monotone Polygon</div>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <li>Merge left and right chains into one top-to-bottom sorted list <code>u₁, …, uₙ</code> in <strong>O(n)</strong> (already sorted!).</li>
                  <li>Push <code>u₁, u₂</code> onto stack <code>S</code> (maintaining a funnel of reflex vertices all on the <em>same</em> chain).</li>
                  <li>If <code>uⱼ</code> is on the <strong>opposite chain</strong> from <code>S.top</code>: pop ALL vertices except bottom and add a diagonal to each; push <code>uⱼ₋₁, uⱼ</code>.</li>
                  <li>If <code>uⱼ</code> is on the <strong>same chain</strong> as <code>S.top</code>: pop while the diagonal <code>(uⱼ, S.next)</code> stays strictly inside the polygon (1 <code>orient2d</code> check!); push <code>uⱼ</code>.</li>
                </ol>
              </div>
              <Callout kind="research" title="Theoretical Landmark: Chazelle (1991)">
                Bernard Chazelle proved any simple polygon can be triangulated in deterministic <strong>O(n)</strong> worst-case time — without sorting! However, the algorithm is ~40 pages long with massive constant factors. In practice, <code>O(n log n)</code> y-monotone sweep (or Seidel&apos;s randomized <code>O(n log* n)</code> trapezoidal algorithm) is universally used instead.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the exact same amortized proof as Graham Scan: each vertex enters the stack once and is popped at most once → strictly <strong>O(n)</strong> time! Combined with the <code>O(n log n)</code> partitioning sweep, we get a clean, implementable <strong>O(n log n)</strong> triangulation for arbitrary simple polygons — even with holes.
              </p>
            </>
          ),
        },
        {
          id: 'geom-04-s2-4',
          title: 'Quick Check: y-Monotone Partitioning',
          subtitle: 'Verify the exact vertex types that break y-monotonicity.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which pair of vertex types must be eliminated by inserting internal diagonals before a simple polygon is guaranteed to be y-monotone?"
              options={[
                { id: 'a', label: 'Start vertices and End vertices', detail: 'Every y-monotone polygon still has 1 top Start vertex and 1 bottom End vertex!' },
                { id: 'b', label: 'Regular vertices only', detail: 'Regular vertices never violate y-monotonicity.' },
                { id: 'c', label: 'All convex vertices with angle < 90°', detail: 'Triangles have acute angles and are y-monotone.' },
                { id: 'd', label: 'Split vertices and Merge vertices', detail: 'These are the exact two reflex extrema that create multiple horizontal crossings!' },
              ]}
              correctId="d"
              explanation="A simple polygon is y-monotone if and only if it contains no Split vertices (both neighbors below, interior angle > 180°) and no Merge vertices (both neighbors above, interior angle > 180°)."
            />
          ),
          notes: (
            <>
              <p>
                Remember the intuition: a Split vertex is an upside-down V carved into the roof; a Merge vertex is a right-side-up V sticking up from the floor. Both cause a horizontal scanline to break into two disconnected spans!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
