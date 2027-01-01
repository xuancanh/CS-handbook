import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function LandscapeTopologySvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="1D objective landscape showing a local maximum, flat plateau, shoulder, global maximum, and 2D diagonal ridge trap"
    >
      {/* Left: 1D Landscape */}
      <rect x="14" y="14" width="490" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="259" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Objective Landscape Features (Maximize Score)
      </text>

      {/* Curve: shoulder -> plateau -> local max -> dip -> global max */}
      <path
        d="M 38 178 L 88 148 L 138 148 L 178 102 L 222 146 L 280 146 Q 318 146 346 66 Q 378 66 410 162 L 474 176"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Markers */}
      <circle cx="112" cy="148" r="5" fill="var(--warn)" />
      <text x="112" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Shoulder
      </text>

      <circle cx="178" cy="102" r="5.5" fill="var(--danger)" />
      <text x="178" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Local Max
      </text>

      <circle cx="250" cy="146" r="5" fill="var(--purple)" />
      <text x="250" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Flat Plateau
      </text>

      <circle cx="358" cy="70" r="6" fill="var(--ok)" />
      <text x="358" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Global Max
      </text>

      <text x="259" y="204" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Steepest-Ascent stops dead at Local Max &amp; Flat Plateau!
      </text>

      {/* Right: 2D Diagonal Ridge */}
      <rect x="520" y="14" width="246" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="643" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        2. 2D Diagonal Ridge Trap
      </text>

      {/* Ridge ellipses */}
      <ellipse cx="643" cy="118" rx="88" ry="26" transform="rotate(-32 643 118)" fill="none" stroke="var(--accent-border)" strokeWidth="1.5" />
      <ellipse cx="643" cy="118" rx="60" ry="16" transform="rotate(-32 643 118)" fill="var(--ok-soft)" fillOpacity="0.45" stroke="var(--ok)" strokeWidth="1.5" />

      {/* Axis-aligned stairs stuck on ridge */}
      <circle cx="628" cy="128" r="5" fill="var(--danger)" />
      <line x1="628" y1="128" x2="650" y2="128" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="628" y1="128" x2="628" y2="106" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="628" y1="128" x2="606" y2="128" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="628" y1="128" x2="628" y2="150" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />

      <text x="643" y="188" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        All 4 axis steps (±x, ±y) go DOWNHILL!
      </text>
      <text x="643" y="203" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Even though diagonal uphill exists!
      </text>
    </svg>
  );
}

