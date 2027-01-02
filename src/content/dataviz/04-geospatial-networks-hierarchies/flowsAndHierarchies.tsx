import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';

function FlowsAndHierarchiesSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four flow and hierarchy idioms: Sankey conserving flow widths, Alluvial cohort transitions across time, Squarified Treemap nesting areas cleanly, and Icicle partition revealing exact depth levels"
    >
      {/* 1. Sankey */}
      <rect x="8" y="10" width="194" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="105" y="30" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">1. Sankey (Flow Conservation)</text>
      <rect x="24" y="54" width="16" height="90" rx="2" fill="var(--accent)" />
      <rect x="166" y="48" width="16" height="58" rx="2" fill="var(--ok)" />
      <rect x="166" y="114" width="16" height="32" rx="2" fill="var(--danger)" />
      <path d="M 40 54 C 103 54, 103 48, 166 48 L 166 106 C 103 106, 103 112, 40 112 Z" fill="var(--ok)" fillOpacity="0.32" />
      <path d="M 40 112 C 103 112, 103 114, 166 114 L 166 146 C 103 146, 103 144, 40 144 Z" fill="var(--danger)" fillOpacity="0.32" />
      <text x="105" y="176" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Sum(in) = Sum(out) width</text>
      <text x="105" y="191" textAnchor="middle" fontSize="8" fill="var(--text-muted)">DAG stages (energy, funnels)</text>

      {/* 2. Alluvial */}
      <rect x="210" y="10" width="194" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="307" y="30" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">2. Alluvial (Time Cohorts)</text>
      {[232, 300, 368].map((x, col) => (
        <g key={col}>
          <rect x={x} y="50" width="14" height="44" rx="2" fill="var(--accent)" />
          <rect x={x} y="102" width="14" height="46" rx="2" fill="var(--teal)" />
        </g>
      ))}
      <path d="M 246 50 C 273 50, 273 50, 300 50 L 300 84 C 273 84, 273 84, 246 84 Z" fill="var(--accent)" fillOpacity="0.3" />
      <path d="M 246 84 C 273 84, 273 102, 300 102 L 300 114 C 273 114, 273 94, 246 94 Z" fill="var(--warn)" fillOpacity="0.45" />
      <path d="M 314 50 C 341 50, 341 50, 368 50 L 368 94 C 341 94, 341 94, 314 94 Z" fill="var(--accent)" fillOpacity="0.3" />
      <text x="307" y="176" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Identical axes across T₁→T₂→T₃</text>
      <text x="307" y="191" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Cluster/tier migration</text>

      {/* 3. Squarified Treemap */}
      <rect x="412" y="10" width="194" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="509" y="30" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">3. Squarified Treemap</text>
      <rect x="428" y="46" width="96" height="104" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="476" y="102" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">Core (58%)</text>
      <rect x="528" y="46" width="62" height="58" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="559" y="78" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">API (22%)</text>
      <rect x="528" y="108" width="62" height="42" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="559" y="132" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">UI (20%)</text>
      <text x="509" y="176" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Aspect ratio ≈ 1 (no slivers!)</text>
      <text x="509" y="191" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Best for leaf disk/budget share</text>

      {/* 4. Icicle */}
      <rect x="614" y="10" width="198" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="713" y="30" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">4. Icicle / Flame Partition</text>
      <rect x="630" y="48" width="166" height="24" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="713" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">root (100%)</text>
      <rect x="630" y="76" width="98" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="679" y="92" textAnchor="middle" fontSize="8" fill="var(--accent)">svc-a (59%)</text>
      <rect x="730" y="76" width="66" height="24" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="763" y="92" textAnchor="middle" fontSize="8" fill="var(--warn)">svc-b</text>
      <rect x="630" y="104" width="60" height="24" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <rect x="692" y="104" width="36" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="713" y="176" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">1D aligned length per depth level</text>
      <text x="713" y="191" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Tree structure crystal clear!</text>
    </svg>
  );
}

