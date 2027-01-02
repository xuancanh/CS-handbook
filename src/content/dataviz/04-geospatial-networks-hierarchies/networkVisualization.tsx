import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';

function HairballVsMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Force-Directed Node-Link hairball with overlapping crossing edges versus Seriated Adjacency Matrix revealing clean block cliques and bridge nodes"
    >
      {/* 1. Node-Link Hairball */}
      <rect x="10" y="10" width="388" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="204" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Dense Node-Link Layout (The "Hairball" Trap)
      </text>
      {/* Crossing mesh */}
      {[
        [100, 70, 290, 150], [100, 150, 290, 70], [140, 56, 250, 162], [250, 56, 140, 162],
        [84, 110, 314, 110], [195, 52, 195, 168], [100, 70, 250, 56], [140, 56, 290, 150],
        [100, 150, 250, 56], [140, 162, 290, 70], [84, 110, 250, 162], [195, 52, 314, 110],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-faint)" strokeWidth="1.4" opacity="0.7" />
      ))}
      {[
        [100, 70], [290, 70], [100, 150], [290, 150],
        [140, 56], [250, 56], [140, 162], [250, 162],
        [84, 110], [314, 110], [195, 52], [195, 168],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="7" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      ))}
      <text x="204" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Edge crossings grow O(E²); tracing 2-hop paths becomes impossible
      </text>

      {/* 2. Seriated Adjacency Matrix */}
      <rect x="422" y="10" width="388" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="616" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Seriated Adjacency Matrix (Zero Crossings!)
      </text>
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 8 }).map((__, c) => {
          const inC1 = r < 4 && c < 4 && r !== c;
          const inC2 = r >= 4 && c >= 4 && r !== c;
          const bridge = (r === 2 && c === 5) || (r === 5 && c === 2);
          return (
            <rect
              key={`${r}-${c}`}
              x={536 + c * 17}
              y={42 + r * 16}
              width="15"
              height="14"
              rx="2"
              fill={
                r === c
                  ? 'var(--bg-muted)'
                  : inC1
                  ? 'var(--accent)'
                  : inC2
                  ? 'var(--teal)'
                  : bridge
                  ? 'var(--danger)'
                  : 'var(--bg-elevated)'
              }
              stroke="var(--border)"
            />
          );
        })
      )}
      <text x="498" y="75" textAnchor="end" fontSize="8.2" fontWeight="700" fill="var(--accent)">Clique 1</text>
      <text x="498" y="138" textAnchor="end" fontSize="8.2" fontWeight="700" fill="var(--teal)">Clique 2</text>
      <text x="690" y="96" fontSize="8.2" fontWeight="700" fill="var(--danger)">Bridge edge!</text>
      <text x="616" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Block-diagonal squares = clusters; off-diagonal dots = cross-cluster bridges
      </text>
    </svg>
  );
}

