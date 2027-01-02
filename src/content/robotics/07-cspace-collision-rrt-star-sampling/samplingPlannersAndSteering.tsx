import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { CspaceRrtStarPlanningLab } from './labs/CspaceRrtStarPlanningLab';

function PlannerComparisonSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of PRM roadmap, RRT single-query tree, and RRT-Connect bidirectional trees"
    >
      {/* PRM */}
      <rect x={16} y={16} width={230} height={202} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={131} y={38} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        PRM (Multi-Query Roadmap)
      </text>
      <rect x={108} y={76} width={44} height={74} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      {[
        [48, 70], [88, 60], [176, 62], [212, 86], [56, 152], [90, 178], [178, 172], [210, 148], [62, 112], [192, 118],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.5} fill="var(--accent)" />
      ))}
      <path d="M48,70 L88,60 L176,62 L212,86 M48,70 L62,112 L56,152 L90,178 L178,172 L210,148 L192,118 L212,86 M62,112 L88,60 M176,62 L192,118" fill="none" stroke="var(--accent)" strokeOpacity="0.48" strokeWidth="1.4" />
      <text x={131} y={198} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Build graph once → run A* fast per query
      </text>

      {/* RRT */}
      <rect x={275} y={16} width={230} height={202} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={390} y={38} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        RRT (Single-Query Tree)
      </text>
      <rect x={368} y={76} width={44} height={74} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <path d="M312,170 L338,144 L348,110 L358,64 L406,58 L442,74 L468,78 M338,144 L318,108 M348,110 L328,74 M338,144 L356,174 L408,180 M442,74 L458,112 L434,148" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeOpacity="0.72" />
      <circle cx={312} cy={170} r={5} fill="var(--ok)" />
      <circle cx={468} cy={78} r={5} fill="var(--purple)" />
      <text x={390} y={198} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Voronoi-biased random growth from start
      </text>

      {/* RRT-Connect */}
      <rect x={534} y={16} width={230} height={202} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={649} y={38} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        RRT-Connect (Bidirectional)
      </text>
      <rect x={627} y={76} width={44} height={74} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      {/* Start tree */}
      <path d="M570,170 L592,140 L602,102 L614,66 L648,60 M592,140 L578,106 M592,140 L612,170" fill="none" stroke="var(--accent)" strokeWidth="2" />
      {/* Goal tree */}
      <path d="M726,78 L704,64 L648,60 M704,64 L718,116 L694,142" fill="none" stroke="var(--purple)" strokeWidth="2" />
      <circle cx={648} cy={60} r={5} fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <circle cx={570} cy={170} r={5} fill="var(--ok)" />
      <circle cx={726} cy={78} r={5} fill="var(--purple)" />
      <text x={649} y={198} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Two greedy trees meet in the middle!
      </text>
    </svg>
  );
}

