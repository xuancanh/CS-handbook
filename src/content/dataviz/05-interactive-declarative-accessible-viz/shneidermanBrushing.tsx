import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';
import { LinkedBrushingVegaA11yLab } from './labs/LinkedBrushingVegaA11yLab';

function MantraOverviewFocusSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Shneiderman Visual Information-Seeking Mantra across Overview+Detail dual viewports and Focus+Context integrated distortion"
    >
      {/* Top Banner: 3 steps of Shneiderman's Mantra */}
      <rect x="20" y="10" width="245" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="142" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Overview First
      </text>
      <text x="142" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Reveal global shape, clusters &amp; outliers
      </text>

      <line x1="268" y1="39" x2="286" y2="39" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="288" y="10" width="244" height="58" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        2. Zoom &amp; Filter
      </text>
      <text x="410" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Isolate regions &amp; drop irrelevant items
      </text>

      <line x1="535" y1="39" x2="553" y2="39" stroke="var(--teal)" strokeWidth="1.8" />
      <rect x="555" y="10" width="245" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="677" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. Details on Demand
      </text>
      <text x="677" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Inspect exact values via hover/click
      </text>

      {/* Bottom Left: Overview + Detail */}
      <rect x="20" y="88" width="380" height="165" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="210" y="109" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Pattern A: Overview + Detail (Two Spatial Views)
      </text>
      {/* Detail viewport */}
      <rect x="40" y="122" width="340" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.3" />
      <path d="M 52 172 L 105 144 L 160 164 L 220 132 L 285 156 L 365 138" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="210" y="180" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Zoomed Detail Viewport (high resolution, 14:10-14:25)
      </text>
      {/* Minimap overview */}
      <rect x="40" y="198" width="340" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <path d="M 50 225 L 120 218 L 170 220 L 210 207 L 260 221 L 370 215" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" />
      <rect x="165" y="200" width="90" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="210" y="247" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Space-multiplexed: preserves linear scale, costs eye-saccade
      </text>

      {/* Bottom Right: Focus + Context */}
      <rect x="420" y="88" width="380" height="165" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="610" y="109" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Pattern B: Focus + Context (One Unified View)
      </text>
      <rect x="440" y="122" width="340" height="112" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.3" />
      {/* Compressed context flanks + magnified center */}
      <rect x="454" y="136" width="18" height="84" rx="2" fill="var(--border)" />
      <rect x="478" y="136" width="22" height="84" rx="2" fill="var(--border-strong)" />
      <rect x="508" y="132" width="204" height="92" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="610" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Magnified Focus Region
      </text>
      <text x="610" y="190" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Full labels + exact marks
      </text>
      <rect x="720" y="136" width="22" height="84" rx="2" fill="var(--border-strong)" />
      <rect x="748" y="136" width="18" height="84" rx="2" fill="var(--border)" />
      <text x="610" y="247" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        No eye jump, but non-linear distortion hinders length comparison
      </text>
    </svg>
  );
}

function LinkedBrushingCrossfilterSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Coordinated multiple views connected by a reactive selection predicate and cross-filter bitmap index"
    >
      {/* View 1 */}
      <rect x="20" y="18" width="225" height="165" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        View 1: Scatter (Brush Source)
      </text>
      <rect x="40" y="50" width="185" height="115" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="92" y="68" width="84" height="66" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 2" />
      <circle cx="66" cy="140" r="4" fill="var(--border-strong)" />
      <circle cx="114" cy="92" r="5" fill="var(--accent)" />
      <circle cx="145" cy="112" r="5" fill="var(--accent)" />
      <circle cx="160" cy="84" r="5" fill="var(--accent)" />
      <circle cx="204" cy="64" r="4" fill="var(--border-strong)" />
      <text x="132" y="177" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        User drags 2D bounding box
      </text>

      {/* Arrow 1 -> Center */}
      <line x1="245" y1="100" x2="292" y2="100" stroke="var(--accent)" strokeWidth="2" />
      <text x="268" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        emit
      </text>

      {/* Center: Selection Store / Bitmask */}
      <rect x="295" y="36" width="230" height="130" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="410" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Shared Selection Predicate
      </text>
      <text x="410" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        x in [40, 85] AND y in [60, 140]
      </text>
      <rect x="315" y="96" width="190" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="410" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        Bitmask: [0, 1, 1, 1, 0, ...]
      </text>
      <text x="410" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1-bit per row across all linked views
      </text>

      {/* Arrow Center -> View 2 */}
      <line x1="525" y1="100" x2="572" y2="100" stroke="var(--ok)" strokeWidth="2" />
      <text x="548" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        react
      </text>

      {/* View 2 */}
      <rect x="575" y="18" width="225" height="165" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="687" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        View 2: Linked Histogram
      </text>
      <rect x="595" y="50" width="185" height="115" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Background total bars + foreground brushed bars */}
      <rect x="615" y="72" width="32" height="82" rx="2" fill="var(--border)" />
      <rect x="615" y="114" width="32" height="40" rx="2" fill="var(--ok)" />
      <rect x="668" y="62" width="32" height="92" rx="2" fill="var(--border)" />
      <rect x="668" y="88" width="32" height="66" rx="2" fill="var(--ok)" />
      <rect x="721" y="94" width="32" height="60" rx="2" fill="var(--border)" />
      <rect x="721" y="138" width="32" height="16" rx="2" fill="var(--ok)" />
      <text x="687" y="177" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Part-to-whole: ghost bar + active bar
      </text>

      {/* Bottom Latency Budget */}
      <rect x="20" y="198" width="780" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="222" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
        Target Interaction Budget: &lt; 100 ms total round-trip (pointer move &rarr; bitmask filter &rarr; re-aggregate &rarr; repaint)
      </text>
    </svg>
  );
}

