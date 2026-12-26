import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { ShortestPathAstarLab } from './labs/ShortestPathAstarLab';

function DijkstraVsAstarWavefrontSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Dijkstra circular unguided search wavefront versus A-star elliptical goal-directed search wavefront toward target t"
    >
      <defs>
        <marker id="algo05-ast-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo05-ast-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Dijkstra Circular Wavefront */}
      <rect x="10" y="8" width="402" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Dijkstra (h = 0): Isotropic Circular Wavefront
      </text>
      <text x="26" y="47" fontSize="9.8" fill="var(--text-muted)">
        Explores equally in every direction until radius reaches target t
      </text>

      <circle cx="154" cy="116" r="62" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="154" cy="116" r="38" fill="none" stroke="var(--accent)" strokeWidth="1.1" strokeOpacity="0.6" />
      <rect x="136" y="102" width="36" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="154" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>

      <rect x="330" y="102" width="40" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="350" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        t
      </text>
      <line x1="172" y1="115" x2="328" y2="115" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#algo05-ast-acc)" />
      <text x="264" y="105" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        g(v) only
      </text>

      <rect x="26" y="176" width="370" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="211" y="195" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Settles O(pi * r^2) area nodes — wastes work away from t
      </text>

      {/* Right: A* Elliptical Goal-Directed Search */}
      <rect x="428" y="8" width="402" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="30" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. A-Star (A*) Search: f(v) = g(v) + h(v) Focuses Beam
      </text>
      <text x="444" y="47" fontSize="9.8" fill="var(--text-muted)">
        Lower-bound estimate h(v) steers priority queue toward t
      </text>

      <ellipse cx="628" cy="115" rx="164" ry="38" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="470" y="102" width="38" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="489" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>

      <rect x="600" y="102" width="46" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="623" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        v
      </text>

      <rect x="742" y="102" width="40" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="762" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        t
      </text>

      <line x1="508" y1="115" x2="598" y2="115" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#algo05-ast-ok)" />
      <text x="553" y="105" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        g(v)
      </text>
      <line x1="646" y1="115" x2="740" y2="115" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#algo05-ast-ok)" />
      <text x="693" y="105" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        h(v) &lt;= delta(v,t)
      </text>

      <rect x="444" y="176" width="370" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="195" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Expands only vertices with f(v) = g(v) + h(v) &lt;= delta(s, t)
      </text>
    </svg>
  );
}

function ContractionHierarchiesSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Contraction Hierarchies offline node contraction inserting a shortcut only when witness search finds no cheaper alternative path"
    >
      <defs>
        <marker id="algo05-ch-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo05-ch-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="algo05-ch-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Offline Contraction & Witness Search */}
      <rect x="10" y="8" width="402" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        A. Offline Contraction of Low-Rank Node v
      </text>
      <text x="26" y="47" fontSize="9.8" fill="var(--text-muted)">
        Add shortcut (u, w) only if witness search finds no path &lt;= 2 + 3
      </text>

      <rect x="34" y="96" width="66" height="40" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="67" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u (r=3)
      </text>

      <rect x="174" y="126" width="76" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="212" y="144" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        v (r=1)
      </text>
      <text x="212" y="159" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        contracted
      </text>

      <rect x="320" y="96" width="68" height="40" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="354" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        w (r=4)
      </text>

      <line x1="100" y1="124" x2="172" y2="144" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#algo05-ch-acc)" />
      <text x="132" y="150" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +2
      </text>
      <line x1="250" y1="144" x2="318" y2="124" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#algo05-ch-acc)" />
      <text x="288" y="150" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +3
      </text>

      <path d="M 100 106 Q 210 56, 318 106" fill="none" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#algo05-ch-pur)" />
      <rect x="148" y="64" width="124" height="20" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="210" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        shortcut (u, w) = 5
      </text>

      <rect x="26" y="178" width="370" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="211" y="198" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Order by Edge Diff = shortcuts_added - edges_removed
      </text>

      {/* Right Panel: Bidirectional Upward Search */}
      <rect x="428" y="8" width="402" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="30" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Online Query: Upward Forward &amp; Backward Meet at Apex
      </text>
      <text x="444" y="47" fontSize="9.8" fill="var(--text-muted)">
        Both searches follow strictly increasing rank(next) &gt; rank(curr)
      </text>

      <rect x="446" y="128" width="64" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="478" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s (r=2)
      </text>

      <rect x="578" y="64" width="102" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="629" y="87" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        apex v* (r=9)
      </text>

      <rect x="748" y="128" width="64" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="780" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        t (r=2)
      </text>

      <line x1="510" y1="138" x2="576" y2="90" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo05-ch-ok)" />
      <text x="530" y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        up_fwd
      </text>

      <line x1="748" y1="138" x2="682" y2="90" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo05-ch-ok)" />
      <text x="728" y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        up_bwd
      </text>

      <rect x="444" y="178" width="370" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="198" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        min_v (d_fwd[v] + d_bwd[v]) settles in ~400 hops on 24M nodes!
      </text>
    </svg>
  );
}

