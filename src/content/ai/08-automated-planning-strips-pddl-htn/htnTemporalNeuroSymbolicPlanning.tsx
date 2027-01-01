import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function HtnDecompositionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hierarchical Task Network decomposition tree breaking compound tasks into methods and ordered primitive STRIPS actions"
    >
      <defs>
        <marker id="htnArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="12" width="792" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        HTN Decomposition: Compound Tasks → Domain Methods → Primitive STRIPS Actions
      </text>

      {/* Root compound task */}
      <rect x="304" y="48" width="212" height="34" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="410" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Compound: DeliverCargo(C1, JFK)
      </text>

      <line x1="360" y1="82" x2="210" y2="108" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#htnArr)" />
      <line x1="410" y1="82" x2="410" y2="108" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#htnArr)" />
      <line x1="460" y1="82" x2="610" y2="108" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#htnArr)" />
      <text x="530" y="96" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        Method: AirFreight(?c, ?dst)
      </text>

      {/* Mid level */}
      <rect x="122" y="110" width="176" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="210" y="130" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Compound: MovePlane(P1, SFO)
      </text>

      <rect x="330" y="110" width="160" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="130" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        load(C1, P1, SFO)
      </text>

      <rect x="526" y="110" width="176" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="614" y="130" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        fly(P1,SFO,JFK); unload
      </text>

      {/* Leaf decomposition of MovePlane */}
      <line x1="175" y1="142" x2="128" y2="164" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#htnArr)" />
      <line x1="245" y1="142" x2="292" y2="164" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#htnArr)" />

      <rect x="52" y="166" width="144" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="124" y="184" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        refuel(P1, ORD)
      </text>

      <rect x="220" y="166" width="144" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="292" y="184" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        fly(P1, ORD, SFO)
      </text>

      <text x="580" y="182" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Shaded Green = Primitive executable actions (order constraints: 1 → 2 → 3 → 4)
      </text>
    </svg>
  );
}

function LlmPddlPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2024-2026 LLM plus PDDL neuro-symbolic planning bridge translating user specifications to PDDL, solving via Fast Downward, and repairing errors via VAL feedback"
    >
      <defs>
        <marker id="lpArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lpArrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="14" y="12" width="792" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2024–2026 Neuro-Symbolic Planning Bridge: LLM-as-Formalizer + Symbolic Planner
      </text>

      <rect x="28" y="54" width="174" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="115" y="75" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        1. LLM Formalizer
      </text>
      <text x="115" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Natural language spec →
      </text>
      <text x="115" y="105" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        domain.pddl + problem.pddl
      </text>

      <line x1="202" y1="83" x2="244" y2="83" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#lpArr)" />

      <rect x="246" y="54" width="174" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="333" y="75" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        2. Fast Downward / FF
      </text>
      <text x="333" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        LAMA / LM-cut search finds
      </text>
      <text x="333" y="105" textAnchor="middle" fontSize="8.3" fill="var(--text)">
        optimal sound plan Π*
      </text>

      <line x1="420" y1="83" x2="462" y2="83" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#lpArr)" />

      <rect x="464" y="54" width="164" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="546" y="75" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        3. VAL Plan Validator
      </text>
      <text x="546" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Verifies preconditions,
      </text>
      <text x="546" y="105" textAnchor="middle" fontSize="8.3" fill="var(--text)">
        numeric &amp; temporal bounds
      </text>

      <line x1="628" y1="83" x2="666" y2="83" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#lpArr)" />

      <rect x="668" y="54" width="122" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="729" y="78" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Verified Plan
      </text>
      <text x="729" y="97" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Execute on robot / API
      </text>

      {/* Repair loop */}
      <path d="M 546 112 L 546 146 L 115 146 L 115 114" fill="none" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#lpArrWarn)" />
      <rect x="178" y="133" width="316" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="336" y="149" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Syntax / Unsolvable / VAL Precondition Error → LLM Self-Repair Loop
      </text>
      <text x="410" y="177" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Avoids direct LLM autoregressive planning failures on long horizons (PlanBench / Mystery Blocksworld).
      </text>
    </svg>
  );
}

