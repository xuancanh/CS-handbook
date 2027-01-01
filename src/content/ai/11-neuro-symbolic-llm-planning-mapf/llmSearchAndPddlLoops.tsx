import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function System1VsSystem2SearchSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of greedy 1-pass autoregressive decoding versus Tree-of-Thoughts and MCTS over verified states"
    >
      <defs>
        <marker id="nsArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Left: Pure Autoregressive CoT */}
      <rect x="14" y="14" width="246" height="192" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="137" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Pure System 1 (Greedy CoT)
      </text>
      <rect x="44" y="56" width="186" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="137" y="74" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Step 1: 8 × 3 = 24?</text>
      <line x1="137" y1="84" x2="137" y2="102" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#nsArr)" />
      <rect x="44" y="105" width="186" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="137" y="123" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">Dead end! (No undo)</text>
      <text x="137" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Cannot backtrack once a wrong
      </text>
      <text x="137" y="176" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        token is committed to context!
      </text>

      {/* Middle: Tree-of-Thoughts */}
      <rect x="277" y="14" width="246" height="192" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="400" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Tree-of-Thoughts (ToT)
      </text>
      <rect x="348" y="52" width="104" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="400" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Root State</text>

      <rect x="292" y="98" width="96" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="340" y="116" textAnchor="middle" fontSize="9.2" fill="var(--danger)">Pruned (0.1)</text>

      <rect x="412" y="98" width="96" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="460" y="116" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Expand (0.9)</text>

      <line x1="382" y1="78" x2="344" y2="96" stroke="var(--text-secondary)" strokeWidth="1.5" markerEnd="url(#nsArr)" />
      <line x1="418" y1="78" x2="456" y2="96" stroke="var(--text-secondary)" strokeWidth="1.5" markerEnd="url(#nsArr)" />

      <rect x="412" y="144" width="96" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="460" y="161" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Goal Found!</text>
      <line x1="460" y1="126" x2="460" y2="142" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#nsArr)" />
      <text x="400" y="191" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        BFS / DFS + LLM value pruning
      </text>

      {/* Right: Code / Plan MCTS */}
      <rect x="540" y="14" width="246" height="192" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="663" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Verifier MCTS (Code / LATS)
      </text>
      <rect x="558" y="54" width="210" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="663" y="74" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        PUCT Select using LLM Prior P
      </text>
      <rect x="558" y="98" width="210" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="663" y="119" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        Run Unit Tests / Sandbox Compiler
      </text>
      <rect x="558" y="144" width="210" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="663" y="164" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Backpropagate Pass/Fail Score Q
      </text>
      <text x="663" y="193" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Balances explore vs. exploit!
      </text>
    </svg>
  );
}

function LlmPddlLoopSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="LLM plus Formal PDDL Translator-Planner-Validator loop stopping hallucinated plans before execution"
    >
      <defs>
        <marker id="pdArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pdErr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="14" y="28" width="150" height="92" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="89" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">1. NL Request</text>
      <text x="89" y="74" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">“Deliver pkg-1</text>
      <text x="89" y="90" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">to zone-B with</text>
      <text x="89" y="106" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">12km battery”</text>

      <line x1="164" y1="74" x2="196" y2="74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pdArr)" />

      <rect x="200" y="28" width="174" height="92" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="287" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">2. LLM Translator</text>
      <text x="287" y="74" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Outputs typed PDDL</text>
      <text x="287" y="90" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">domain.pddl +</text>
      <text x="287" y="106" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">problem.pddl</text>

      <line x1="374" y1="74" x2="406" y2="74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pdArr)" />

      <rect x="410" y="28" width="180" height="92" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="500" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">3. Symbolic Planner</text>
      <text x="500" y="74" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Fast Downward + VAL</text>
      <text x="500" y="90" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Checks syntax, types,</text>
      <text x="500" y="106" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">preconditions &amp; reach</text>

      <line x1="590" y1="74" x2="622" y2="74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pdArr)" />

      <rect x="626" y="28" width="160" height="92" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="706" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">4. Verified Plan</text>
      <text x="706" y="75" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">100% Sound!</text>
      <text x="706" y="93" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Zero hallucinated</text>
      <text x="706" y="108" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">impossible actions</text>

      {/* Feedback loop */}
      <path d="M 500 120 L 500 156 L 287 156 L 287 123" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#pdErr)" />
      <text x="394" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Parse / Precondition / Unsolvable Diagnostic → Repair Prompt!
      </text>
    </svg>
  );
}

