import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function BeachlineDiagramSvg() {
  return (
    <svg
      viewBox="0 0 760 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Fortune sweep-line beachline diagram with parabolic arcs, breakpoints tracing Voronoi edges, and directrix line"
    >
      <rect x="14" y="12" width="732" height="246" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      {/* Finished Voronoi edge above beachline */}
      <line x1="255" y1="30" x2="255" y2="144" stroke="var(--purple)" strokeWidth="2.1" />
      <text x="266" y="46" fontSize="10.5" fill="var(--purple)" fontWeight="700">traced Voronoi edge</text>
      <line x1="490" y1="30" x2="490" y2="132" stroke="var(--purple)" strokeWidth="2.1" />

      {/* Parabolic beachline arcs (3 arcs for sites p1, p2, p3) */}
      <path d="M 70 68 Q 180 185 255 144" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
      <path d="M 255 144 Q 372 204 490 132" fill="none" stroke="var(--ok)" strokeWidth="2.8" />
      <path d="M 490 132 Q 590 194 690 78" fill="none" stroke="var(--warn)" strokeWidth="2.8" />

      {/* Sites above sweep line */}
      <circle cx="195" cy="96" r="6" fill="var(--accent)" />
      <text x="195" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">p1</text>

      <circle cx="372" cy="116" r="6" fill="var(--ok)" />
      <text x="372" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">p2</text>

      <circle cx="570" cy="100" r="6" fill="var(--warn)" />
      <text x="570" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">p3</text>

      {/* Equidistant example from p2 to beachline and sweep line */}
      <line x1="372" y1="116" x2="372" y2="167" stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="372" y1="167" x2="372" y2="218" stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="380" y="148" fontSize="10" fill="var(--ok)">d</text>
      <text x="380" y="196" fontSize="10" fill="var(--ok)">d</text>

      {/* Breakpoints */}
      <circle cx="255" cy="144" r="5" fill="var(--purple)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="242" y="160" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--purple)">bp(p1, p2)</text>
      <circle cx="490" cy="132" r="5" fill="var(--purple)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="502" y="148" fontSize="10" fontWeight="700" fill="var(--purple)">bp(p2, p3)</text>

      {/* Sweep line L (directrix) */}
      <line x1="34" y1="218" x2="726" y2="218" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="7 4" />
      <text x="720" y="210" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--danger)">
        sweep line L: y = y_sweep (moves down ↓)
      </text>

      {/* Unseen site below sweep line */}
      <circle cx="420" cy="240" r="5" fill="var(--text-faint)" stroke="var(--text-secondary)" strokeWidth="1.2" />
      <text x="434" y="244" fontSize="10.5" fill="var(--text-muted)">unseen site p4 (future site event)</text>
    </svg>
  );
}

