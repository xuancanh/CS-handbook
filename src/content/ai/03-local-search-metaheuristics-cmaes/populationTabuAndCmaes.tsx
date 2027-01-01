import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';

function CmaesEllipseSvg() {
  return (
    <svg
      viewBox="0 0 780 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three generations of CMA-ES: Gen 1 isotropic circle, Gen 4 stretching along diagonal valley, Gen 10 narrow covariance ellipse aligned with optimal ridge"
    >
      <defs>
        <marker id="cmaArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {[
        { title: 'Gen 1: Isotropic Prior (C = I)', cx: 132, rx: 46, ry: 46, rot: 0, mx: 112, my: 142, label: 'Explores evenly; top-mu shift m', tone: 'var(--accent)' },
        { title: 'Gen 4: Covariance Elongates', cx: 390, rx: 64, ry: 28, rot: -34, mx: 388, my: 120, label: 'C adapts to correlated ridge axes', tone: 'var(--purple)' },
        { title: 'Gen 10: Converged on Target', cx: 648, rx: 38, ry: 13, rot: -34, mx: 662, my: 106, label: 'Step size sigma shrinks onto optimum', tone: 'var(--ok)' },
      ].map((panel, idx) => {
        const x0 = 14 + idx * 256;
        return (
          <g key={panel.title}>
            <rect x={x0} y="14" width="240" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x={x0 + 120} y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={panel.tone}>
              {panel.title}
            </text>

            {/* True objective contours */}
            <ellipse cx={x0 + 120} cy={118} rx={86} ry={24} transform={`rotate(-34 ${x0 + 120} 118)`} fill="none" stroke="var(--border-strong)" strokeDasharray="3 3" />
            <ellipse cx={x0 + 120} cy={118} rx={52} ry={14} transform={`rotate(-34 ${x0 + 120} 118)`} fill="none" stroke="var(--border-strong)" strokeDasharray="3 3" />
            <circle cx={x0 + 148} cy={98} r="4.5" fill="var(--ok)" />
            <text x={x0 + 158} y={96} fontSize="9" fontWeight="700" fill="var(--ok)">x*</text>

            {/* Sampling distribution ellipse */}
            <ellipse
              cx={panel.mx}
              cy={panel.my}
              rx={panel.rx}
              ry={panel.ry}
              transform={`rotate(${panel.rot} ${panel.mx} ${panel.my})`}
              fill={panel.tone}
              fillOpacity="0.14"
              stroke={panel.tone}
              strokeWidth="2"
            />
            <circle cx={panel.mx} cy={panel.my} r="4" fill={panel.tone} />
            <text x={x0 + 120} y="196" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
              {panel.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const populationTabuAndCmaesTopic: Topic = {
  id: 'population-tabu-and-cmaes',
  number: '3.3',
  title: 'Beam Search, Tabu Search, Genetic Algorithms & CMA-ES',
  summary:
    'Scale from one walker to k-beam populations, prevent short-term cycling with Tabu memory, recombine building blocks with Genetic Algorithms, and solve continuous non-differentiable black boxes with CMA-ES.',
  status: 'ready',
  sections: [
    {
      id: 'beam-tabu-ga-cmaes',
      number: '3.3.1',
      title: 'Beam, Tabu, Genetic Algorithms & Continuous CMA-ES',
      depth: 'sota',
      summary:
        'How population diversity, short-term memory, crossover, and covariance matrix adaptation conquer discrete and continuous black-box spaces.',
      terms: [
        'local beam search',
        'tabu search',
        'aspiration criterion',
        'genetic algorithm',
        'CMA-ES',
        'evolution path',
      ],
      slides: [
        {
          id: 'beam-and-tabu-search',
          title: 'Local Beam Search & Tabu Search (Memory Over k States)',
          subtitle: 'Track k states in parallel (Beam) or forbid recently reversed moves (Tabu) to climb out of local basins.',
          tag: 'Population & Memory',
          fragments: 2,
          takeaway: 'Deterministic k-Beam Search collapses all k beams onto one hilltop unless Stochastic Beam sampling preserves diversity; Tabu Search prevents cycling via a short-term ban list.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Local Beam Search vs. Stochastic Beam
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li><strong>Deterministic k-Beam:</strong> Keep <span className="mono">k</span> states; generate all neighbors of all <span className="mono">k</span> states; keep top <span className="mono">k</span> globally.</li>
                    <li><strong>Trap (Diversity Collapse):</strong> Unlike <span className="mono">k</span> independent restarts, Beam Search shares info—so if Beam 1 finds one decent hill, all <span className="mono">k</span> slots get filled by Beam 1&rsquo;s siblings!</li>
                    <li><strong>Fix (Stochastic Beam):</strong> Sample the <span className="mono">k</span> next states with probability proportional to <span className="mono">exp(f(s)/T)</span>—preserving exploration!</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Tabu Search (Glover, 1986)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li><strong>Core Rule:</strong> Even at a local optimum, step to the <em>best non-tabu neighbor</em> (even if it goes slightly downhill!).</li>
                    <li><strong>Tabu List (Tenure <span className="mono">L</span>):</strong> Store the last <span className="mono">L</span> move attributes (e.g., &ldquo;do not flip edge <span className="mono">e₇</span> back for 10 steps&rdquo;) so you don&rsquo;t bounce right back into the local minimum!</li>
                    <li><strong>Aspiration Criterion:</strong> Override the Tabu ban whenever a forbidden move beats the global best <span className="mono">f*</span> seen so far!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Tabu Search</strong> dominates industrial vehicle routing (VRP) and factory scheduling precisely
              because deterministic short-term memory (<span className="mono">Tabu tenure</span>) forces systematic
              exploration without random wandering—and the <strong>aspiration override</strong> ensures a strict ban
              never blocks a record-breaking solution.
            </p>
          ),
        },
        {
          id: 'genetic-algorithms',
          title: 'Genetic Algorithms (GAs): Selection, Crossover & Mutation',
          subtitle: 'Stochastic Beam Search with sexual recombination—combining independent good sub-solutions.',
          tag: 'Evolutionary Search',
          fragments: 2,
          takeaway: 'GAs outperform single-point hill climbing ONLY when problem encoding preserves meaningful building blocks under crossover (otherwise crossover acts like random noise).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The 4-Step GA Generation Loop
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <li><strong>Evaluate Fitness <span className="mono">f(x)</span>:</strong> Score every individual chromosome in population <span className="mono">N</span>.</li>
                      <li><strong>Selection (Tournament / Rank):</strong> Prefer higher-fitness parents without letting 1 super-parent dominate (tournament size <span className="mono">k=2..4</span> beats raw fitness-proportionate roulette!).</li>
                      <li><strong>Crossover (Recombination):</strong> Splice prefix of Parent A + suffix of Parent B (e.g., 1-point, uniform, or order-preserving PMX for permutations).</li>
                      <li><strong>Mutation:</strong> Flip bits/perturb genes with small rate <span className="mono">p_m ≈ 1/L</span> to maintain diversity.</li>
                    </ol>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Schema Theorem &amp; Encoding Trap
                    </div>
                    <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-code)', padding: '0.45rem', borderRadius: 6, marginBottom: '0.4rem', lineHeight: 1.5 }}>
                      Parent A: [2, 4, | 3, 1] (left half non-attacking!)<br />
                      Parent B: [3, 2, | 1, 3] (right half non-attacking!)<br />
                      Child: &nbsp;&nbsp; [2, 4, | 1, 3] → SOLVED 4-Queens!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Warning:</strong> If you cross two valid TSP permutations naively, you produce invalid tours
                      with duplicate cities! Domain-aware operators (e.g., Order Crossover / Edge Recombination) are
                      essential.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice why <strong>Tournament Selection</strong> outperforms raw fitness-proportionate (roulette wheel)
              selection in real codebases: if one candidate has score 10,000 while others score 10, roulette immediately
              clones that candidate into 99% of the next generation (premature convergence), whereas rank/tournament
              selection keeps steady selection pressure invariant to arbitrary fitness scaling!
            </p>
          ),
        },
        {
          id: 'cmaes-continuous-blackbox',
          title: 'Continuous Black-Box Optimization: CMA-ES Intuition',
          subtitle: 'When f(x) in R^d is noisy, non-smooth, and non-differentiable—learn the valley shape instead of finite differences.',
          tag: 'Continuous BBO',
          takeaway: 'CMA-ES models candidates as x ~ N(m, sigma^2 C), updating mean m, global step sigma, and full covariance C from the top-mu samples to align with ill-conditioned valleys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CmaesEllipseSvg />

              <Derivation
                title="CMA-ES Core Mechanics (Hansen & Ostermeier, 2001)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Sample lambda Candidates from Multivariate Gaussian',
                    tex: 'x_i \\sim \\mathbf{m} + \\sigma\\, \\mathcal{N}(\\mathbf{0}, \\mathbf{C}), \\quad i = 1, \\dots, \\lambda',
                    note: 'No gradients needed! We only evaluate black-box f(x_i) at lambda points (often lambda ≈ 4 + floor(3 ln d)).',
                  },
                  {
                    label: '2. Recombine Top-mu Ranked Samples into New Mean',
                    tex: '\\mathbf{m}_{t+1} = \\sum_{i=1}^{\\mu} w_i\\, x_{i:\\lambda}, \\quad \\sum w_i = 1',
                    note: 'Select the best mu (e.g., lambda/2) samples by rank—making CMA-ES invariant to monotone transformations of f!',
                  },
                  {
                    label: '3. Adapt Covariance Matrix C (Rank-mu + Evolution Path)',
                    tex: '\\mathbf{C}_{t+1} = (1 - c_1 - c_\\mu)\\mathbf{C}_t + c_1\\, \\mathbf{p}_c \\mathbf{p}_c^\\top + c_\\mu \\sum_{i=1}^{\\mu} w_i\\, \\mathbf{y}_i \\mathbf{y}_i^\\top',
                    note: 'Automatically stretches the sampling ellipsoid along narrow diagonal ridges (acting like an inverse Hessian without derivatives!) and adapts global step size sigma via cumulative step-size adaptation (CSA).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why is <strong>CMA-ES</strong> (Covariance Matrix Adaptation Evolution Strategy) the undisputed gold
                standard for non-differentiable continuous black-box optimization in <span className="mono">d ≈ 2..200</span>{' '}
                dimensions?
              </p>
              <ul>
                <li>
                  <strong>Scale &amp; Rotation Invariance:</strong> Remember the 2D diagonal ridge trap from Section 3.1?
                  By learning <span className="mono">C</span>, CMA-ES discovers the ridge orientation automatically and
                  elongates its Gaussian sampling ellipse along the valley—matching quasi-Newton (BFGS) efficiency{' '}
                  <em>even when gradients don&rsquo;t exist or are discontinuous</em>!
                </li>
                <li>
                  <strong>Rank Invariance:</strong> Because weights <span className="mono">wᵢ</span> depend only on rank
                  ordering, squaring or taking <span className="mono">log</span> of your objective changes nothing.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Completely Derandomized Self-Adaptation in Evolution Strategies (CMA-ES)',
              authors: 'Nikolaus Hansen, Andreas Ostermeier',
              venue: 'Evolutionary Computation',
              year: 2001,
            },
          ],
        },
        {
          id: 'metaheuristics-sota-triage',
          title: '2024–2026 SOTA & Staff Production Triage',
          subtitle: 'From LLM-guided program evolution (FunSearch/AlphaEvolve) to debugging premature convergence.',
          tag: 'Production & SOTA',
          fragments: 2,
          takeaway: 'Modern black-box systems combine CMA-ES for continuous tuning, Island-Model GAs + LLMs for code/algorithm discovery, and restarts (IPOP-CMA-ES) to escape multimodal traps.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2024–2026 SOTA: LLM-Guided Evolution &amp; IPOP-CMA-ES
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li><strong>LLM-Driven Evolutionary Search (FunSearch / AlphaEvolve):</strong> Replace bit-flip mutation with an LLM proposing candidate code/heuristics inside an <em>Island-Model</em> evolutionary database, scored by an exact verifier!</li>
                    <li><strong>IPOP / BIPOP-CMA-ES:</strong> Automatically restarts CMA-ES whenever <span className="mono">σ</span> collapses or fitness plateaus, doubling population <span className="mono">λ</span> each restart to sweep both local and global structure.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Production Triage Playbook
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li><strong>GA converges to clones in 5 gens:</strong> Replace raw fitness selection with Tournament (<span className="mono">k=3</span>) or Island sub-populations with periodic migration.</li>
                    <li><strong>CMA-ES O(d²) / O(d³) slowdown at d=5,000:</strong> Full covariance eigen-decomposition scales poorly past <span className="mono">d ≈ 300</span>; switch to diagonal <strong>sep-CMA-ES</strong> or limited-memory <strong>LM-CMA</strong>!</li>
                    <li><strong>Noisy simulator objective:</strong> Re-evaluate top candidates or increase <span className="mono">λ</span> so noise doesn&rsquo;t corrupt <span className="mono">C</span>.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <Callout kind="research" title="Why Island Models Beat One Giant Population">
              Whether evolving routing heuristics or LLM-generated algorithms, partitioning <span className="mono">N</span>{' '}
              candidates into <span className="mono">M</span> semi-isolated islands (migrating top individuals only
              every <span className="mono">K</span> generations) prevents a single decent local basin from wiping out
              competing algorithmic paradigms prematurely.
            </Callout>
          ),
        },
        {
          id: 'check-metaheuristics-cmaes',
          title: 'Retrieval Check: Choosing & Diagnosing Black-Box Metaheuristics',
          subtitle: 'Select the right optimizer for an ill-conditioned, noisy, non-differentiable 40-dimensional simulator.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A robotics simulator optimizes 40 continuous gait parameters (d = 40) to minimize energy per meter. The objective is noisy, piecewise-discontinuous (no gradients), and has a narrow diagonal valley coupling hip and knee angles. Plain random-perturbation Hill Climbing stalls, and standard finite-difference Adam blows up on discontinuities."
              prompt="Which optimization strategy directly solves the coupled diagonal valley without gradients, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Deterministic k-Beam Search with discrete ±0.01 coordinate steps',
                  detail: 'Axis-aligned steps still stall on diagonal valleys and deterministic beams suffer diversity collapse',
                },
                {
                  id: 'b',
                  label: 'CMA-ES (or IPOP-CMA-ES): samples from N(m, sigma^2 C) and adapts full covariance C from top-ranked candidates, aligning exploration automatically along the diagonal valley without derivatives',
                  detail: 'Rank-based covariance adaptation learns the valley geometry in O(d^2) for d=40',
                },
                {
                  id: 'c',
                  label: 'Bidirectional A* over discretized 40-D cells',
                  detail: 'Even 10 bins per dimension yields 10^40 states, impossible for graph search',
                },
                {
                  id: 'd',
                  label: '1-point crossover Genetic Algorithm with fitness-proportionate roulette selection',
                  detail: 'Standard 1-point crossover disrupts correlated continuous joints and roulette selection causes premature collapse',
                },
              ]}
              correctId="b"
              explanation="At d = 40, CMA-ES's O(d^2) covariance matrix C is tiny and fast to update. By tracking top-ranked step correlations, CMA-ES elongates its Gaussian sampling ellipsoid directly along the coupled hip-knee diagonal valley, ignoring noise scale and discontinuities because updates rely solely on candidate ranks."
            />
          ),
          terms: ['CMA-ES', 'covariance adaptation', 'diagonal valley', 'black-box optimization'],
          notes: (
            <p>
              With continuous black-box search covered, Chapter 4 returns to structured discrete problems—exploring how{' '}
              <strong>Constraint Satisfaction Problems (CSPs)</strong> exploit variable factoring and arc-consistency
              propagation to prune astronomical spaces <em>before</em> guessing!
            </p>
          ),
        },
      ],
    },
  ],
};