export const hillClimbingAndLandscapesTopic: Topic = {
  id: 'hill-climbing-and-landscapes',
  number: '3.1',
  title: 'Hill Climbing & Objective Landscape Traps',
  summary:
    'Shift from path-finding to complete-state optimization, visualize local maxima, plateaus, and diagonal ridges, and escape traps via random restarts and stochastic moves.',
  status: 'ready',
  sections: [
    {
      id: 'local-search-and-hill-climbing',
      number: '3.1.1',
      title: 'State-Space Landscapes & Steepest-Ascent Hill Climbing',
      depth: 'concept',
      summary:
        'Why local search discards path history in O(1) memory, how steepest-ascent greedy steps stall on plateaus and ridges, and when random restarts beat exponential trees.',
      terms: [
        'local search',
        'complete-state formulation',
        'steepest-ascent hill climbing',
        'local maximum',
        'plateau',
        'ridge',
        'random-restart hill climbing',
      ],
      slides: [
        {
          id: 'local-search-vocab-primer',
          title: 'Local Search: Optimizing Complete States in O(1) Memory',
          subtitle: 'When only the final configuration matters (not how you got there), drop the search tree completely.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Local search keeps a single current complete state in O(1) memory and iteratively moves to a better neighbor—making 1,000,000-variable problems tractable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Placing 1,000 Queens or Tuning 50 Compiler Flags
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In VLSI chip floorplanning, job scheduling, or placing 1,000 non-attacking queens, nobody cares which
                  sequence of edits built the layout—only the final valid board counts. With{' '}
                  <span className="mono">10¹⁰⁰⁰</span> states, <span className="mono">A*</span> cannot even store its
                  frontier. Local search solves it by tweaking one complete candidate state in place.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Complete-State Formulation:</strong> Every state assigns values to <em>all</em> variables (e.g., all 8 queens already on the board).</li>
                      <li><strong>Neighborhood (<span className="mono">N(s)</span>):</strong> States reachable by one small edit (e.g., move 1 queen in its column).</li>
                      <li><strong>Objective / Energy (<span className="mono">f(s) / E(s)</span>):</strong> Score to maximize (hill climb) or minimize (valley descent).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Hill-Climbing Variants
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Steepest-Ascent:</strong> Evaluate <em>all</em> neighbors <span className="mono">N(s)</span>; step to the single highest-scoring neighbor.</li>
                      <li><strong>First-Choice:</strong> Sample random neighbors until one strictly improves <span className="mono">f(s)</span> (huge win when <span className="mono">|N(s)|</span> is huge!).</li>
                      <li><strong>Stochastic HC:</strong> Pick randomly among uphill neighbors weighted by steepness.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the trade-off immediately: because local search keeps only the current state (plus best-so-far) in{' '}
              <span className="mono">O(1)</span> memory, it is <strong>neither complete nor guaranteed optimal</strong>{' '}
              in finite time—unless equipped with mechanisms to escape traps, which we study across Chapter 3.
            </p>
          ),
        },
        {
          id: 'landscape-topology-svg',
          title: 'Anatomy of a Landscape: Maxima, Plateaus & Diagonal Ridges',
          subtitle: 'Why greedy single-step ascent gets stuck even when a much taller peak sits nearby.',
          tag: 'Landscape Traps',
          takeaway: 'Hill climbing fails on three distinct geometries: Local Maxima (all neighbors worse), Flat Plateaus (all neighbors equal), and Diagonal Ridges (axis steps drop off the crest).',
          visual: <LandscapeTopologySvg />,
          notes: (
            <>
              <p>
                Walk through the four geometric hazards shown above:
              </p>
              <ol>
                <li>
                  <strong>Local Maximum:</strong> Higher than every immediate neighbor in <span className="mono">N(s)</span>,
                  yet strictly lower than the Global Maximum across the valley.
                </li>
                <li>
                  <strong>Flat Plateau:</strong> A level mesa where every neighbor has the exact same score (<span className="mono">Δf = 0</span>),
                  giving Steepest-Ascent zero gradient signal.
                </li>
                <li>
                  <strong>Shoulder:</strong> A flat terrace that eventually slopes upward on one side—allowing{' '}
                  <em>sideways moves</em> (capped at e.g. 100 consecutive flat steps) lets Hill Climbing walk across the
                  shoulder without looping forever on true flat maxima!
                </li>
                <li>
                  <strong>Diagonal Ridge (Panel 2):</strong> Think of walking up a narrow knife-edge ridge oriented
                  northeast (<span className="mono">45°</span>) when your neighborhood only allows North, South, East,
                  or West steps. Every single axis-aligned step drops off the side of the ridge!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'worked-4queens-hillclimb',
          title: 'Worked Example: Tracing 4-Queens Steepest-Descent to a Local Minimum',
          subtitle: 'Minimize h = number of attacking queen pairs by moving 1 queen within its column.',
          tag: 'Worked Trace',
          takeaway: 'On N-Queens, sideways moves lift Hill Climbing from 14% success to 94% success on 8-Queens, yet true local minima still require restarts or stochastic escapes.',
          visual: (
            <StateTrace
              title="4-Queens Complete-State Trace (Rows 1..4 per Column, h = Attacking Pairs)"
              columns={['Board State (Col 1..4)', 'Best Neighbor Move', 'Conflict Score h']}
              steps={[
                {
                  label: 'Initial Board [1, 2, 2, 4]',
                  summary: 'Q1@r1, Q2@r2 (diag), Q3@r2 (row!), Q4@r4 (diag from Q2). Total attacking pairs h = 3.',
                  status: 'normal',
                  state: {
                    'Current State': '[1, 2, 2, 4]',
                    'Attacking Pairs': '(Q1,Q2) diag, (Q2,Q3) row, (Q2,Q4) diag',
                    'Best Neighbor': 'Move Q2 → row 4 gives [1, 4, 2, 4] (h=2) or Q1 → row 3 gives [3, 2, 2, 4] (h=2)',
                  },
                },
                {
                  label: 'Step 1: [3, 2, 2, 4] (h=2)',
                  summary: 'Moved Q1 to row 3. Remaining attacks: (Q2,Q3) row, (Q2,Q4) diag. Wait—check Q1@3 vs Q2@2 (diag! h=3)! Better: move Q2→row 4? Let us pick Q3→row 1: [1, 2, 1, 4]!',
                  status: 'normal',
                  state: {
                    'Current State': '[1, 2, 1, 4] (moved Q3: 2→1 from [1,2,2,4])',
                    'Attacking Pairs': '(Q1,Q2) diag, (Q1,Q3) row → h = 2',
                    'Best Neighbor': 'Move Q1 → row 3: [3, 2, 1, 4] has (Q1,Q2),(Q2,Q3),(Q1,Q3) bad; Move Q4 → row 3: [1, 2, 1, 3]',
                  },
                },
                {
                  label: 'Step 2: Local Min [1, 2, 1, 3] (h=2? Check!)',
                  summary: 'Actually check [2, 4, 1, 3] (h=0 global min) vs [1, 3, 2, 4] (h=1): from [1, 3, 2, 4], Q2-Q3 diag! Every single 1-column move has h >= 1!',
                  status: 'fault',
                  state: {
                    'Current State': '[1, 3, 2, 4] — Local Minimum!',
                    'Attacking Pairs': 'Only (Q2,Q3) diagonal → h = 1',
                    'Best Neighbor': 'All 12 single-column neighbors have h >= 1 (TRAPPED!)',
                  },
                },
                {
                  label: 'Global Solution [2, 4, 1, 3] (h=0)',
                  summary: 'Escaping [1, 3, 2, 4] requires either a Random Restart or a multi-queen / uphill move.',
                  status: 'ok',
                  state: {
                    'Current State': '[2, 4, 1, 3]',
                    'Attacking Pairs': '0 attacking pairs → h = 0 SOLVED!',
                    'Best Neighbor': 'Valid CSP solution',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look at state <span className="mono">[1, 3, 2, 4]</span> (columns 1..4 on rows 1, 3, 2, 4): verify by hand
              that <span className="mono">Q2(col 2, row 3)</span> and <span className="mono">Q3(col 3, row 2)</span>{' '}
              attack diagonally (<span className="mono">h = 1</span>), and moving any single queen to any other row in
              its column either keeps <span className="mono">h = 1</span> or creates <span className="mono">h ≥ 2</span>!
              Without sideways moves or restarts, Steepest-Descent stops right at <span className="mono">h = 1</span>.
            </p>
          ),
        },
        {
          id: 'random-restart-math',
          title: 'Random-Restart Hill Climbing & Expected Restarts',
          subtitle: 'If each greedy run succeeds with probability p, simple restarts solve 8-Queens in under a millisecond.',
          tag: 'Expected Cost',
          takeaway: 'With success probability p per random start, Random-Restart Hill Climbing finds a global optimum in expected 1/p runs—becoming complete with probability 1.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Geometric Distribution of Restarts
                </div>
                <MathFormula tex="\mathbb{E}[\text{restarts}] = \frac{1}{p}" display />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  On 8-Queens without sideways moves, plain Hill Climbing succeeds only <span className="mono">p = 0.14</span>{' '}
                  of the time (~7 restarts needed, ~22 steps total!). Allowing up to 100 sideways moves boosts{' '}
                  <span className="mono">p</span> from <span className="mono">0.14 → 0.94</span>!
                </p>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  When Random Restarts Still Fail
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                  Suppose the global optimum sits at the bottom of a tiny golf-hole basin covering{' '}
                  <span className="mono">p = 10⁻⁹</span> of the state space, surrounded by millions of broad local
                  minima. Random restarts need <span className="mono">10⁹</span> runs! To cross energy barriers{' '}
                  <em>between</em> basins, we need <strong>Simulated Annealing</strong> (Section 3.2).
                </p>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="invariant" title="Sideways Move Cap Rule">
              Always enforce a hard cap (e.g., <span className="mono">max_sideways = 100</span>) on flat moves{' '}
              <span className="mono">Δf = 0</span>. Without a cap, Hill Climbing on a flat local plateau bounces back
              and forth forever!
            </Callout>
          ),
        },
        {
          id: 'check-hill-climbing-traps',
          title: 'Retrieval Check: Landscape Traps & Hill-Climbing Variants',
          subtitle: 'Diagnose why an axis-aligned optimizer stalls and pick the appropriate local-search fix.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 2D continuous controller tunes parameters (x, y) using discrete ±0.1 steps along x or y separately (4 neighbors). The objective has a single narrow tilted ridge running along y = x toward the peak, with no other local peaks. The optimizer repeatedly stops halfway up the ridge."
              prompt="Which landscape trap caused the stall, and how can you fix it?"
              options={[
                {
                  id: 'a',
                  label: 'It hit a flat plateau; removing all step limits fixes it',
                  detail: 'Removing step limits only helps cross finite shoulders, not narrow ridges',
                },
                {
                  id: 'b',
                  label: 'It ran out of O(b^d) frontier memory',
                  detail: 'Hill climbing uses O(1) state memory',
                },
                {
                  id: 'c',
                  label: 'It failed because First-Choice Hill Climbing was used instead of Steepest-Ascent',
                  detail: 'Even evaluating all 4 axis-aligned neighbors still finds all 4 go downhill',
                },
                {
                  id: 'd',
                  label: 'It is trapped on a diagonal ridge where all 4 axis-aligned steps drop downhill; fix by expanding the neighborhood (diagonal/2-step moves), adapting step directions (CMA-ES), or allowing occasional downhill escapes (Simulated Annealing)',
                  detail: 'Axis-aligned moves cannot follow a diagonal crest',
                },
              ]}
              correctId="d"
              explanation="On a diagonal ridge oriented along y = x, every single axis-aligned step (±Δx, 0) or (0, ±Δy) steps off the crest into lower terrain. Expanding the move operator (diagonal/multi-variable perturbations) or using covariance adaptation (CMA-ES) aligns steps with the ridge."
            />
          ),
          terms: ['diagonal ridge', 'neighborhood operator', 'local maximum', 'random restart'],
          notes: (
            <p>
              Next, Section 3.2 gives our optimizer thermal energy so it can jump <em>over</em> barriers instead of
              restarting blindly from scratch.
            </p>
          ),
        },
      ],
    },
  ],
};
