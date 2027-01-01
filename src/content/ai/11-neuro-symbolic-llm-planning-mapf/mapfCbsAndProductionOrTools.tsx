import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';
import { NeuroSymbolicMapfLab } from './labs/NeuroSymbolicMapfLab';

function CbsTwoLevelSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Two-level Conflict-Based Search (CBS) architecture: High-level Constraint Tree branching on agent conflicts and Low-level Space-Time A* replanning"
    >
      <defs>
        <marker id="cbsArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cbsOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* High Level CT */}
      <rect x="14" y="14" width="466" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="247" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        High-Level: Best-First Constraint Tree (CT)
      </text>

      {/* Root CT node */}
      <rect x="132" y="48" width="230" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="247" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Root N₀ · Cost = 7 · Constraints = ∅
      </text>
      <text x="247" y="84" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Conflict: A &amp; B swap (1,1)↔(1,2) at t=2
      </text>

      {/* Left child */}
      <rect x="26" y="128" width="204" height="66" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="128" y="147" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Child N₁ · Cost = 8
      </text>
      <text x="128" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        forbid(A, (1,1)→(1,2), t=2)
      </text>
      <text x="128" y="180" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Replan ONLY Agent A!
      </text>

      {/* Right child */}
      <rect x="262" y="128" width="204" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="364" y="147" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Child N₂ · Cost = 9 (GOAL!)
      </text>
      <text x="364" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        forbid(B, (1,2)→(1,1), t=2)
      </text>
      <text x="364" y="180" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Zero conflicts! Replan ONLY B!
      </text>

      <line x1="196" y1="96" x2="146" y2="126" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cbsArr)" />
      <line x1="298" y1="96" x2="346" y2="126" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cbsOk)" />

      {/* Low Level Space-Time A* */}
      <rect x="500" y="14" width="286" height="196" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="643" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Low-Level: Space-Time A*
      </text>
      <rect x="518" y="54" width="250" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="643" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        State = (cell_r, cell_c, timestep_t)
      </text>
      <text x="643" y="88" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Actions: Move 4-dir OR Wait in place
      </text>

      <rect x="518" y="110" width="250" height="84" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="643" y="130" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Respects ONLY Agent i’s Constraints
      </text>
      <text x="643" y="148" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Skips any (v, t) or (u→v, t) in Cᵢ
      </text>
      <text x="643" y="165" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Ignores all other agents directly!
      </text>
      <text x="643" y="182" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Complexity: O(|V|·T) not O(|V|^k)!
      </text>
    </svg>
  );
}

const ORTOOLS_SLA_CODE = `from ortools.sat.python import cp_model

class SlaTelemetryCallback(cp_model.CpSolverSolutionCallback):
    def __init__(self, deadline_s):
        super().__init__()
        self.deadline_s = deadline_s
        self.incumbents = []

    def on_solution_callback(self):
        ub = self.ObjectiveValue()
        lb = self.BestObjectiveBound()
        gap = abs(ub - lb) / max(1.0, abs(ub))
        self.incumbents.append((self.WallTime(), ub, lb, gap))

def solve_dispatch_with_sla(model, deadline_s=2.0, seed=42):
    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = deadline_s
    solver.parameters.random_seed = seed
    solver.parameters.num_search_workers = 8

    cb = SlaTelemetryCallback(deadline_s)
    status = solver.Solve(model, cb)

    if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        gap = abs(solver.ObjectiveValue() - solver.BestObjectiveBound()) / max(1.0, abs(solver.ObjectiveValue()))
        return {"status": solver.StatusName(status), "gap": gap, "plan": extract(solver)}
    # Fallback greedy heuristic if INFEASIBLE or UNKNOWN (timeout before 1st incumbent)
    return {"status": solver.StatusName(status), "gap": None, "plan": greedy_fallback()}`;

