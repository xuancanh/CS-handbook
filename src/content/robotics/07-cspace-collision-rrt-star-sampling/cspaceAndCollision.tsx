import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function MinkowskiSumSvg() {
  return (
    <svg
      viewBox="0 0 780 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Minkowski sum expanding a workspace obstacle by a robot footprint to produce a configuration-space obstacle"
    >
      {/* Panel 1: Workspace */}
      <rect x={16} y={18} width={220} height={210} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={126} y={42} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        1. Workspace (Real World)
      </text>
      {/* Obstacle B */}
      <rect x={102} y={88} width={76} height={68} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x={140} y={126} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Obs B
      </text>
      {/* Robot A */}
      <circle cx={62} cy={176} r={20} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx={62} cy={176} r={3} fill="var(--accent)" />
      <text x={62} y={210} textAnchor="middle" fontSize="10.5" fill="var(--accent)">
        Robot A (r = 1)
      </text>

      {/* Plus symbol */}
      <text x={256} y={129} textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--text-muted)">
        ⊕
      </text>

      {/* Panel 2: Reflected Robot */}
      <rect x={276} y={18} width={220} height={210} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={386} y={42} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        2. Reflect Robot (−A)
      </text>
      <circle cx={386} cy={126} r={36} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="5 3" />
      <line x1={386} y1={126} x2={422} y2={126} stroke="var(--purple)" strokeWidth="1.8" />
      <text x={404} y={118} textAnchor="middle" fontSize="10" fill="var(--purple)" fontWeight="700">
        r
      </text>
      <circle cx={386} cy={126} r={3.5} fill="var(--purple)" />
      <text x={386} y={188} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Swap sign: −a ∈ −A
      </text>
      <text x={386} y={205} textAnchor="middle" fontSize="10" fill="var(--text-faint)">
        (Disk stays symmetric!)
      </text>

      {/* Equals symbol */}
      <text x={516} y={129} textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--text-muted)">
        =
      </text>

      {/* Panel 3: C-Space Obstacle */}
      <rect x={536} y={18} width={228} height={210} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={650} y={42} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        3. C-Space (Point Robot q)
      </text>
      {/* Inflated C_obs */}
      <rect x={592} y={68} width={116} height={108} rx={20} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <rect x={612} y={88} width={76} height={68} rx={4} fill="var(--danger)" fillOpacity="0.28" stroke="var(--danger)" strokeWidth="1.3" />
      <text x={650} y={126} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        C_obs = B ⊕ (−A)
      </text>
      {/* Safe point robot */}
      <circle cx={568} cy={186} r={4} fill="var(--ok)" />
      <text x={578} y={190} fontSize="10.5" fill="var(--ok)" fontWeight="700">
        q ∈ C_free
      </text>
      <line x1={572} y1={182} x2={592} y2={166} stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="3 2" />
    </svg>
  );
}

function JointSpaceTorusSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Mapping a 2-DOF planar robot arm and a circular workspace obstacle into a 2D joint-space torus C-space"
    >
      {/* Workspace arm */}
      <rect x={16} y={18} width={330} height={214} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={181} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Workspace (x, y) — 2-Link Arm
      </text>
      {/* Base */}
      <circle cx={140} cy={156} r={7} fill="var(--text)" />
      {/* Link 1 */}
      <line x1={140} y1={156} x2={212} y2={114} stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" />
      {/* Link 2 */}
      <line x1={212} y1={114} x2={278} y2={132} stroke="var(--teal)" strokeWidth="7" strokeLinecap="round" />
      <circle cx={212} cy={114} r={5} fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
      <circle cx={278} cy={132} r={5} fill="var(--ok)" />
      {/* Obstacle */}
      <circle cx={225} cy={176} r={24} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x={225} y={180} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Obs
      </text>
      <text x={160} y={138} fontSize="10.5" fontWeight="700" fill="var(--accent)">
        θ₁
      </text>
      <text x={232} y={110} fontSize="10.5" fontWeight="700" fill="var(--teal)">
        θ₂
      </text>
      <text x={181} y={214} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        One tiny circle in (x, y) bends into a curved island in (θ₁, θ₂)
      </text>

      {/* Mapping arrow */}
      <line x1={356} y1={125} x2={404} y2={125} stroke="var(--accent)" strokeWidth="2.5" />
      <polygon points="404,120 414,125 404,130" fill="var(--accent)" />
      <text x={385} y={114} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        FK(q)
      </text>

      {/* C-space torus grid */}
      <rect x={422} y={18} width={322} height={214} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={583} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        C-Space Torus T² = [−π, π) × [−π, π)
      </text>
      <rect x={470} y={56} width={226} height={144} fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Curved C_obs islands */}
      <path d="M 520 142 C 538 106, 588 94, 610 120 C 628 142, 594 176, 550 170 C 526 166, 514 156, 520 142 Z" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x={568} y={138} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        C_obs
      </text>
      {/* Wrap-around edge highlight */}
      <line x1={470} y1={56} x2={470} y2={200} stroke="var(--purple)" strokeWidth="2.5" strokeDasharray="4 3" />
      <line x1={696} y1={56} x2={696} y2={200} stroke="var(--purple)" strokeWidth="2.5" strokeDasharray="4 3" />
      {/* Wrap-around path */}
      <path d="M 498 112 L 470 112" stroke="var(--ok)" strokeWidth="2.6" />
      <path d="M 696 112 L 642 112" stroke="var(--ok)" strokeWidth="2.6" />
      <circle cx={498} cy={112} r={4.5} fill="var(--ok)" />
      <circle cx={642} cy={112} r={4.5} fill="var(--purple)" />
      <text x={583} y={218} textAnchor="middle" fontSize="10" fill="var(--purple)">
        −π and +π are stitched together — wrap-around shortest edge!
      </text>
    </svg>
  );
}