export const fortunesSweepLineTopic: Topic = {
  id: 'fortunes-sweep-line',
  number: '5.2',
  title: 'Voronoi Diagrams & Fortune Sweep-Line Algorithm',
  summary:
    'Partitioning space by nearest neighbor in O(n log n) time using the parabolic beachline, balanced binary trees, and event queues.',
  status: 'ready',
  sections: [
    {
      id: 'voronoi-and-beachline',
      number: '5.2.1',
      title: 'Voronoi Regions & The Beachline Invariant',
      depth: 'concept',
      summary: 'Why a naive horizontal sweep fails — and how a curved parabolic wave front makes Voronoi sweep-line possible.',
      terms: ['Voronoi cell', 'DCEL', 'Directrix', 'Beachline', 'Breakpoint', 'Site event', 'Circle event'],
      slides: [
        {
          id: 'voronoi-primer',
          title: 'What Is a Voronoi Diagram — and Why Does It Matter?',
          subtitle: 'Every cell owns the region closer to its site than to any other site in the plane',
          tag: 'Vocabulary Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Core Definitions</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Voronoi cell <MathFormula tex="V(p_i)" />:</strong> All points <MathFormula tex="q" /> closer to site <MathFormula tex="p_i" /> than to every other site <MathFormula tex="p_j" />. Always convex!
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Voronoi edge:</strong> Segment (or ray) of the perpendicular bisector equidistant from exactly two sites.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Voronoi vertex:</strong> Meeting point of 3+ edges — equidistant from 3+ sites (center of an empty circle!).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Planar complexity:</strong> By Euler&apos;s formula, <MathFormula tex="n \ge 3" /> sites have at most <MathFormula tex="2n - 5" /> vertices and <MathFormula tex="3n - 6" /> edges.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Why a Straight Sweep Line Fails</div>
                  <p style={{ margin: 0, fontSize: 13 }}>
                    A Voronoi cell for an unseen site <MathFormula tex="p_4" /> <em>below</em> the horizontal line <MathFormula tex="L" /> can extend <em>above</em> <MathFormula tex="L" />! So a straight line cannot finalize Voronoi geometry above it.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Fortune's Key Insight">
                  Only points strictly <strong>closer to some seen site than to the sweep line <MathFormula tex="L" /></strong> are safe from future unseen sites below <MathFormula tex="L" />. The boundary of that safe zone is a chain of parabolic arcs called the <strong>beachline</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of cell towers, emergency hospitals, or nearest-neighbor search in 2D: every site <MathFormula tex="p_i" /> claims a convex polygonal territory <MathFormula tex="V(p_i)" />.
              </p>
              <p>
                Because the boundary of a Voronoi diagram is a planar graph, its total size is only <MathFormula tex="O(n)" /> — linear! That means our goal is an <MathFormula tex="O(n \log n)" /> algorithm (matching the sorting lower bound). Naive half-plane intersection per site costs <MathFormula tex="O(n^2 \log n)" />.
              </p>
            </div>
          ),
          takeaway: 'A 2D Voronoi diagram has O(n) size, and the parabolic beachline fixes the lookahead problem of sweeping.',
        },
        {
          id: 'beachline-visual',
          title: 'Anatomy of the Parabolic Beachline',
          subtitle: 'Each site above the directrix casts one parabola; their intersections (breakpoints) literally draw the Voronoi edges',
          tag: 'Visual Diagram',
          visual: <BeachlineDiagramSvg />,
          notes: (
            <div>
              <p>
                Focus on the green site <MathFormula tex="p_2" /> and the dashed red sweep line <MathFormula tex="L" />. A <strong>parabola</strong> is the exact set of points equidistant from a focus (<MathFormula tex="p_2" />) and a directrix line (<MathFormula tex="L" />). Both dotted green segments have length <MathFormula tex="d" />.
              </p>
              <p>
                Now look at the purple breakpoint <MathFormula tex="\text{bp}(p_1, p_2)" /> where the blue and green arcs cross. Because it sits on both parabolas simultaneously, it is equidistant from <MathFormula tex="p_1" />, <MathFormula tex="p_2" />, AND line <MathFormula tex="L" />. As <MathFormula tex="L" /> moves downward, <MathFormula tex="\text{bp}(p_1, p_2)" /> traces the perpendicular bisector — i.e., the exact Voronoi edge between <MathFormula tex="p_1" /> and <MathFormula tex="p_2" />!
              </p>
            </div>
          ),
          takeaway: 'Breakpoints are equidistant from two adjacent sites, so sweeping L downward traces every Voronoi edge automatically.',
        },
        {
          id: 'fortune-worked-trace',
          title: 'Worked Sweep Trace: Three Sites & One Circle Event',
          subtitle: 'Track the beachline sequence, priority queue, and false-alarm deletion step by step',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Fortune Sweep Trace: p1=(2,8), p2=(6,7), p3=(4,5)"
              columns={['Structure', 'Current State', 'Geometric Meaning']}
              steps={[
                {
                  label: '1. Site event p1 (y=8)',
                  summary: 'First site initializes the beachline with a single degenerate vertical parabola.',
                  status: 'normal',
                  state: {
                    'Beachline BST': '[ p1 ]',
                    'Event Queue': 'site(p2, y=7), site(p3, y=5)',
                    'Voronoi Edges': '0 edges yet',
                  },
                },
                {
                  label: '2. Site event p2 (y=7)',
                  summary: 'New site p2 splits arc p1 into two pieces; two breakpoints trace bisector(p1,p2).',
                  status: 'normal',
                  state: {
                    'Beachline BST': '[ p1 | p2 | p1 ]',
                    'Event Queue': 'site(p3, y=5)',
                    'Voronoi Edges': '1 half-edge growing: (p1, p2)',
                  },
                },
                {
                  label: '3. Site event p3 (y=5)',
                  summary: 'p3 splits arc p2. Now consecutive triples (p1,p2,p3) and (p3,p2,p1) converge!',
                  status: 'normal',
                  state: {
                    'Beachline BST': '[ p1 | p2 | p3 | p2 | p1 ]',
                    'New Circle Event': 'C(p1,p2,p3): center=(4,6.5), r=2.5 -> bottom y=4.0',
                    'Event Queue': 'circle(y=4.0) for middle arcs',
                  },
                },
                {
                  label: '4. Circle event (y=4.0)',
                  summary: 'Middle arc shrinks to zero length! A Voronoi vertex is finalized at (4, 6.5).',
                  status: 'ok',
                  state: {
                    'Voronoi Vertex': 'v0 = (4, 6.5) equidistant from p1, p2, p3',
                    'Beachline BST': 'arc disappears -> [ p1 | p3 | p1 ] (wait: depends on triple)',
                    'Cleanup': 'Invalidate stale circle events referencing deleted arc',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice there are <strong>only two event types</strong> in the entire algorithm:
              </p>
              <ul>
                <li><strong>Site event</strong> (at <MathFormula tex="y = p_y" />): adds a new arc by splitting an existing one into 3 pieces (<MathFormula tex="+2" /> arcs total).</li>
                <li><strong>Circle event</strong> (at <MathFormula tex="y = c_y - r" />, the bottom of the circle through 3 consecutive arcs): removes the squeezed middle arc (<MathFormula tex="-1" /> arc total) and emits one Voronoi vertex at <MathFormula tex="(c_x, c_y)" />.</li>
              </ul>
              <p>
                Why can a circle event be a <em>false alarm</em>? Because another site might hit the beachline first and split one of the three arcs before the sweep reaches <MathFormula tex="c_y - r" />. We simply mark that pending event deleted!
              </p>
            </div>
          ),
          takeaway: 'Every arc appears only on a site event (+2 arcs) and disappears only on a circle event (-1 arc), bounding total events by O(n).',
        },
      ],
    },
    {
      id: 'fortune-complexity-internals',
      number: '5.2.2',
      title: 'O(n log n) Proof, Data Structures & Numerical Pitfalls',
      depth: 'internals',
      summary: 'Balanced BSTs for implicit breakpoints, priority-queue invalidation, and exact floating-point robustness.',
      terms: ['DCEL', 'Arc tree', 'False-alarm circle event', 'Horizontal co-y degeneracy'],
      slides: [
        {
          id: 'fortune-bounds-derivation',
          title: 'Proving O(n log n) Time and O(n) Space',
          subtitle: 'The beachline can have at most 2n - 1 arcs — even though sites appear multiple times as split arcs',
          tag: 'Complexity Proof',
          visual: (
            <Derivation
              title="Fortune Sweep-Line Event & Cost Analysis"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Maximum beachline size',
                  tex: '|\\text{arcs}| \\le 2n - 1',
                  note: 'First site creates 1 arc; each of the remaining (n - 1) site events splits 1 arc into 3 (net +2 arcs).',
                },
                {
                  label: 'Total site events',
                  tex: 'E_{\\text{site}} = n',
                  note: 'One priority-queue pop per input site.',
                },
                {
                  label: 'Total real + false-alarm circle events',
                  tex: 'E_{\\text{circle}} \\le 2n - 5 \\text{ real} + O(n) \\text{ false alarms}',
                  note: 'Each circle event destroys 1 arc (so real <= 2n-1), and each event checks at most 2 new triples.',
                },
                {
                  label: 'Cost per event with balanced BST + Heap',
                  tex: 'T(n) = O(n) \\times O(\\log n) = O(n \\log n),\\quad S(n) = O(n)',
                  note: 'Internal BST nodes store implicit breakpoint pairs (p_i, p_j) whose x-coordinate is computed on-the-fly from y_sweep!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                A subtle engineering trick: we <strong>never update</strong> breakpoint x-coordinates as the sweep line moves! Internal nodes of the beachline balanced BST store only the pair of site pointers <MathFormula tex="(p_i, p_j)" />. Whenever a search descends past that node at current sweep height <MathFormula tex="y_{\text{sweep}}" />, we solve the quadratic intersection of the two parabolas on the fly in <MathFormula tex="O(1)" /> time.
              </p>
            </div>
          ),
          takeaway: 'Storing implicit site pairs instead of moving coordinates keeps every sweep event strictly O(log n).',
        },
        {
          id: 'fortune-code',
          title: 'Core Circle-Event Detection in Python',
          subtitle: 'Check CCW convergence before computing the bottom of the circumcircle',
          tag: 'Implementation',
          visual: (
            <CodeWalkthrough
              title="Fortune Circle-Event Check (Convergence + Circumcenter)"
              filename="fortune_events.py"
              language="python"
              code={`def check_circle_event(left_arc, mid_arc, right_arc, y_sweep, heap):
    a, b, c = left_arc.site, mid_arc.site, right_arc.site
    # Diverging breakpoints never form a Voronoi vertex:
    cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)
    if cross >= 0:
        return  # Not a right turn => rays diverge!
    # Solve circumcircle (cx, cy, r) of a, b, c:
    cx, cy, r = circumcircle(a, b, c)
    y_event = cy - r
    if y_event <= y_sweep:
        ev = Event(y=y_event, kind="circle", arc=mid_arc, center=(cx, cy))
        mid_arc.circle_event = ev  # allows O(1) lazy invalidation
        heapq.heappush(heap, ev)`}
              steps={[
                {
                  title: 'Reject diverging breakpoints',
                  lines: [2, 5],
                  explanation: 'Two breakpoints only converge when sites (a, b, c) form a clockwise (negative cross product) turn in standard y-up coordinates.',
                  tag: 'Guard',
                },
                {
                  title: 'Compute event trigger y',
                  lines: [7, 9],
                  explanation: 'The sweep line triggers the vertex when it becomes tangent to the bottom of the circumcircle: y_event = cy - r.',
                  tag: 'Geometry',
                },
                {
                  title: 'Lazy invalidation pointer',
                  lines: [10, 12],
                  explanation: 'Attach ev directly to mid_arc so if a future site splits mid_arc, we simply flip ev.valid = False in O(1) instead of heap removal.',
                  tag: 'Heap Trick',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Real production libraries (like Boost.Polygon&apos;s integer Voronoi builder) use <strong>arbitrary-precision predicates</strong> inside the orientation and circle-comparison tests so two nearly cocircular sites never flip breakpoint order inside the BST and corrupt the tree invariant!
              </p>
              <Callout kind="pitfall" title="Production Degeneracy Trap">
                If two sites share the exact same top y-coordinate (for example, sites placed on a pixel grid), their parabolas have vertical walls and do not intersect smoothly. Always perturb tie-breaking deterministically by <MathFormula tex="(y, x)" /> or use Simulation of Simplicity (SoS).
              </Callout>
            </div>
          ),
          takeaway: 'Lazy event invalidation + exact convergence predicates prevent BST corruption on nearly cocircular inputs.',
        },
        {
          id: 'fortune-check',
          title: 'Concept Check: Beachline Events',
          subtitle: 'Check why false-alarm events never blow up the O(n log n) runtime',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="In Fortune's algorithm, what is a 'false-alarm' circle event and how is it handled efficiently?"
              options={[
                { id: 'a', label: 'A circle event whose center lies outside the bounding box; re-run the sweep line' },
                { id: 'b', label: 'Two sites have the same x-coordinate; merge their arcs into one' },
                { id: 'c', label: 'A pending arc triple is broken by a new site before y_event; mark the event invalid in O(1)' },
                { id: 'd', label: 'A Voronoi edge intersects another edge; flip both edges with Lawson flips' },
              ]}
              correctId="c"
              explanation="When a new site splits one of the three consecutive arcs involved in a scheduled circle event, those three arcs are no longer adjacent. Flipping a boolean valid = False flag on the stored event pointer avoids O(n) priority-queue deletion and preserves O(n log n) total runtime."
            />
          ),
          notes: (
            <div>
              <p>
                Lazy invalidation works cleanly because every arc insertion schedules at most two new circle events, so the heap size stays strictly <MathFormula tex="O(n)" />.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
