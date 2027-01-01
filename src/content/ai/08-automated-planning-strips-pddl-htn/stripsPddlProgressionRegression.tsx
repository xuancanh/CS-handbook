import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function ProgressionVsRegressionSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between forward progression state-space search and backward regression search over goal preimages"
    >
      <defs>
        <marker id="prArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="prArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Forward Progression */}
      <rect x="14" y="12" width="382" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Forward Progression Search (s₀ → Goal)
      </text>
      <text x="32" y="50" fontSize="9.1" fill="var(--text-muted)">
        Explores EVERY applicable action — even completely irrelevant ones!
      </text>

      <rect x="34" y="88" width="90" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="79" y="112" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Init s₀
      </text>

      {[
        { y: 66, lbl: 'Fly(P1,SFO,JFK)', tone: 'ok' },
        { y: 100, lbl: 'Buy(Socks,101)', tone: 'danger' },
        { y: 134, lbl: 'Paint(Chair,Red)', tone: 'danger' },
        { y: 168, lbl: 'Buy(Milk,99)', tone: 'danger' },
      ].map((act) => (
        <g key={act.lbl}>
          <line x1="124" y1="108" x2="184" y2={act.y + 12} stroke={`var(--${act.tone})`} strokeWidth="1.4" markerEnd="url(#prArr)" />
          <rect
            x="186"
            y={act.y}
            width="192"
            height="24"
            rx="5"
            fill={`var(--${act.tone}-soft)`}
            stroke={`var(--${act.tone})`}
          />
          <text x="282" y={act.y + 15} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            {act.lbl}
          </text>
        </g>
      ))}

      {/* Right: Backward Regression */}
      <rect x="424" y="12" width="382" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="442" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Backward Regression Search (Goal → s₀)
      </text>
      <text x="442" y="50" fontSize="9.1" fill="var(--text-muted)">
        Branches ONLY on relevant &amp; consistent actions: G ∩ Add(a) ≠ ∅, G ∩ Del(a) = ∅
      </text>

      <rect x="668" y="88" width="118" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="727" y="106" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Goal G:
      </text>
      <text x="727" y="121" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        At(C1, JFK)
      </text>

      <line x1="668" y1="110" x2="628" y2="110" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#prArrOk)" />

      <rect x="444" y="76" width="182" height="68" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="535" y="96" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--accent)">
        Regress via Unload(C1, p, JFK):
      </text>
      <text x="535" y="114" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        G&apos; = (G \ Add) ∪ Pre
      </text>
      <text x="535" y="131" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        In(C1, p) ∧ At(p, JFK)
      </text>

      <text x="615" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Zero irrelevant Buy/Paint actions ever generated — but watch out for unreachable states!
      </text>
    </svg>
  );
}

const PDDL_SCHEMA_CODE = `# Python representation of a lifted STRIPS / PDDL Action Schema
class ActionSchema:
    name = "Fly(?p, ?from, ?to)"
    parameters = [("?p", "Plane"), ("?from", "Airport"), ("?to", "Airport")]
    precondition = ["At(?p, ?from)", "NotEqual(?from, ?to)"]
    add_effects  = ["At(?p, ?to)"]
    del_effects  = ["At(?p, ?from)"]

def apply_strips(state: set[str], ground_act) -> set[str]:
    assert all(p in state for p in ground_act.pre)  # Applicable?
    # Transition: s' = (s \ Del(a)) U Add(a)
    return (state - set(ground_act.del_effects)) | set(ground_act.add_effects)

def regress_goal(goal: set[str], ground_act) -> set[str] | None:
    # Relevant (achieves >= 1 goal) AND Consistent (deletes NO goal)
    if not (goal & set(ground_act.add_effects)):
        return None
    if goal & set(ground_act.del_effects):
        return None
    return (goal - set(ground_act.add_effects)) | set(ground_act.pre)`;