function DubinsReedsSheppSvg() {
  return (
    <svg
      viewBox="0 0 780 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Dubins forward-only turning arc path versus Reeds-Shepp forward-and-reverse cusp path for a car-like robot"
    >
      {/* Dubins */}
      <rect x={16} y={16} width={360} height={196} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={196} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Dubins Car (Forward Only — 6 Words: CSC, CCC)
      </text>
      {/* Left turn circle */}
      <circle cx={102} cy={112} r={42} fill="none" stroke="var(--accent)" strokeDasharray="4 3" strokeOpacity="0.45" />
      {/* Right turn circle */}
      <circle cx={292} cy={128} r={42} fill="none" stroke="var(--purple)" strokeDasharray="4 3" strokeOpacity="0.45" />
      {/* L-S-R path */}
      <path d="M 102 154 A 42 42 0 0 0 138 92 L 260 102 A 42 42 0 0 1 292 86" fill="none" stroke="var(--ok)" strokeWidth="3.2" />
      <text x={102} y={170} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        L (R_min)
      </text>
      <text x={198} y={90} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        S (tangent)
      </text>
      <text x={292} y={76} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        R (R_min)
      </text>
      <text x={196} y={196} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Shortest path uses max-turn arcs (R_min) + straight tangents
      </text>

      {/* Reeds-Shepp */}
      <rect x={404} y={16} width={360} height={196} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={584} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Reeds–Shepp (Forward + Reverse — 48 Words)
      </text>
      {/* Parking slot */}
      <rect x={548} y={120} width={76} height={46} fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x={586} y={147} textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
        Bay
      </text>
      {/* Forward leg */}
      <path d="M 456 84 Q 528 74 568 104" fill="none" stroke="var(--ok)" strokeWidth="3" />
      {/* Reverse leg */}
      <path d="M 568 104 Q 586 120 586 143" fill="none" stroke="var(--warn)" strokeWidth="3" strokeDasharray="6 3" />
      <circle cx={568} cy={104} r={5.5} fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x={568} y={92} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Cusp (Gear Shift)
      </text>
      <text x={496} y={70} fontSize="10" fill="var(--ok)" fontWeight="700">
        Fwd (+)
      </text>
      <text x={615} y={124} fontSize="10" fill="var(--warn)" fontWeight="700">
        Rev (−)
      </text>
      <text x={584} y={196} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Handles 3-point turns &amp; parallel parking inside tight bays
      </text>
    </svg>
  );
}

