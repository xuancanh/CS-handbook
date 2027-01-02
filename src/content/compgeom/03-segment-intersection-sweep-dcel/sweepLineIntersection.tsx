import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function SweepLineInvariantSvg() {
  return (
    <svg
      viewBox="0 0 760 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Horizontal sweep line moving downward across segments showing the ordered status tree T and adjacent neighbor invariant"
    >
      <rect x="16" y="14" width="728" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Bentley–Ottmann Sweep Line: Adjacent Neighbors in Status Tree T
      </text>
      {/* Already-swept region tint */}
      <rect x="26" y="48" width="468" height="84" fill="var(--ok-soft)" opacity="0.45" />
      {/* Segments */}
      <line x1="88" y1="60" x2="218" y2="205" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="252" y1="58" x2="112" y2="202" stroke="var(--purple)" strokeWidth="2.8" />
      <line x1="340" y1="66" x2="432" y2="195" stroke="var(--teal)" strokeWidth="2.8" />
      {/* Sweep line */}
      <line x1="26" y1="132" x2="494" y2="132" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="6 3" />
      <text x="36" y="124" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">sweep line ℓ (y = y₀)</text>
      {/* Intersection point slightly below sweep */}
      <circle cx="164" cy="147" r="6" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x="176" y="152" fontSize="10.5" fontWeight="700" fill="var(--warn)">p* (queued in Q!)</text>
      {/* Segment labels */}
      <text x="80" y="60" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">s₁</text>
      <text x="260" y="60" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">s₂</text>
      <text x="348" y="66" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">s₃</text>

      {/* Right sidebar box: Status Tree T */}
      <rect x="514" y="54" width="212" height="162" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="620" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Status Tree T at y = y₀</text>
      <rect x="534" y="90" width="172" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="620" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">[0] s₁  (x = 152)</text>
      <rect x="534" y="128" width="172" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="620" y="147" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">[1] s₂  (x = 180)</text>
      <rect x="534" y="166" width="172" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="620" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">[2] s₃  (x = 390)</text>
      {/* Text note */}
      <text x="260" y="218" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Right before p*, s₁ and s₂ MUST be adjacent in T — so testing only neighbors catches every crossing!
      </text>
    </svg>
  );
}

const BENTLEY_OTTMANN_PY = `def handle_event_point(p, Q, T):
    # Partition segments touching event point p:
    U = p.upper_segments           # start at p (upper endpoint)
    L = find_ending_at(T, p)       # end at p (lower endpoint)
    C = find_containing(T, p)      # pass strictly through p

    if len(U | L | C) > 1:
        report_intersection(p, U | L | C)

    # Remove L and C from status tree T (their relative order flips!)
    for s in (L | C):
        T.delete(s)

    # Re-insert U and C ordered just BELOW sweep line y = p.y - eps
    for s in (U | C):
        T.insert(s, key=x_just_below(s, p))

    if not (U | C):                # pure end-event: neighbors become adjacent!
        sl, sr = T.neighbors_around(p.x)
        find_new_event(sl, sr, p, Q)
    else:
        s_left, s_right = min_x(U | C), max_x(U | C)
        find_new_event(T.pred(s_left), s_left, p, Q)
        find_new_event(s_right, T.succ(s_right), p, Q)`;