export const stripsPddlProgressionRegressionTopic: Topic = {
  id: 'strips-pddl-progression-regression',
  number: '8.1',
  title: 'STRIPS, ADL, PDDL & Progression vs. Regression Search',
  summary:
    'Represent classical AI planning problems cleanly in STRIPS/ADL/PDDL, ground lifted schemas without memory blowup, and contrast progression vs. regression search.',
  status: 'ready',
  sections: [
    {
      id: 'strips-adl-pddl-representations',
      number: '8.1.1',
      title: 'Classical STRIPS, ADL & PDDL Preconditions and Effects',
      depth: 'concept',
      summary:
        'Factor AI world states into atomic fluents under the Closed World Assumption and model actions via Preconditions, Add lists, and Delete lists.',
      prerequisites: ['Chapters 2–3 (State-space search) & Chapter 6 (Predicates)'],
      terms: ['STRIPS', 'PDDL', 'ADL', 'fluent', 'Closed World Assumption', 'precondition', 'add effect', 'delete effect', 'grounding'],
      slides: [
        {
          id: 'planning-vocab-primer',
          title: 'Why Automated Planning Factors States Into Fluents & Schemas',
          subtitle: 'Giving search algorithms access to the internal structure of states and actions.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Unlike black-box A* where actions are opaque code functions, STRIPS/PDDL exposes preconditions and effects explicitly — unlocking automatic domain-independent heuristics!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.52rem 0.78rem',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> In Chapter 3, A* treated each state
                as an opaque struct and required a human to hand-code a custom heuristic (Manhattan distance, PDB) for
                every new puzzle. <strong>Automated Planning</strong> asks: if we describe actions declaratively in a
                standard language (<strong>PDDL</strong>), can one planner solve logistics, robotics, Mars rovers, and
                cloud deployments automatically without custom heuristics?
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      STRIPS State &amp; Action Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Fluent (Fact):</strong> Ground positive atom describing a state property, e.g.{' '}
                        <code>At(C1, SFO)</code>.
                      </li>
                      <li>
                        <strong>Closed World Assumption (CWA):</strong> Any fluent <em>absent</em> from state{' '}
                        <MathFormula tex="s" /> is assumed <code>False</code>!
                      </li>
                      <li>
                        <strong>STRIPS Action <MathFormula tex="a = \langle \text{Pre}, \text{Add}, \text{Del} \rangle" />:</strong>{' '}
                        Applicable iff <MathFormula tex="\text{Pre}(a) \subseteq s" />; next state is{' '}
                        <MathFormula tex="(s \setminus \text{Del}(a)) \cup \text{Add}(a)" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      ADL &amp; PDDL Extensions
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>PDDL (Planning Domain Definition Language):</strong> Separates reusable{' '}
                        <em>Domain</em> (predicates + lifted schemas) from <em>Problem</em> (objects, init, goal).
                      </li>
                      <li>
                        <strong>ADL (Action Description Language):</strong> Extends STRIPS with negative/disjunctive
                        preconditions, <code>forall</code>/<code>exists</code> quantifiers, and{' '}
                        <strong>conditional effects</strong> (<code>when</code>).
                      </li>
                      <li>
                        <strong>Frame Problem Solved:</strong> Everything not listed in <code>Add</code> or{' '}
                        <code>Del</code> persists automatically!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classical planning assumes a deterministic, fully observable, discrete, static world (single-agent). Notice
                the contrast with Chapter 6’s OWL Open World Assumption: classical STRIPS uses the{' '}
                <strong>Closed World Assumption</strong> — a state <MathFormula tex="s" /> is simply a set of{' '}
                <em>positive</em> ground fluents, and anything omitted is False.
              </p>
              <p>
                By explicitly exposing <code>Pre(a)</code>, <code>Add(a)</code>, and <code>Del(a)</code>, a planner can
                inspect <em>why</em> an action works and automatically synthesize admissible and relaxed-plan heuristics!
              </p>
            </>
          ),
        },
        {
          id: 'pddl-code-and-grounding-blowup',
          title: 'Lifted Action Schemas, Grounding Blowup & Transition Semantics',
          subtitle: 'How PDDL schemas compile down to grounded propositional actions — and where memory explodes.',
          tag: 'Code & Grounding',
          takeaway: 'Grounding an arity-k schema over |O| objects creates O(|O|ᵏ) actions — keep predicate arities small and split multi-argument actions into typed stages!',
          visual: (
            <CodeWalkthrough
              title="STRIPS Progression & Regression Core"
              filename="strips_core.py"
              language="python"
              code={PDDL_SCHEMA_CODE}
              steps={[
                {
                  title: 'Lifted PDDL Action Schema',
                  lines: [1, 2, 3, 4, 5, 6, 7],
                  tag: 'Lifted Schema',
                  explanation:
                    'Parameters (?p, ?from, ?to) let one schema describe flights between ANY pair of airports. With 20 planes and 50 airports, grounding creates 20 × 50 × 50 = 50,000 ground actions!',
                },
                {
                  title: 'Forward STRIPS Transition',
                  lines: [9, 10, 11, 12],
                  tag: 'Progression',
                  explanation:
                    'Verify all preconditions hold in s, subtract deleted fluents Del(a), and union added fluents Add(a). Subtracting Del BEFORE adding Add ensures adding+deleting the same fluent keeps it True (PDDL semantics!).',
                },
                {
                  title: 'Backward Goal Regression',
                  lines: [14, 15, 16, 17, 18, 19, 20],
                  tag: 'Regression',
                  explanation:
                    'An action can be the final step achieving goal G iff it adds at least one fluent in G and deletes ZERO fluents in G!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look at line 12: <MathFormula tex="(s \setminus \text{Del}(a)) \cup \text{Add}(a)" />. Notice the order!
                In PDDL, if an action lists the same fluent in both delete and add effects (common when grounding{' '}
                <code>?from = ?to</code> if not guarded!), <strong>add overrides delete</strong>.
              </p>
              <Callout kind="pitfall" title="Grounding Explosion (Fast Downward Translator Bottleneck)">
                If you write a 5-parameter PDDL action <code>move(?robot, ?item, ?box, ?from, ?to)</code> over 30
                objects, grounding produces <MathFormula tex="30^5 = 24.3\text{ million}" /> ground actions before
                search even begins! Always factor PDDL schemas into typed binary/ternary actions (<code>pick</code>,{' '}
                <code>move</code>, <code>drop</code>) or use lifted planning when object counts hit thousands.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-strips-semantics',
          title: 'Retrieval Check: STRIPS Semantics & Grounding Cost',
          subtitle: 'Verify the exact next state under STRIPS transition rules and grounding scaling.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A PDDL domain defines a 4-parameter action Transfer(?truck, ?pkg, ?src, ?dst) without type restrictions over 10 objects total (trucks, packages, and cities combined). In state s = {At(T1, NY), At(P1, NY)}, action Load(T1, P1, NY) has Pre = {At(T1, NY), At(P1, NY)}, Add = {In(P1, T1)}, Del = {At(P1, NY)}."
              prompt="What is the state after applying Load(T1, P1, NY), and how many raw groundings does untyped Transfer have?"
              options={[
                {
                  id: 'a',
                  label: 'New state = {At(T1, NY), In(P1, T1)}; untyped Transfer produces 10⁴ = 10,000 groundings (typing shrinks this dramatically!)',
                  detail: 'Del removes At(P1, NY), Add inserts In(P1, T1), while At(T1, NY) persists by the Frame assumption',
                },
                {
                  id: 'b',
                  label: 'New state = {In(P1, T1)} only, because STRIPS clears unmentioned fluents unless re-added',
                  detail: 'STRIPS deletes all previous state facts every step',
                },
                {
                  id: 'c',
                  label: 'New state = {At(T1, NY), At(P1, NY), In(P1, T1)}; Transfer produces 4¹⁰ groundings',
                  detail: 'Add effects never delete preconditions',
                },
                {
                  id: 'd',
                  label: 'Load is inapplicable because Closed World Assumption forbids In(P1, T1) from being false initially',
                  detail: 'Missing facts cannot be added later',
                },
              ]}
              correctId="a"
              explanation="(s \ Del) ∪ Add removes At(P1, NY), keeps At(T1, NY), and adds In(P1, T1). Meanwhile, grounding a 4-parameter untyped schema over 10 objects enumerates 10⁴ = 10,000 combinations — typing (?truck - truck, ?pkg - pkg, ?src - city, ?dst - city) cuts that by orders of magnitude!"
            />
          ),
          notes: (
            <p>
              Always declare explicit PDDL <code>:types</code> and static invariants (e.g. <code>(road ?from ?to)</code>)
              so Fast Downward’s reachability preprocessor prunes impossible groundings immediately.
            </p>
          ),
        },
      ],
    },
    {
      id: 'progression-vs-regression-search',
      number: '8.1.2',
      title: 'Progression (Forward) vs. Regression (Backward) Search',
      depth: 'mechanism',
      summary:
        'Compare forward progression against backward goal regression, compute weakest preimages, and spot spurious unreachable regression states.',
      prerequisites: ['Section 8.1.1 (STRIPS preconditions/effects)'],
      terms: ['progression', 'regression', 'relevant action', 'consistent action', 'weakest preimage', 'spurious state'],
      slides: [
        {
          id: 'progression-vs-regression-diagram',
          title: 'Forward Progression vs. Backward Regression',
          subtitle: 'Searching forward from Init vs. walking backward from Goal subgoals.',
          tag: 'Search Direction',
          takeaway: 'Regression focuses strictly on goal-relevant actions, avoiding huge forward branching — yet can step into spurious states unreachable from Init.',
          visual: <ProgressionVsRegressionSvg />,
          notes: (
            <>
              <p>
                Suppose an online shopping/logistics planner starts with 1,000 items in a catalog and wants{' '}
                <code>At(C1, JFK)</code>. Forward progression sees 1,000 irrelevant <code>Buy(...)</code> actions at{' '}
                <MathFormula tex="s_0" />! Backward regression inspects the goal <code>At(C1, JFK)</code> and asks{' '}
                <em>“Which actions actually add At(C1, JFK)?”</em> — immediately focusing on <code>Unload(C1, ?, JFK)</code>.
              </p>
              <p>
                Notice that a regression node is a <strong>partial state</strong> (a conjunction of subgoals that must be
                true), NOT a complete world state! Search terminates when the current subgoal set <MathFormula tex="G" />{' '}
                becomes a subset of the initial state (<MathFormula tex="G \subseteq s_0" />).
              </p>
            </>
          ),
        },
        {
          id: 'regression-worked-and-spurious-trap',
          title: 'Worked Hand Example: Regression Preimage & Spurious Unreachable States',
          subtitle: 'Tracing a 2-step Cargo regression and discovering how backward search creates impossible states.',
          tag: 'Worked Example',
          takeaway: 'In regression, G\' = (G \\ Add(a)) ∪ Pre(a) requires both Relevance (G ∩ Add ≠ ∅) and Consistency (G ∩ Del = ∅) — yet invariants like "Plane in 1 place" can still be violated!',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Valid Regression Trace
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <li>
                    Goal <MathFormula tex="G_0 = \{\text{At}(C1,\text{JFK}), \text{At}(C2,\text{JFK})\}" />.
                  </li>
                  <li>
                    Apply backward <code>Unload(C1, P1, JFK)</code> (Relevant: adds <code>At(C1,JFK)</code>; Consistent:
                    deletes <code>In(C1,P1) ∉ G₀</code>):
                    <br />
                    <MathFormula tex="G_1 = \{\text{In}(C1,P1), \text{At}(P1,\text{JFK}), \text{At}(C2,\text{JFK})\}" />.
                  </li>
                  <li>
                    Apply backward <code>Unload(C2, P1, JFK)</code>:
                    <br />
                    <MathFormula tex="G_2 = \{\text{In}(C1,P1), \text{In}(C2,P1), \text{At}(P1,\text{JFK})\}" />.
                  </li>
                  <li>Now regress <code>Fly(P1, SFO, JFK)</code>, then both <code>Load</code>s → reaches <MathFormula tex="s_0" />!</li>
                </ol>
              </div>

              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Spurious State Trap in Regression!
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <li>
                    Suppose at <MathFormula tex="G_1 = \{\text{In}(C1,P1), \text{At}(P1,\text{JFK}), \text{At}(C2,\text{JFK})\}" />{' '}
                    the search foolishly tries regressing <code>Fly(P1, SFO, JFK)</code> <em>before</em> unloading C2!
                  </li>
                  <li>
                    Is <code>Fly</code> relevant? Yes (adds <code>At(P1,JFK)</code>). Consistent? Yes (deletes{' '}
                    <code>At(P1,SFO) ∉ G₁</code>)!
                  </li>
                  <li>
                    Result: <MathFormula tex="G_{\text{bad}} = \{\text{In}(C1,P1), \text{At}(P1,\text{SFO}), \text{At}(C2,\text{JFK})\}" />!
                  </li>
                  <li>
                    Wait — if next it needs <code>At(P1, JFK)</code> for C2, it generates{' '}
                    <code>{'At(P1,SFO) ∧ At(P1,JFK)'}</code> — an <strong>impossible zombie state</strong> where P1 is
                    in two cities at once!
                  </li>
                </ol>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at why modern state-of-the-art planners (Fast Downward, FF, LAMA) almost universally run{' '}
                <strong>Forward Progression</strong> guided by strong backward-inspired heuristics (<MathFormula tex="h^{\text{FF}}, h^{\text{LM-cut}}" />
                )! Forward search only ever visits genuinely reachable physical states, while delete-relaxation
                heuristics supply the goal-relevance focus that blind progression lacked.
              </p>
            </>
          ),
        },
        {
          id: 'check-regression-consistency',
          title: 'Retrieval Check: Regression Relevance & Consistency',
          subtitle: 'Verify when an action can validly regress a subgoal set G.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Goal set is G = {At(P1, JFK), In(C1, P1)}. Candidate action is Load(C1, P1, SFO) with Pre = {At(C1, SFO), At(P1, SFO)}, Add = {In(C1, P1)}, Del = {At(C1, SFO)}."
              prompt="Is Load(C1, P1, SFO) both relevant and consistent for regressing G, and what does the regressed goal G' look like?"
              options={[
                {
                  id: 'a',
                  label: 'Inconsistent, because P1 cannot be at SFO and JFK simultaneously',
                  detail: 'Regression automatically checks domain-wide mutex invariants',
                },
                {
                  id: 'b',
                  label: 'Irrelevant, because Load does not add At(P1, JFK)',
                  detail: 'An action must achieve ALL goals in G to be relevant',
                },
                {
                  id: 'c',
                  label: 'Relevant and consistent! G\' = {At(P1, JFK), At(C1, SFO), At(P1, SFO)} — illustrating how pure STRIPS regression can create a spurious state needing mutex pruning',
                  detail: 'G ∩ Add = {In(C1,P1)} ≠ ∅ and G ∩ Del = ∅, so raw STRIPS regression admits it even though P1 is in two places!',
                },
                {
                  id: 'd',
                  label: 'G\' = {At(P1, JFK), In(C1, P1), At(C1, SFO)}',
                  detail: 'Add effects remain in G\' after regression',
                },
              ]}
              correctId="c"
              explanation="Syntactically, Load adds In(C1, P1) ∈ G (Relevant) and deletes At(C1, SFO) ∉ G (Consistent). Computing (G \ Add) ∪ Pre removes In(C1, P1) and inserts At(C1, SFO), At(P1, SFO), leaving At(P1, JFK) alongside At(P1, SFO)! Detecting that At(P1, JFK) and At(P1, SFO) are mutually exclusive requires e.g. GraphPlan mutexes or SAS+ multi-valued variables."
            />
          ),
          notes: (
            <p>
              That exact insight motivated <strong>GraphPlan mutexes</strong> (Topic 8.2.1) and Fast Downward’s{' '}
              <strong>SAS+ finite-domain variable translation</strong> (grouping mutually exclusive fluents like{' '}
              <code>At(P1, SFO)</code> vs. <code>At(P1, JFK)</code> into one variable <code>loc(P1) ∈ {'{SFO, JFK}'}</code>)!
            </p>
          ),
        },
      ],
    },
  ],
};