export const mapfCbsAndProductionOrToolsTopic: Topic = {
  id: 'mapf-cbs-and-production-ortools',
  number: '11.3',
  title: 'MAPF (CBS), Nash Equilibria & Production OR-Tools SLAs',
  summary:
    'Coordinate hundreds of warehouse robots optimally with two-level Conflict-Based Search (CBS), connect cooperative planning to non-cooperative Nash Equilibria & Braess Paradox, and instrument OR-Tools CP-SAT solvers with hard SLA telemetry.',
  status: 'ready',
  sections: [
    {
      id: 'mapf-conflict-based-search',
      number: '11.3.1',
      title: 'Multi-Agent Path Finding (MAPF): Conflict-Based Search (CBS)',
      depth: 'mechanism',
      summary:
        'Avoid exponential |V|ᵏ joint A* search by planning each robot independently in space-time and resolving vertex/edge conflicts lazily via a Constraint Tree.',
      prerequisites: ['Chapter 2 (A* Search)'],
      terms: ['MAPF', 'Conflict-Based Search', 'vertex conflict', 'edge conflict', 'Space-Time A*', 'Sum-of-Costs', 'makespan'],
      slides: [
        {
          id: 'mapf-cbs-primer',
          title: 'Why Joint A* Explodes for 50 Robots — And How CBS Solves It Lazily',
          subtitle: 'Planning 50 robots together has |V|⁵⁰ states; CBS plans each robot individually and only branches when two paths actually collide!',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Conflict-Based Search (CBS) guarantees Sum-of-Costs optimality using two decoupled levels: a High-Level Constraint Tree branching on conflicts and a Low-Level Space-Time A* for single agents.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CbsTwoLevelSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">Two MAPF Collision Types &amp; Objectives</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Vertex Conflict <MathFormula tex="(a_i, a_j, v, t)" />:</strong> Two agents occupy the same cell <MathFormula tex="v" /> at tick <MathFormula tex="t" />.</li>
                      <li><strong>Edge (Swap) Conflict <MathFormula tex="(a_i, a_j, u \leftrightarrow v, t)" />:</strong> Agents swap positions head-on across the same corridor between <MathFormula tex="t-1" /> and <MathFormula tex="t" />.</li>
                      <li><strong>Sum-of-Costs (SIC):</strong> <MathFormula tex="\sum_i T_i" /> (total robot-seconds). <strong>Makespan:</strong> <MathFormula tex="\max_i T_i" /> (finish time of last robot).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why CBS Is Complete &amp; Optimal
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>In any valid solution, at least one of the two conflicting agents (<MathFormula tex="a_i" /> or <MathFormula tex="a_j" />) MUST avoid <MathFormula tex="(v, t)" />!</li>
                      <li>Therefore, splitting a CT node into <MathFormula tex="\text{forbid}(a_i, v, t)" /> and <MathFormula tex="\text{forbid}(a_j, v, t)" /> never loses any valid joint solution.</li>
                      <li>Popping the lowest-cost CT node first (Best-First Search) guarantees the first conflict-free node found is <strong>globally optimal</strong>!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['vertex conflict', 'edge conflict', 'Constraint Tree', 'Space-Time A*'],
          notes: (
            <>
              <p>
                Walk through the two levels of CBS in the SVG:
              </p>
              <ol>
                <li>
                  At the <strong>Root CT node</strong>, every robot runs ordinary single-agent Space-Time A* ignoring all
                  other robots. If by luck their shortest paths never touch, CBS finishes immediately in{' '}
                  <MathFormula tex="O(k \cdot |V| T)" /> time!
                </li>
                <li>
                  If Agent A and Agent B collide at <MathFormula tex="(v, t)" />, CBS creates two child CT nodes.
                  Crucially, Child 1 only re-runs Space-Time A* for <strong>Agent A</strong> (keeping Agent B’s path
                  cached!), and Child 2 only re-runs for <strong>Agent B</strong>.
                </li>
                <li>
                  Wait: why does Low-Level search need a <em>time dimension</em> <MathFormula tex="(r, c, t)" />? Because
                  an agent must be able to <strong>Wait</strong> in place for 1 tick (or step into an alcove and step
                  back out) — visiting the same <MathFormula tex="(r, c)" /> cell at different timesteps <MathFormula tex="t" />!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cbs-interactive-lab',
          title: 'Interactive Lab: CBS Constraint Tree & LLM + PDDL Verifier',
          subtitle: 'Step through the Corridor Swap and 4-Way Intersection CBS trees tick-by-tick, or test the LLM + PDDL repair loop.',
          tag: 'Interactive Lab',
          visual: <NeuroSymbolicMapfLab />,
          terms: ['CBS lab', 'Space-Time A*', 'PDDL verifier'],
          notes: (
            <>
              <p>
                Try both modes inside the lab above:
              </p>
              <ol>
                <li>
                  In <strong>MAPF CBS Search</strong>, click <code>N0 (Root)</code> and scrub <MathFormula tex="t" /> from
                  0 to 2 to watch the head-on edge swap between A and B. Then click <code>N2 (Constrain B: Optimal)</code>{' '}
                  and scrub <MathFormula tex="t = 0..5" /> to watch B duck smoothly into the alcove <code>(0,2)</code> at{' '}
                  <MathFormula tex="t=2" /> while A glides past!
                </li>
                <li>
                  Switch to <strong>LLM + PDDL Verifier</strong> to inspect how <code>VAL</code> catches the battery
                  hallucination and guides Fast Downward to insert the recharge stop.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cbs-check-1',
          title: 'Retrieval Check: CBS Completeness, Optimality & Scaling Variants',
          subtitle: 'Verify why CBS branching preserves optimality and when bounded-suboptimal variants are needed.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="When CBS detects a vertex conflict between Agent A and Agent B at cell v and timestep t, why does branching into Child 1 [forbid(A, v, t)] and Child 2 [forbid(B, v, t)] guarantee zero valid solutions are discarded?"
              scenario="CBS High-Level split on vertex conflict (A, B, v, t)"
              options={[
                { id: 'a', label: 'Because every conflict-free joint plan must keep at least one of A or B out of cell v at timestep t, so every valid solution lies in Child 1’s subtree, Child 2’s subtree, or both' },
                { id: 'b', label: 'Because Agent A is always required to yield to Agent B in MAPF' },
                { id: 'c', label: 'Because CBS deletes all constraints after replanning one agent' },
                { id: 'd', label: 'Because Space-Time A* never allows agents to wait in place' },
              ]}
              correctId="a"
              explanation="Every valid joint plan must satisfy ¬(pos_A(t)=v ∧ pos_B(t)=v), which by De Morgan's law is logically equivalent to (pos_A(t)≠v) ∨ (pos_B(t)≠v). Thus the two branches form a covering split of all valid plans; combined with Best-First order on Sum-of-Costs, CBS is provably complete and optimal."
            />
          ),
          terms: ['covering split', 'EECBS', 'Prioritized Planning'],
          notes: (
            <p>
              Note on scale: in dense 500-robot warehouses, exact CBS can hit exponential CT blowup on symmetric bottlenecks;
              production systems use <strong>ECBS / EECBS</strong> (bounded-suboptimal Focal Search with a user-set
              suboptimality factor <MathFormula tex="w = 1.05" />) or <strong>PBS</strong> (Priority-Based Search).
            </p>
          ),
        },
      ],
    },
    {
      id: 'nash-equilibria-and-ortools-sla',
      number: '11.3.2',
      title: 'Nash Equilibria Intuition & Production OR-Tools SLA Observability',
      depth: 'internals',
      summary:
        'Contrast centralized MAPF coordination against selfish Nash Equilibria (Braess’s Paradox), and engineer production OR-Tools CP-SAT solvers with strict wall-clock SLAs and gap telemetry.',
      prerequisites: ['Section 11.3.1 (MAPF) & Chapter 7 (Adversarial / Game Theory)'],
      terms: ['Nash Equilibrium', 'Price of Anarchy', 'Braess paradox', 'OR-Tools', 'CP-SAT', 'optimality gap', 'incumbent'],
      slides: [
        {
          id: 'nash-equilibria-routing',
          title: 'Centralized Coordination vs. Selfish Agents: Nash Equilibria & Price of Anarchy',
          subtitle: 'When autonomous vehicles or packets choose routes selfishly instead of obeying CBS, individual rationality can make everyone slower!',
          tag: 'Game Theory Bridge',
          takeaway: 'A Nash Equilibrium is a strategy profile where no agent can improve its own cost by unilaterally switching; the ratio between worst-case Nash cost and coordinated social optimum is the Price of Anarchy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Nash Equilibrium Definition
                  </div>
                  <MathFormula
                    tex="\forall i,\; \forall s'_i:\quad c_i(s^*_i,\, s^*_{-i}) \le c_i(s'_i,\, s^*_{-i})"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    No single agent <MathFormula tex="i" /> has a unilateral incentive to deviate from{' '}
                    <MathFormula tex="s^*_i" /> given others’ choices <MathFormula tex="s^*_{-i}" />. Unlike zero-sum
                    minimax games (Ch 7), general-sum congestion games need NOT yield socially optimal outcomes!
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Braess’s Paradox (Selfish Routing)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li><strong>Before shortcut:</strong> 4,000 drivers split 50/50 across North &amp; South routes → commute = <strong>65 min</strong> each.</li>
                      <li><strong>Add 0-minute express bridge</strong> between the two midpoints: every selfish driver switches to use the bridge!</li>
                      <li><strong>New Nash Equilibrium:</strong> Both congested halves get overloaded → commute worsens to <strong>80 min</strong> for everyone!</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                <strong>System Design Insight:</strong> Centralized <strong>CBS</strong> (for fleet-owned warehouse robots)
                enforces the social optimum (one robot yields in the alcove so total Sum-of-Costs stays minimal). In
                open multi-owner networks (rideshare, internet packets), you must instead design{' '}
                <strong>congestion tolls / VCG mechanisms</strong> so the selfish Nash Equilibrium aligns with the
                social optimum!
              </div>
            </div>
          ),
          terms: ['Nash Equilibrium', 'Price of Anarchy', 'Braess paradox'],
          notes: (
            <p>
              In Roughgarden–Tardos congestion networks with affine latency, the <strong>Price of Anarchy</strong> is
              bounded by <MathFormula tex="4/3" /> (up to 33% worse than a centralized planner). In discrete MAPF
              corridors, uncoordinated selfish robots can deadlock permanently (infinite Price of Anarchy!) unless a
              coordinator or reservation protocol enforces tie-breaking.
            </p>
          ),
        },
        {
          id: 'ortools-sla-observability',
          title: 'Production OR-Tools Solver SLA Observability',
          subtitle: 'Combinatorial solvers (CP-SAT, MIP, VRP) are anytime algorithms — wrap them in hard deadlines, gap telemetry, and safe fallbacks.',
          tag: 'Production Engineering',
          takeaway: 'Never block a production microservice on an unbounded solver.Solve(): enforce max_time_in_seconds, log anytime (UB − LB)/UB optimality gaps via callbacks, pin random_seed, and ship a deterministic fallback.',
          visual: (
            <CodeWalkthrough
              title="Production Google OR-Tools CP-SAT SLA Wrapper"
              filename="ortools_sla_service.py"
              language="python"
              code={ORTOOLS_SLA_CODE}
              steps={[
                {
                  title: 'Stream anytime incumbent & optimality gap telemetry',
                  lines: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
                  tag: 'Observability',
                  explanation:
                    'Each time CP-SAT finds a better feasible solution (incumbent UB) or tightens its dual lower bound (LB), record (wall_time, UB, LB, gap). Most real dispatch runs hit <1% gap in 200 ms even when proving 0% optimality takes 20 minutes!',
                },
                {
                  title: 'Pin deadline, determinism seed & worker threads',
                  lines: [15, 16, 17, 18, 19],
                  tag: 'SLA guard',
                  explanation:
                    'max_time_in_seconds caps tail latency strictly. Note: multi-worker CP-SAT (num_search_workers=8) can be non-deterministic across CPU contention; pin num_search_workers=1 for exact replay debugging.',
                },
                {
                  title: 'Branch strictly on solver status & fallback safely',
                  lines: [21, 22, 24, 25, 26, 28],
                  tag: 'Fallback',
                  explanation:
                    'OPTIMAL and FEASIBLE both return valid constraint-satisfying plans (inspecting gap for quality SLOs). UNKNOWN (timeout before first incumbent) or INFEASIBLE (over-constrained request) trigger a deterministic greedy fallback or conflict explanation.',
                },
              ]}
            />
          ),
          terms: ['OR-Tools', 'CP-SAT', 'optimality gap', 'incumbent', 'dual bound'],
          notes: (
            <>
              <Callout kind="production" title="Staff Observability Checklist for Optimization Services">
                Track four Prometheus/OpenTelemetry metrics on every solver call: (1) <strong>Status distribution</strong>{' '}
                (<code>OPTIMAL</code> vs <code>FEASIBLE</code> vs <code>UNKNOWN</code> vs <code>INFEASIBLE</code>), (2){' '}
                <strong>Time-to-first-feasible</strong> (TTFF), (3) <strong>Final relative optimality gap</strong>{' '}
                <MathFormula tex="|UB - LB| / \max(1, |UB|)" />, and (4) <strong>Fallback invocation rate</strong>. A
                spike in <code>INFEASIBLE</code> almost always signals an upstream data/constraint bug, not a solver bug!
              </Callout>
              <Callout kind="pitfall" title="The Heavy-Tailed 99.9th Percentile Trap">
                Combinatorial solvers exhibit heavy-tailed runtime distributions: 99% of dispatch batches solve to{' '}
                <code>OPTIMAL</code> in 40 ms, while 0.1% hit a pathological symmetry and hang for hours unless bounded by{' '}
                <code>max_time_in_seconds</code>. Always test solver SLAs under worst-case symmetric load!
              </Callout>
            </>
          ),
        },
        {
          id: 'ortools-check-2',
          title: 'Retrieval Check: Interpreting OR-Tools CP-SAT Status & Gap Under SLA',
          subtitle: 'Make the right production triage call when a solver hits its deadline.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Your production OR-Tools CP-SAT routing service has a 2.0 s wall-clock SLA (max_time_in_seconds = 2.0). At t = 2.0 s, Solve() returns status = FEASIBLE with ObjectiveValue (UB) = 1,004 and BestObjectiveBound (LB) = 1,000. How should the service respond?"
              scenario="OR-Tools CP-SAT · deadline = 2.0 s · status = FEASIBLE · UB = 1004 · LB = 1000"
              options={[
                { id: 'a', label: 'Reject the request as failed because status is not OPTIMAL' },
                { id: 'b', label: 'Remove max_time_in_seconds and retry synchronously until OPTIMAL' },
                { id: 'c', label: 'Treat LB = 1000 as the executable route' },
                { id: 'd', label: 'Serve the incumbent plan (UB = 1,004) and log a 0.4% optimality gap — it satisfies 100% of hard constraints and is provably within 0.4% of global optimality' },
              ]}
              correctId="d"
              explanation="FEASIBLE means CP-SAT found a valid solution satisfying every hard constraint, and the dual bound LB = 1,000 proves the true unknown global optimum cannot be better than 1,000 — capping suboptimality at (1004 − 1000)/1004 ≈ 0.40%! Only UNKNOWN (no incumbent found) or INFEASIBLE requires falling back."
            />
          ),
          terms: ['FEASIBLE vs UNKNOWN', 'dual lower bound', 'anytime SLA'],
          notes: (
            <p>
              This concludes Chapters 9–11 of Book #34 (Artificial Intelligence): from probabilistic DAGs and causal
              interventions, through Bellman contractions, POMDPs, and Tabular RL, all the way to 2024–2026
              neuro-symbolic theorem provers, multi-agent CBS coordination, and production solver SLAs!
            </p>
          ),
        },
      ],
    },
  ],
};