export const flowsAndHierarchiesTopic: Topic = {
  id: 'flows-and-hierarchies',
  number: '4.4',
  title: 'Flow & Hierarchy Idioms: Sankey, Alluvial, Treemap & Icicle',
  summary:
    'Distinguish DAG flow conservation (Sankey vs. Alluvial) from hierarchical containment vs. adjacency (Squarified Treemaps, Icicle partitions, and Sunbursts).',
  status: 'ready',
  sections: [
    {
      id: 'sankey-alluvial-treemap-icicle',
      number: '4.4.1',
      title: 'Sankey, Alluvial, Squarified Treemap & Icicle Hierarchies',
      depth: 'mechanism',
      summary:
        'Enforce flow conservation in Sankey diagrams, minimize aspect-ratio slivers with Bruls–Huizing–van Wijk squarified treemaps, and use Icicle partitions when tree depth matters.',
      terms: ['Sankey diagram', 'Alluvial diagram', 'flow conservation', 'Squarified Treemap', 'Icicle plot', 'Sunburst'],
      slides: [
        {
          id: 'flows-hierarchies-vocab',
          title: 'Visualizing Flows & Trees: Conservation vs. Containment',
          subtitle: 'Why Sankey/Alluvial tracks movement while Treemaps/Icicles track part-of-a-whole trees.',
          tag: 'Flows & Trees',
          fragments: 1,
          takeaway: 'Sankey/Alluvial encode directed flow magnitude as ribbon width (conserving sum-in = sum-out); Treemaps pack leaves by area while Icicles align tree depth along a 1D baseline.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Flow Idioms (DAGs &amp; Transitions)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Sankey Diagram:</strong> Directed Acyclic Graph (DAG) where ribbon thickness = flow volume (energy, dollars, user funnel clicks). Must conserve width (<code>∑in = ∑out</code>) unless explicit “Drop-off / Loss” nodes exist!</li>
                      <li><strong>Alluvial Diagram:</strong> Special Sankey where every vertical column represents the <em>same categorical partition</em> across repeated time steps or clusterings (<code>T₁ → T₂ → T₃</code>).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Hierarchy Idioms (Trees)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Treemap (Shneiderman, 1991):</strong> Space-filling nested rectangles where leaf area = metric (e.g., disk bytes). Great for leaves, weak at showing intermediate parent depth.</li>
                      <li><strong>Icicle Plot:</strong> Stacked horizontal strips by tree depth (<code>depth 0 → 1 → 2</code>) — width encodes 1D length cleanly (same geometry as CPU Flame Graphs!).</li>
                      <li><strong>Sunburst:</strong> Polar coordinate version of an Icicle plot (saves screen width, hurts angle/arc accuracy).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Sankey', 'Alluvial', 'Treemap', 'Icicle'],
          notes: (
            <>
              <p>
                Notice the clean Cleveland–McGill trade-off between <strong>Treemaps</strong>, <strong>Icicles</strong>,
                and <strong>Sunbursts</strong>:
              </p>
              <ul>
                <li><strong>Treemap:</strong> Packs 100% of a rectangle with leaf nodes (best pixel efficiency for comparing hundreds of file sizes at once).</li>
                <li><strong>Icicle:</strong> Uses <em>1D horizontal length</em> (Cleveland–McGill #1/#2) instead of 2D area (#5) and makes parent–child tree depth unmistakable — which is why Brendan Gregg’s <strong>Flame Graphs</strong> (covered in Chapter 8) are literally inverted Icicle plots!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'flows-hierarchies-diagram',
          title: 'Visual Gallery & Why Squarified Treemaps Beat Slice-and-Dice',
          subtitle: 'Avoid unreadable 100:1 rectangle slivers using the Squarified aspect-ratio heuristic.',
          tag: 'Algorithmic Layout',
          takeaway: 'Slice-and-dice treemaps create skinny unreadable slivers; Squarified Treemaps (Bruls et al., 2000) greedily pack descending areas to minimize max(w/h, h/w) toward 1.0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <FlowsAndHierarchiesSvg />
              <Derivation
                title="Worked Squarified Treemap Step (100×60 Container, Items = [60, 25, 15])"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Naive Slice-and-Dice Sliver Problem',
                    tex: '\\text{Container } 100 \\times 60\\text{, item } 3 = 15\\% \\implies 15 \\times 60 \\text{ (aspect } 4.0\\text{); at } 1\\% \\implies 1 \\times 60 \\text{ (aspect } 60\\text{!)}',
                    note: 'A 1×60 pixel needle cannot hold text labels and triggers severe Stevens area-estimation bias.',
                  },
                  {
                    label: '2. Squarified Heuristic (Minimize Worst Aspect Ratio)',
                    tex: '\\text{Aspect}(w, h) = \\max\\!\\left(\\frac{w}{h}, \\frac{h}{w}\\right) \\ge 1.0',
                    note: 'Sort children descending: [60, 25, 15]. Place 60% along shorter side (height 60 → width 60): aspect = 60/60 = 1.00 (a perfect square!).',
                  },
                  {
                    label: '3. Pack Remaining [25, 15] Into Leftover 40×60 Strip',
                    tex: '\\text{Stack vertically: } 40 \\times 37.5 \\; (\\text{aspect } 1.07) \\text{ and } 40 \\times 22.5 \\; (\\text{aspect } 1.78)',
                    note: 'Every single tile stays near square (1.00, 1.07, 1.78) so labels fit cleanly inside every box!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Squarified Treemap', 'aspect ratio', 'slice-and-dice'],
          notes: (
            <>
              <p>
                One subtle production catch with <strong>Squarified Treemaps</strong>: because items are sorted
                descending by size, if a file grows from #4 to #2 tomorrow, the entire treemap layout can shuffle
                positions! When animating or comparing treemaps across time, use a stability-preserving layout like{' '}
                <strong>Strip</strong> or <strong>Pivot-by-Middle</strong> treemaps.
              </p>
              <Callout kind="pitfall" title="Sankey Node Crossing & Conservation">
                In Sankey diagrams, always order nodes at each stage via barycenter crossing minimization (just like
                Sugiyama layered DAG layout) and explicitly render a downward “Drop-off / Unaccounted” branch whenever{' '}
                <code>sum(outgoing) &lt; sum(incoming)</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'flows-hierarchies-check',
          title: 'Flows & Hierarchies Check',
          subtitle: 'Select the right tree/flow idiom for hierarchy depth vs. leaf budgets.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A cloud FinOps team wants to inspect a 5-level Kubernetes cost hierarchy (Cluster → Namespace → Deployment → Pod → Container) where engineers care equally about comparing parent/child depth layers AND reading exact horizontal cost shares cleanly."
              prompt="Which hierarchical idiom optimizes 1D length accuracy AND explicit depth clarity?"
              options={[
                { id: 'a', label: 'An Icicle plot (stacked depth bands encoding cost by 1D horizontal length)', detail: 'Tests aligned 1D length + unmistakable depth bands' },
                { id: 'b', label: 'A slice-and-dice treemap', detail: 'Tests sliver distortion + hidden intermediate parent structure' },
                { id: 'c', label: 'A force-directed node-link hairball', detail: 'Tests hierarchy obfuscation + lack of quantitative width' },
                { id: 'd', label: 'A 3D pie chart of containers', detail: 'Tests 3D distortion + flat hierarchy loss' },
              ]}
              correctId="a"
              explanation="An Icicle plot dedicates one horizontal row per tree depth level (Cluster, Namespace, Deployment, Pod, Container) and encodes cost as aligned 1D horizontal length (Cleveland–McGill #1/#2), avoiding both treemap parent-depth occlusion and sunburst polar angle distortion."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Chapters 1–4 connect: perceptual psychophysics (Ch 1) explains why Icicle 1D length
                beats Sunburst angles and Treemap areas, while comparison/distribution/geospatial/network idioms (Ch 2–4)
                give you a complete, rigorous visual toolkit before moving to Interactive Systems, Browser Rendering, and
                SRE Telemetry in Chapters 5–8!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