const LLM_PDDL_CODE = `def solve_with_pddl_verifier(nl_task, domain_pddl, max_retries=4):
    feedback = ""
    for attempt in range(max_retries):
        problem_pddl = llm_translate_to_pddl(nl_task, domain_pddl, feedback)

        # 1. Run exact symbolic planner (Fast Downward / A* + h^FF)
        plan, planner_log = run_fast_downward(domain_pddl, problem_pddl, timeout_s=5.0)
        if plan is None:
            feedback = f"Planner failed/unsolvable: {planner_log}"
            continue

        # 2. Independently verify preconditions, effects & goal with VAL
        ok, val_error = run_val_validator(domain_pddl, problem_pddl, plan)
        if ok:
            return plan  # Guaranteed physically valid!
        feedback = f"VAL rejected plan: {val_error}"

    raise RuntimeError("Exceeded PDDL repair budget; escalate to human operator")`;

export const llmSearchAndPddlLoopsTopic: Topic = {
  id: 'llm-search-and-pddl-loops',
  number: '11.1',
  title: 'Tree-of-Thoughts, Code MCTS & LLM + PDDL Loops',
  summary:
    'Combine fast neural priors (System 1) with explicit backtracking search (System 2) via Tree-of-Thoughts and execution-guided MCTS, and eliminate hallucinated plans with LLM + formal PDDL translator–planner loops.',
  status: 'ready',
  sections: [
    {
      id: 'tot-and-code-mcts',
      number: '11.1.1',
      title: 'System 1 Priors + System 2 Search: Tree-of-Thoughts & Code MCTS',
      depth: 'concept',
      summary:
        'Why autoregressive next-token sampling fails on combinatorial search, and how ToT and PUCT-guided MCTS explore multiple reasoning branches with backtracking.',
      prerequisites: ['Chapters 2–3 (Heuristic Search), Chapter 7 (MCTS / PUCT), & Chapter 8 (PDDL)'],
      terms: ['System 1 vs System 2', 'Tree-of-Thoughts', 'MCTS', 'PUCT', 'code synthesis', 'LATS'],
      slides: [
        {
          id: 'neuro-symbolic-motivation',
          title: 'Why Next-Token Decoding Fails Combinatorial Planning (And How Search Rescues It)',
          subtitle: 'An autoregressive LLM makes every token decision in one forward pass — one bad arithmetic or API choice permanently derails the trajectory unless wrapped in search.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Neuro-symbolic AI pairs fast neural pattern intuition (System 1 priors) with deliberate branching, backtracking, and external verification (System 2 search).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--danger)',
                  padding: '0.6rem 0.85rem',
                  fontSize: '0.83rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--danger)' }}>The Autoregressive Trap:</strong> In standard Chain-of-Thought
                (CoT), an LLM commits token-by-token left-to-right. On the <strong>Game of 24</strong> (combine{' '}
                <code>4, 9, 10, 13</code> using <code>+ - × ÷</code> to hit <code>24</code>), GPT-4 greedy CoT succeeds
                only ~4% of the time because once it picks a dead-end intermediate like <code>13 + 10 = 23</code>, it
                cannot erase that line and branch elsewhere!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">System 1 vs. System 2 Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Neural Prior (System 1):</strong> Fast forward-pass model proposing promising next thoughts, code patches, or tactics <MathFormula tex="P(a \mid s)" />.</li>
                      <li><strong>Deliberate Search (System 2):</strong> BFS, DFS, or MCTS tree explicitly storing partial states, backtracking out of dead ends, and allocating extra compute at test time.</li>
                      <li><strong>Thought State:</strong> A coherent intermediate chunk (one arithmetic step, one helper function, or one proof lemma) — not a single raw token!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Tree-of-Thoughts &amp; Code MCTS
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Tree-of-Thoughts (ToT, Yao et al.):</strong> Propose <MathFormula tex="k" /> candidate next thoughts per node, score each with a verifier/critic (<code>sure / maybe / impossible</code>), and keep top-<MathFormula tex="b" /> beams via BFS or DFS.</li>
                      <li><strong>Code / Agent MCTS (LATS, AlphaCode):</strong> Each node is a partial AST or repo state; rollouts execute <strong>real unit tests</strong> and backpropagate pass rates via <strong>PUCT</strong>!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['System 1', 'System 2', 'Tree-of-Thoughts', 'LATS', 'thought state'],
          notes: (
            <>
              <p>
                Think back to Chapter 2 (A* Search) and Chapter 7 (AlphaZero PUCT): classical search had no intuition,
                exploring millions of junk branches, whereas pure neural decoding has intuition with zero ability to
                look ahead or undo mistakes.
              </p>
              <p>
                Wrapping an LLM inside <strong>Tree-of-Thoughts (ToT)</strong> jumped Game-of-24 accuracy from{' '}
                <strong>4% (CoT)</strong> to <strong>74% (ToT BFS, b=5)</strong> using the exact same frozen LLM
                weights — purely by trading extra inference-time search for reliability!
              </p>
            </>
          ),
        },
        {
          id: 'tot-mcts-diagram',
          title: 'Visualizing CoT vs. Tree-of-Thoughts vs. Verifier MCTS',
          subtitle: 'Why external execution feedback (compilers, unit tests, symbolic solvers) turns MCTS into a powerhouse.',
          tag: 'Architecture',
          takeaway: 'Search without an accurate evaluator merely amplifies LLM hallucinations; pairing MCTS with a deterministic compiler or test suite grounds Q-values in objective truth.',
          visual: <System1VsSystem2SearchSvg />,
          terms: ['verifier feedback', 'PUCT', 'backtracking'],
          notes: (
            <>
              <p>
                Compare the three columns:
              </p>
              <ol>
                <li>
                  <strong>Column 1 (Greedy CoT):</strong> One linear path. Any early mistake locks in failure.
                </li>
                <li>
                  <strong>Column 2 (ToT):</strong> Branches over intermediate thought states and prunes impossible
                  subtrees early. When an LLM self-evaluates, ToT works great on puzzles where checking validity is far
                  easier than generating the solution (P vs NP asymmetry!).
                </li>
                <li>
                  <strong>Column 3 (Verifier MCTS):</strong> Instead of trusting the LLM to grade its own work, the
                  search tree executes candidate programs in a sandboxed test runner (<code>pytest</code>,{' '}
                  <code>cargo test</code>) and backpropagates exact pass/fail fractions <MathFormula tex="Q(s, a)" />!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'puct-code-worked-example',
          title: 'Worked Calculation: PUCT Node Selection in Code-Synthesis MCTS',
          subtitle: 'Compute by hand which candidate Python patch MCTS expands next given LLM prior P and test-pass Q.',
          tag: 'Worked Calculation',
          takeaway: 'PUCT balances high-prior / high-pass-rate branches against under-explored alternatives using c_puct · P(a|s) · √N(s) / (1 + N(s,a)).',
          visual: (
            <Derivation
              title="PUCT Selection Between Two Candidate Code Patches (c_puct = 1.5, N(root) = 9)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Write the AlphaZero-style PUCT selection formula',
                  tex: '\\mathrm{PUCT}(s, a) = Q(s, a) + c_{\\text{puct}} \\cdot P(a \\mid s) \\cdot \\frac{\\sqrt{N(s)}}{1 + N(s, a)}',
                  note: 'Q = avg unit-test pass rate [0,1]; P = LLM softmax probability; N(s) = parent visits; N(s,a) = child visits.',
                },
                {
                  label: 'Evaluate Patch A (tried 4 times, 3/4 tests pass, prior P = 0.60)',
                  tex: '\\mathrm{PUCT}(s, A) = 0.75 + 1.5 \\cdot 0.60 \\cdot \\frac{\\sqrt{9}}{1 + 4} = 0.75 + 0.90 \\cdot \\frac{3}{5} = 0.75 + 0.54 = 1.29',
                  note: 'Patch A is solid (75% tests passing) and already visited 4 times.',
                },
                {
                  label: 'Evaluate Patch B (tried 0 times, Q = 0.0, prior P = 0.35)',
                  tex: '\\mathrm{PUCT}(s, B) = 0.00 + 1.5 \\cdot 0.35 \\cdot \\frac{\\sqrt{9}}{1 + 0} = 0.00 + 0.525 \\cdot 3 = 1.575',
                  note: 'Because N(s, B) = 0, the exploration bonus gives Patch B 1.575 > 1.29 — MCTS tests Patch B next!',
                },
                {
                  label: 'Observe what happens if Patch B fails all tests (0/1 pass)',
                  tex: '\\text{After 1 visit: } Q(s,B)=0.0,\\; \\text{bonus} = 0.525 \\cdot \\frac{\\sqrt{10}}{2} \\approx 0.83 < \\mathrm{PUCT}(s,A) \\approx 1.32',
                  note: 'One failed sandbox run immediately drops Patch B below Patch A, shifting search back to Patch A!',
                },
              ]}
            />
          ),
          terms: ['PUCT calculation', 'exploration bonus', 'sandbox test score'],
          notes: (
            <p>
              Look how cleanly PUCT adapts: it gives high-prior unvisited patches an immediate chance to prove themselves,
              yet drops broken patches right away once the sandbox unit tests return <MathFormula tex="Q = 0" />.
            </p>
          ),
        },
        {
          id: 'tot-check-1',
          title: 'Retrieval Check: Why ToT & MCTS Outperform Single-Pass CoT',
          subtitle: 'Pinpoint the exact structural bottleneck of left-to-right decoding.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Why does wrapping an LLM inside Tree-of-Thoughts or MCTS dramatically boost accuracy on combinatorial puzzles and multi-step code repair even with zero weight updates?"
              scenario="Frozen LLM weights · Game of 24 or multi-file bug patch"
              options={[
                { id: 'a', label: 'Because ToT retrains the transformer parameters during inference' },
                { id: 'b', label: 'Because tree search lets the system maintain multiple candidate partial states, prune failing branches early using evaluators/tests, and backtrack out of dead ends' },
                { id: 'c', label: 'Because ToT reduces token latency to a single forward pass' },
                { id: 'd', label: 'Because MCTS removes the need for any neural network priors' },
              ]}
              correctId="b"
              explanation="Standard autoregressive generation cannot revise an earlier committed step without carrying the mistake in context. ToT and MCTS allocate test-time compute to branch, evaluate intermediate states (via critic or unit tests), prune dead ends, and backtrack."
            />
          ),
          terms: ['test-time compute', 'backtracking'],
          notes: (
            <p>
              Remember the fundamental warning: if you have <em>no</em> reliable verifier (neither unit tests nor a
              strong critic), tree search can overfit to noisy self-scores. That brings us directly to formal symbolic
              planners like PDDL!
            </p>
          ),
        },
      ],
    },
    {
      id: 'llm-plus-pddl-loops',
      number: '11.1.2',
      title: 'LLM + Formal PDDL Translator–Planner Loops',
      depth: 'mechanism',
      summary:
        'Stop LLMs from hallucinating impossible actions by translating goals into formal PDDL, running Fast Downward + VAL, and feeding deterministic error traces back to repair.',
      prerequisites: ['Chapter 8 (STRIPS / PDDL / Fast Downward) & Section 11.1.1'],
      terms: ['LLM+P', 'PDDL', 'Fast Downward', 'VAL validator', 'hallucinated preconditions', 'repair loop'],
      slides: [
        {
          id: 'llm-pddl-architecture',
          title: 'Stopping Hallucinated Plans: Translate to PDDL, Let Fast Downward Search',
          subtitle: 'LLMs excel at parsing messy human requests into symbols; classical planners excel at 100%-sound long-horizon search.',
          tag: 'Neuro-Symbolic Loop',
          takeaway: 'In LLM+P / AutoToP architectures, the LLM never outputs the final action sequence directly — it translates the goal into formal PDDL so a complete planner (Fast Downward) and validator (VAL) guarantee soundness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LlmPddlLoopSvg />
              <StateTrace
                title="Trace: How VAL + Fast Downward Catch an Impossible LLM Plan"
                columns={['Pipeline Stage', 'Artifact / Status', 'Verifier Outcome']}
                steps={[
                  {
                    label: 'Naive End-to-End LLM Plan',
                    status: 'fault',
                    summary: 'LLM directly outputs fly(drone, depot, zone-B), forgetting that 12 km battery < 18 km flight!',
                    state: {
                      'Mode': 'Pure Autoregressive Plan',
                      'Step 2': 'fly(depot → zone-B) [18 km]',
                      'Battery Invariant': 'VIOLATED (12 km < 18 km)',
                      'Production Risk': 'Mid-air crash / failed SLA',
                    },
                  },
                  {
                    label: 'LLM → PDDL Translation (Attempt 1)',
                    status: 'fault',
                    summary: 'LLM emits problem.pddl with typo (= (battery drone1) 12) but forgets (:goal (at pkg1 zone-B)).',
                    state: {
                      'Mode': 'LLM+P Translator',
                      'Fast Downward': 'Returns empty plan [] (goal trivially empty)',
                      'VAL Check': 'Flagged suspicious empty goal / missing predicate',
                      'Feedback': 'Sent back to LLM repair prompt',
                    },
                  },
                  {
                    label: 'LLM Repair + Fast Downward + VAL',
                    status: 'ok',
                    summary: 'Repaired PDDL triggers Fast Downward A* (h^FF), which automatically inserts the recharge detour!',
                    state: {
                      'Mode': 'Verified Neuro-Symbolic',
                      'Found Plan': 'pick-up → fly(charger) → recharge → fly(zone-B) → drop-off',
                      'VAL Status': '100% VALID (all preconditions & numeric fluents hold)',
                      'Guarantee': 'Sound & optimal (19 km)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['LLM+P', 'VAL', 'Fast Downward', 'numeric fluents'],
          notes: (
            <>
              <p>
                Notice why this architecture is so effective in robotics, cloud orchestration, and logistics:
              </p>
              <ul>
                <li>
                  <strong>LLMs are bad at 30-step state tracking:</strong> Over 20+ actions, an LLM routinely forgets
                  which room a robot is holding an object in, or violates a battery/capacity fluent.
                </li>
                <li>
                  <strong>Classical planners are bad at English:</strong> Fast Downward cannot read an email saying{' '}
                  <em>“Please prioritize urgent cold-chain parcels before 5 PM”</em>.
                </li>
                <li>
                  <strong>Together:</strong> The LLM writes the typed <code>problem.pddl</code> (much shorter and easier
                  to verify than a 50-step plan!), Fast Downward searches with <MathFormula tex="h^{\text{FF}}" /> or{' '}
                  <MathFormula tex="h^{\text{LM-cut}}" />, and <code>VAL</code> independently checks every precondition!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'llm-pddl-code-harness',
          title: 'Production Translator–Planner–Validator Harness',
          subtitle: 'Closed-loop symbolic error feedback with bounded retries and hard safety fallback.',
          tag: 'Code Walkthrough',
          takeaway: 'Never trust unvalidated PDDL translations either: run both the planner and independent VAL checker inside a bounded retry loop with deterministic timeouts.',
          visual: (
            <CodeWalkthrough
              title="LLM + Fast Downward + VAL Closed-Loop Harness"
              filename="llm_pddl_loop.py"
              language="python"
              code={LLM_PDDL_CODE}
              steps={[
                {
                  title: 'Translate NL task with prior error feedback',
                  lines: [2, 3, 4],
                  tag: 'Translate',
                  explanation:
                    'Pass the fixed audited domain.pddl schema plus any symbolic error trace from the previous attempt so the LLM repairs only the broken predicate or goal.',
                },
                {
                  title: 'Run Fast Downward with strict wall-clock timeout',
                  lines: [6, 7, 8, 9, 10],
                  tag: 'Plan',
                  explanation:
                    'If problem.pddl is malformed or unsolvable, Fast Downward emits an exact diagnostic (e.g., undeclared object or unreachable goal) for the next retry.',
                },
                {
                  title: 'Independently verify plan via VAL before returning',
                  lines: [12, 13, 14, 15, 16, 18],
                  tag: 'Verify',
                  explanation:
                    'VAL simulates every precondition and effect step-by-step. Only after VAL passes is the plan released to actuators; exhausting retries escalates cleanly instead of hallucinating.',
                },
              ]}
            />
          ),
          terms: ['bounded retries', 'audited domain schema', 'VAL verification'],
          notes: (
            <Callout kind="pitfall" title="Silent Domain Mis-Specification">
              Even if Fast Downward and VAL prove a plan is 100% valid <em>relative to the generated PDDL</em>, what if
              the LLM omitted a real-world constraint when translating NL into <code>problem.pddl</code> (e.g., forgot{' '}
              <code>(fragile pkg-2)</code>)? Always keep <code>domain.pddl</code> human-audited and run schema/assertion
              checks on extracted objects and goal predicates!
            </Callout>
          ),
        },
        {
          id: 'pddl-check-2',
          title: 'Retrieval Check: Why Separate Translation From Search?',
          subtitle: 'Verify the exact failure mode eliminated by LLM+P.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="In a 25-step warehouse assembly task, why does an LLM+P (LLM → PDDL → Fast Downward + VAL) pipeline achieve near-100% execution validity compared to asking the LLM to output the 25-step action plan directly?"
              scenario="25-step action horizon · strict preconditions, mutex locks & battery fluents"
              options={[
                { id: 'a', label: 'Because Fast Downward uses a larger transformer than the LLM' },
                { id: 'b', label: 'Because PDDL removes all preconditions from actions' },
                { id: 'c', label: 'Because VAL rewrites natural language automatically without an LLM' },
                { id: 'd', label: 'Because the LLM only specifies the declarative initial/goal PDDL state while Fast Downward executes exact state-space search and VAL verifies every precondition — preventing long-horizon hallucination' },
              ]}
              correctId="d"
              explanation="An LLM struggles to maintain exact world-state invariants across 25 sequential actions, frequently hallucinating unavailable preconditions. Offloading multi-step search to Fast Downward and validation to VAL guarantees every output plan is sound with respect to the formal PDDL model."
            />
          ),
          terms: ['declarative specification', 'soundness guarantee'],
          notes: (
            <p>
              Next, in Topic 11.2, we see this same neuro-symbolic partnership conquer IMO Gold-Medal level mathematics
              in <strong>AlphaGeometry</strong> and <strong>AlphaProof</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