export const samplingPlannersAndSteeringTopic: Topic = {
  id: 'sampling-planners-and-steering',
  number: '7.2',
  title: 'Sampling Planners & Nonholonomic Steering',
  summary:
    'Escape the curse of dimensionality with PRM, RRT, RRT-Connect, RRT*, and BIT*, steer car-like robots with Dubins and Reeds-Shepp curves, and test everything live in an interactive 2D C-space lab.',
  status: 'ready',
  sections: [
    {
      id: 'sec-prm-rrt-star',
      number: '7.2.1',
      title: 'PRM, RRT, RRT-Connect, and RRT* / BIT* Optimality',
      depth: 'mechanism',
      summary:
        'Why grid A* explodes exponentially in high DOF, how random trees beat the curse of dimensionality, and how rewiring achieves asymptotic optimality.',
      terms: ['PRM', 'RRT', 'Voronoi Bias', 'RRT-Connect', 'RRT*', 'Rewiring', 'BIT*'],
      slides: [
        {
          id: 's7-3-primer',
          title: 'Why Grid A* Dies in 7-DOF — Enter Sampling Planners',
          subtitle: '100 bins per axis × 7 joints = 10¹⁴ cells (more RAM than Earth has)',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Curse of Dimensionality</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  Discretizing a 7-DOF arm with just 50 ticks per joint creates <MathFormula tex="50^7 = 7.8 \times 10^{11}" /> grid
                  cells — impossible to store or search with A*. <strong>Sampling-based planners</strong> never build the grid:
                  they probe random points in <MathFormula tex="\mathcal{C}_{\text{free}}" /> and wire safe edges directly.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Probabilistic Completeness</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      If a path exists, the chance a planner finds it approaches <strong>100%</strong> as samples <MathFormula tex="n \to \infty" />.
                      (Note: it cannot easily <em>prove</em> no path exists!)
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Asymptotic Optimality</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Plain RRT stops with a jagged, suboptimal path. <strong>RRT*</strong> and <strong>BIT*</strong> keep rewiring
                      nearby edges so path length converges to the true global optimum <MathFormula tex="c^*" /> as <MathFormula tex="n \to \infty" />.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Voronoi Bias</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      When RRT picks a random sample <MathFormula tex="q_{\text{rand}}" /> and pulls the <em>nearest</em> tree node
                      toward it, nodes bordering huge empty space have the largest Voronoi cells — so the tree automatically stretches
                      into unexplored territory!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Informed Ellipsoid (BIT*)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Once a path of length <MathFormula tex="c_{\text{best}}" /> is found, no shorter path can ever visit points
                      outside the ellipse where <MathFormula tex="d(s,x)+d(x,g) \le c_{\text{best}}" />. Sample only inside it!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of sampling planners as dropping pins onto a map in the dark. You don&apos;t need to know the exact
              shape of every obstacle — you only need a fast black-box function <code>is_free(q)</code> (from Section 7.1.2)
              and a steering function to test straight-line segments between two pins.
            </p>
          ),
        },
        {
          id: 's7-3-diagram',
          title: 'PRM vs. RRT vs. RRT-Connect Architecture',
          subtitle: 'Choosing multi-query roadmaps vs. bidirectional single-query trees',
          tag: 'Mechanism',
          visual: <PlannerComparisonSvg />,
          notes: (
            <>
              <ul>
                <li>
                  <strong>PRM (Probabilistic Roadmap):</strong> Best when the obstacles are <em>static</em> (e.g., a factory
                  workcell bolted to the floor) and the arm executes thousands of different pick-and-place queries. Pay the
                  roadmap cost once offline; answer each online query in milliseconds with Dijkstra/A*.
                </li>
                <li>
                  <strong>RRT:</strong> Single-query tree grown from <MathFormula tex="q_{\text{start}}" /> with a small
                  <strong>goal bias</strong> (typically 5–10% chance of setting <MathFormula tex="q_{\text{rand}} = q_{\text{goal}}" />).
                </li>
                <li>
                  <strong>RRT-Connect (MoveIt&apos;s default workhorse!):</strong> Grows one tree from start and one from goal,
                  greedily marching them toward each other on every iteration. Often <strong>10×–50× faster</strong> than basic
                  RRT on 6–7 DOF manipulators because it handles &ldquo;bug traps&rdquo; around the goal effortlessly.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 's7-3-worked',
          title: 'Worked Example: One RRT* ChooseParent & Rewire Step by Hand',
          subtitle: 'How rewiring straightens a zigzag corner into an optimal shortcut',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Initial Tree (Goal Radius r = 4.0)</div>
                <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55 }}>
                  Start <strong>S = (0, 0)</strong> (cost 0). Node <strong>A = (0, 3)</strong> has parent S (cost <strong>3.0</strong>).
                  Node <strong>B = (2, 3)</strong> has parent A (cost <MathFormula tex="3 + 2 = \mathbf{5.0}" />).
                  Now a new sample arrives at <strong>N = (2, 1)</strong>.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 1: ChooseBestParent(N)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Check neighbors within <MathFormula tex="r=4" />:
                    <br />• Via S: <MathFormula tex="0 + \sqrt{2^2+1^2} = \mathbf{2.24}" /> ✓
                    <br />• Via A: <MathFormula tex="3 + \sqrt{2^2+(-2)^2} = 5.83" />
                    <br />• Via B: <MathFormula tex="5 + 2 = 7.00" />
                    <br /><strong>Pick parent = S, cost(N) = 2.24.</strong>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 2: Rewire Neighbors via N</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Try routing existing neighbor <strong>B</strong> through <strong>N</strong>:
                    <br />• New cost(B) = <MathFormula tex="2.24 + d(N, B) = 2.24 + 2.0 = \mathbf{4.24}" />
                    <br />• Old cost(B) = <MathFormula tex="5.00" />
                    <br /><strong style={{ color: 'var(--ok)' }}>4.24 &lt; 5.00 ⇒ Rewire B.parent = N!</strong>
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how RRT* does <strong>two</strong> local checks on every inserted node <MathFormula tex="N" />: first,
              pick the lowest-cost parent for <MathFormula tex="N" /> itself; second, check if any neighbor <MathFormula tex="B" />{' '}
              becomes cheaper by switching its parent to <MathFormula tex="N" /> (and recursively update B&apos;s subtree costs!).
              That local edge swap shrinks the path from 5.00 down to 4.24 without discarding the tree.
            </p>
          ),
        },
        {
          id: 's7-3-derivation',
          title: 'Asymptotic Optimality Radius & Informed BIT*',
          subtitle: 'Why shrinking the rewiring ball too fast kills optimality',
          tag: 'Theory',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Karaman–Frazzoli RRT* Rewiring Radius"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Dimension-dependent scaling ball',
                    tex: 'r_n = \\min\\!\\left(\\gamma_{\\text{RRT*}}\\left(\\frac{\\log n}{n}\\right)^{1/d},\\; \\eta\\right)',
                    note: 'n = nodes in tree, d = C-space DOF, η = max step size, γ = volume constant ≥ 2(1 + 1/d)^(1/d)·(μ(C_free)/ζ_d)^(1/d).',
                  },
                  {
                    label: 'Why (log n / n)^(1/d) is critical',
                    tex: '\\text{Expected neighbors in } B(q, r_n) \\propto n \\cdot r_n^d \\propto \\log n',
                    note: 'Each new vertex connects to O(log n) neighbors — enough to stay almost surely optimal, sparse enough to keep per-iteration cost logarithmic!',
                  },
                  {
                    label: 'Informed sampling ellipsoid (Informed RRT* / BIT*)',
                    tex: '\\mathcal{X}_f = \\{ x \\in \\mathcal{C} \\mid \\|x - q_s\\|_2 + \\|q_g - x\\|_2 \\le c_{\\text{best}} \\}',
                    note: 'c_best = current best solution cost. As soon as a solution is found, BIT* treats planning like A* on an implicit batch graph restricted strictly to X_f.',
                  },
                ]}
              />
              <MetricChart
                title="Typical Relative Convergence Effort (7-DOF Arm Shelf Scene)"
                defaultScale="log"
                items={[
                  { label: 'RRT-Connect (first feasible)', sublabel: 'Suboptimal path, needs shortcutting', value: 18, displayValue: '~18 ms', tone: 'ok' },
                  { label: 'RRT* (to 1.1× optimal)', sublabel: 'Uniform sampling, heavy rewire', value: 1400, displayValue: '~1.4 s', tone: 'warn' },
                  { label: 'BIT* (to 1.1× optimal)', sublabel: 'Batch informed + lazy collision', value: 180, displayValue: '~180 ms', tone: 'accent' },
                  { label: 'Naive 7-DOF Grid A*', sublabel: '50 bins/axis (memory infeasible)', value: 99999, displayValue: 'OOM (>TB)', tone: 'danger' },
                ]}
                footnote="Illustrative relative orders of magnitude on CPU OMPL planners for 7-DOF manipulators; exact wall time depends heavily on collision mesh complexity."
              />
            </div>
          ),
          notes: (
            <p>
              If you hardcode a tiny constant rewiring radius <MathFormula tex="r" />, RRT* loses asymptotic optimality in
              unlucky spots; if you keep <MathFormula tex="r" /> huge, every iteration checks <MathFormula tex="O(n)" /> edges
              and stalls. Scaling <MathFormula tex="r_n \propto (\log n / n)^{1/d}" /> hits the exact theoretical sweet spot.
              In practice, <strong>BIT*</strong> and <strong>AIT*</strong> dominate optimality benchmarks because they combine
              informed ellipsoids with <em>lazy edge evaluation</em> (only calling FCL on edges that could actually improve the path).
            </p>
          ),
        },
        {
          id: 's7-3-check',
          title: 'Concept Check: RRT-Connect vs. RRT* vs. BIT*',
          subtitle: 'Pick the right planner for your latency and optimality constraints',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your 7-DOF bin-picking arm must find ANY collision-free path within 40 ms (then you smooth it with 20 ms of shortcutting/TrajOpt). Obstacles move every cycle so PRM roadmaps go stale. Which planner fits best?"
              options={[
                { id: 'a', label: 'Exact 7D Grid A*', detail: 'Guarantees global optimality on a 1° grid.' },
                { id: 'b', label: 'Uniform RRT*', detail: 'Rewires the entire space until convergence.' },
                { id: 'c', label: 'RRT-Connect + Shortcutter', detail: 'Bidirectional greedy growth finds feasible paths in tens of ms.' },
                { id: 'd', label: 'Offline PRM', detail: 'Precomputes a static graph once at startup.' },
              ]}
              correctId="c"
              explanation="When obstacles change every cycle, static PRM roadmaps are invalidated immediately. Exact 7D A* explodes combinatorially, and uniform RRT* spends too long rewiring before finding a crisp path. RRT-Connect finds feasible paths rapidly, then shortcutting or local TrajOpt cleans up the jaggedness."
            />
          ),
          notes: (
            <p>
              Remember the classic industry two-stage combo: <strong>global sampling planner (RRT-Connect) → local smoother / trajectory optimizer (Chapter 8)</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-dubins-reeds-shepp-lab',
      number: '7.2.2',
      title: 'Dubins–Reeds–Shepp Steering, SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Steer cars and wheeled robots under minimum turning-radius constraints, examine 2024–2026 GPU/SIMD collision breakthroughs, and experiment with C-space inflation and RRT* rewiring.',
      terms: ['Nonholonomic Constraint', 'Dubins Path', 'Reeds–Shepp Path', 'Cusp', 'cuRobo', 'VAMP', 'Shortcutting'],
      slides: [
        {
          id: 's7-4-primer',
          title: 'Why Straight-Line Edges Break Ackermann Cars',
          subtitle: 'Nonholonomic robots cannot slide sideways into a parking spot',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Nonholonomic Constraint</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  A car with wheelbase <MathFormula tex="L" /> and max steering angle <MathFormula tex="\delta_{\max}" /> obeys{' '}
                  <MathFormula tex="\dot{y}\cos\theta - \dot{x}\sin\theta = 0" /> (no sideways wheel slip). Connecting two
                  RRT nodes with a straight Euclidean line asks the car to crab-walk!
                </p>
              </div>
              <Fragment index={1}>
                <DubinsReedsSheppSvg />
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked Radius Calculation (Compact Autonomous Vehicle)</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    Wheelbase <MathFormula tex="L = 2.8\text{ m}" />, max front-wheel steer <MathFormula tex="\delta_{\max} = 30^\circ" /> (<MathFormula tex="\tan 30^\circ \approx 0.577" />):
                    {' '}<MathFormula tex="R_{\min} = \frac{L}{\tan\delta_{\max}} = \frac{2.8}{0.577} \approx \mathbf{4.85\text{ m}}" />.
                    Every RRT edge between <MathFormula tex="(x_1,y_1,\theta_1)" /> and <MathFormula tex="(x_2,y_2,\theta_2)" /> must be a
                    Dubins or Reeds–Shepp curve with radius <MathFormula tex="\ge 4.85\text{ m}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Replace the straight-line steering function inside RRT/Hybrid-A* with <strong>Dubins curves</strong> (forward-only,
                6 optimal families: LSL, RSR, LSR, RSL, RLR, LRL) or <strong>Reeds–Shepp curves</strong> (forward + reverse,
                48 optimal families allowing gear-shift cusps).
              </p>
              <p>
                <strong>Production trick:</strong> In Reeds–Shepp, each gear reversal (cusp) wears brakes and feels jerky to
                passengers, so autonomous parking stacks add a <em>reverse penalty</em> and a <em>direction-change cost</em>
                directly into the RRT*/Hybrid-A* edge cost.
              </p>
            </>
          ),
        },
        {
          id: 's7-4-sota',
          title: '2024–2026 SOTA & Staff Production Triage',
          subtitle: 'From millisecond CPU FCL checks to microsecond SIMD & GPU planning',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>VAMP (SIMD CPU Bitmask Planning)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Packs sphere-swept link collisions into AVX2/NEON SIMD lanes, validating an entire RRT-Connect edge
                    in <strong>sub-microseconds</strong> and solving 7-DOF planning problems in <strong>&lt; 1 ms</strong> on a single CPU core.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>NVIDIA cuRobo (GPU Batched Planning)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Runs hundreds of parallel IK seeds, graph search, and trajectory optimization batches simultaneously on GPU
                    using signed-distance ESDF grids — cutting cycle times from 500 ms to ~20–30 ms.
                  </p>
                </div>
              </div>
              <Callout kind="production" title="Staff Triage Checklist When RRT* Fails in the Field">
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                  <li><strong>Start state in collision:</strong> Sensor noise slightly clips the robot mesh into a bin wall → planner returns empty instantly. Add a small collision-free backoff step or check exact penetrating pair logs first.</li>
                  <li><strong>Missing joint wrap-around:</strong> Verify continuous joints use angular geodesic distance, not raw Euclidean difference.</li>
                  <li><strong>Discretization too coarse:</strong> An edge length of 0.4 rad checked at 2 points skips straight through thin cables. Enforce max workspace sweep per check (e.g. 2 cm).</li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              The biggest planning speedup of 2024–2026 did <em>not</em> come from inventing a new random tree algorithm — it
              came from <strong>re-architecting collision checking for SIMD and GPUs</strong>! When edge checks drop from
              50 μs (FCL mesh BVH) to 50 ns (SIMD sphere approximations), classic RRT-Connect + shortcutting becomes fast
              enough to replan inside dynamic human environments at 50+ Hz.
            </p>
          ),
        },
        {
          id: 's7-4-lab',
          title: 'Interactive Lab: C-Space Inflation & RRT* Explorer',
          subtitle: 'Compare RRT, RRT-Connect, and RRT* rewiring across narrow passages',
          tag: 'Lab',
          visual: <CspaceRrtStarPlanningLab />,
          notes: (
            <>
              <p>
                <strong>Try these 3 experiments:</strong>
              </p>
              <ol>
                <li>
                  Raise <strong>Robot disk radius r</strong> from <code>14 px</code> to <code>24 px</code>. Watch the red
                  Minkowski-inflated walls pinch the gaps shut until the planner exhausts its budget!
                </li>
                <li>
                  Switch between <strong>RRT</strong>, <strong>RRT-Connect</strong>, and <strong>RRT*</strong> with the same
                  seed. Compare node counts (<code>N</code>), collision checks (<code>Chk</code>), and path length (<code>L</code>).
                </li>
                <li>
                  Toggle <strong>Shortcut Smooth: ON</strong> on RRT-Connect and compare its final length against raw RRT* —
                  notice why production stacks almost always post-process sampling paths!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 's7-4-check',
          title: 'Concept Check: Nonholonomic Steering',
          subtitle: 'Verify the exact difference between Dubins and Reeds-Shepp paths',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which statement accurately distinguishes a Reeds-Shepp optimal steering curve from a Dubins optimal curve for a car with minimum turning radius R_min?"
              options={[
                { id: 'a', label: 'Reeds-Shepp ignores the minimum turning radius constraint', detail: 'Allows zero-radius spin-in-place maneuvers.' },
                { id: 'b', label: 'Dubins paths allow driving in reverse to cut corner length', detail: 'Uses cusps to tighten parallel parking.' },
                { id: 'c', label: 'Reeds-Shepp allows both forward and reverse motion with cusps', detail: 'Expands the optimal family from 6 Dubins words to 48 words.' },
                { id: 'd', label: 'Neither path family guarantees shortest-length optimality', detail: 'Both are heuristic splines only.' },
              ]}
              correctId="c"
              explanation="Both Dubins (forward-only, 6 optimal CSC/CCC families) and Reeds-Shepp (forward + reverse, 48 families) are mathematically proven length-optimal shortest paths for curvature-bounded cars with turning radius >= R_min."
            />
          ),
          notes: (
            <p>
              Next in <strong>Chapter 8</strong>: a feasible geometric path from RRT* or Reeds–Shepp still has jerky corners
              and no timestamps! We&apos;ll turn it into a smooth, dynamically feasible, time-optimal trajectory using splines,
              flatness, iLQR, TrajOpt, and TOPP-RA.
            </p>
          ),
        },
      ],
    },
  ],
};