export const networkVisualizationTopic: Topic = {
  id: 'network-visualization',
  number: '4.3',
  title: 'Network Visualization: Force-Directed Node-Link vs. Adjacency Matrices',
  summary:
    'Understand force-directed physics (Fruchterman–Reingold & Barnes–Hut), recognize the hairball density crossover where node-link collapses, and use matrix seriation & NodeTrix hybrids.',
  status: 'ready',
  sections: [
    {
      id: 'nodelink-vs-adjacency-matrix',
      number: '4.3.1',
      title: 'Node-Link Force-Directed Layouts vs. Adjacency Matrices',
      depth: 'mechanism',
      summary:
        'Choose between node-link diagrams (best for sparse graphs & multi-hop paths) and seriated adjacency matrices (best for dense graphs & clique/hub discovery).',
      terms: ['force-directed layout', 'Fruchterman-Reingold', 'Barnes-Hut', 'hairball', 'adjacency matrix', 'seriation', 'NodeTrix'],
      slides: [
        {
          id: 'network-vocab-primer',
          title: 'Why Force-Directed Graphs Turn Into Unreadable Hairballs',
          subtitle: 'Node-link graphs excel at tracing paths—until edge density crosses ~15%.',
          tag: 'Graph Layouts',
          fragments: 1,
          takeaway: 'Sparse trees and multi-hop path tracing favor Node-Link layouts; dense graphs (V > 50 or density > 0.15) require Seriated Adjacency Matrices or Edge Bundling.',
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
                <strong style={{ color: 'var(--danger)' }}>The Service-Mesh Hairball:</strong> Render 120 microservices
                and 900 RPC dependencies with default D3 force simulation. Every frame produces a spinning tangle of
                crossing lines where you cannot tell if <code>Auth</code> calls <code>Billing</code> or just passes
                behind it!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Node-Link Force-Directed Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Fruchterman–Reingold Physics:</strong> Edges act like Hooke springs pulling neighbors together; all node pairs repel via Coulomb <code>1/d²</code> forces.</li>
                      <li><strong>Barnes–Hut Approximation:</strong> Quadtree spatial hashing cuts repulsion from <code>O(V²)</code> down to <code>O(V log V)</code> per iteration.</li>
                      <li><strong>Best Task:</strong> Tracing 2–4 hop paths in sparse graphs (<code>E ≈ 1–2 × V</code>).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Adjacency Matrix &amp; Seriation Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Adjacency Matrix:</strong> Places all <code>V</code> nodes on rows AND columns; cell <code>(i, j)</code> is shaded if edge <code>i → j</code> exists.</li>
                      <li><strong>Zero Occlusion:</strong> Every possible edge owns its own dedicated pixel square!</li>
                      <li><strong>Matrix Seriation:</strong> Reordering rows/cols (via hierarchical clustering or spectral Fiedler vector) so dense cliques form solid diagonal blocks!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Fruchterman-Reingold', 'Barnes-Hut', 'adjacency matrix', 'seriation'],
          notes: (
            <>
              <p>
                Ghoniem, Fekete &amp; Castagliola (<em>InfoVis 2004</em>) tested Node-Link vs. Adjacency Matrix across
                seven graph tasks and established a clear split:
              </p>
              <ul>
                <li><strong>For tracing paths (A → B → C → D):</strong> Node-Link wins cleanly (matrices require slow row-to-column bouncing).</li>
                <li><strong>For finding cliques, high-degree hubs, or checking whether edge (u, v) exists in dense graphs:</strong> Seriated Matrices win overwhelmingly!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hairball-vs-matrix-visual',
          title: 'Visualizing Hairball Occlusion vs. Matrix Block Structure',
          subtitle: 'Watch a seriated matrix separate two cliques and highlight the single bridge edge.',
          tag: 'Visual Comparison',
          takeaway: 'In a seriated matrix, cliques appear as filled squares along the main diagonal, hubs appear as full horizontal/vertical stripes, and cross-team couplings pop out as off-diagonal cells.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <HairballVsMatrixSvg />
              <Derivation
                title="Graph Density Crossover & Layout Scaling"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Undirected Edge Density D',
                    tex: 'D = \\frac{2|E|}{|V|(|V|-1)}',
                    note: 'Empirical rule of thumb: once |V| > 50 AND D > 0.15 (or average degree > 4–6), generic force-directed graphs collapse into crossing hairballs.',
                  },
                  {
                    label: '2. Edge-Bundle & Hybrid Mitigations (NodeTrix)',
                    tex: '\\text{NodeTrix} = \\text{Force-Directed Macro Graph} + \\text{Embedded Local Matrices}',
                    note: 'Henry et al. (2007) kept sparse long-range links as curves while collapsing dense sub-communities into compact embedded matrices!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['edge density', 'NodeTrix', 'bridge edge'],
          notes: (
            <>
              <p>
                Notice how a <strong>directed</strong> dependency graph works even better in an adjacency matrix: row{' '}
                <code>i</code> = caller, column <code>j</code> = callee (or vice versa, clearly labeled!). An asymmetric
                entry above vs. below the diagonal instantly shows one-way vs. circular dependencies!
              </p>
              <Callout kind="research" title="Hierarchical Edge Bundling (Holten, 2006)">
                When keeping a node-link view is essential (e.g., module imports across folders), placing nodes around a
                circle by directory hierarchy and routing spline curves along the shared tree trunk bundles hundreds of
                parallel cross-module dependencies into clean visual highways.
              </Callout>
            </>
          ),
        },
        {
          id: 'network-check',
          title: 'Network Visualization Check',
          subtitle: 'Pick between Node-Link, Seriated Matrix, and Hybrid idioms.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An architecture team wants to inspect 80 microservices (~1,100 directed RPC edges, density ≈ 0.35) primarily to spot tightly coupled service cliques, fan-out bottleneck hubs, and unexpected cross-team backdoor calls."
              prompt="Which visualization approach avoids the hairball trap and makes those three structural patterns immediately legible?"
              options={[
                { id: 'a', label: 'A standard Fruchterman–Reingold force-directed graph with all 1,100 straight edges drawn', detail: 'Tests hairball failure at D=0.35' },
                { id: 'b', label: 'A 3D rotating WebGL sphere of nodes', detail: 'Tests 3D occlusion and foreshortening' },
                { id: 'c', label: 'A 100% stacked bar chart of edge counts per node', detail: 'Tests loss of pairwise edge topology' },
                { id: 'd', label: 'A Seriated Adjacency Matrix (rows = callers, cols = callees, ordered by community clustering)', detail: 'Tests matrix zero-occlusion + clique blocks + off-diagonal bridges' },
              ]}
              correctId="d"
              explanation="At V=80 and density 0.35 (~1,100 edges), any node-link layout degrades into an overlapping hairball. A seriated adjacency matrix eliminates edge crossings completely: dense service cliques form diagonal blocks, high-fan-out hubs form full rows, and unauthorized cross-team calls pop out as isolated off-diagonal cells."
            />
          ),
          notes: (
            <>
              <p>
                Revisit Tab 2 of <strong>Lab 4</strong> (Topic 4.2) anytime to toggle live between the Node-Link crossing
                view, Alphabetical Matrix, and Seriated Matrix on our 8-service graph!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