export const htnTemporalNeuroSymbolicPlanningTopic: Topic = {
  id: 'htn-temporal-neuro-symbolic-planning',
  number: '8.3',
  title: 'Hierarchical Task Networks, Temporal Scheduling & LLM+PDDL',
  summary:
    'Encode expert domain recipes with Hierarchical Task Networks (HTNs), schedule PDDL 2.1 durative actions with Simple Temporal Networks (STNs), and bridge LLMs with Fast Downward.',
  status: 'ready',
  sections: [
    {
      id: 'hierarchical-task-networks-htn',
      number: '8.3.1',
      title: 'Hierarchical Task Networks (HTNs)',
      depth: 'mechanism',
      summary:
        'Guide planning exponentially faster using compound tasks, decomposition methods, and total-order vs. partial-order task networks.',
      prerequisites: ['Section 8.1.1 (STRIPS actions)'],
      terms: ['HTN', 'compound task', 'primitive task', 'method', 'task network', 'SHOP2', 'total-order HTN', 'partial-order HTN'],
      slides: [
        {
          id: 'htn-motivation-diagram',
          title: 'Hierarchical Task Networks: Planning With Domain Recipes',
          subtitle: 'Instead of searching millions of flat primitive moves, refine abstract tasks step-by-step.',
          tag: 'Architecture',
          takeaway: 'HTNs encode hierarchical domain knowledge ("how to build a house" or "how to ship cargo") as Methods that recursively decompose Compound Tasks into ordered Primitive Actions.',
          visual: <HtnDecompositionSvg />,
          notes: (
            <>
              <p>
                Suppose an automated logistics planner needs to move 500 packages across 40 hubs. A flat STRIPS planner
                starts with <code>Init</code> and <code>Goal</code> and searches over tens of thousands of primitive{' '}
                <code>load/drive/fly</code> choices. Yet human logistics engineers already know standard{' '}
                <strong>Standard Operating Procedures (SOPs)</strong>: <em>“To deliver cargo long-distance: move a
                plane to the origin, load cargo, fly to destination, unload.”</em>
              </p>
              <p>
                <strong>Hierarchical Task Networks (HTNs)</strong> formalize SOPs cleanly:
              </p>
              <ul>
                <li>
                  <strong>Primitive Task:</strong> Maps directly to an executable STRIPS operator (e.g.{' '}
                  <code>load(C1, P1, SFO)</code>).
                </li>
                <li>
                  <strong>Compound (Non-Primitive) Task:</strong> Abstract goal/procedure (e.g.{' '}
                  <code>DeliverCargo(C1, JFK)</code>) that cannot run directly.
                </li>
                <li>
                  <strong>Method:</strong> A recipe{' '}
                  <MathFormula tex="\langle \text{head}(t),\; \text{preconditions},\; \text{subtask network } (T_{\text{sub}}, \prec) \rangle" />{' '}
                  specifying how to decompose <MathFormula tex="t" /> into ordered subtasks when preconditions hold!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'htn-total-vs-partial-expressivity',
          title: 'Total-Order (SHOP2) vs. Partial-Order HTNs & Expressivity Power',
          subtitle: 'Why HTNs are strictly more expressive than classical STRIPS — and when they shine.',
          tag: 'Trade-Offs & Theory',
          fragments: 2,
          takeaway:
            'Total-order HTNs (SHOP2/SHOP3) know the exact world state at every decomposition step; partial-order HTNs leave subtasks unordered for concurrency; HTNs can express non-STRIPS recursive patterns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Total-Order HTN (SHOP2 / SHOP3)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Always decomposes the <strong>leftmost</strong> task in the sequence — executing primitives in
                        exact simulation order from <MathFormula tex="s_0" />!
                      </li>
                      <li>
                        Because the exact world state is always known at every step, preconditions can call arbitrary
                        numeric/Python/SQL queries!
                      </li>
                      <li>
                        Powers industrial workflow automation, game AI bots, and emergency evacuation planning.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Partial-Order HTN &amp; Formal Expressivity
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Subtasks form a partial-order DAG <MathFormula tex="(T, \prec)" /> — keeping parallel tasks
                        flexible until a conflict requires an ordering link.
                      </li>
                      <li>
                        <strong>Expressivity (Erol et al.):</strong> STRIPS generates regular plan languages, whereas
                        recursive HTNs can enforce context-free / arbitrary computable patterns (e.g.{' '}
                        <em>“do N pushes followed by N pops”</em> without a stack counter fluent)!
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
                Notice the trade-off: HTNs sacrifice pure domain-independence (an author must write the decomposition
                methods in HDDL — Hierarchical Domain Definition Language), in return for orders-of-magnitude speedup on
                large enterprise workflows AND strict adherence to regulatory/safety recipes (e.g., guaranteeing{' '}
                <code>verify_permit</code> always precedes <code>excavate</code>!).
              </p>
            </>
          ),
        },
        {
          id: 'check-htn-properties',
          title: 'Retrieval Check: HTN Decomposition & Total-Order Advantage',
          subtitle: 'Verify what separates HTNs from classical flat STRIPS planning.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A robotics team switches from flat STRIPS planning to a total-order HTN planner (like SHOP2) for multi-step factory assembly, where actions require checking live CAD geometry clearances."
              prompt="What distinct advantage does total-order HTN progression give them over flat partial-order STRIPS?"
              options={[
                {
                  id: 'a',
                  label: 'Total-order progression always knows the exact ground world state right before decomposing the next task, allowing complex method preconditions and dramatic branching reduction',
                  detail: 'Decomposing tasks strictly in execution order lets methods query exact intermediate states without heuristic guessing',
                },
                {
                  id: 'b',
                  label: 'HTNs automatically delete all preconditions so no frame axioms are needed',
                  detail: 'HTN methods replace STRIPS actions completely',
                },
                {
                  id: 'c',
                  label: 'Total-order HTNs guarantee shorter plans than optimal A* even if the authored methods are suboptimal',
                  detail: 'HTN methods always discover shortcuts outside the method library',
                },
                {
                  id: 'd',
                  label: 'HTNs turn undecidable First-Order Logic into polynomial-time SAT',
                  detail: 'HTN planning is always in P',
                },
              ]}
              correctId="a"
              explanation="Because a total-order HTN planner refines tasks strictly left-to-right in execution order, it maintains the exact simulated world state s at every method call — enabling rich geometric/numeric checks while pruning irrelevant primitive search. (Caveat: HTNs only find plans derivable from your authored methods, so poorly designed methods can miss valid shortcuts!)"
            />
          ),
          notes: (
            <p>
              In modern HDDL competitions (IPC HTN track), hybrid planners even combine HTN progression with{' '}
              delete-relaxation heuristics over compound tasks!
            </p>
          ),
        },
      ],
    },
    {
      id: 'temporal-scheduling-llm-pddl',
      number: '8.3.2',
      title: 'Temporal/Resource Factory Scheduling & 2024–2026 LLM+PDDL',
      depth: 'sota',
      summary:
        'Handle real clocks, durative actions, and Simple Temporal Networks (STNs) for factory scheduling, and pair LLMs with Fast Downward / VAL in 2024–2026 neuro-symbolic planners.',
      prerequisites: ['Section 8.2.2 (Heuristics & SATPlan) & Section 8.3.1 (HTNs)'],
      terms: ['PDDL 2.1', 'durative action', 'makespan', 'Simple Temporal Network', 'STN', 'Bellman-Ford', 'LLM+PDDL', 'VAL'],
      slides: [
        {
          id: 'pddl21-durative-stn',
          title: 'Temporal & Resource Planning: PDDL 2.1 & Simple Temporal Networks',
          subtitle: 'Moving from unit-step ticks to continuous durations, concurrent machines, and makespan optimization.',
          tag: 'Temporal Scheduling',
          fragments: 2,
          takeaway:
            'PDDL 2.1 splits durative actions into at-start, over-all, and at-end checks, while Simple Temporal Networks (STNs) verify schedule timing feasibility in polynomial time via shortest paths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      PDDL 2.1 Durative Actions &amp; Numeric Fluents
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Duration <MathFormula tex="d" />:</strong> E.g. <code>bake_wafer</code> takes 45 min.
                      </li>
                      <li>
                        <strong>3 Temporal Annotations:</strong> <code>(at start ...)</code> checked/applied at{' '}
                        <MathFormula tex="t_{\text{start}}" />; <code>(over all ...)</code> must hold continuously over{' '}
                        <MathFormula tex="(t_{\text{start}}, t_{\text{end}})" />; <code>(at end ...)</code> applied at{' '}
                        <MathFormula tex="t_{\text{end}}" />!
                      </li>
                      <li>
                        <strong>Resource Fluents:</strong> Track continuous/integer levels like{' '}
                        <code>(fuel plane) -= 120</code> or <code>(free_ovens) -= 1</code> at start,{' '}
                        <code>+= 1</code> at end, minimizing total <strong>makespan</strong> <MathFormula tex="\max t_{\text{end}}" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Simple Temporal Networks (STN) Consistency
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Represent every event start/end time <MathFormula tex="t_i" /> with binary difference constraints:
                    </p>
                    <MathFormula tex="l_{ij} \le t_j - t_i \le u_{ij} \iff \begin{cases} t_j - t_i \le u_{ij} \\ t_i - t_j \le -l_{ij} \end{cases}" display />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Theorem (Dechter et al.):</strong> An STN is temporally consistent <strong>iff</strong> its
                      distance graph contains <strong>NO negative cycles</strong> — checkable in{' '}
                      <MathFormula tex="O(VE)" /> via Bellman–Ford (or incremental <MathFormula tex="O(V^2)" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>Simple Temporal Networks (STNs)</strong> separate <em>causal ordering</em>{' '}
                (which machine runs which job) from <em>exact continuous timestamps</em>! Instead of branching over
                real-valued start times <MathFormula tex="t = 0.0, 0.1, 0.2 \dots" />, the planner only commits to event
                ordering and adds difference edges <MathFormula tex="t_{\text{end}} - t_{\text{start}} \in [d_{\min}, d_{\max}]" />
                . Whenever Bellman–Ford spots a negative-weight cycle, the partial schedule is immediately pruned as
                temporally impossible!
              </p>
              <p>
                Wait: what about <em>disjunctive</em> resource constraints (“Machine M cannot run Job A and Job B at the
                same time: either A ends before B starts OR B ends before A starts”)? Adding disjunctions turns an STN
                into a <strong>Disjunctive Temporal Problem (DTP)</strong> / Job-Shop Scheduling (NP-hard), solved by
                wrapping the STN inside CDCL/SMT or CP-SAT (like Google OR-Tools)!
              </p>
            </>
          ),
        },
        {
          id: 'llm-plus-pddl-neuro-symbolic',
          title: '2024–2026 Neuro-Symbolic Planning: Why LLM + PDDL Beats Pure LLMs',
          subtitle: 'Combining LLM semantic translation with Fast Downward optimality and VAL verification.',
          tag: '2024–2026 SOTA',
          takeaway: 'Raw LLMs degrade rapidly on multi-step state tracking (PlanBench), whereas LLM-as-Formalizer + Fast Downward + VAL validator repair achieves near-100% plan soundness.',
          visual: <LlmPddlPipelineSvg />,
          notes: (
            <>
              <p>
                Benchmarks like <strong>PlanBench</strong> and <strong>Mystery Blocksworld</strong> (Kambhampati et al.,
                2023–2025) proved a striking result: even frontier reasoning LLMs struggle to reliably execute 15+ step
                plans directly in token space — especially when predicate names are obfuscated so memorization fails —
                because autoregressive attention drifts on delete effects (forgetting which blocks are no longer{' '}
                <code>clear</code>!).
              </p>
              <p>
                Instead of asking an LLM to be the search engine, <strong>LLM + PDDL</strong> uses each side for its
                superpower:
              </p>
              <ul>
                <li>
                  <strong>LLM Formalizer:</strong> Parses messy human instructions, API docs, or factory constraints into
                  structured <code>domain.pddl</code> + <code>problem.pddl</code>.
                </li>
                <li>
                  <strong>Symbolic Planner (Fast Downward / OPTIC / OR-Tools):</strong> Explores millions of states
                  soundly using <MathFormula tex="h^{\text{FF}} / h^{\text{LM-cut}}" /> or STN/CP-SAT.
                </li>
                <li>
                  <strong>VAL / Error-Driven Repair:</strong> If PDDL fails parsing or validation, exact error messages
                  feed back to the LLM to repair missing preconditions or types!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'planner-comparison-and-check',
          title: 'Planner Selection & Retrieval Check: STN Negative Cycles + LLM+PDDL',
          subtitle: 'Compare symbolic planners and verify temporal feasibility & neuro-symbolic repair.',
          tag: 'Triage & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Symbolic & Neuro-Symbolic Planner Trade-Offs (2024–2026 Production Landscape)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'FF / LAMA (Forward + hFF/Landmarks)', sublabel: 'Best general satisficing classical planner', value: 92, displayValue: 'Fast · Satisficing', tone: 'ok' },
                  { label: 'Fast Downward LM-cut / SymBA*', sublabel: 'Provably optimal classical plans', value: 78, displayValue: 'Optimal · A*/PDB', tone: 'accent' },
                  { label: 'OR-Tools CP-SAT / OPTIC (STN)', sublabel: 'Factory scheduling, durative & resources', value: 88, displayValue: 'Temporal + Resource', tone: 'teal' },
                  { label: 'Raw Autoregressive LLM (No Planner)', sublabel: 'Unverified long-horizon state tracking', value: 24, displayValue: 'Brittle on >10 steps', tone: 'danger' },
                ]}
                footnote="Use LLM+PDDL (with Fast Downward or OR-Tools + VAL) to turn natural-language workflows into guaranteed-valid plans."
              />

              <CheckQuestion
                scenario="A factory scheduler uses a Simple Temporal Network (STN) with two rules: (1) Job B must start at least 10 minutes after Job A starts (t_B - t_A ≥ 10), and (2) Job B must start at most 6 minutes after Job A starts (t_B - t_A ≤ 6)."
                prompt="How does the STN distance graph represent these constraints, and how does the scheduler detect the impossibility?"
                options={[
                  {
                    id: 'a',
                    label: 'Runs a Delete-Relaxation RPG over continuous time floats until makespan exceeds 10',
                    detail: 'STNs require discretizing time into 1-minute PDDL steps',
                  },
                  {
                    id: 'b',
                    label: 'Encodes edges (A → B, weight +6) and (B → A, weight -10), creating a negative cycle of total weight -4 detected in O(VE) by Bellman–Ford',
                    detail: 't_B - t_A ≤ 6 adds edge A→B (+6), and t_A - t_B ≤ -10 adds edge B→A (-10); cycle sum = -4 < 0 proves UNSAT!',
                  },
                  {
                    id: 'c',
                    label: 'Uses Alpha–Beta pruning to find the midpoint t_B - t_A = 8',
                    detail: 'STNs average conflicting upper and lower bounds',
                  },
                  {
                    id: 'd',
                    label: 'Deletes the stricter constraint under Closed World Assumption',
                    detail: 'CWA resolves conflicting temporal bounds automatically',
                  },
                ]}
                correctId="b"
                explanation="Every STN inequality t_j - t_i ≤ w adds directed edge i → j with weight w. Here t_B - t_A ≤ 6 gives A → B (+6), and t_B - t_A ≥ 10 flips to t_A - t_B ≤ -10 giving B → A (-10). The 2-cycle A → B → A has weight 6 + (-10) = -4 < 0, which Bellman–Ford immediately flags as an inconsistent schedule!"
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Staff Triage Checklist for Automated Planning Systems">
                1. <strong>Classical discrete goal?</strong> Start with Fast Downward (LAMA alias for fast feasible plans;
                LM-cut for provably optimal). 2. <strong>Strict human SOPs?</strong> Use HTNs (HDDL/SHOP3). 3.{' '}
                <strong>Clocks + shared machines?</strong> Compile to PDDL 2.1 / STN or CP-SAT (OR-Tools). 4.{' '}
                <strong>Natural-language interface?</strong> Never let an LLM emit raw execution steps unchecked — compile
                to PDDL/CP-SAT and gate every output through a formal validator like <code>VAL</code>!
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