function GjkSimplexSvg() {
  return (
    <svg
      viewBox="0 0 780 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="GJK algorithm iteratively building a simplex inside the Minkowski difference A minus B to check whether it encloses the origin"
    >
      {/* Step 1: Point */}
      <rect x={16} y={18} width={230} height={206} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={131} y={40} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Iter 1: 0-Simplex (Point a)
      </text>
      <polygon points="62,135 112,78 194,95 178,176 92,182" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.2" />
      <circle cx={130} cy={130} r={4} fill="var(--danger)" />
      <text x={139} y={142} fontSize="9.5" fontWeight="700" fill="var(--danger)">
        O (0,0)
      </text>
      <circle cx={194} cy={95} r={5} fill="var(--teal)" />
      <text x={200} y={88} fontSize="10" fontWeight="700" fill="var(--teal)">
        a
      </text>
      <line x1={194} y1={95} x2={140} y2={125} stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x={131} y={208} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Search direction d = −a toward origin
      </text>

      {/* Step 2: Segment */}
      <rect x={275} y={18} width={230} height={206} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={390} y={40} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Iter 2: 1-Simplex (Edge a–b)
      </text>
      <polygon points="321,135 371,78 453,95 437,176 351,182" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.2" />
      <line x1={453} y1={95} x2={321} y2={135} stroke="var(--teal)" strokeWidth="2.8" />
      <circle cx={389} cy={130} r={4} fill="var(--danger)" />
      <text x={398} y={142} fontSize="9.5" fontWeight="700" fill="var(--danger)">
        O
      </text>
      <circle cx={453} cy={95} r={5} fill="var(--teal)" />
      <circle cx={321} cy={135} r={5} fill="var(--teal)" />
      <text x={312} y={128} textAnchor="end" fontSize="10" fontWeight="700" fill="var(--teal)">
        b
      </text>
      <line x1={387} y1={115} x2={389} y2={170} stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x={390} y={208} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        d = (ab × aO) × ab points toward O
      </text>

      {/* Step 3: Triangle encloses origin */}
      <rect x={534} y={18} width={230} height={206} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={649} y={40} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Iter 3: 2-Simplex Encloses O!
      </text>
      <polygon points="580,135 630,78 712,95 696,176 610,182" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.2" />
      <polygon points="712,95 580,135 648,182" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <circle cx={648} cy={130} r={4.5} fill="var(--danger)" />
      <text x={657} y={133} fontSize="9.5" fontWeight="700" fill="var(--danger)">
        O inside
      </text>
      <text x={649} y={208} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        0 ∈ A ⊖ B ⇒ COLLISION = TRUE
      </text>
    </svg>
  );
}