export const sweepLineIntersectionTopic: Topic = {
  id: 'geom-03-sweep-line',
  number: '3.1',
  title: 'Shamos–Hoey & Bentley–Ottmann Sweep-Line Intersection',
  summary:
    'Escape the O(n²) all-pairs bottleneck using a top-down sweep line, balanced status BST, event priority queue, and exact degeneracy handling.',
  status: 'ready',
  sections: [
    {
      id: 'geom-03-s1-shamos-hoey',
      number: '3.1.1',
      title: 'Why Naive Fails & Shamos–Hoey Detection',
      depth: 'concept',
      summary:
        'Detect whether any two of n line segments intersect in O(n log n) time using the adjacent-neighbor invariant.',
      terms: ['Sweep Line', 'Event Queue Q', 'Status Structure T', 'Shamos–Hoey', 'Neighbor Invariant'],
      slides: [
        {
          id: 'geom-03-s1-1',
          title: 'The Map-Validation Problem & Sweep-Line Vocabulary',
          subtitle: 'Check whether 1,000,000 circuit traces or road segments cross — without checking 5×10¹¹ pairs!',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Two segments cannot cross until they first become immediate left/right neighbors on the sweep line.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.3rem' }}>
                  Motivating Problem: PCB Design Rules &amp; GIS Topology Checks
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Checking all <code>n(n−1)/2</code> pairs of segments takes <code>O(n²)</code> time — unusable for modern vector maps or silicon layouts. The <strong>sweep-line paradigm</strong> drags a virtual horizontal line <code>ℓ</code> from <code>y = +∞</code> to <code>y = −∞</code>, turning 2D crossing detection into a 1D dynamic sorted list!
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Event Queue Q</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Balanced BST (sorted top-to-bottom by <code>y</code>, ties left-to-right by <code>x</code>) holding points where the status order changes.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Status Structure T</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Balanced BST storing ONLY segments currently crossing line <code>ℓ</code>, ordered left-to-right by their <code>x</code>-intercept.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Output Size k</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The number of true intersection points (<code>0 ≤ k ≤ n²</code>). Reporting runs in <strong>O((n+k) log n)</strong>!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Shamos–Hoey Detection Theorem (1976)">
                  To merely ask <em>"does ANY intersection exist?"</em>, stop immediately on the first hit! Because at most <code>2n</code> endpoint events are processed, detection takes strictly <strong>O(n log n)</strong> time and <strong>O(n)</strong> space.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how intuitive the physical metaphor is: slide a ruler downward across a sheet of paper with drawn line segments. The segments currently touching the ruler edge appear in a clean left-to-right order (stored in <strong>Status Structure T</strong>).
              </p>
              <p>
                That order can only ever change at three kinds of <strong>event points</strong>: when a segment starts (upper endpoint), ends (lower endpoint), or crosses another segment!
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s1-2',
          title: 'Visualizing the Adjacent-Neighbor Invariant',
          subtitle: 'Why skipping non-adjacent segment pairs never misses an intersection.',
          tag: 'Visual Mental Model',
          visual: <SweepLineInvariantSvg />,
          notes: (
            <>
              <p>
                Look at segments <code>s₁</code> (blue) and <code>s₃</code> (teal) in the diagram. We do <em>not</em> test whether <code>s₁</code> intersects <code>s₃</code> directly right now! Why?
              </p>
              <p>
                Because <code>s₂</code> sits strictly between them. By continuity (the Intermediate Value Theorem), before <code>s₁</code> could ever touch <code>s₃</code>, the sweep line would first witness <code>s₁</code> crossing <code>s₂</code> — swapping them so <code>s₁</code> and <code>s₃</code> become adjacent neighbors!
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s1-3',
          title: 'Hand-Worked Example: Tracing Shamos–Hoey on 3 Segments',
          subtitle: 'Segments s₁:(0,10)→(4,2), s₂:(5,9)→(1,1), s₃:(8,8)→(9,3).',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Shamos–Hoey Event Processing Trace"
              columns={['Structure', 'State', 'Action']}
              steps={[
                {
                  label: 'Event 1: Upper(s₁) at (0,10)',
                  summary: 'Insert s₁ into T. No neighbors to test.',
                  status: 'normal',
                  state: { Q_next: '(5,9)', T_order: '[s₁]', Check: 'none' },
                },
                {
                  label: 'Event 2: Upper(s₂) at (5,9)',
                  summary: 'Insert s₂ right of s₁. Test new adjacent pair (s₁, s₂) → CROSSES at (2.75, 4.5)!',
                  status: 'fault',
                  state: { Q_next: '(8,8)', T_order: '[s₁, s₂]', Check: 's₁ ∩ s₂ = (2.75, 4.5)!' },
                },
                {
                  label: 'Shamos–Hoey Verdict',
                  summary: 'Intersection detected! Return TRUE immediately in 2 events — never even touching s₃!',
                  status: 'ok',
                  state: { Q_next: 'ABORTED', T_order: '[s₁, s₂]', Check: 'HAS_CROSSING = true' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Shamos–Hoey checks only <strong>at most 2 neighbor pairs per event</strong>:
              </p>
              <ul>
                <li>On an <strong>Upper endpoint</strong> (insert <code>s</code>): test <code>(pred(s), s)</code> and <code>(s, succ(s))</code>.</li>
                <li>On a <strong>Lower endpoint</strong> (delete <code>s</code>): <code>pred(s)</code> and <code>succ(s)</code> become newly adjacent — test <code>(pred(s), succ(s))</code>!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-03-s1-4',
          title: 'Quick Check: Shamos–Hoey Invariant',
          subtitle: 'Verify when two segments get tested during a sweep.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="In Shamos–Hoey detection, when a segment s is DELETED at its lower endpoint, which new pair of segments must be tested for intersection?"
              options={[
                { id: 'a', label: 'The predecessor and successor of s in status tree T immediately before deletion', detail: 'Deleting s makes those two segments newly adjacent!' },
                { id: 'b', label: 'Every remaining segment in status tree T', detail: 'Would degrade runtime to O(n²).' },
                { id: 'c', label: 'Only s and the leftmost segment in T', detail: 's is ending and no longer exists below the sweep line.' },
                { id: 'd', label: 'No test is required on deletions', detail: 'Deleting a blocking segment can expose a crossing between its left and right neighbors!' },
              ]}
              correctId="a"
              explanation="When s terminates between pred(s) and succ(s), those two segments suddenly become adjacent neighbors in T and may intersect further down — so Shamos–Hoey tests (pred(s), succ(s))."
            />
          ),
          notes: (
            <>
              <p>
                Forgetting the deletion neighbor test is the #1 bug when students implement Shamos–Hoey from memory!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-03-s2-bentley-ottmann',
      number: '3.1.2',
      title: 'Bentley–Ottmann Reporting & Degenerate Overlaps',
      depth: 'mechanism',
      summary:
        'Report all k intersections in O((n+k) log n) time, handle horizontal/collinear/multi-way events, and prevent float64 tree corruption.',
      terms: ['Bentley–Ottmann', 'U(p) / L(p) / C(p)', 'Horizontal Tie-Break', 'Multi-Way Intersection', 'BST Corruption'],
      slides: [
        {
          id: 'geom-03-s2-1',
          title: 'Walking Through Bentley–Ottmann handle_event_point()',
          subtitle: 'Handles arbitrary multi-way intersections cleanly via U(p), L(p), and C(p) sets.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Degeneracy-Aware Bentley–Ottmann Event Handler"
              filename="sweep_line.py"
              language="python"
              code={BENTLEY_OTTMANN_PY}
              steps={[
                {
                  title: 'Classify all segments touching p',
                  lines: [3, 4, 5, 7, 8],
                  explanation: 'U = starting at p, L = ending at p, C = passing through p. Whenever ≥ 2 segments meet at p, report p as an intersection!',
                  tag: 'U / L / C',
                },
                {
                  title: 'Remove ending & crossing segments',
                  lines: [11, 12],
                  explanation: 'Segments in L disappear below p; segments in C reverse their left-to-right order strictly after passing through p.',
                  tag: 'Delete',
                },
                {
                  title: 'Re-insert U ∪ C just below p',
                  lines: [15, 16],
                  explanation: 'Order segments by their slope just below p (horizontal segments go RIGHTMOST, tying left-to-right!).',
                  tag: 'Re-insert',
                },
                {
                  title: 'Test newly adjacent boundary pairs',
                  lines: [18, 19, 20, 22, 23, 24],
                  explanation: 'Only the outermost segments in U ∪ C form new neighbor pairs with T.pred and T.succ. Each event does O(|U∪L∪C| log n) work!',
                  tag: 'Adjacent',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how Berg et al. (<em>Computational Geometry: Algorithms and Applications</em>, Ch. 2) formulate Bentley–Ottmann: instead of blindly swapping two intersecting segments (which breaks when 3+ lines cross at one point!), they <strong>delete <code>L ∪ C</code></strong> and <strong>re-insert <code>U ∪ C</code></strong> ordered immediately below <code>p</code>.
              </p>
              <p>
                Because every segment-event pair is bounded by the total number of event-segment incidences <code>O(n + k)</code>, the total runtime is <strong>O((n + k) log n)</strong>! Note that when <code>k = Θ(n²)</code>, a naive loop is actually faster due to smaller constants — whereas Balaban (1995) improved output-sensitive reporting to optimal <code>O(n log n + k)</code>!
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s2-2',
          title: 'The Four Horsemen of Sweep-Line Degeneracies',
          subtitle: 'Real GIS and CAD drawings are full of vertical edges, horizontal edges, T-junctions, and overlapping walls.',
          tag: 'Edge Cases',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1. Horizontal Segments</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Have constant <code>y</code> — both endpoints tie on the sweep line! Solution: define event order top-to-bottom (larger <code>y</code> first), breaking ties <strong>left-to-right (smaller <code>x</code> first)</strong>. Effectively tilts the sweep line infinitesimally clockwise.
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">2. Vertical Segments</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Never compute <code>1/slope</code>! Compare segment order at <code>y_sweep</code> strictly using <code>orient2d</code> against the query point — zero division by zero.
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">3. Collinear Overlaps</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Two overlapping collinear edges yield <em>infinitely many</em> intersection points! Pre-merge overlapping collinear segments into maximal spans (or emit overlap endpoints as events).
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">4. Finite-Precision BST Corruption</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  If you compute intersection coordinates in <code>float64</code> and re-query the BST, rounding can place segment <code>s₂</code> <em>left</em> of <code>s₁</code> when it should be <em>right</em> — crashing <code>T.delete()</code> with &quot;element not found&quot;!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Never materialize rounded intersection coordinates inside the sweep status tree comparator!</strong> Instead, represent an intersection event symbolically as the pair <code>(segA, segB)</code> and compare its exact height/x-order using exact arithmetic (rationals or Shewchuk/IndirectPredicates) — the core idea behind CGAL&apos;s <code>Surface_sweep_2</code>!
              </p>
            </>
          ),
        },
        {
          id: 'geom-03-s2-3',
          title: 'Quick Check: Sweep-Line Failure Modes',
          subtitle: 'Diagnose why a float64 Bentley–Ottmann implementation crashes on T.delete(s).',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Your Bentley–Ottmann sweep line uses IEEE 754 float64 to compute intersection coordinates p* = (x*, y*) and orders status BST T by naive x_at_y(s, y*). In production on a dense road map, T.delete(s) occasionally throws 'KeyNotFound'. Why?"
              options={[
                { id: 'a', label: 'The red-black tree needs to be a splay tree', detail: 'Tree balancing strategy does not affect comparator consistency.' },
                { id: 'b', label: 'Road maps always have more than k = n² intersections', detail: 'Impossible for n segments.' },
                { id: 'c', label: 'Horizontal segments cannot be stored in a BST', detail: 'They can using lexicographic (y desc, x asc) ordering.' },
                { id: 'd', label: 'Floating-point rounding swaps the relative order of two segments in T, violating BST search invariants', detail: 'Searching for s walks down the wrong branch and fails to find it!' },
              ]}
              correctId="d"
              explanation="When rounded float64 intersection coordinates distort the left-to-right comparator, T is no longer strictly sorted. Subsequent deletions traverse the wrong subtree branch and fail with KeyNotFound — solved only by exact predicate comparators or Snap Rounding."
            />
          ),
          notes: (
            <>
              <p>
                This exact bug motivated decades of research into exact geometric kernels (CGAL, LEDA) and integer-snapped sweep engines (Clipper2, iOverlay, GEOS OverlayNG).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
