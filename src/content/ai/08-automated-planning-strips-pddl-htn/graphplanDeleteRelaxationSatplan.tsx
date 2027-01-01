import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, MathFormula, StateTrace } from '@/primitives';
import { PddlRelaxedPlanLab } from './labs/PddlRelaxedPlanLab';

function GraphPlanMutexSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="GraphPlan alternating fact and action layers with the five mutual exclusion invariants"
    >
      {/* Left: Alternating Layers */}
      <rect x="14" y="12" width="382" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Polynomial Planning Graph (P₀ → A₀ → P₁ → ...)
      </text>
      <text x="30" y="50" fontSize="9.1" fill="var(--text-muted)">
        Layered DAG: includes No-Op(f) persistence actions + mutex arcs
      </text>

      {/* P0 */}
      <rect x="28" y="66" width="96" height="132" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="76" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        P₀ (Init)
      </text>
      <rect x="36" y="96" width="80" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="76" y="113" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        At(P1,SFO)
      </text>
      <rect x="36" y="132" width="80" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="76" y="149" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        At(C1,SFO)
      </text>

      {/* A0 */}
      <rect x="150" y="66" width="110" height="132" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="205" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        A₀ (Actions)
      </text>
      <rect x="158" y="94" width="94" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="205" y="111" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fly(SFO→JFK)
      </text>
      <rect x="158" y="140" width="94" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="205" y="157" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Load(C1,P1)
      </text>
      {/* Mutex curved arc between Fly and Load */}
      <path d="M 158 107 Q 140 130 158 153" fill="none" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="137" y="133" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        ⊗
      </text>

      {/* P1 */}
      <rect x="286" y="66" width="96" height="132" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="334" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        P₁ (Facts)
      </text>
      <rect x="294" y="94" width="80" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="334" y="111" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        At(P1,JFK)
      </text>
      <rect x="294" y="140" width="80" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="334" y="157" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        In(C1,P1)
      </text>
      <path d="M 374 107 Q 388 130 374 153" fill="none" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="382" y="133" fontSize="9" fontWeight="700" fill="var(--danger)">
        ⊗
      </text>

      {/* Right: 5 Mutex Rules */}
      <rect x="414" y="12" width="392" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="430" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. The 5 GraphPlan Mutex Rules (Pairwise Conflicts)
      </text>
      <text x="430" y="50" fontSize="9.1" fill="var(--text-muted)">
        Two items are mutex if they can NEVER coexist at the same layer
      </text>

      {[
        { y: 64, t: '1. Inconsistent Effects (Actions):', s: 'a₁ deletes an add-effect of a₂ (Del(a₁) ∩ Add(a₂) ≠ ∅)' },
        { y: 92, t: '2. Interference (Actions):', s: 'a₁ deletes a precondition of a₂ (Del(a₁) ∩ Pre(a₂) ≠ ∅)' },
        { y: 120, t: '3. Competing Needs (Actions):', s: 'Pre(a₁) and Pre(a₂) contain a mutex pair at layer Pᵢ' },
        { y: 152, t: '4. Negated Literals (Facts):', s: 'f and ¬f (in ADL/negated fluents) are always mutex' },
        { y: 180, t: '5. Inconsistent Support (Facts):', s: 'ALL pairs of achievers (a₁ for f₁, a₂ for f₂) are mutex!' },
      ].map((r) => (
        <g key={r.t}>
          <text x="430" y={r.y + 11} fontSize="9.2" fontWeight="700" fill="var(--text)">
            {r.t}
          </text>
          <text x="430" y={r.y + 23} fontSize="8.3" fill="var(--text-secondary)">
            {r.s}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const graphplanDeleteRelaxationSatplanTopic: Topic = {
  id: 'graphplan-delete-relaxation-satplan',
  number: '8.2',
  title: 'GraphPlan Mutexes, Delete-Relaxation (hFF/hadd) & SATPlan',
  summary:
    'Discover GraphPlan’s polynomial mutex propagation, derive Delete-Relaxation heuristics (hmax, hadd, hFF + landmarks), and compile bounded planning into SAT (SATPlan).',
  status: 'ready',
  sections: [
    {
      id: 'graphplan-mutex-invariants',
      number: '8.2.1',
      title: 'GraphPlan & Mutex Invariants',
      depth: 'mechanism',
      summary:
        'Build polynomial planning graphs with pairwise mutual-exclusion links to lower-bound plan horizons and extract parallel plans.',
      prerequisites: ['Section 8.1.1 (STRIPS preconditions/effects)'],
      terms: ['GraphPlan', 'Planning Graph', 'No-Op', 'mutex', 'inconsistent effects', 'interference', 'competing needs', 'inconsistent support', 'level-off'],
      slides: [
        {
          id: 'graphplan-vocab-diagram',
          title: 'GraphPlan: Polynomial Reachability + Pairwise Conflict Tracking',
          subtitle: 'Why building a layered graph avoids exponential state-space explosion during reachability analysis.',
          tag: 'Algorithm & Invariants',
          takeaway: 'A Planning Graph grows only polynomially in facts & actions per layer; mutex pairs capture why two actions or facts cannot occur simultaneously.',
          visual: <GraphPlanMutexSvg />,
          notes: (
            <>
              <p>
                Blum &amp; Furst (1995) invented <strong>GraphPlan</strong> to bypass blind state-space search. Instead
                of branching into <MathFormula tex="2^F" /> complete states, GraphPlan builds an alternating DAG of{' '}
                <em>Fact Layers</em> (<MathFormula tex="P_0, P_1, \dots" />) and <em>Action Layers</em> (
                <MathFormula tex="A_0, A_1, \dots" />). Every fact <MathFormula tex="f \in P_i" /> also gets a dummy{' '}
                <strong>No-Op(f)</strong> persistence action carrying <MathFormula tex="f" /> forward into{' '}
                <MathFormula tex="P_{i+1}" />.
              </p>
              <p>
                Because <MathFormula tex="P_i \subseteq P_{i+1}" /> monotonically and mutexes can only{' '}
                <em>shrink</em> as layers grow, the graph inevitably reaches a <strong>level-off layer</strong> where{' '}
                <MathFormula tex="P_{k+1} = P_k" /> and <MathFormula tex="\text{Mutex}(P_{k+1}) = \text{Mutex}(P_k)" />!
              </p>
            </>
          ),
        },
        {
          id: 'graphplan-extraction-trace',
          title: 'Worked Trace: GraphPlan Expansion, Extraction & Level-Off Halting',
          subtitle: 'Tracing why goals present at P₁ may still fail extraction until P₂ (and when unsolvable problems halt).',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="GraphPlan on Cargo: Init={At(C1,SFO), At(P1,SFO)}, Goal={At(C1,JFK)}"
              columns={['Layer / Step', 'Facts & Mutexes', 'Planner Decision']}
              steps={[
                {
                  label: 'P₀ (Initial)',
                  status: 'normal',
                  summary: 'Seed P₀ with Init facts. Goals not yet present.',
                  state: {
                    'Layer': 'P₀',
                    'Facts': 'At(C1,SFO), At(P1,SFO)',
                    'Key Mutexes': 'None',
                    'Action': 'Expand A₀',
                  },
                },
                {
                  label: 'A₀ → P₁',
                  status: 'fault',
                  summary: 'Fly(P1,SFO,JFK) interferes with Load(C1,P1,SFO) via At(P1,SFO) ⇒ At(P1,JFK) ⊗ In(C1,P1) at P₁!',
                  state: {
                    'Layer': 'P₁',
                    'Facts': '+ In(C1,P1), At(P1,JFK)',
                    'Key Mutexes': 'At(P1,JFK) ⊗ In(C1,P1) (Inconsistent Support!)',
                    'Action': 'Unload(C1,P1,JFK) BLOCKED at A₁!',
                  },
                },
                {
                  label: 'A₁ → P₂',
                  status: 'normal',
                  summary: 'NoOp(In(C1,P1)) + Fly(P1,SFO,JFK) at A₁ are NOT mutex! Now P₂ has At(P1,JFK) and In(C1,P1) non-mutex.',
                  state: {
                    'Layer': 'P₂',
                    'Facts': 'In(C1,P1) & At(P1,JFK) now compatible!',
                    'Key Mutexes': 'Cleared for {In(C1,P1), At(P1,JFK)}',
                    'Action': 'Unload(C1,P1,JFK) now unlocked in A₂!',
                  },
                },
                {
                  label: 'A₂ → P₃ (Extract!)',
                  status: 'ok',
                  summary: 'Goal At(C1,JFK) appears in P₃! Backward extraction returns Load → Fly → Unload.',
                  state: {
                    'Layer': 'P₃',
                    'Facts': '+ At(C1,JFK) ★Goal',
                    'Key Mutexes': 'Goals non-mutex!',
                    'Action': 'Solution Extracted (3 steps)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle GraphPlan termination guarantee: what if a problem is <strong>unsolvable</strong>? If the
                planning graph levels off at layer <MathFormula tex="k" /> (so <MathFormula tex="P_k" /> and its mutexes
                stop changing) AND backward extraction fails with a set of nogoods <MathFormula tex="N_k" /> that
                equals <MathFormula tex="N_{k-1}" /> (no new subgoal sets become reachable), GraphPlan safely halts and
                declares <strong>UNSOLVABLE</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'check-graphplan-mutex',
          title: 'Retrieval Check: Identifying GraphPlan Action Mutex Types',
          subtitle: 'Distinguish Inconsistent Effects, Interference, and Competing Needs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="At layer A₀ in Air Cargo, Fly(P1, SFO, JFK) has Pre={At(P1,SFO)}, Add={At(P1,JFK)}, Del={At(P1,SFO)}, while Load(C1, P1, SFO) has Pre={At(C1,SFO), At(P1,SFO)}, Add={In(C1,P1)}, Del={At(C1,SFO)}."
              prompt="Which GraphPlan mutex condition makes Fly(P1, SFO, JFK) and Load(C1, P1, SFO) mutually exclusive at A₀?"
              options={[
                {
                  id: 'a',
                  label: 'Competing Needs, because At(C1,SFO) and At(P1,SFO) are mutex at P₀',
                  detail: 'Preconditions conflict at P₀',
                },
                {
                  id: 'b',
                  label: 'Inconsistent Support, because they add conflicting facts',
                  detail: 'Add effects cannot coexist',
                },
                {
                  id: 'c',
                  label: 'Inconsistent Effects, because Load deletes At(P1,SFO)',
                  detail: 'Load deletes a fluent added by Fly',
                },
                {
                  id: 'd',
                  label: 'Interference, because Fly deletes At(P1,SFO), which is a precondition required by Load',
                  detail: 'Del(Fly) ∩ Pre(Load) = {At(P1,SFO)} ≠ ∅',
                },
              ]}
              correctId="d"
              explanation="Fly deletes At(P1, SFO), and Load requires At(P1, SFO) as a precondition — that is the exact definition of Interference (Del(a₁) ∩ Pre(a₂) ≠ ∅). Neither action deletes the other's add-effect (not Inconsistent Effects), and P₀ has zero fact mutexes (not Competing Needs)."
            />
          ),
          notes: (
            <p>
              Also note that the first layer <MathFormula tex="k" /> where all goals appear pairwise non-mutex is an{' '}
              <strong>admissible lower bound</strong> on optimal parallel makespan (and can be used as a heuristic in A*)!
            </p>
          ),
        },
      ],
    },
    {
      id: 'delete-relaxation-hff-hadd-satplan',
      number: '8.2.2',
      title: 'Delete-Relaxation Heuristics (hmax, hadd, hFF) & SATPlan',
      depth: 'internals',
      summary:
        'Drop delete lists to build fast Relaxed Planning Graphs for hmax, hadd, and hFF (Fast-Forward), review landmarks (hLM-cut), and compile bounded planning into SATPlan.',
      prerequisites: ['Section 8.2.1 (Planning Graphs) & Chapter 5 (CDCL SAT)'],
      terms: ['delete relaxation', 'h+', 'hmax', 'hadd', 'hFF', 'helpful actions', 'LM-cut', 'SATPlan', 'explanatory frame axiom'],
      slides: [
        {
          id: 'delete-relaxation-derivation',
          title: 'Delete-Relaxation Heuristics: hᵐᵃˣ, hᵃᵈᵈ & hᶠᶠ (Fast-Forward)',
          subtitle: 'Pretending nothing is ever deleted makes facts monotonic — unlocking blazingly fast heuristics.',
          tag: 'Heuristic Theory',
          takeaway: 'hmax is admissible yet weak; hadd sums subgoals and double-counts shared steps; hFF extracts a deduplicated relaxed plan Π⁺ achieving both speed and high accuracy.',
          visual: (
            <Derivation
              title="Delete-Relaxation: Replace every action a = ⟨Pre, Add, Del⟩ with a⁺ = ⟨Pre, Add, ∅⟩"
              steps={[
                {
                  label: 'Optimal Relaxed Plan Cost h⁺(s) [NP-Hard!]',
                  tex: 'h^+(s) = \\text{length of shortest plan } \\Pi^+ \\text{ using delete-free actions } a^+',
                  note: 'Admissible lower bound on true optimal cost h*(s), yet computing h⁺(s) itself is NP-hard (Set Cover)!',
                },
                {
                  label: 'hᵐᵃˣ(s): Optimistic Max-Level Approximation',
                  tex: 'h^{\\max}(s) = \\max_{g \\in G} \\text{level}_{\\text{RPG}}(g) \\quad \\le \\quad h^+(s) \\le h^*(s)',
                  note: 'Polytime & admissible! Downside: ignores needing to achieve multiple distinct goals (sees 10 packages = same cost as 1!).',
                },
                {
                  label: 'hᵃᵈᵈ(s): Additive Subgoal Sum Approximation',
                  tex: 'h^{\\text{add}}(s) = \\sum_{g \\in G} \\Delta_{\\text{add}}(g), \\quad \\Delta_{\\text{add}}(a) = 1 + \\sum_{p \\in \\text{Pre}(a)} \\Delta_{\\text{add}}(p)',
                  note: 'Polytime & informative, yet inadmissible: if two goals share Fly(P1, SFO, JFK), hadd pays for Fly TWICE!',
                },
                {
                  label: 'hᶠᶠ(s): Fast-Forward Relaxed Plan Extraction (Hoffmann & Nebel 2001)',
                  tex: 'h^{\\text{FF}}(s) = |\\Pi^+_{\\text{extracted}}| \\quad \\text{where } \\Pi^+ \\text{ deduplicates shared achievers backward}',
                  note: 'Polytime! Satisfies hmax ≤ hFF ≤ hadd (usually tight near h⁺), plus extracts Helpful Actions in A₀ ∩ Π⁺ for Enforced Hill Climbing!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every modern classical planner relies on delete-relaxation or landmark abstractions. Notice how{' '}
                <strong>Fast-Forward (FF)</strong> fixes <MathFormula tex="h^{\text{add}}" />’s double-counting cleanly:
                after running the polytime Relaxed Planning Graph forward until goals appear, FF walks{' '}
                <em>backward</em> from the goals, greedily picking one achiever per unachieved subgoal and marking all
                of that achiever’s effects as satisfied so shared actions (like <code>Fly</code>) are counted{' '}
                <strong>only once</strong>!
              </p>
              <Callout kind="research" title="Admissible Landmarks (h_LM-cut) for Optimal A*">
                Because <MathFormula tex="h^{\text{FF}}" /> can occasionally overestimate <MathFormula tex="h^*" /> (even
                on relaxed problems, greedy extraction is not always minimal!), optimal planners like{' '}
                <strong>Fast Downward</strong> use <strong><MathFormula tex="h^{\text{LM-cut}}" /></strong> (Helmert
                &amp; Domshlak): it finds disjunctive <em>action landmarks</em> (cuts in the justification graph where at
                least one action in the cut must be executed) and sums their minimum action costs — staying{' '}
                <strong>100% admissible</strong> while vastly beating <MathFormula tex="h^{\text{max}}" />!
              </Callout>
            </>
          ),
        },
        {
          id: 'pddl-interactive-lab-slide',
          title: 'Interactive Lab: Planning Graph, Mutexes & hFF / hadd / hmax',
          subtitle: 'Compare Delete-Relaxation RPG against Full GraphPlan mutexes on Air Cargo & Flat-Tire domains.',
          tag: 'Interactive Lab',
          takeaway: 'In Domain A (Shared-Plane Cargo), verify why hmax = 2, hadd = 6, and hFF = 5 — then toggle Full GraphPlan to watch Interference mutexes block premature unloading.',
          visual: <PddlRelaxedPlanLab />,
          notes: (
            <p>
              Look at the three heuristic cards in Domain A: <code>hmax = 2</code> (only sees depth 2),{' '}
              <code>hadd = 6</code> (pays for <code>Fly</code> twice!), and <code>hFF = 5</code> (deduplicates{' '}
              <code>Fly</code>, extracting exact 5 relaxed actions <code>Load(C1), Load(C2), Fly, Unload(C1), Unload(C2)</code>!).
              Then switch to <strong>Full GraphPlan (With Mutexes)</strong> and step from <code>P1</code> to{' '}
              <code>P2</code> to see how mutexes enforce real sequential ordering.
            </p>
          ),
        },
        {
          id: 'satplan-compilation-and-check',
          title: 'SATPlan Compilation & Retrieval Check: Delete-Relaxation vs. SATPlan',
          subtitle: 'Encoding bounded T-step planning into propositional CNF for Kissat/CaDiCaL.',
          tag: 'SATPlan & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <div className="panel-box-title">SATPlan (Kautz &amp; Selman): Compiling Bounded Horizon T into CNF</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.55rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>1. Init &amp; Goal:</strong> Assert <MathFormula tex="f_0" /> for <MathFormula tex="f \in s_0" />,{' '}
                    <MathFormula tex="\neg f_0" /> for <MathFormula tex="f \notin s_0" /> (CWA!), and <MathFormula tex="g_T" />{' '}
                    for <MathFormula tex="g \in G" />.<br />
                    <strong>2. Action Axioms:</strong> <MathFormula tex="a_t \rightarrow \text{Pre}(a)_t \land \text{Add}(a)_{t+1} \land \neg\text{Del}(a)_{t+1}" />.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>3. Explanatory Frame Axioms (Compact!):</strong> If fluent <MathFormula tex="f" /> changes
                    truth value from <MathFormula tex="t" /> to <MathFormula tex="t+1" />, <em>some</em> action adding/deleting{' '}
                    <MathFormula tex="f" /> must have fired: <MathFormula tex="(\neg f_t \land f_{t+1}) \rightarrow \bigvee_{a: f \in \text{Add}(a)} a_t" />!<br />
                    <strong>4. Action Exclusion:</strong> Interfering actions cannot both be True at step <MathFormula tex="t" />.
                  </div>
                </div>
              </div>

              <CheckQuestion
                scenario="In a Cargo domain, two packages C1 and C2 start at SFO along with Plane P1, and both must reach JFK. You compute hmax, hadd, and hFF on the Delete-Relaxation RPG from this initial state."
                prompt="Why does hadd strictly overestimate hFF here, and which heuristic is guaranteed admissible for A*?"
                options={[
                  {
                    id: 'a',
                    label: 'hFF is guaranteed admissible because it runs backward extraction without delete lists',
                    detail: 'All delete-relaxation heuristics are admissible',
                  },
                  {
                    id: 'b',
                    label: 'hadd double-counts shared subgoal achievers like Fly(P1, SFO, JFK) across C1 and C2; only hmax (among {hmax, hadd, hFF}) is guaranteed admissible',
                    detail: 'hFF can overestimate h⁺ slightly if greedy backward extraction picks redundant achievers, whereas hmax ≤ h⁺ ≤ h* always holds',
                  },
                  {
                    id: 'c',
                    label: 'hadd ignores preconditions completely, while hmax sums action durations',
                    detail: 'hadd counts only goal atoms',
                  },
                  {
                    id: 'd',
                    label: 'SATPlan is inadmissible unless delete lists are removed from Explanatory Frame Axioms',
                    detail: 'Frame axioms inflate heuristic estimates',
                  },
                ]}
                correctId="b"
                explanation="hadd sums the recursive RPG cost of every goal independently, paying for shared Fly(P1, SFO, JFK) twice (6 vs. 5). Meanwhile, hFF deduplicates shared achievers (so it matches 5 here), yet greedy backward extraction is NOT guaranteed optimal on all domains (so hFF is technically inadmissible). Only hmax ≤ h⁺ ≤ h* is always admissible!"
              />
            </div>
          ),
          notes: (
            <p>
              Look at why <strong>Explanatory Frame Axioms</strong> matter in SATPlan: naive frame axioms emit{' '}
              <MathFormula tex="O(|F| \cdot |A| \cdot T)" /> clauses (one per fluent-action pair that leaves <MathFormula tex="f" />{' '}
              unchanged). Explanatory frame axioms invert that to <MathFormula tex="O(|F| \cdot T)" /> clauses — saying
              simply “if <MathFormula tex="f" /> flipped True, at least one achiever of <MathFormula tex="f" /> ran”!
            </p>
          ),
        },
      ],
    },
  ],
};