const GJK_CODE = `def support(shape_a, shape_b, direction):
    # Support of Minkowski difference: farthest point of (A - B) along d
    pa = shape_a.farthest_vertex(direction)
    pb = shape_b.farthest_vertex(-direction)
    return pa - pb

def gjk_intersect(shape_a, shape_b, max_iters=32):
    d = shape_b.center - shape_a.center
    simplex = [support(shape_a, shape_b, d)]
    d = -simplex[0]  # Aim directly toward origin (0, 0)

    for _ in range(max_iters):
        a = support(shape_a, shape_b, d)
        if dot(a, d) <= 0.0:
            # New extreme point failed to pass origin -> separating axis found
            return False
        simplex.append(a)
        if update_simplex_and_dir(simplex, d):
            # Origin lies inside the simplex (segment or triangle/tetrahedron)
            return True
    return False`;

export const cspaceAndCollisionTopic: Topic = {
  id: 'cspace-and-collision',
  number: '7.1',
  title: 'Configuration Space & Collision Geometry',
  summary:
    'Transform physical robots of arbitrary shape into point particles in C-space via Minkowski sums, handle joint-space torus wrap-around, and run microsecond broad/narrow-phase collision checks with BVH, GJK, and EPA.',
  status: 'ready',
  sections: [
    {
      id: 'sec-cspace-minkowski',
      number: '7.1.1',
      title: 'Configuration Space, C_obs vs. C_free, and Minkowski Sums',
      depth: 'concept',
      summary:
        'Why motion planners reason in joint/pose space instead of raw 3D workspace, and how Minkowski sums turn finite-sized robots into a single point.',
      terms: ['Configuration Space (C-space)', 'C_obs', 'C_free', 'Minkowski Sum', 'Degrees of Freedom (DOF)', 'Torus Topology'],
      slides: [
        {
          id: 's7-1-primer',
          title: 'Why Workspace Geometry Breaks Down — Meet C-Space',
          subtitle: 'One coordinate tuple q replaces every triangle of the robot body',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Every valid posture of a robot is one single point q inside Configuration Space C.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.55 }}>
                  Imagine routing a 7-joint warehouse arm around a shelf. Checking where the gripper wants to go is easy,
                  but the elbow can smash into the frame while the hand looks completely safe. Motion planners fix this by
                  moving from 3D <strong>workspace</strong> into the robot&apos;s own parameter space: <strong>C-space</strong>.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>q ∈ C (Configuration)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                      The minimal vector of numbers that pins down <em>every</em> atom of the robot: <MathFormula tex="q = (x, y, \theta)" /> for a wheeled base, or <MathFormula tex="q = (\theta_1, \dots, \theta_7)" /> for a 7-DOF arm.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>C_obs vs. C_free</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                      <strong>C_obs</strong> is the forbidden set of configurations where any link touches an obstacle or itself. <strong>C_free = C \ C_obs</strong> is the safe region where valid paths live.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>Minkowski Sum (A ⊕ B)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                      Pairwise vector sum <MathFormula tex="\{a + b \mid a \in A, b \in B\}" />. Inflating each obstacle by the reflected robot shape turns collision checking into a point-in-polygon test.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Narrow Passage</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                      A tight gap in C_free (like threading a couch through a doorway). Its tiny volume makes blind random sampling struggle — the core benchmark for modern planners.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before writing a single line of planning code, we make one brilliant mental shift: stop thinking about a bulky
                3D robot moving through a room, and start thinking about a <strong>zero-size glowing dot</strong> moving through
                an abstract room called <strong>Configuration Space (C-space)</strong>.
              </p>
              <p>
                Each coordinate of the dot is one independent motion the robot can make — called a <strong>degree of freedom (DOF)</strong>.
                A planar mobile robot has 3 DOF <MathFormula tex="(x, y, \theta)" />. A typical industrial arm has 6 or 7 DOF.
                Planning a collision-free motion is now mathematically identical to connecting <MathFormula tex="q_{\text{start}}" /> to{' '}
                <MathFormula tex="q_{\text{goal}}" /> with a continuous curve that stays strictly inside{' '}
                <MathFormula tex="\mathcal{C}_{\text{free}}" />.
              </p>
            </>
          ),
        },
        {
          id: 's7-1-minkowski-visual',
          title: 'Visualizing the Minkowski Sum Inflation',
          subtitle: 'Subtract the robot footprint from every obstacle once — plan as a point forever',
          tag: 'Mechanism',
          visual: <MinkowskiSumSvg />,
          notes: (
            <>
              <p>
                Walk left-to-right across the three panels:
              </p>
              <ol>
                <li>
                  <strong>Panel 1 (Workspace):</strong> You have a real obstacle <MathFormula tex="B" /> and a disk robot{' '}
                  <MathFormula tex="A" /> of radius <MathFormula tex="r=1" /> whose reference point is its center. Asking
                  &ldquo;does the disk hit the box?&rdquo; forces you to check the whole circle area.
                </li>
                <li>
                  <strong>Panel 2 (Reflect −A):</strong> Flip every vector inside the robot footprint through the origin:{' '}
                  <MathFormula tex="-A = \{-a \mid a \in A\}" />. Why the minus sign? Because a collision happens iff some
                  robot point <MathFormula tex="q + a" /> equals some obstacle point <MathFormula tex="b" />, which rearranges
                  to <MathFormula tex="q = b - a \in B \oplus (-A)" />. For a symmetric circle, <MathFormula tex="-A = A" />; for an
                  L-shaped sofa, flipping matters!
                </li>
                <li>
                  <strong>Panel 3 (C-Space):</strong> Slide the origin of <MathFormula tex="-A" /> around the boundary of{' '}
                  <MathFormula tex="B" />. The swept shape is <MathFormula tex="\mathcal{C}_{\text{obs}}" /> — notice its
                  smooth rounded corners of radius <MathFormula tex="r" />. Now the robot shrinks to a single green dot{' '}
                  <MathFormula tex="q" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 's7-1-minkowski-worked',
          title: 'Worked Example: 2D Square Robot + Square Obstacle',
          subtitle: 'Computing exact C_obs vertices by hand in 4 lines',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Problem Setup (No Rotation — Translation Only)</div>
                <p style={{ margin: 0, fontSize: '0.88rem' }}>
                  Obstacle box <MathFormula tex="B = [4, 6] \times [2, 5]" />. Axis-aligned robot square <MathFormula tex="A = [-1, 1] \times [-0.5, 0.5]" /> centered at reference point <MathFormula tex="q = (x, y)" />.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 1: Reflect −A</div>
                  <MathFormula display tex="-A = [-1, 1] \times [-0.5, 0.5]" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    (Even if the robot were asymmetric, e.g. <MathFormula tex="[0, 2]" />, reflecting gives <MathFormula tex="[-2, 0]" />.)
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 2: Sum Intervals</div>
                  <MathFormula display tex="x: [4,6] + [-1,1] = [3, 7]" />
                  <MathFormula display tex="y: [2,5] + [-0.5,0.5] = [1.5, 5.5]" />
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Step 3: Instant Point Query</div>
                <p style={{ margin: 0, fontSize: '0.87rem' }}>
                  Is robot center <MathFormula tex="q = (6.8, 3.0)" /> safe? Check <MathFormula tex="3 \le 6.8 \le 7" /> and{' '}
                  <MathFormula tex="1.5 \le 3.0 \le 5.5" /> → <strong>TRUE ⇒ IN COLLISION!</strong> Notice the robot&apos;s right
                  edge is at <MathFormula tex="6.8 + 1 = 7.8" /> while its left edge is at <MathFormula tex="5.8" />, overlapping{' '}
                  <MathFormula tex="B" /> by <MathFormula tex="0.2" /> units.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This tiny calculation demystifies inflation layers in ROS Nav2 costmaps. For a translating box and box,
                the Minkowski sum reduces to adding the coordinate intervals independently.
              </p>
              <p>
                <strong>What breaks if the robot rotates by <MathFormula tex="\theta" />?</strong> Then <MathFormula tex="-A(\theta)" /> changes
                shape at every angle, so <MathFormula tex="\mathcal{C}_{\text{obs}}" /> becomes a 3D twisted solid inside{' '}
                <MathFormula tex="\mathbb{R}^2 \times S^1" />! That is why for arms and rotating mobile robots we almost
                never compute <MathFormula tex="\mathcal{C}_{\text{obs}}" /> explicitly — instead we call a fast online collision
                checker on-demand at sampled configurations <MathFormula tex="q" />.
              </p>
            </>
          ),
        },
        {
          id: 's7-1-torus',
          title: 'Joint-Space Topology: Why Arm Angles Live on a Torus',
          subtitle: 'Treating −π and +π as opposite walls forces bizarre 350° detours',
          tag: 'Topology',
          visual: <JointSpaceTorusSvg />,
          notes: (
            <>
              <p>
                For a 2-link planar arm whose joints spin continuously without hard stops, each angle wraps around at{' '}
                <MathFormula tex="-\pi \equiv +\pi" />. Mathematically, one wrapped interval is a circle <MathFormula tex="S^1" />,
                so two independent joints form a donut surface (<strong>2-torus</strong> <MathFormula tex="T^2 = S^1 \times S^1" />).
              </p>
              <p>
                In the right-hand plot, look at the green start point and purple goal point. A naive planner using Euclidean
                subtraction <MathFormula tex="|\theta_{\text{goal}} - \theta_{\text{start}}|" /> thinks they are nearly{' '}
                <MathFormula tex="2\pi" /> apart and drives straight through the red obstacle. A topology-aware distance metric
                wraps <MathFormula tex="\Delta\theta = \operatorname{atan2}(\sin d, \cos d)" /> and sails effortlessly across
                the dashed purple seam!
              </p>
            </>
          ),
        },
        {
          id: 's7-1-check',
          title: 'Concept Check: Minkowski Sum & C-Space',
          subtitle: 'Verify the reflection sign and why C_obs is implicit in high dimensions',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An asymmetric rectangular robot extends from x = 0 (back bumper) to x = 2 (front bumper) relative to its origin frame q. An obstacle occupies x ∈ [5, 8]. Where does the 1D C-space obstacle C_obs lie?"
              options={[
                { id: 'a', label: '[5, 8]', detail: 'Only the raw obstacle interval without robot extent.' },
                { id: 'b', label: '[3, 8]', detail: 'Inflated left by 2 so the front bumper cannot reach x = 5.' },
                { id: 'c', label: '[5, 10]', detail: 'Inflated right by 2 without reflecting the robot interval.' },
                { id: 'd', label: '[3, 10]', detail: 'Inflated by 2 on both sides symmetrically.' },
              ]}
              correctId="b"
              explanation="We compute C_obs = B ⊕ (−A). Since A = [0, 2], reflecting gives −A = [−2, 0]. Adding intervals yields [5, 8] + [−2, 0] = [3, 8]. At q = 3.1, the front bumper is at 3.1 + 2 = 5.1 (collision). At q = 8.1, the back bumper is at 8.1 + 0 = 8.1 (safe)."
            />
          ),
          notes: (
            <p>
              Always remember: <strong>collision occurs when <MathFormula tex="q + a = b \iff q = b - a" /></strong>.
              Skipping the reflection on asymmetric robots (like forklifts or mobile manipulators with forward arms) causes
              the back to get extra clearance while the front collides right into walls!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-gjk-epa-fcl',
      number: '7.1.2',
      title: 'Broad-Phase BVH & Narrow-Phase GJK/EPA/FCL Checks',
      depth: 'mechanism',
      summary:
        'How collision libraries like FCL, Bullet, and Coal answer millions of 3D mesh-to-mesh queries per second without building explicit Minkowski sums.',
      terms: ['Broad Phase', 'BVH', 'AABB', 'Support Function', 'GJK', 'EPA', 'CCD (Continuous Collision Detection)'],
      slides: [
        {
          id: 's7-2-primer',
          title: 'Two-Stage Collision Pipelines: Broad Phase vs. Narrow Phase',
          subtitle: 'Don&apos;t run exact triangle math on objects across the room',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Core Problem</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  A sampling planner calls <code>is_collision_free(q)</code> tens of thousands of times per plan. If a scene
                  has 200 meshes of 500 triangles each, naive pairwise checks cost <MathFormula tex="O(N^2 T^2)" /> — billions
                  of ops per query. Libraries like <strong>FCL</strong> (Flexible Collision Library) split the work into two fast filters.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Broad Phase — BVH / AABB Tree</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Wraps every mesh in an <strong>Axis-Aligned Bounding Box (AABB)</strong> inside a hierarchical tree
                      (<strong>BVH</strong>). Non-overlapping boxes cull entire subtrees in ~5 nanoseconds using just 6 float comparisons.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Narrow Phase — GJK &amp; EPA</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Runs only on box-overlapping convex pairs. <strong>GJK</strong> answers &ldquo;do A and B intersect?&rdquo;
                      in near-constant time. <strong>EPA</strong> computes exact penetration depth &amp; normal if they overlap.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">The Secret Weapon: Support Function s(d)</div>
                  <MathFormula display tex="s_A(\mathbf{d}) = \arg\max_{\mathbf{a} \in A} \; \mathbf{a} \cdot \mathbf{d}, \qquad s_{A \ominus B}(\mathbf{d}) = s_A(\mathbf{d}) - s_B(-\mathbf{d})" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>d</strong>: unit query direction; <strong>a · d</strong>: dot-product projection. You never construct
                    the full Minkowski difference <MathFormula tex="A \ominus B" /> — you only ask for its single farthest point along <strong>d</strong>!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle shift from Section 7.1.1: for planning we wrote <MathFormula tex="B \oplus (-A)" />; for
                pairwise collision between two convex objects <MathFormula tex="A" /> and <MathFormula tex="B" />, we use
                the <strong>Minkowski difference</strong> <MathFormula tex="A \ominus B = \{a - b \mid a \in A, b \in B\}" />.
              </p>
              <p>
                <strong>Key theorem:</strong> <MathFormula tex="A" /> and <MathFormula tex="B" /> overlap if and only if the
                origin <MathFormula tex="(0,0,0)" /> lies inside <MathFormula tex="A \ominus B" />. Because a convex shape
                with 100 vertices could produce a Minkowski difference with 10,000 faces, GJK never builds it — it samples
                only 3 or 4 support vertices!
              </p>
            </>
          ),
        },
        {
          id: 's7-2-gjk-svg',
          title: 'GJK Simplex Evolution Inside A ⊖ B',
          subtitle: 'Building a triangle or tetrahedron that hunts for the origin (0, 0, 0)',
          tag: 'Mechanism',
          visual: <GjkSimplexSvg />,
          notes: (
            <>
              <p>
                Follow the three iterations from left to right:
              </p>
              <ol>
                <li>
                  <strong>Iter 1:</strong> Pick any starting direction <MathFormula tex="\mathbf{d}" />, query the extreme point{' '}
                  <MathFormula tex="\mathbf{a}" /> of <MathFormula tex="A \ominus B" />. Aim the next search direction straight
                  back at the origin: <MathFormula tex="\mathbf{d} = -\mathbf{a}" />.
                </li>
                <li>
                  <strong>Iter 2:</strong> Query new extreme point <MathFormula tex="\mathbf{b}" /> along <MathFormula tex="\mathbf{d}" />.
                  Check <MathFormula tex="\mathbf{b} \cdot \mathbf{d} \le 0" />. If true, we didn&apos;t even cross the origin —
                  instant <strong>NO COLLISION</strong> exit! Otherwise keep the edge <MathFormula tex="ab" /> and aim perpendicular
                  to it toward the origin.
                </li>
                <li>
                  <strong>Iter 3:</strong> Add a third point forming a 2D triangle (3D tetrahedron). If the origin falls inside,
                  return <strong>TRUE</strong> immediately. Average iteration count on robot convex hulls: <strong>3–6 iterations</strong>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 's7-2-worked',
          title: 'Worked Example: Tiny 1D/2D GJK Support Query by Hand',
          subtitle: 'Testing two triangles for overlap in 3 arithmetic steps',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Two Convex Polygons</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  Square <MathFormula tex="A" /> covers <MathFormula tex="x \in [1, 3], y \in [0, 2]" />. Square <MathFormula tex="B" /> covers{' '}
                  <MathFormula tex="x \in [4, 6], y \in [0, 2]" /> (gap = 1 unit).
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Iter 1: d = (+1, 0)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    <MathFormula tex="s_A(+1,0) = (3, 1)" /> (right edge)<br />
                    <MathFormula tex="s_B(-1,0) = (4, 1)" /> (left edge)<br />
                    <MathFormula tex="\mathbf{p}_1 = (3-4, 0) = (-1, 0)" />
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Iter 2: Aim d = −p₁ = (+1, 0)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    <MathFormula tex="\mathbf{p}_2 = s_{A\ominus B}(+1,0) = (-1, 0)" /><br />
                    Dot test: <MathFormula tex="\mathbf{p}_2 \cdot \mathbf{d} = (-1)(1) = -1 \le 0" /><br />
                    <strong style={{ color: 'var(--ok)' }}>EXIT: Separated! (No Overlap)</strong>
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>What if B moved left to x ∈ [2.5, 4.5]?</div>
                <p style={{ margin: 0, fontSize: '0.84rem' }}>
                  Then <MathFormula tex="s_B(-1,0) = (2.5, 1)" /> so <MathFormula tex="\mathbf{p}_1 = (+0.5, 0)" />. Wait — it already
                  passed the origin! Next <MathFormula tex="\mathbf{d} = (-1, 0)" /> gives <MathFormula tex="\mathbf{p}_2 = (1-4.5, 0) = (-3.5, 0)" />.
                  Origin lies between <MathFormula tex="-3.5" /> and <MathFormula tex="+0.5" /> ⇒ <strong>COLLISION!</strong>
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              That single dot-product exit <MathFormula tex="\mathbf{a} \cdot \mathbf{d} \le 0" /> proves a{' '}
              <strong>separating hyperplane</strong> exists perpendicular to <MathFormula tex="\mathbf{d}" />. Because convex
              objects cannot bend around a flat plane, GJK terminates with mathematical certainty — zero approximation.
            </p>
          ),
        },
        {
          id: 's7-2-code-epa',
          title: 'GJK Core Loop, EPA Penetration Depth & CCD Tunneling',
          subtitle: 'Reading the exact loop running inside FCL and Bullet',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="GJK Convex Intersection Loop"
              filename="gjk.py"
              language="python"
              code={GJK_CODE}
              steps={[
                {
                  title: 'Implicit Minkowski Support',
                  lines: [1, 2, 3, 4, 5],
                  explanation: 'Subtracts the farthest point of B in −d from the farthest point of A in +d, giving the exact boundary vertex of A ⊖ B without allocating any mesh.',
                  tag: 'O(V)',
                },
                {
                  title: 'Seed Simplex & Aim at Origin',
                  lines: [7, 8, 9, 10],
                  explanation: 'Initializes search direction along center-to-center vector, grabs first point, then flips direction directly toward (0,0,0).',
                },
                {
                  title: 'Separating-Axis Early Exit',
                  lines: [12, 13, 14, 15, 16],
                  explanation: 'If the farthest point along d fails to cross the origin plane, A ⊖ B cannot contain (0,0,0). Return False immediately.',
                  tag: 'Exact Proof',
                },
                {
                  title: 'Simplex Update & Enclosure Test',
                  lines: [17, 18, 19, 20],
                  explanation: 'Replaces simplex with the smallest Voronoi face closest to the origin and updates d. Returns True once a 2D triangle (3D tetrahedron) wraps (0,0,0).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>EPA (Expanding Polytope Algorithm):</strong> GJK only tells you <em>yes/no</em> (and distance when
                separated). When objects overlap, trajectory optimizers like TrajOpt need the <strong>penetration depth</strong>{' '}
                and push-out normal. EPA takes GJK&apos;s final tetrahedron enclosing the origin and repeatedly splits its
                closest face using new support points until it converges on the nearest boundary face of <MathFormula tex="A \ominus B" />.
              </p>
              <Callout kind="pitfall" title="Production Failure: Edge Tunneling (Discrete Checks)">
                Checking only endpoints or sparse waypoints lets a fast robot arm jump straight through a thin table leg.
                Always use adaptive bisection or <strong>Continuous Collision Detection (CCD)</strong> — conservative advancement
                bounded by maximum link sweep velocity.
              </Callout>
            </>
          ),
        },
        {
          id: 's7-2-check',
          title: 'Concept Check: GJK & EPA Mechanics',
          subtitle: 'Spot the exact condition that proves two convex hulls do not collide',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Inside GJK, you query a new support point a = support(A, B, d) along search direction d pointing toward the origin. Which condition immediately proves A and B are separated?"
              options={[
                { id: 'a', label: 'simplex.length == 4', detail: 'A full tetrahedron was built.' },
                { id: 'b', label: 'norm(a) > 1.0', detail: 'The support point lies far from the origin.' },
                { id: 'c', label: 'dot(a, d) > 0', detail: 'The support point crossed the origin plane.' },
                { id: 'd', label: 'dot(a, d) <= 0', detail: 'Even the farthest point along d did not reach past the origin.' },
              ]}
              correctId="d"
              explanation="Because d points toward the origin and a is the extreme point of A ⊖ B in direction d, dot(a, d) <= 0 guarantees the entire Minkowski difference lies on the negative side of the origin plane — no collision is possible."
            />
          ),
          notes: (
            <p>
              Note the flip side: non-convex meshes (like an L-shaped bracket or coffee mug) must first be decomposed into
              convex pieces (e.g., <strong>CoACD / VHACD</strong>) before running GJK/EPA, or GJK will mistakenly treat the
              hollow interior as solid!
            </p>
          ),
        },
      ],
    },
  ],
};