export const astarAndContractionHierarchiesTopic: Topic = {
  id: 'astar-and-contraction-hierarchies',
  number: '6.2',
  title: 'Heuristic Search (A*) & Contraction Hierarchies',
  summary:
    'Goal-directed A-star (A*) search with admissible vs. consistent heuristics, reduced-cost equivalence to Dijkstra, offline Contraction Hierarchies (CH) with witness-search shortcuts, Customizable Route Planning (CRP), and the interactive routing tracer.',
  status: 'ready',
  sections: [
    {
      id: 'astar-admissible-and-consistent',
      number: '6.2.1',
      title: 'A* Search: Admissible vs. Consistent Heuristics',
      depth: 'mechanism',
      summary:
        'Focus Dijkstra toward the target using f(v) = g(v) + h(v), prove why consistency prevents re-expansions via non-negative reduced costs, and diagnose inconsistent-heuristic traps.',
      prerequisites: ['Section 6.1.2 (Dijkstra)', 'Section 6.1.3 (Potential Reweighting)'],
      terms: ['A* Search', 'Admissible Heuristic', 'Consistent (Monotone) Heuristic', 'ALT Heuristics'],
      slides: [
        {
          id: 'astar-goal-directed-wavefront',
          title: 'Goal-Directed Search: A-Star (A*) Priority f(v) = g(v) + h(v)',
          subtitle: 'Shrinking Dijkstra’s isotropic search ball into a narrow beam steered by a lower-bound heuristic h(v)',
          tag: 'Mechanism · Heuristic Search',
          fragments: 2,
          takeaway:
            'A-star (A*) adds a target distance lower bound h(v) to exact prefix cost g(v), prioritizing vertices on promising s-to-t corridors without sacrificing optimality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DijkstraVsAstarWavefrontSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Exact Cost g(v) + Lower Bound h(v)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Whereas Dijkstra pops minimum <MathFormula tex="g(v) = d[v]" />,{' '}
                      <strong>A-star (A*)</strong> pops minimum <MathFormula tex="f(v) = g(v) + h(v)" />, estimating
                      total <MathFormula tex="s \to v \to t" /> cost. Setting <MathFormula tex="h(v) = 0" /> recovers
                      Dijkstra exactly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Admissible Metric &amp; ALT Landmark Bounds
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On grids and road maps, Euclidean distance divided by max road speed or Manhattan distance gives
                      instant bounds. On general weighted graphs, <strong>A*, Landmarks, and Triangle Inequality (ALT)</strong>{' '}
                      uses precomputed landmark distances{' '}
                      <MathFormula tex="h(v) = \max_L |\delta(L, t) - \delta(L, v)|" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In road routing, Euclidean distance divided by maximum highway speed is weak inside dense urban grids
                (because detours and low speed limits dominate), which is why Goldberg &amp; Harrelson introduced ALT
                landmarks—and why hierarchical preprocessing (Contraction Hierarchies) achieves orders-of-magnitude
                tighter speedups.
              </p>
            </>
          ),
          terms: ['A* Search', 'ALT Heuristics'],
          references: [
            {
              label: 'A Formal Basis for the Heuristic Determination of Minimum Cost Paths',
              authors: 'Hart, P. E., Nilsson, N. J., & Raphael, B.',
              venue: 'IEEE Transactions on Systems Science and Cybernetics, 4(2), pp. 100–107',
              year: 1968,
            },
          ],
        },
        {
          id: 'astar-admissible-vs-consistent',
          title: 'Admissibility vs. Consistency: Reduced Costs & Zero Re-Expansions',
          subtitle: 'Why consistency h(u) <= w(u, v) + h(v) turns A* into Dijkstra with non-negative reweighted edges',
          tag: 'Mechanism · Consistency Proof',
          takeaway:
            'Consistency guarantees non-negative reduced weights w_h = w(u, v) + h(v) - h(u) >= 0, making A* mathematically identical to Dijkstra and guaranteeing zero node re-expansions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Why Consistency Implies Admissibility and Single-Pop Optimality"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Admissibility Definition (Endpoint Optimality)',
                    tex: 'h(v) \\le \\delta(v, t) \\;\\forall v \\implies \\text{any suboptimal path to } t \\text{ has } f(t) > \\delta(s, t)',
                    note: 'While optimal path vertices lie in the priority queue, at least one prefix vertex u has f(u) = g(u) + h(u) <= delta(s, t), preventing suboptimal t from popping first.',
                  },
                  {
                    label: 'Consistency (Triangle Monotonicity) Definition',
                    tex: 'h(t) = 0, \\qquad h(u) \\le w(u, v) + h(v) \\quad \\forall (u, v) \\in E',
                    note: 'The heuristic cannot drop faster than the actual edge weight traversed; telescoping along a shortest path v ~> t proves h(v) <= delta(v, t) (admissible).',
                  },
                  {
                    label: 'Non-Negative Reduced Costs (Johnson Equivalence)',
                    tex: 'w_h(u, v) = w(u, v) + h(v) - h(u) \\ge 0',
                    note: 'Under potential pi(v) = -h(v), A* pops nodes in exact order of d_h[v] = g(v) + h(v) - h(s). Hence A* is literally Dijkstra on non-negative edges w_h!',
                  },
                  {
                    label: 'Monotone f-Values -> Zero Re-Expansions',
                    tex: 'f(v) = g(u) + w(u, v) + h(v) \\ge g(u) + h(u) = f(u)',
                    note: 'Because popped f-values never decrease, every vertex v popped from the priority queue already holds g(v) = delta(s, v) and never needs re-opening.',
                  },
                ]}
              />
              <Callout kind="pitfall" title="Inconsistent Heuristic Trap: Closed Sets Break Optimality">
                If <MathFormula tex="h" /> is admissible but <em>inconsistent</em> (common with learned neural heuristics
                or bidirectional lookups), an intermediate vertex <MathFormula tex="C" /> can pop prematurely with a
                suboptimal <MathFormula tex="g(C)" />. If a closed set blocks re-inserting <MathFormula tex="C" /> when a
                shorter prefix arrives later, A-star (A*) returns a suboptimal path! Only consistent heuristics allow a
                permanent closed set.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe the unifying mathematical thread across Chapter 6: Johnson&apos;s APSP reweighting uses{' '}
                <MathFormula tex="\hat{w}(u, v) = w(u, v) + h(u) - h(v) \ge 0" /> for source potentials, while A* with a
                consistent heuristic uses <MathFormula tex="w_h(u, v) = w(u, v) + h(v) - h(u) \ge 0" /> for target
                potentials—both guarantee Dijkstra settles every vertex on its very first pop!
              </p>
            </>
          ),
          terms: ['Admissible Heuristic', 'Consistent (Monotone) Heuristic'],
        },
        {
          id: 'check-astar-admissible-consistent',
          title: 'Diagnostic Check: Admissible vs. Consistent A* Heuristics',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.1',
          takeaway:
            'When h is admissible but inconsistent, target t never pops suboptimally if re-expansions are allowed, whereas blocking re-opens on intermediate nodes breaks optimality.',
          visual: (
            <CheckQuestion
              scenario="A warehouse robot runs A-star (A*) with a fast lookup heuristic h(v) that always satisfies h(v) <= delta(v, t) (admissible), but occasionally violates h(u) <= w(u, v) + h(v). The developer uses a permanent closed set that skips any neighbor already popped once."
              prompt="What bug can occur when skipping already-popped neighbors under an admissible-but-inconsistent heuristic?"
              options={[
                {
                  id: 'a',
                  label: 'Target t pops before the optimal path enters the priority queue',
                  detail: 'Admissibility alone cannot prevent t from having minimum f(t).',
                },
                {
                  id: 'b',
                  label: 'Priority f(v) becomes negative and causes an infinite cycle loop',
                  detail: 'Inconsistency breaks the triangle inequality on positive weights.',
                },
                {
                  id: 'c',
                  label: 'Reduced weights w_h remain non-negative, inflating heap size to O(V^2)',
                  detail: 'Every edge pushes duplicate keys even without re-opening nodes.',
                },
                {
                  id: 'd',
                  label: 'An intermediate node pops with suboptimal g(v) and refuses later improvement',
                  detail: 'Skipping re-insertion freezes a stale prefix and can return a suboptimal path.',
                },
              ]}
              correctId="d"
              explanation="Admissibility guarantees that if nodes can be re-opened on a shorter g(v), target t will only pop at optimal cost. However, inconsistency lets an intermediate node C pop early with suboptimal g(C). A permanent closed set that ignores a later shorter path into C freezes that stale prefix and can propagate a suboptimal cost to t."
            />
          ),
          notes: (
            <>
              <p>
                Notice that you can test this exact scenario live in Preset 3 of the interactive lab in the next section!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'contraction-hierarchies-and-sota-lab',
      number: '6.2.2',
      title: 'Contraction Hierarchies (CH), Interactive Routing Lab & SOTA Engines',
      depth: 'sota',
      summary:
        'Scale road-network routing to 24M+ intersections using Contraction Hierarchies (CH), compare static CH against Customizable Route Planning (CRP), trace all four algorithms in ShortestPathAstarLab, and complete the chapter check.',
      prerequisites: [
        'Section 6.1.2 (Dijkstra)',
        'Section 6.2.1 (A* Admissible vs. Consistent Heuristics)',
      ],
      terms: [
        'Contraction Hierarchies (CH)',
        'Witness Search',
        'Customizable Route Planning (CRP)',
        'Multi-Level Dijkstra (MLD)',
      ],
      slides: [
        {
          id: 'contraction-hierarchies-shortcuts',
          title: 'Contraction Hierarchies (CH): Node Ordering & Witness-Search Shortcuts',
          subtitle: 'Compressing continent-scale road networks offline so queries inspect ~400 vertices instead of millions',
          tag: 'SOTA · Contraction Hierarchies',
          fragments: 2,
          takeaway:
            'Contracting vertices in increasing importance order adds minimal shortcut edges verified by local witness searches, preserving all exact shortest-path distances.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ContractionHierarchiesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Local Witness Search (Why Shortcuts Stay Sparse)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When contracting <MathFormula tex="v" />, for each incoming <MathFormula tex="(u, v)" /> and
                      outgoing <MathFormula tex="(v, w)" /> pair, a tiny bounded Dijkstra from <MathFormula tex="u" />{' '}
                      excluding <MathFormula tex="v" /> checks if any witness path has cost{' '}
                      <MathFormula tex="\le w(u, v) + w(v, w)" />. Only if none exists is shortcut{' '}
                      <MathFormula tex="(u, w)" /> inserted!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Dynamic Ordering by Edge Difference
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Contraction Hierarchies (CH)</strong> greedily contracts vertices with the smallest{' '}
                      <em>Edge Difference</em> (shortcuts added minus incident edges removed), naturally ranking dead
                      ends and residential streets low while pushing highway junctions to the top of the hierarchy.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Real road networks are nearly planar and strongly hierarchical (residential roads feed arterials, which
                feed freeways). Because almost all candidate <MathFormula tex="(u, v, w)" /> triples are already matched
                by local alternative routes or lie on degree-2 chains, contracting 24 million road nodes in Western
                Europe roughly doubles edge count rather than causing quadratic blowup!
              </p>
            </>
          ),
          terms: ['Contraction Hierarchies (CH)', 'Witness Search'],
          references: [
            {
              label: 'Contraction Hierarchies: Faster and Simpler Hierarchical Routing in Road Networks',
              authors: 'Geisberger, R., Sanders, P., Schultes, D., & Delling, D.',
              venue: 'Workshop on Experimental Algorithms (WEA), LNCS 5038, Springer, pp. 319–333',
              year: 2008,
            },
          ],
        },
        {
          id: 'ch-bidirectional-and-sota-crp',
          title: 'Bidirectional Upward Search & Production Engines (OSRM, CRP / MLD)',
          subtitle: 'Sub-millisecond static Contraction Hierarchies (CH) vs. live-traffic Customizable Route Planning (CRP)',
          tag: 'SOTA · Production Routing',
          takeaway:
            'Bidirectional upward search meets at an apex node in ~0.1 ms on static road graphs, while Customizable Route Planning (CRP) / Multi-Level Dijkstra (MLD) enables second-scale traffic updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Continent-Scale Road Graph (~24M Nodes): Representative Query Work & Latency"
                defaultScale="log"
                items={[
                  {
                    label: 'Unidirectional Dijkstra',
                    sublabel: 'Explores ~10,000,000 nodes across the full network',
                    value: 1200,
                    displayValue: '~1,200 ms',
                    tone: 'danger',
                  },
                  {
                    label: 'A* + ALT Landmarks',
                    sublabel: 'A*, Landmarks, and Triangle Inequality (~200,000 nodes)',
                    value: 55,
                    displayValue: '~55 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'Customizable Route Planning (CRP) / Multi-Level Dijkstra (MLD)',
                    sublabel: 'Partitioned overlay shortcuts (~3,000 nodes; fast traffic updates)',
                    value: 1.5,
                    displayValue: '~1.5 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'Contraction Hierarchies (CH)',
                    sublabel: 'Upward forward + backward search (~400 nodes settled)',
                    value: 0.12,
                    displayValue: '~0.12 ms',
                    tone: 'ok',
                  },
                ]}
                footnote="Representative continent-scale benchmarks (Geisberger et al., 2008; Delling et al., 2017): CH achieves ~10,000x speedup over plain Dijkstra by settling only a few hundred upward vertices."
              />
              <Callout kind="research" title="Static Contraction Hierarchies (CH) vs. Live-Traffic CRP / MLD">
                In <strong>Contraction Hierarchies (CH)</strong>, forward search from <MathFormula tex="s" /> and
                backward search from <MathFormula tex="t" /> relax only edges climbing in vertex rank, meeting at an apex{' '}
                <MathFormula tex="v^*" /> minimizing <MathFormula tex="d_\uparrow(s, v) + d_\downarrow(v, t)" /> before
                recursively unpacking shortcuts. Because changing edge weights invalidates witness checks, engines like{' '}
                <strong>Open Source Routing Machine (OSRM)</strong> offer both CH (fastest static queries) and{' '}
                <strong>Customizable Route Planning (CRP) / Multi-Level Dijkstra (MLD)</strong>, whose metric-independent
                graph partitions refresh live traffic weights in under a second!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an important correctness rule in online CH queries: you cannot stop the moment forward and
                backward searches first touch a common node <MathFormula tex="v" />—that first meeting could be a
                suboptimal detour. Both directions only stall/stop expanding once their minimum priority-queue key
                exceeds the best total distance <MathFormula tex="\mu = \min_x (d_\uparrow[x] + d_\downarrow[x])" />{' '}
                seen so far!
              </p>
            </>
          ),
          terms: ['Customizable Route Planning (CRP)', 'Multi-Level Dijkstra (MLD)'],
          references: [
            {
              label: 'Customizable Route Planning in Road Networks',
              authors: 'Delling, D., Goldberg, A. V., Pajor, T., & Werneck, R. F.',
              venue: 'Transportation Science, 51(2), pp. 566–591',
              year: 2017,
            },
          ],
        },
        {
          id: 'shortest-path-astar-lab-slide',
          title: 'Interactive Lab: Dijkstra, A* Heuristic & Contraction Hierarchy Tracer',
          subtitle: 'Predict the outcome at Step 0, then trace negative-edge failure, A* re-expansion, and CH shortcuts',
          tag: 'Interactive Lab · Routing & A*',
          takeaway:
            'Greedy single-pop settling works iff edge weights (or A* reduced costs w_h) are >= 0; Contraction Hierarchies prune valleys completely via upward-only shortcuts.',
          visual: <ShortestPathAstarLab />,
          notes: (
            <>
              <p>
                Step through all four scenarios starting at Step 0 (Predict first, then advance):
              </p>
              <ol>
                <li>
                  <strong>Dijkstra Neg-Edge:</strong> Watch <code>A</code> freeze at <code>d=4</code> before{' '}
                  <code>B -&gt; A (-3)</code> arrives, locking <code>d[T] = 6</code> instead of optimal <code>4</code>.
                </li>
                <li>
                  <strong>A* Consistent:</strong> Watch <code>f(B) = 5 + 1 = 6</code> beat <code>f(A) = 2 + 5 = 7</code>{' '}
                  so <code>T</code> settles without ever expanding <code>A</code>.
                </li>
                <li>
                  <strong>A* Inconsistent:</strong> Watch <code>C</code> pop early at <code>g=5</code> before{' '}
                  <code>B -&gt; C</code> discovers <code>g=4</code>, forcing re-opening.
                </li>
                <li>
                  <strong>Contraction Hierarchy:</strong> Watch forward and backward upward searches bypass rank-1
                  valley node <code>V</code> and meet at apex <code>M</code> via shortcut <code>S -&gt; M</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-contraction-hierarchies-sota',
          title: 'Diagnostic Check: Contraction Hierarchies & Upward Bidirectional Search',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.2',
          takeaway:
            'Any shortest path in a contracted graph decomposes into an upward path to a highest-rank apex v* followed by a downward path, both found by climbing ranks from s and t.',
          visual: (
            <CheckQuestion
              scenario="A continent-scale routing service preprocesses a road graph with Contraction Hierarchies (CH) by ranking every vertex from 1 to N and inserting witness-verified shortcuts. During a query from s to t, the forward search and backward search touch an intermediate vertex x with candidate sum 42 minutes, while the forward queue top key is 18 and the backward queue top key is 15."
              prompt="Why must the Contraction Hierarchies (CH) query continue expanding instead of returning 42 immediately—and why does climbing ranks never miss the optimal path?"
              options={[
                {
                  id: 'a',
                  label: 'Witness searches omit degree-2 highways, so downward edges must check valleys',
                  detail: 'Downward edges recover paths lost whenever edge differences turn positive.',
                },
                {
                  id: 'b',
                  label: 'A better apex v* with lower sum may still lie ahead; the true apex has highest rank',
                  detail: 'Stopping requires min keys >= best sum, and shortcuts preserve upward-downward paths.',
                },
                {
                  id: 'c',
                  label: 'Admissible heuristics require re-opening x until the backward queue empties',
                  detail: 'Inconsistent CH shortcuts force O(V) re-relaxations after the first meeting.',
                },
                {
                  id: 'd',
                  label: 'Edge weights change live during query, requiring Customizable Route Planning',
                  detail: 'Without MLD partitioning, the first meeting underestimates congested freeways.',
                },
              ]}
              correctId="b"
              explanation="Every shortest path in the original graph corresponds to an up-then-down path in the Contraction Hierarchies (CH) graph whose apex v* is its highest-ranked vertex—so forward upward search from s and backward upward search from t are guaranteed to meet at v*. However, the first vertex where both searches overlap need not be the minimum-sum apex: expansion can stop only once a search's minimum priority-queue key exceeds the best candidate sum mu."
            />
          ),
          notes: (
            <>
              <p>
                With Chapter 6 complete, you now hold the full shortest-path progression: from unweighted and 0–1 deque
                BFS in <MathFormula tex="O(V + E)" />, through cache-tuned Dijkstra and Bellman–Ford/Johnson potentials,
                to goal-directed A* and sub-millisecond Contraction Hierarchies!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