export const shneidermanBrushingTopic: Topic = {
  id: 'shneiderman-brushing',
  number: '5.1',
  title: 'Information-Seeking Mantra, Focus+Context & Linked Brushing',
  summary:
    'Design multi-view exploratory interfaces around Shneiderman’s mantra, Overview+Detail vs. Focus+Context trade-offs, and sub-100ms linked brushing pipelines.',
  status: 'ready',
  sections: [
    {
      id: 'mantra-overview-focus',
      number: '5.1.1',
      title: 'Shneiderman’s Mantra, Overview+Detail & Focus+Context',
      depth: 'concept',
      summary:
        'Why dumping 50,000 labels at once fails, the three-stage visual exploration loop, and when to split views vs. distort space.',
      terms: [
        'Visual Information-Seeking Mantra',
        'Overview+Detail',
        'Focus+Context',
        'Fisheye Distortion',
        'Change Blindness',
      ],
      slides: [
        {
          id: 'mantra-motivation-vocab',
          title: 'Why Interactive Exploration Beats Static Walls of Text',
          subtitle: 'Every foundational exploration term defined on-canvas before the diagrams',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Human working memory holds ~4 chunks: show the macro pattern first, then let the user filter and inspect details.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Overload Dilemma:</strong> You have 25,000 microservice latency
                  traces across 40 endpoints. Rendering every tooltip, axis label, and trace ID
                  simultaneously produces an unreadable ink blot and a 4-second browser freeze. How
                  should an interactive UI reveal both the forest and a single suspicious tree?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Shneiderman&apos;s Mantra (1996)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>&ldquo;Overview first, zoom and filter, then details on demand.&rdquo;</strong>
                      <br />
                      1. <em>Overview:</em> Compact global summary showing shape and anomalies.
                      <br />
                      2. <em>Zoom &amp; Filter:</em> User narrows spatial range or predicates.
                      <br />
                      3. <em>Details on Demand:</em> Tooltips, drawers, or raw rows only for chosen items.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Overview+Detail vs. Focus+Context</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Overview+Detail:</strong> Separates context (a small minimap) and
                      focus (a large zoomed pane) into two distinct boxes.
                      <br />
                      <strong>Focus+Context:</strong> Embeds the magnified region directly inside
                      the surrounding context in one continuous view (e.g., hyperbolic tree or
                      table lens).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Two Key Cognitive Constraints</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Eye-Saccade Cost:</strong> Moving eyes back and forth between two
                    separated panes (Overview+Detail) breaks short-term spatial memory.{' '}
                    <strong>Geometric Distortion Cost:</strong> Non-linear magnification
                    (Focus+Context fisheye) saves eye travel but breaks linear length/area
                    comparisons (Cleveland–McGill accuracy drops).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Ben Shneiderman formulated the <strong>Visual Information-Seeking Mantra</strong>{' '}
                after observing hundreds of exploratory visual interfaces: users almost never start
                with a precise query. First they need an <strong>overview</strong> to see whether
                data is unimodal, clustered, or broken; next they <strong>zoom and filter</strong>{' '}
                out noise; finally they request <strong>details on demand</strong> for specific
                outliers.
              </p>
              <p>
                Notice that static dashboards invert this rule when they dump raw tables or 40
                overlapping line series into one screen. Interactive exploration manages visual
                complexity by staging information across user actions rather than pixels alone.
              </p>
            </>
          ),
        },
        {
          id: 'mantra-architecture-diagram',
          title: 'Visualizing Overview+Detail vs. Focus+Context',
          subtitle: 'Space-multiplexed dual panes versus unified non-linear magnification',
          tag: 'Visual Architecture',
          takeaway:
            'Use Overview+Detail when quantitative precision matters; use Focus+Context when topological continuity matters more than metric scale.',
          visual: <MantraOverviewFocusSvg />,
          notes: (
            <>
              <p>
                Walk through the diagram from top to bottom:
              </p>
              <ul>
                <li>
                  <strong>Top row (The Loop):</strong> Overview exposes global structure (e.g., a
                  latency spike at 14:15). Zoom &amp; Filter isolates the window 14:10–14:25.
                  Details on Demand fetches the exact trace ID on hover.
                </li>
                <li>
                  <strong>Bottom Left (Overview+Detail):</strong> A classic minimap sits below the
                  detail pane. Notice the highlighted brush rectangle inside the minimap—it acts as
                  a spatial anchor so the user never gets lost (&ldquo;desert fog&rdquo;). Every
                  pixel inside the detail pane remains strictly linear, preserving quantitative
                  slope and bar-height comparisons.
                </li>
                <li>
                  <strong>Bottom Right (Focus+Context):</strong> The center region expands while
                  the left and right flanks compress smoothly inside one box. This works great for
                  node-link graphs or long DNA/log timelines where preserving neighbor continuity
                  matters, but it warps distances and slopes.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'mantra-worked-example',
          title: 'Worked Example: Choosing Between Overview+Detail and Fisheye',
          subtitle: 'Calculating label capacity and perceptual error on a 1,200 px monitor',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'At 1,200 px wide, 2,000 raw bars average 0.6 px per bar—below human resolving power without aggregation or a detail window.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Scenario: 2,000 Microservice Endpoints on a 1,200 px Canvas</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Available horizontal pixels</span>
                    <strong className="mono">W = 1,200 px</strong>
                  </div>
                  <div className="kv-row">
                    <span>Minimum readable labeled bar width</span>
                    <strong className="mono">w_min = 24 px/bar &rarr; max 50 bars visible cleanly</strong>
                  </div>
                  <div className="kv-row">
                    <span>Naive full-render width per bar</span>
                    <strong className="mono" style={{ color: 'var(--danger)' }}>
                      1,200 / 2,000 = 0.60 px/bar (sub-pixel aliasing!)
                    </strong>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Option 1: Overview+Detail</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Overview bins 2,000 endpoints into <strong>50 quantile buckets</strong> (24
                      px each). Selecting 1 bucket updates the Detail pane to show its{' '}
                      <strong>40 individual endpoints</strong> at 30 px each—zero distortion!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Option 2: 1D Fisheye Lens</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Magnifies 25 centered endpoints to 30 px (750 px total), squeezing the
                      remaining 1,975 endpoints into 450 px (<strong>0.23 px each</strong>). Users
                      cannot judge bar spacing or trend slope across the lens boundary.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Empirical Design Rule (Cockburn et al.)">
                  Controlled studies consistently show Overview+Detail outperforms geometric
                  fisheye distortion for quantitative magnitude estimation and spatial navigation,
                  provided the overview stays visible and highlights the active viewport window.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how arithmetic immediately exposes why &ldquo;just render everything&rdquo;
                breaks: 2,000 bars across 1,200 pixels gives 0.6 pixels per bar, which guarantees
                sub-pixel moir&eacute; aliasing and unreadable text.
              </p>
              <p>
                With <strong>Overview+Detail</strong>, aggregating into 50 buckets in the overview
                and expanding 40 items in the detail view keeps every mark above 24 pixels while
                preserving an exact linear scale in both panes. Reserve fisheye/Focus+Context for
                topological exploration (trees, radial hierarchies, or dense code editors) where
                neighborhood adjacency matters more than bar-height ratios.
              </p>
            </>
          ),
        },
        {
          id: 'mantra-invariants-check',
          title: 'Design Check: Scented Widgets & Desert Fog Prevention',
          subtitle: 'Verify when to pick Overview+Detail vs. Focus+Context',
          tag: 'Concept Check',
          takeaway:
            'Scented widgets embed tiny distributions directly onto filter sliders so users know where interesting data lives before clicking.',
          visual: (
            <CheckQuestion
              scenario="An SRE dashboard displays 8 hours of P99 latency (28,800 one-second buckets) alongside a time-range slider. Engineers must compare the exact slope of two incident spikes 3 hours apart."
              prompt="Which exploratory pattern best preserves slope accuracy while preventing users from getting lost in empty windows?"
              options={[
                {
                  id: 'a',
                  label: 'A single 1D Cartesian fisheye lens centered on the cursor',
                  detail: 'Non-linear magnification warps the x-axis time scale and distorts slopes.',
                },
                {
                  id: 'b',
                  label: 'Pure semantic zoom without an overview minimap',
                  detail: 'Causes desert fog when zoomed in: users lose awareness of the other spike.',
                },
                {
                  id: 'c',
                  label: 'Overview+Detail with a scented minimap slider showing the full 8-hour silhouette',
                  detail: 'Keeps linear time scales in the detail pane while anchoring global context.',
                },
                {
                  id: 'd',
                  label: 'A modal popup table showing all 28,800 rows on page load',
                  detail: 'Violates Overview First and forces sequential scanning instead of visual pattern detection.',
                },
              ]}
              correctId="c"
              explanation="Overview+Detail with a scented minimap gives an immediate global silhouette (showing both spikes 3 hours apart) and keeps the zoomed detail pane strictly linear so incident slopes can be compared accurately."
            />
          ),
          notes: (
            <p>
              <strong>Scented widgets</strong> (Willett et al., 2007) embed tiny sparklines or
              histograms directly inside range sliders and checkboxes. That tiny &ldquo;information
              scent&rdquo; prevents blind zooming into empty regions.
            </p>
          ),
        },
      ],
    },
    {
      id: 'linked-brushing-crossfilter',
      number: '5.1.2',
      title: 'Linked Brushing, Cross-Filtering & Latency Budgets',
      depth: 'mechanism',
      summary:
        'How brushing works across coordinated multiple views, why the 100ms perceptual threshold dictates index design, and hands-on linked brushing.',
      terms: [
        'Linked Brushing',
        'Cross-Filtering',
        'Coordinated Multiple Views',
        'Selection Bitmask',
        '100ms Latency Budget',
      ],
      slides: [
        {
          id: 'brushing-vocab',
          title: 'Coordinated Multiple Views: Brushing vs. Cross-Filtering',
          subtitle: 'Connecting separate charts through a single shared selection state',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Linked brushing highlights matching subsets across charts; cross-filtering recomputes each view’s aggregates from all other views’ predicates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Multi-Dimensional Dilemma:</strong> A single scatter plot can only
                  show 2–3 attributes cleanly (X, Y, Color). When debugging production incidents, you
                  need latency by endpoint, error rate over time, and region breakdown
                  simultaneously. How do separate charts answer &ldquo;which regions caused this
                  scatter cluster?&rdquo;
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Linked Brushing (Highlight)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Selecting a region in View A highlights the <strong>same underlying rows</strong>{' '}
                      in View B while keeping unselected context visible as faded ghost marks
                      (part-to-whole comparison).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Cross-Filtering (Exclude Self)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      View A&apos;s predicate filters Views B and C, while View A itself only sees
                      predicates from B and C—so View A never collapses to zero while you drag its
                      own brush!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Card &amp; Robertson Perceptual Latency Thresholds</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>&le; 100 ms:</strong> Direct manipulation feels instantaneous and fluid.{' '}
                    <strong>100 ms – 1,000 ms:</strong> User notices lag; exploration rate drops.{' '}
                    <strong>&gt; 1,000 ms:</strong> Broken flow; users abandon exploratory
                    hypotheses (Liu &amp; Heer, 2014).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep the subtle distinction between <strong>linked brushing</strong> and{' '}
                <strong>cross-filtering</strong> crystal clear:
              </p>
              <ul>
                <li>
                  In <strong>linked brushing</strong>, unselected items typically stay on-screen at
                  low opacity (ghost bars or gray dots) so you immediately see{' '}
                  <em>what fraction</em> of a category belongs to your selection.
                </li>
                <li>
                  In <strong>cross-filtering</strong> (popularized by Square&apos;s Crossfilter.js
                  and modern DuckDB/Mosaic dashboards), each dimension applies its filter to{' '}
                  <em>every other</em> chart, excluding itself, so you can see unselected bins in
                  the active chart and widen your brush smoothly.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'brushing-pipeline-diagram',
          title: 'Inside a Reactive Cross-Filter Pipeline',
          subtitle: 'From pointer drag to 1-bit row mask to part-to-whole repaint under 100 ms',
          tag: 'Pipeline Diagram',
          takeaway:
            'Storing per-dimension sorted arrays and a 1-bit-per-row active mask avoids O(N) full-table scans on every mousemove.',
          visual: <LinkedBrushingCrossfilterSvg />,
          notes: (
            <>
              <p>
                Follow the three stages from left to right:
              </p>
              <ol>
                <li>
                  <strong>View 1 (Brush Source):</strong> A pointer drag emits an interval predicate{' '}
                  <code>x in [40, 85] AND y in [60, 140]</code>—never raw DOM element IDs.
                </li>
                <li>
                  <strong>Shared Selection Store:</strong> Instead of copying arrays of JSON objects
                  on every 16 ms pointer tick, a cross-filter engine maintains a compact{' '}
                  <strong>typed-array bitmask</strong> (one bit per row, or 1 byte per row with
                  multi-dimension masks where bit <code>k</code> marks whether dimension{' '}
                  <code>k</code> passes).
                </li>
                <li>
                  <strong>View 2 (Reactive Consumer):</strong> Re-aggregates only the changed range
                  and draws the active green bar <em>in front of</em> the faded background bar so
                  the user sees both absolute count and share of total.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'brushing-worked-bitmask',
          title: 'Worked Example: Multi-Dimension Bitmask Cross-Filtering',
          subtitle: 'How 1 byte per row computes both View A and View B in one pass',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Setting bit k = 1 when row i fails filter k lets View k test (mask[i] & ~bit_k) === 0 in a single CPU bitwise AND.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tiny 4-Row Table &amp; Two Active Filters</div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Active filters: <strong>Dim 0 (RPS &ge; 50, bit 0x01)</strong> and{' '}
                  <strong>Dim 1 (P99 &ge; 100 ms, bit 0x02)</strong>. Convention:{' '}
                  <code>bit = 1</code> means row is <em>filtered out</em> by that dimension.
                </p>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.79rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.35rem' }}>Row</th>
                        <th style={{ padding: '0.35rem' }}>RPS</th>
                        <th style={{ padding: '0.35rem' }}>P99</th>
                        <th style={{ padding: '0.35rem' }}>Fail Dim0 (0x01)</th>
                        <th style={{ padding: '0.35rem' }}>Fail Dim1 (0x02)</th>
                        <th style={{ padding: '0.35rem' }}>mask[i]</th>
                      </tr>
                    </thead>
                    <tbody className="mono">
                      <tr>
                        <td style={{ padding: '0.35rem' }}>r0</td>
                        <td style={{ padding: '0.35rem' }}>30</td>
                        <td style={{ padding: '0.35rem' }}>45</td>
                        <td style={{ padding: '0.35rem' }}>1</td>
                        <td style={{ padding: '0.35rem' }}>1</td>
                        <td style={{ padding: '0.35rem' }}>0b11 (3)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.35rem' }}>r1</td>
                        <td style={{ padding: '0.35rem' }}>65</td>
                        <td style={{ padding: '0.35rem' }}>80</td>
                        <td style={{ padding: '0.35rem' }}>0</td>
                        <td style={{ padding: '0.35rem' }}>1</td>
                        <td style={{ padding: '0.35rem' }}>0b10 (2)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.35rem' }}>r2</td>
                        <td style={{ padding: '0.35rem' }}>40</td>
                        <td style={{ padding: '0.35rem' }}>140</td>
                        <td style={{ padding: '0.35rem' }}>1</td>
                        <td style={{ padding: '0.35rem' }}>0</td>
                        <td style={{ padding: '0.35rem' }}>0b01 (1)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.35rem' }}>r3</td>
                        <td style={{ padding: '0.35rem' }}>88</td>
                        <td style={{ padding: '0.35rem' }}>190</td>
                        <td style={{ padding: '0.35rem' }}>0</td>
                        <td style={{ padding: '0.35rem' }}>0</td>
                        <td style={{ padding: '0.35rem' }}>0b00 (0)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Query for Dim 0 Chart (RPS)</div>
                    <MathFormula tex="\text{pass}_0(i) \iff (\text{mask}[i] \;\mathbin{\&}\; \sim\text{0x01}) = 0" display />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Ignores Dim 0&apos;s own bit! Passes <strong>r2</strong> (RPS=40) and{' '}
                      <strong>r3</strong> (RPS=88), so RPS histogram still shows the full distribution
                      for high-P99 rows.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Query for Global Table (All Filters)</div>
                    <MathFormula tex="\text{pass}_{\text{all}}(i) \iff \text{mask}[i] = 0" display />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Only <strong>r3</strong> has <code>mask[3] = 0b00</code>. When the RPS slider
                      moves by &Delta; rows, only those &Delta; rows toggle bit <code>0x01</code>!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <MetricChart
                  title="Interaction Latency Budget Breakdown (100k rows, Crossfilter Bitmask)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Binary search brush endpoints',
                      sublabel: 'O(log N) on sorted index',
                      value: 0.2,
                      displayValue: '0.2 ms',
                      tone: 'ok',
                    },
                    {
                      label: 'Incremental bitmask + bin delta',
                      sublabel: 'Only newly crossed rows',
                      value: 4.5,
                      displayValue: '4.5 ms',
                      tone: 'accent',
                    },
                    {
                      label: 'Canvas / SVG bar repaint',
                      sublabel: '32 aggregated bars',
                      value: 3.1,
                      displayValue: '3.1 ms',
                      tone: 'teal',
                    },
                    {
                      label: 'Perceptual Limit (Fluid UI)',
                      sublabel: 'Liu & Heer threshold',
                      value: 100,
                      displayValue: '100.0 ms',
                      tone: 'warn',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This bitmask trick is why <code>Crossfilter</code> handles hundreds of thousands of
                rows smoothly in single-threaded JavaScript:
              </p>
              <ul>
                <li>
                  Each dimension pre-sorts row indices once on load. When the user drags a brush by
                  5 pixels, only the small slice of rows between the old and new brush endpoints has
                  to flip its bit in <code>mask[i]</code> and add/subtract <code>1</code> from the
                  linked histograms.
                </li>
                <li>
                  The total update takes ~8 ms—well under the 16.6 ms (60 FPS) and 100 ms perceptual
                  thresholds.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'brushing-lab-and-check',
          title: 'Interactive Lab & Synthesis Check: Linked Brushing',
          subtitle: 'Experiment with live cross-filtering before answering the checkpoint',
          tag: 'Lab & Check',
          takeaway:
            'Always design linked charts so a brush updates a shared selection signal rather than mutating raw data arrays.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <LinkedBrushingVegaA11yLab />
              <CheckQuestion
                scenario="In a 3-chart Crossfilter dashboard (Time Series, Endpoint Bars, Region Map), dragging a time range on the Time Series causes the Time Series itself to hide all bars outside the brush, making it impossible to widen the brush afterward."
                prompt="What engineering bug caused the Time Series to erase its own unselected bars?"
                options={[
                  {
                    id: 'a',
                    label: 'The brush did not debounce pointermove events at 60 FPS',
                    detail: 'Debouncing affects latency, not which rows are filtered out.',
                  },
                  {
                    id: 'b',
                    label: 'The Time Series chart aggregated using mask[i] === 0 instead of masking out its own filter bit',
                    detail: 'A cross-filtered chart must exclude its own dimension predicate when computing its own bars.',
                  },
                  {
                    id: 'c',
                    label: 'The scatter plot used Canvas instead of SVG',
                    detail: 'Rendering backend does not alter filter predicate semantics.',
                  },
                  {
                    id: 'd',
                    label: 'Object constancy keys were missing from the bar chart',
                    detail: 'Missing keys break animation continuity, not cross-filter inclusion.',
                  },
                ]}
                correctId="b"
                explanation="In cross-filtering, View k must ignore its own dimension bit (testing (mask[i] & ~bit_k) === 0) so unselected context remains visible for widening or moving the brush."
              />
            </div>
          ),
          notes: (
            <p>
              Try switching to the <strong>Linked Brushing &amp; D3/Vega</strong> tab in the lab
              above and dragging the RPS min/max sliders: notice how View B keeps the gray total
              track visible behind the colored active bar—preserving part-to-whole context!
            </p>
          ),
        },
      ],
    },
  ],
};
